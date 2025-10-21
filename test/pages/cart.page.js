import { checkTextOfElementByTextAndElement, clickElementByElement, waitForVisibilityOfElement } from '../helpers/actions'
import Page from './page'

class CartPage extends Page {
    get itemDescription() {
        return $('//div[@class="cart-form__description cart-form__description_primary cart-form__description_base-alter cart-form__description_condensed-extra"]')
    }

    get offerList() {
        return $('//div[@class="cart-form__offers-list"]')
    }

    get removeItemButton() {
        return $('//a[@class="button-style button-style_auxiliary button-style_small cart-form__button cart-form__button_remove"]')
    }

    async checkVisibilityOfOfferList() {
        await waitForVisibilityOfElement(this.offerList)
    }

    async checkTextOfItemDescription(text) {
        await checkTextOfElementByTextAndElement(this.itemDescription, text)
    }

    async navigateAndClickToRemoveItemButton() {
        await this.removeItemButton.moveTo()
        await clickElementByElement(this.removeItemButton)
    }
} export default new CartPage()