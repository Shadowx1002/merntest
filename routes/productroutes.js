import express from 'express';
import { getProducts, saveProducts ,deleteProducts} from '../controllers/productController.js';

const productRouter=express.Router();

productRouter.get('/',getProducts);
productRouter.post('/',saveProducts);
productRouter.delete('/:productID',deleteProducts);

export default productRouter;