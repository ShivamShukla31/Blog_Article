import { Article } from '../models/article.model.js'

const createArticle = async (req, res) => {
    try {
        const { title, author, content, tags, isPublished } = req.body;

        if (!title || !author || !content) {
            return res.status(400).json({ message: "Missing the required field" });
        }

        const article = await Article.create({
            title,
            author,
            content,
            tags,
            isPublished
        });
        res.status(201).json(article);
    }

    catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getArticles = async (req, res) => {
    try {
        const articles = await Article.find();
        res.status(200).json(articles);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export { createArticle, getArticles };
