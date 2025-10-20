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

When('I click Buy', async () => {
    await itemPage.clickToBuyButton()
})

Then('the cart modal should contain {string}', async (text) => {
    await itemPage.cartModal.checkVisibilityOfItemByText(text)
})

When('I go to cart', async () => {
    await itemPage.cartModal.clickGoToCartButton()
})

Then('the cart should contain {string}', async (text) => {
    await cartPage.checkVisibilityOfItemByText(text)
})

When('I remove the item', async () => {
    await cartPage.clickToRemoveItemButton('Remove item button')
})

Then('I should see a {string} button', async (text) => {
    await cartPage.checkVisibilityOfLinkByText(text)
})