export default class Page {
    async open(url) {
        await browser.url(url)
    }

    async checkPageUrlAndTitle(expectedUrl, expectedTitle) {
        await browser.waitUntil(async () => {
            const url = await browser.getUrl()
            const title = await browser.getTitle()
            return url.includes(expectedUrl) && title.includes(expectedTitle)
        })
    }
}