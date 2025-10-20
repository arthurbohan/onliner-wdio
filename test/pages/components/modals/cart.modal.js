import { clickElementByElement, waitForVisibilityOfElement } from '../../../helpers/actions'

export default class CartModal {
    getItemByText(text) {
        return $(`//*[contains(text(),\'${text}\')]`)
    }

    get goToCartButton() {
        return $('//a[@class="button-style button-style_another button-style_base-alter product-recommended__button"]')
    }

    async clickGoToCartButton() {
        await clickElementByElement(this.goToCartButton)
    }

    async checkVisibilityOfItemByText(text) {
        await waitForVisibilityOfElement(this.getItemByText(text))
    }
}