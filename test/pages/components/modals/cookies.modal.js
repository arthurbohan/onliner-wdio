import { clickElementByElement, waitForAbsenceOfElement } from '../../../helpers/actions'

export default class CookiesModal {
    get cookiesSubmitButton() {
        return $('//a[@id="submit-button"]')
    }

    async clickSubmitCookiesButton() {
        await clickElementByElement(this.cookiesSubmitButton)
    }

    async waitForAbsenceOfCookiesButton() {
        await waitForAbsenceOfElement(this.cookiesSubmitButton)
    }
}