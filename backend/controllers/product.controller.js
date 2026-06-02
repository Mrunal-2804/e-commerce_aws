import Product from "../models/product.model.js";

/* ---------------- GET ALL PRODUCTS ---------------- */
export const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find({}).lean();

        return res.json({
            success: true,
            count: products.length,
            products,
        });
    } catch (error) {
        console.log("getAllProducts error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch products",
        });
    }
};

/* ---------------- FEATURED PRODUCTS ---------------- */
export const getFeaturedProducts = async (req, res) => {
    try {
        const products = await Product.find({ isFeatured: true }).lean();

        return res.json({
            success: true,
            products,
        });
    } catch (error) {
        console.log("getFeaturedProducts error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
};

/* ---------------- CREATE PRODUCT ---------------- */
export const createProduct = async (req, res) => {
    try {
        const { name, description, price, image, images = [], category } = req.body;

        const product = await Product.create({
            name,
            description,
            price,
            image: image || "",
            images,
            category,
        });

        return res.status(201).json({
            success: true,
            product,
        });
    } catch (error) {
        console.log("createProduct error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to create product",
        });
    }
};

/* ---------------- DELETE PRODUCT ---------------- */
export const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        await Product.findByIdAndDelete(req.params.id);

        return res.json({
            success: true,
            message: "Product deleted",
        });
    } catch (error) {
        console.log("deleteProduct error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to delete product",
        });
    }
};

/* ---------------- RECOMMENDED PRODUCTS ---------------- */
export const getRecommendedProducts = async (req, res) => {
    try {
        const products = await Product.aggregate([
            { $sample: { size: 4 } },
            {
                $project: {
                    name: 1,
                    description: 1,
                    image: 1,
                    price: 1,
                },
            },
        ]);

        return res.json({
            success: true,
            products,
        });
    } catch (error) {
        console.log("getRecommendedProducts error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
};

/* ---------------- CATEGORY PRODUCTS ---------------- */
export const getProductsByCategory = async (req, res) => {
    try {
        const { category } = req.params;

        const products = await Product.find({
            category: new RegExp(`^${category}$`, "i"),
        }).lean();

        return res.json({
            success: true,
            products,
        });
    } catch (error) {
        console.log("getProductsByCategory error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
};

/* ---------------- TOGGLE FEATURED ---------------- */
export const toggleFeaturedProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        product.isFeatured = !product.isFeatured;
        await product.save();

        return res.json({
            success: true,
            product,
        });
    } catch (error) {
        console.log("toggleFeaturedProduct error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
};
