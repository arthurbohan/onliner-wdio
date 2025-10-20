import { clickElementByElement, waitForVisibilityOfElement } from '../helpers/actions'
import Page from './page'

class CartPage extends Page {
    getLinkElementByText() {
        return $(`//*[contains(text(),\'${text}\')]`)
    }

    getItemByText(text) {
        return $(`//*[contains(text(),\'${text}\')]`)
    }

    get removeItemButton() {
        return $('//a[@class="button-style button-style_auxiliary button-style_small cart-form__button cart-form__button_remove"]')
    }

    async checkVisibilityOfItemByText(text) {
        await waitForVisibilityOfElement(this.getItemByText(text))
    }

    async checkVisibilityOfLinkByText(text) {
        await waitForVisibilityOfElement(this.getLinkElementByText(text))
    }

    async clickToRemoveItemButton() {
        await clickElementByElement(this.removeItemButton)
    }
} export default new CartPage()