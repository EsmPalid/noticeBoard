import ArticleMD from "../models/articleModel.js";

export { provideArticleService };

const orderByList = ["id", "views", "likes"];
const orderByOptionList = ["ASC", "DESC"];

const provideArticleService = async ({
    page,
    category,
    writer,
    views,
    likes,
    orderBy,
    orderByOption,
}) => {
    const filters = {
        category: category,
        writer: writer,
        views: views,
        likes: likes,
    };
    let whereBy = "";
    const whereParams = [];

    for (const [key, value] of Object.entries(filters)) {
        if (value) {
            if (key === "views" || key === "likes") {
                whereBy += `AND ${key}>=? `;
            } else if (key === "writer") {
                whereBy += `AND ${key} LIKE ?`;

                whereParams.push(`%${filters[key]}%`);
                continue;
            } else {
                whereBy += `AND ${key}=? `;
            }

            whereParams.push(filters[key]);
        }
    }

    if (isNaN(page)) {
        page = 1;
    }

    if (!orderByList.includes(orderBy)) {
        orderBy = "id";
    }
    if (!orderByOptionList.includes(orderByOption)) {
        orderByOption = "DESC";
    }

    const result = await ArticleMD.getArticle({
        page,
        whereBy,
        whereParams,
        orderBy,
        orderByOption,
    });

    return result;
};
