import LoginPage from '../pages/LoginPage';
import HomePage from '../pages/HomePage';

describe('Login Tests', () => {

  it('Login with valid user', () => {
    LoginPage.visit();
    LoginPage.login('standard_user', 'secret_sauce');
    HomePage.verifyHome();
  });

  it('Login with invalid credentials', () => {
    LoginPage.visit();
    LoginPage.login('wrong_user', 'wrong_pass');
    LoginPage.verifyError('Username and password do not match');
  });

});
