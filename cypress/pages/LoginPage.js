class LoginPage {
  username = '#user-name';
  password = '#password';
  loginBtn = '#login-button';
  errorMsg = '[data-test="error"]';

  visit() {
    cy.visit('/');
  }

  login(user, pass) {
    cy.get(this.username).clear().type(user);
    cy.get(this.password).clear().type(pass);
    cy.get(this.loginBtn).click();
  }

  verifyError(msg) {
    cy.get(this.errorMsg).should('contain', msg);
  }
}

export default new LoginPage();
