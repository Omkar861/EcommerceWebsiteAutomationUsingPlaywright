class CartPage{
    constructor(page){
        this.page =page;
    }

    async Increquantiygetvalue(){
        await this.page.locator('.itemComponents-base-quantity').click()
const quantity = await this.page.locator('.dialogs-base-qtyList')
await quantity.getByText('3', {extact: true}).click();
await this.page.getByRole('button', { name: 'DONE' }).click();
const getValu = await this.page.locator('.itemContainer-base-price');
const finalval = await getValu.locator('.itemComponents-base-price.itemComponents-base-bold').innerText();
return finalval;
    }

    async removeitem(){
        await this.page.locator('.itemContainer-base-closeIcon').click();
        const removes = await this.page.locator('.inlinebuttonV2-base-actions');
        await removes.getByText('REMOVE', { exact: true }).nth(1).click();
    }
    async checkproduct(){
        return await (this.page.locator('.itemContainer-base-item')).isVisible();
    }

    async valueareSame(val1 , val2){
        if(val1 === val2){
            return true;            
        }else{
            return false;
        }
    }
}

export default CartPage;