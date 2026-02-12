import ProductPage from '../pages/ProductPage';
import HomePage from '../pages/HomePage';

describe('Product Tests', () => {

  beforeEach(() => {
    cy.login('standard_user', 'secret_sauce');
    HomePage.verifyHome();
  });

  it('Verify products loaded', () => {
    ProductPage.verifyProductsLoaded();
  });

  it('Add product to cart', () => {
    ProductPage.addFirstProduct();
    ProductPage.goToCart();
    cy.url().should('include', 'cart.html');
  });

});
