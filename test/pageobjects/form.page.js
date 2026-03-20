class FormPage {

    // SELETORES

    get menuForm() { return $("~Forms") }
    get campoTexto() { return $("~text-input") }
    get labelResultado() { return $("~input-text-result") }
    get dropdown() { return $('-android uiautomator:new UiSelector().resourceId("text_input")') }

    // METODOS

    async abrirMenuForm() {
        await this.menuForm.click()
    }

    async preencherTexto(texto) {
        await this.campoTexto.addValue(texto)
    }

    async validarTexto() {
        return await this.labelResultado.getText()
    }

    async selecionarOpcao(textoEsperado) {
        await this.dropdown.click()

        const opcao = await $(`-android uiautomator:new UiSelector().text("${textoEsperado}")`)
        await opcao.click()
    }

    async validarOpcao(textoEsperado) {
        const elemento = await $(`-android uiautomator:new UiSelector().text("${textoEsperado}")`)
        await elemento.waitForDisplayed()
        return await elemento.getText()
    }
}

export default new FormPage()