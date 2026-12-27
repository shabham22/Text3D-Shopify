document.documentElement.classList.remove('no-js');

const themeStringsNode = document.querySelector('#ThemeStrings');
let themeStrings = {};
if (themeStringsNode) {
  try {
    themeStrings = JSON.parse(themeStringsNode.textContent);
  } catch {
    console.error('Theme interface messages could not be loaded.');
  }
}

const menuButton = document.querySelector('[data-menu-toggle]');
const mobileMenu = document.querySelector('#MobileMenu');

if (menuButton && mobileMenu) {
  const closeMenu = () => {
    menuButton.setAttribute('aria-expanded', 'false');
    mobileMenu.hidden = true;
  };

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    mobileMenu.hidden = isOpen;
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  document.addEventListener('click', (event) => {
    if (!mobileMenu.hidden && !mobileMenu.contains(event.target) && !menuButton.contains(event.target)) {
      closeMenu();
    }
  });
}

document.querySelectorAll('[data-product-section]').forEach((section) => {
  const form = section.querySelector('[data-product-form]');
  const variantSelect = form && form.querySelector('[data-variant-select]');
  const variantsNode = form && form.querySelector('[data-product-variants]');
  const optionGroups = Array.from(section.querySelectorAll('[data-option-position]'));
  const addButton = form && form.querySelector('[data-add-to-cart]');
  const paymentButton = form && form.querySelector('[data-dynamic-payment-button]');
  const availability = form && form.querySelector('[data-variant-availability]');
  const price = form && form.querySelector('[data-variant-price]');
  const comparePrice = form && form.querySelector('[data-variant-compare]');
  const saving = form && form.querySelector('[data-variant-saving]');
  const sku = form && form.querySelector('[data-variant-sku]');

  if (!form || !variantSelect || !variantsNode || !addButton) return;

  let variants;
  try {
    variants = JSON.parse(variantsNode.textContent);
  } catch {
    addButton.disabled = true;
    if (availability) availability.textContent = themeStrings.productOptionsError || 'Product options could not be loaded. Please reload this page.';
    return;
  }

  const updateVariant = () => {
    const selectedValues = optionGroups.map((group) => {
      const selectedInput = group.querySelector('input:checked');
      return selectedInput ? selectedInput.value : '';
    });
    const variant = variants.find((item) => selectedValues.every((value, index) => item.options[index] === value));
    const variantOption = variant && Array.from(variantSelect.options).find((option) => option.value === String(variant.id));

    if (!variant || !variantOption) {
      variantSelect.value = '';
      addButton.disabled = true;
      if (paymentButton) paymentButton.hidden = true;
      if (availability) availability.textContent = themeStrings.variantUnavailable || 'This combination is unavailable.';
      if (price) price.textContent = '';
      if (comparePrice) comparePrice.hidden = true;
      if (saving) saving.hidden = true;
      const skuRow = form.querySelector('[data-variant-sku-row]');
      if (skuRow) skuRow.hidden = true;
      const url = new URL(window.location.href);
      url.searchParams.delete('variant');
      window.history.replaceState({}, '', url);
      return;
    }

    variantSelect.value = variant.id;
    addButton.disabled = !variant.available;
    addButton.textContent = variant.available
      ? addButton.dataset.availableLabel
      : addButton.dataset.soldOutLabel;
    if (paymentButton) paymentButton.hidden = !variant.available;
    if (availability) {
      availability.textContent = variant.available
        ? availability.dataset.availableLabel
        : availability.dataset.soldOutLabel;
    }
    if (price) price.textContent = variantOption.dataset.price;
    if (comparePrice) {
      comparePrice.textContent = variantOption.dataset.comparePrice;
      comparePrice.hidden = !variantOption.dataset.comparePrice;
    }
    if (saving) {
      saving.textContent = variantOption.dataset.saving
        ? saving.dataset.label.replace('{amount}', variantOption.dataset.saving)
        : '';
      saving.hidden = !variantOption.dataset.saving;
    }
    if (sku) {
      sku.textContent = variantOption.dataset.sku || '';
      const skuRow = form.querySelector('[data-variant-sku-row]');
      if (skuRow) skuRow.hidden = !variantOption.dataset.sku;
    }
    if (variantOption.dataset.mediaId) {
      activateProductMedia(section, variantOption.dataset.mediaId);
    }

    const url = new URL(window.location.href);
    url.searchParams.set('variant', variant.id);
    window.history.replaceState({}, '', url);
  };

  optionGroups.forEach((group) => {
    group.addEventListener('change', updateVariant);
  });

  const quantityInput = form.querySelector('[data-quantity]');
  const setQuantity = (quantity) => {
    if (quantityInput) quantityInput.value = String(Math.max(1, Number(quantity) || 1));
  };
  const minusButton = form.querySelector('[data-quantity-minus]');
  const plusButton = form.querySelector('[data-quantity-plus]');
  if (minusButton) minusButton.addEventListener('click', () => setQuantity(Number(quantityInput.value) - 1));
  if (plusButton) plusButton.addEventListener('click', () => setQuantity(Number(quantityInput.value) + 1));

  section.querySelectorAll('.product-gallery__thumb[data-media-id]').forEach((button) => {
    button.addEventListener('click', () => activateProductMedia(section, button.dataset.mediaId));
  });
});

function activateProductMedia(section, mediaId) {
  section.querySelectorAll('[data-product-media]').forEach((media) => {
    media.hidden = media.dataset.productMedia !== String(mediaId);
  });
  section.querySelectorAll('.product-gallery__thumb').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.mediaId === String(mediaId)));
  });
}

function drawerElement() {
  return document.querySelector('[data-cart-drawer]');
}

function showCartDrawer() {
  const drawer = drawerElement();
  if (drawer && !drawer.open) drawer.showModal();
}

function setCartStatus(message) {
  const status = drawerElement()?.querySelector('[data-cart-status]');
  if (status) status.textContent = message || themeStrings.cartUpdateError;
}

function getShopifyError(responseText, status) {
  let payload;
  try {
    payload = JSON.parse(responseText);
  } catch {
    throw new Error(themeStrings.responseError);
  }
  if (!payload || typeof payload !== 'object') {
    throw new Error(themeStrings.invalidResponse);
  }
  if (!responseText || status < 200 || status >= 300) {
    throw new Error(payload.description || payload.message || themeStrings.cartUpdateError);
  }
  return payload;
}

async function fetchShopifyJson(url, options) {
  const response = await fetch(url, options);
  const responseText = await response.text();
  const payload = getShopifyError(responseText, response.status);
  if (!response.ok) {
    throw new Error(payload.description || payload.message || themeStrings.cartUpdateError);
  }
  return payload;
}

async function refreshCartDrawer(openAfterRefresh) {
  const rootUrl = document.body.dataset.rootUrl || '/';
  const sectionUrl = new URL(rootUrl, window.location.origin);
  sectionUrl.searchParams.set('sections', 'cart-drawer');
  const response = await fetch(sectionUrl, { headers: { Accept: 'application/json' } });
  const sections = await fetchShopifyJsonResponse(response);
  const html = sections['cart-drawer'];
  if (!html) throw new Error(themeStrings.cartSectionError);

  const parsed = new DOMParser().parseFromString(html, 'text/html');
  const refreshedDrawer = parsed.querySelector('[data-cart-drawer]');
  const currentDrawer = drawerElement();
  if (!refreshedDrawer || !currentDrawer) {
    throw new Error(themeStrings.cartDrawerError);
  }
  const activeElement = document.activeElement;
  const activeItemKey = activeElement && activeElement.dataset ? activeElement.dataset.itemKey : null;
  const wasQuantityInput = activeElement && activeElement.hasAttribute('data-cart-quantity');
  currentDrawer.replaceWith(refreshedDrawer);
  if (openAfterRefresh) {
    refreshedDrawer.showModal();
    if (wasQuantityInput && activeItemKey) {
      const replacementInput = Array.from(refreshedDrawer.querySelectorAll('[data-cart-quantity]'))
        .find((input) => input.dataset.itemKey === activeItemKey);
      if (replacementInput) replacementInput.focus();
    }
  }
}

async function fetchShopifyJsonResponse(response) {
  const responseText = await response.text();
  return getShopifyError(responseText, response.status);
}

async function updateCartCount() {
  const cartUrl = document.body.dataset.cartUrl;
  if (!cartUrl) throw new Error(themeStrings.cartEndpointError);
  const cart = await fetchShopifyJson(`${cartUrl}.js`, { headers: { Accept: 'application/json' } });
  document.querySelectorAll('[data-cart-count]').forEach((count) => {
    count.textContent = String(cart.item_count);
  });
}

async function changeCartItem(key, quantity) {
  const changeUrl = document.body.dataset.cartChangeUrl;
  if (!changeUrl) throw new Error(themeStrings.cartEndpointError);
  await fetchShopifyJson(changeUrl, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ id: key, quantity })
  });
  await refreshCartDrawer(true);
  await updateCartCount();
  setCartStatus(themeStrings.cartUpdated);
}

document.addEventListener('click', async (event) => {
  const openButton = event.target.closest('[data-cart-open]');
  if (openButton && drawerElement()) {
    event.preventDefault();
    showCartDrawer();
    return;
  }

  const closeButton = event.target.closest('[data-cart-close]');
  if (closeButton) {
    drawerElement()?.close();
    return;
  }

  const removeButton = event.target.closest('[data-cart-remove]');
  if (removeButton) {
    removeButton.disabled = true;
    try {
      await changeCartItem(removeButton.dataset.itemKey, 0);
    } catch (error) {
      removeButton.disabled = false;
      setCartStatus(error instanceof TypeError ? themeStrings.cartUpdateError : error.message);
    }
  }
});

document.addEventListener('click', (event) => {
  const drawer = drawerElement();
  if (drawer && event.target === drawer) drawer.close();
});

document.addEventListener('change', async (event) => {
  const filterControl = event.target.closest('[data-filter-auto-submit]');
  if (filterControl) {
    const filterForm = filterControl.closest('[data-collection-filters]');
    if (filterForm) filterForm.requestSubmit();
    return;
  }

  const quantityInput = event.target.closest('[data-cart-quantity]');
  if (!quantityInput) return;

  const quantity = Math.max(0, Number.parseInt(quantityInput.value, 10) || 0);
  quantityInput.disabled = true;
  try {
    await changeCartItem(quantityInput.dataset.itemKey, quantity);
  } catch (error) {
    quantityInput.disabled = false;
    setCartStatus(error instanceof TypeError ? themeStrings.cartUpdateError : error.message);
  }
});

document.addEventListener('submit', async (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) return;
  const isQuickAdd = form.hasAttribute('data-quick-add-form');
  const isProductForm = form.hasAttribute('data-product-form');
  if (!isQuickAdd && !isProductForm) return;
  if (isProductForm && event.submitter && event.submitter.name !== 'add') return;

  const addButton = form.querySelector('[data-add-to-cart]');
  if (!isQuickAdd && !event.submitter) return;
  event.preventDefault();
  if (addButton) {
    addButton.disabled = true;
    addButton.setAttribute('aria-busy', 'true');
  }

  try {
    const response = await fetchShopifyJson(document.body.dataset.cartAddUrl, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form)
    });
    if (!response || !response.id) throw new Error(themeStrings.itemNotConfirmed);
    await refreshCartDrawer(true);
    await updateCartCount();
    setCartStatus(themeStrings.cartAdded);
  } catch (error) {
    setCartStatus(error instanceof TypeError ? themeStrings.cartAddError : error.message);
    showCartDrawer();
  } finally {
    if (addButton) {
      const selectedOption = form.querySelector('[data-variant-select] option:checked');
      addButton.disabled = isProductForm
        ? !selectedOption || selectedOption.dataset.available !== 'true'
        : false;
      addButton.removeAttribute('aria-busy');
    }
  }
});

document.querySelectorAll('[data-product-recommendations]').forEach((section) => {
  const loadRecommendations = async () => {
    const response = await fetch(section.dataset.url, { headers: { Accept: 'text/html' } });
    if (!response.ok) throw new Error(`Recommendations request failed (${response.status}).`);
    const html = await response.text();
    const parsed = new DOMParser().parseFromString(html, 'text/html');
    const grid = parsed.querySelector('[data-recommendations-grid]');
    if (grid) {
      const localGrid = section.querySelector('[data-recommendations-grid]');
      const heading = parsed.querySelector('.section__heading');
      if (localGrid) {
        localGrid.replaceWith(grid);
      } else {
        section.insertAdjacentElement('afterbegin', grid);
      }
      if (heading && !section.querySelector('.section__heading')) {
        section.insertAdjacentElement('afterbegin', heading);
      }
    } else {
      section.remove();
    }
  };

  const startLoading = () => {
    loadRecommendations().catch((error) => {
      const status = section.querySelector('[data-recommendations-status]');
      if (status) {
        status.textContent = `${themeStrings.recommendationsError || 'Product recommendations could not be loaded.'} ${error.message}`;
        status.hidden = false;
      } else {
        console.error(error);
      }
    });
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        startLoading();
      }
    }, { rootMargin: '0px 0px 200px 0px' });
    observer.observe(section);
  } else {
    startLoading();
  }
});
