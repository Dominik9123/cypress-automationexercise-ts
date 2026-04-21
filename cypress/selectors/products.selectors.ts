export const productsSelectors = {
  productsMenuLink: 'a[href="/products"]',
  productsContainer: '.features_items',
  allProductsTitle: '.features_items .title.text-center',

  searchInput: '#search_product',
  searchButton: '#submit_search',
  searchedProductsTitle: '.features_items .title.text-center',
  productNames: '.productinfo p',

  productCards: '.features_items .col-sm-4',
  viewProductLinks: 'a[href^="/product_details/"]',
  addToCartButtons: 'a[data-product-id].add-to-cart',

  productDetailsContainer: '.product-details',
  productInformation: '.product-information',
  quantityInput: '#quantity',
  addToCartButton: 'button.cart',

  cartModal: '.modal-content',
  continueShoppingButton: '.modal-content .btn-success',
  viewCartLinkInModal: 'a[href="/view_cart"]',
}