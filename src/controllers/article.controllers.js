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
        const { title } = req.query;
        
        const filter = {};
        if (title) {
            filter.title = { $regex: title, $options: 'i' };
        }
        
        const articles = await Article.find(filter);
        res.status(200).json(articles);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const modifyArticle = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, author, content, tags, isPublished } = req.body;

        const article = await Article.findByIdAndUpdate(
            id,
            { title, author, content, tags, isPublished },
            { new: true, runValidators: true }
        );

        if (!article) {
            return res.status(404).json({ message: "Article not found" });
        }

        res.status(200).json(article);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteArticle = async (req, res) => {
    try {
        const { id } = req.params;

        const article = await Article.findByIdAndDelete(id);

        if (!article) {
            return res.status(404).json({ message: "Article not found" });
        }

        res.status(200).json({ message: "Article deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export { createArticle, getArticles, modifyArticle, deleteArticle };
