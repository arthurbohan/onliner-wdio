import { setValueByElementAndValue } from '../../helpers/actions'

export default class Header {
    get searchField() {
        return $('//input[@class="fast-search__input ym-record-keys"]s')
    }

    async setValueToSearchFiled(value) {
        await setValueByElementAndValue(this.searchField, value)
    }
}