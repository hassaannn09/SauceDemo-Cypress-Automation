class ProductPage {
  productList = '.inventory_item';
  addToCartBtn = '.btn_inventory';
  cartIcon = '.shopping_cart_link';

  verifyProductsLoaded() {
    cy.get(this.productList).should('have.length.greaterThan', 0);
  }

  addFirstProduct() {
    cy.get(this.addToCartBtn).first().click();
  }

  goToCart() {
    cy.get(this.cartIcon).click();
  }
}

export default new ProductPage();
