describe('Проверка авторизации', function () {

   it('Верный логин и пароль', function () {
        cy.visit('https://login.qa.studio/'); // зашли на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); // проверяю цвет кнопки "восст. пароль"

        cy.get('#mail').type('german@dolnikov.ru'); // нашли поле логин и ввели верный логин 
        cy.get('#pass').type('qa_one_love1'); // нашли поле пароль и ввели верный пароль
        cy.get('#loginButton').click(); // нажали на кнопку войти

        cy.get('#messageHeader').contains('Авторизация прошла успешно'); // проверяю, что после авт. вижу нужный текст
        cy.get('#messageHeader').should('be.visible'); // проверяю, что текст есть и виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // проверяю, что крестик есть и виден пользователю
      })

      it('Верный логин и НЕверный пароль', function () {
        cy.visit('https://login.qa.studio/'); // зашли на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); // проверяю цвет кнопки "восст. пароль"

        cy.get('#mail').type('german@dolnikov.ru'); // нашли поле логин и ввели верный логин 
        cy.get('#pass').type('qa_one_love'); // нашли поле пароль и ввели НЕверный пароль
        cy.get('#loginButton').click(); // нажали на кнопку войти

        cy.get('#messageHeader').contains('Такого логина или пароля нет'); // проверяю, что после авт. вижу нужный текст
        cy.get('#messageHeader').should('be.visible'); // проверяю, что текст есть и виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // проверяю, что крестик есть и виден пользователю
      })

         it('Проверка, что в логине есть @', function () {
        cy.visit('https://login.qa.studio/'); // зашли на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); // проверяю цвет кнопки "восст. пароль"

        cy.get('#mail').type('germandolnikov.ru'); // нашли поле логин и ввели логин без @
        cy.get('#pass').type('qa_one_love1'); // нашли поле пароль и ввели верный пароль
        cy.get('#loginButton').click(); // нажали на кнопку войти

        cy.get('#messageHeader').contains('Нужно исправить проблему валидации'); // проверяю, что после авт. вижу нужный текст
        cy.get('#messageHeader').should('be.visible'); // проверяю, что текст есть и виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // проверяю, что крестик есть и виден пользователю
      })

           it('Проверка восстановления пароля', function () {
        cy.visit('https://login.qa.studio/'); // зашли на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); // проверяю цвет кнопки "восст. пароль"

        cy.get('#forgotEmailButton').click(); // нажали на кнопку "забыли пароль?"

        cy.get('#mailForgot').type('german@dolnikov.ru'); // нашел поле логин(почта) и ввел верный логин(почту)
        cy.get('#restoreEmailButton').click(); // нажали на кнопку "Отправить код"

        cy.get('#messageHeader').contains('Успешно отправили пароль на e-mail'); // проверяю на совпадение текст
        cy.get('#messageHeader').should('be.visible'); // проверяю, что текст есть и виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // проверяю, что крестик есть и виден пользователю
      })

   it('НЕверный логин и верный пароль', function () {
        cy.visit('https://login.qa.studio/'); // зашли на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); // проверяю цвет кнопки "восст. пароль"

        cy.get('#mail').type('max@ivanov.ru'); // нашли поле логин и ввели НЕверный логин 
        cy.get('#pass').type('qa_one_love1'); // нашли поле пароль и ввели верный пароль
        cy.get('#loginButton').click(); // нажали на кнопку войти

        cy.get('#messageHeader').contains('Такого логина или пароля нет'); // проверяю, что после авт. вижу нужный текст
        cy.get('#messageHeader').should('be.visible'); // проверяю, что текст есть и виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // проверяю, что крестик есть и виден пользователю
      })

   it('Строчные буквы в логине', function () {
        cy.visit('https://login.qa.studio/'); // зашли на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); // проверяю цвет кнопки "восст. пароль"

        cy.get('#mail').type('GerMan@Dolnikov.ru'); // нашли поле логин и ввели логин с разным регистром букв
        cy.get('#pass').type('qa_one_love1'); // нашли поле пароль и ввели верный пароль
        cy.get('#loginButton').click(); // нажали на кнопку войти

        cy.get('#messageHeader').contains('Авторизация прошла успешно'); // проверяю, что после авт. вижу нужный текст
        cy.get('#messageHeader').should('be.visible'); // проверяю, что текст есть и виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // проверяю, что крестик есть и виден пользователю
      })

})