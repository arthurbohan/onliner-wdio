import { clickElementByElement } from '../helpers/actions'
import CartModal from './components/modals/cart.modal'
import Page from './page'

class ItemPage extends Page {
    constructor() {
        super()
        this.cartModal = new CartModal()
    }

    get buyButton() {
        return $('//a[@class="button-style product-aside__button product-aside__button_narrow-alter product-aside__button_cart button-style_big-alter button-style_expletive"]')
    }

    get goToCartButton() {
        return $('//a[@class="button-style button-style_another button-style_base-alter product-recommended__button"]')
    }

    async clickToBuyButton() {
        await clickElementByElement(this.buyButton)
    }

    async clickToGoToCartButton() {
        await clickElementByElement(this.goToCartButton)
    }
} export default new ItemPage()