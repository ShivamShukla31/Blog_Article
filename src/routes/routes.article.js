import express from 'express'
import { Article } from '../models/article.model.js'
import { createArticle, getArticles, modifyArticle, deleteArticle } from '../controllers/article.controllers.js'

const router = express.Router();

router.get('/', getArticles);
router.post('/', createArticle);
router.put('/:id', modifyArticle);
router.delete('/:id', deleteArticle);

export default router;