class SwipePage {

    // SELETORES
   
    get menuSwipe() { return $('~Swipe') }

    // METODOS
    
    async abrir() {
        await this.menuSwipe.click()
    }

    async swipeParaEsquerda() {
        const { width, height } = await driver.getWindowSize()

        const startX = width * 0.8
        const endX = width * 0.2
        const y = height * 0.5

        await driver.performActions([{
            type: 'pointer',
            id: 'finger1',
            parameters: { pointerType: 'touch' },
            actions: [
                { type: 'pointerMove', duration: 0, x: startX, y: y },
                { type: 'pointerDown', button: 0 },
                { type: 'pause', duration: 100 },
                { type: 'pointerMove', duration: 500, x: endX, y: y },
                { type: 'pointerUp', button: 0 }
            ]
        }])

        await driver.releaseActions()
    }

    async swipeParaDireita() {
        const { width, height } = await driver.getWindowSize()

        const startX = width * 0.2
        const endX = width * 0.8
        const y = height * 0.5

        await driver.performActions([{
            type: 'pointer',
            id: 'finger1',
            parameters: { pointerType: 'touch' },
            actions: [
                { type: 'pointerMove', duration: 0, x: startX, y: y },
                { type: 'pointerDown', button: 0 },
                { type: 'pause', duration: 100 },
                { type: 'pointerMove', duration: 500, x: endX, y: y },
                { type: 'pointerUp', button: 0 }
            ]
        }])

        await driver.releaseActions()
    }
}

export default new SwipePage()