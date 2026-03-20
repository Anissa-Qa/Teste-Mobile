import swipePage from '../pageobjects/swipe.page.js'

describe('Funcionalidade: Swipe', () => {

    beforeEach(async () => {
        await swipePage.abrir()
    })

    it('Deve realizar swipe para esquerda', async () => {
        await swipePage.swipeParaEsquerda()
        await driver.pause(1000)
    })

    it('Deve realizar swipe para direita', async () => {
        await swipePage.swipeParaDireita()
        await driver.pause(1000)
    })

})