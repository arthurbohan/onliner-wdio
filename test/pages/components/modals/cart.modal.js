import { clickElementByElement, waitForVisibilityOfElement } from '../../../helpers/actions'

export default class CartModal {
    get goToCartButton() {
        return $('//a[@class="button-style button-style_another button-style_base-alter product-recommended__button"]')
    }

    get modalContainer() {
        return $('//div[@class="product-recommended__sidebar-overflow"]')
    }

    async clickGoToCartButton() {
        await clickElementByElement(this.goToCartButton)
    }

    async checkVisibilityOfModal() {
        await waitForVisibilityOfElement(this.modalContainer)
    }
}