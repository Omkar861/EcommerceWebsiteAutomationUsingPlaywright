import ProductPage from '../Pages/ProductPage'
import data from '../config/URLS.json'
class HomePage{

    constructor(page){
        this.page = page
        
    }

    async OpenUrl(){
        await this.page.goto(data.Base_Url);
    }

    async gotoWomenTopSection(){
        await this.page.getByRole('link', { name: 'Women' }).first().hover();
        await this.page.getByRole('link', { name: 'Tops', exact: true }).click();
        return new ProductPage(this.page)
    }
}

export default HomePage;