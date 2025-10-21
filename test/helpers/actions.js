const DEFAULT_TIMEOUT = 10000

async function waitForVisibilityOfElement(element, timeout = DEFAULT_TIMEOUT) {
    try {
        await element.waitForDisplayed({ timeout: timeout })
    } catch (error) {
        throw new Error(`Element does not visible: ${error}`)
    }
}

async function clickElementByElement(element, timeout = DEFAULT_TIMEOUT) {
    try {
        await element.waitForDisplayed({ timeout: timeout })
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

async function waitForAbsenceOfElement(element, timeout = DEFAULT_TIMEOUT) {
    try {
        await element.waitForDisplayed({ timeout: timeout, reverse: true })
    } catch (error) {
        throw new Error(`Element is visible:${error}`)
    }
}

async function switchToFrame(frame, timeout = DEFAULT_TIMEOUT) {
    try {
        await frame.waitForDisplayed({ timeout: timeout })
        await browser.switchFrame(frame)
    } catch (err) {
        throw new Error(`Could not switch to frame (${frame}): ${err}`)
    }
}

async function checkTextOfElementByTextAndElement(element, text, timeout = DEFAULT_TIMEOUT) {
    try {
        await element.waitForDisplayed({ timeout: timeout })
        const elementText = (await element.getText()).trim()
        if (!elementText.includes(text)) {
            throw new Error(`Text mismatch. Expected to include "${text}", actual: "${elementText}"`)
        }
    } catch (error) {
        throw new Error(`Could not verify text of element: ${error}`)
    }
}

export {
    clickElementByElement,
    waitForVisibilityOfElement,
    setValueByElementAndValue,
    waitForAbsenceOfElement,
    switchToFrame,
    checkTextOfElementByTextAndElement
}
