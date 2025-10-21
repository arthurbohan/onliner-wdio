import { Given, When, Then } from '@wdio/cucumber-framework'
import mainPage from '../../pages/main.page'
import itemPage from '../../pages/item.page'
import cartPage from '../../pages/cart.page'
import { urls } from '../../data/urls'

Given('I open the main page and accept cookies', async () => {
    await mainPage.open(urls.mainPageUrl)
    await mainPage.checkPageUrlAndTitle(urls.mainPageUrl, 'Onlíner')
    await mainPage.cookiesModal.clickSubmitCookiesButton()
    await mainPage.cookiesModal.waitForAbsenceOfCookiesButton()
})

When('I search for {string}', async (text) => {
    await mainPage.header.setValueToSearchFiled(text)
})

When('I select first item from search result', async () => {
    await mainPage.searchModal.clickItemByTextInIframe()
})

When('I verify item page and click buy button', async () => {
    await itemPage.checkPageUrlAndTitle(urls.itemPageUrl, 'iPhone')
    await itemPage.clickToBuyButton()
})

Then('the cart modal should appear', async () => {
    await itemPage.cartModal.checkVisibilityOfModal()
})

When('I go to cart', async () => {
    await itemPage.cartModal.clickGoToCartButton()
})

Then('the cart should contain offer list', async () => {
    await cartPage.checkPageUrlAndTitle(urls.cartPageUrl, 'Корзина заказов')
    await cartPage.checkVisibilityOfOfferList()
})

When('I remove the item', async () => {
    await cartPage.navigateAndClickToRemoveItemButton()
})

Then('I should see the text about deletion', async () => {
    await cartPage.checkTextOfItemDescription('Вы удалили')
})