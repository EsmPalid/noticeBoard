import { provideArticleService } from "../services/articleService.js";

const numberTyp = ["page", "views", "likes"];

export { provideArticles };

const provideArticles = async (req, res, next) => {
    try {
        const urlObj = new URL(req.url, `http://${req.headers.host}`);
        const searchParams = {};

        for (const [key, value] of urlObj.searchParams) {
            if (numberTyp.includes(key)) {
                searchParams[key] = Number(value);
            } else {
                searchParams[key] = value;
            }
        }

        const result = await provideArticleService(searchParams);

        res.json(result);
    } catch (err) {
        next(err);
    }
};
