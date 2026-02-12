class HomePage {
  title = '.title';
  menuBtn = '#react-burger-menu-btn';
  logoutBtn = '#logout_sidebar_link';

  verifyHome() {
    cy.get(this.title).should('contain', 'Products');
  }

  logout() {
    cy.get(this.menuBtn).click();
    cy.get(this.logoutBtn).click();
  }
}

export default new HomePage();
