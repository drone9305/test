




import { Router } from 'express';
import {getAllArticles,updateArticle,createArticle,deleteArticle,getArticleById} from '../controllers/article';

const router = Router();

router.get('/', getAllArticles);
router.get('/:id', getArticleById);
router.post('/', createArticle);
router.put('/:id', updateArticle);
router.delete('/:id', deleteArticle);


export default router;