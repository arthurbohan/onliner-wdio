const DEFAULT_TIMEOUT = 10000

async function clickElementByElement(element, timeout = DEFAULT_TIMEOUT) {
    try {
        await element.waitForClickable({ timeout: timeout })
        await element.click()
    } catch (error) {
        throw new Error(`Could not click on selector: ${error}`)
    }
}

async function setValueByElementAndValue(element, value, timeout = DEFAULT_TIMEOUT) {
    try {
        await element.waitForDisplayed({ timeout: timeout })
        await element.setValue(value)
    } catch (error) {
        throw new Error(`Could not type value (${value}) into element: ${error}`)
    }
}

async function waitForVisibilityOfElement(element, timeout = DEFAULT_TIMEOUT) {
    try {
        await element.waitForDisplayed({ timeout: timeout })
    } catch (error) {
        throw new Error(`Element does not visible:${error}`)
    }
}

export {
    clickElementByElement,
    setValueByElementAndValue,
    waitForVisibilityOfElement
}
