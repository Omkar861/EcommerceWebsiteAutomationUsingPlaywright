import CartPage from'../Pages/CartPage'
class ItemPage{
    constructor(page){
        this.page = page
    }

    async Additem(){
        await this.page.getByText('S', { exact: true }).click()
    await this.page.getByText('ADD TO BAG', { exact: true }).click();

    }

    async gotoCartPG(){
        await this.page.getByText('GO TO BAG', {extact: true}).waitFor({state: 'visible'})
await this.page.getByText('GO TO BAG', {extact: true}).click();
await this.page.waitForLoadState();
 return new CartPage(this.page)

    }
}

export default ItemPage;