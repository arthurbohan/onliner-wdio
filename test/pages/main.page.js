import Header from './components/header'
import CookiesModal from './components/modals/cookies.modal'
import SearchModal from './components/modals/search.modal'
import Page from './page'

class MainPage extends Page {
    constructor() {
        super()
        this.header = new Header()
        this.searchModal = new SearchModal()
        this.cookiesModal = new CookiesModal()
    }
} export default new MainPage()