import LoginPage from '../pages/LoginPage';
import HomePage from '../pages/HomePage';

describe('All SauceDemo Users Testing', () => {

  const users = [
    'standard_user',
    'locked_out_user',
    'problem_user',
    'performance_glitch_user',
    'error_user',
    'visual_user'
  ];

  users.forEach(user => {
    it(`Login test for ${user}`, () => {
      LoginPage.visit();
      LoginPage.login(user, 'secret_sauce');

      if (user === 'locked_out_user') {
        LoginPage.verifyError('Sorry, this user has been locked out');
      } else {
        HomePage.verifyHome();
      }
    });
  });

});
