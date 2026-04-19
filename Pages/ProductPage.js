import ItemPage from '../Pages/ItemPage'

class ProductPage{
    
    constructor(page){
        this.page =page;
        this.firstproduct= this.page.locator(`//ul/li[1]/a`);
    }

    async SortProduct(){
        await this.page.getByText('Sort by :').click();
    await this.page.getByText('Price: Low to High').click();
      await this.page.waitForTimeout(3000)
    }

    async getProductVal(){
     //this.firstproduct= await this.page.locator(`//ul/li[1]/a`);
     //firsprdimg = await firstproduct.locator('.product-imageSliderContainer')
     const valoffirstprd =  await this.firstproduct.locator('.product-price').innerText()
     return valoffirstprd;
    }

    async gotoProductPage(){
        const newpromise =   this.page.context().waitForEvent('page')
        const firsprdimg = await this.firstproduct.locator('.product-imageSliderContainer')
        await firsprdimg.click();
        const NewPage = await newpromise;
        await NewPage.waitForLoadState();
        return new ItemPage(NewPage)
    }

    async checkvalueBigorNot(val1 , val2){
        if(val1>val2){
       return true;
     }else{
        return false
     }
    }
}

export default ProductPage;