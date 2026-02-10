import express from 'express'
import { Article } from '../models/article.model.js'
import { createArticle, getArticles } from '../controllers/article.controllers.js'

const router = express.Router();

router.get('/', getArticles);
router.post('/', createArticle);

export default router;