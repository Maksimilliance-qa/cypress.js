describe('Покупка аватара в покемонах', function () {

   it('Покупка аватара', function () {
        cy.visit('https://pokemonbattle.ru/login'); // зашли на сайт
        cy.get('#k_email').type('USER_LOGIN'); // нашли поле логин и ввели верный логин  
        cy.get('#k_password').type('USER_PASSWORD'); // нашли поле пароль и ввели верный пароль
        cy.get('.MuiButton-root').click(); // нажали на кнопку войти
        cy.get('.header_card_trainer').click(); // нашли кнопку тренера и перешли на страницу тренера
        cy.get('[data-qa="shop"]').click(); // нашли кнопку смена аватара и нажали на нее
        cy.get('.available > button').first().click(); // найти первого доступного аватара и нажать кнопку купить
        cy.get('.payment_form_card_form > :nth-child(2) > .style_1_base_input').type('8282 8282 8282 8280');// найти поле номер и ввести номер карты
        cy.get(':nth-child(1) > .style_1_base_input').type('10/26'); // найти поле срок и ввести (10/26)
        cy.get('.payment_form_card_form_inputs > :nth-child(2) > .style_1_base_input').type('125'); // найти поле код и ввести 125
        cy.get('.payment_form_card_form_input_last > .style_1_base_input').type('CARDHOLDER_NAME'); // найти поле имя и ввести CARDHOLDER_NAME
        cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click(); // найти кнопку оплатить и нажать кнопку оплатить
        cy.get('.style_1_base_input').type('56456'); // найти поле "код из пуша или СМС" и ввести 56456
        cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click(); // найти кнопку оплатить и нажать кнопку оплатить
        cy.get('.payment_status_top').contains('Покупка прошла успешно'); // проверить что видим нужный текст "Покупка прошла успешно"
        cy.get('.style_1_base_link_blue').click() // найти кнопку "вернуться в магазин" и нажать ее
       })
   })
