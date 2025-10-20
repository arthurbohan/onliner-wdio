import { clickElementByElement, switchToFrame, waitForVisibilityOfElement } from '../../../helpers/actions'

export default class SearchModal {
    getItems() {
        return $$('//a[@class="product__title-link"]')
    }

    get searchFrame() {
        return $('//iframe[@class="modal-iframe"]')
    }

    async clickItemByTextInIframe() {
        await switchToFrame(this.searchFrame)
        const items = await this.getItems()
        await clickElementByElement(items[0])
        await browser.switchToParentFrame()
    }
}