import ProductPage from '../pages/ProductPage';
import CartPage from '../pages/CartPage';
import HomePage from '../pages/HomePage';

describe('Cart Tests', () => {

  beforeEach(() => {
    cy.login('standard_user', 'secret_sauce');
    HomePage.verifyHome();
    ProductPage.addFirstProduct();
    ProductPage.goToCart();
  });

  it('Verify cart item exists', () => {
    CartPage.verifyCartNotEmpty();
  });

});
