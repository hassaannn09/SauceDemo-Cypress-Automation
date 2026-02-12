class CartPage {
  cartItem = '.cart_item';
  checkoutBtn = '#checkout';

  verifyCartNotEmpty() {
    cy.get(this.cartItem).should('exist');
  }

  clickCheckout() {
    cy.get(this.checkoutBtn).click();
  }
}

export default new CartPage();
