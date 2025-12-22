const prisma = require('../prismaClient');
const { getIo } = require('../socket');

const createPostSlug = (title) => {
    return title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');
};

const createPost = async (req, res) => {
    const { title, content, categoryId, tags, status } = req.body;
    const authorId = req.user.id;

    if (!title || !content) {
        return res.status(400).json({ message: 'Title and Content are required' });
    }

    let finalCategoryId = categoryId;
    // If categoryId is not provided (or is null), try to find by name from req.body.category
    if (!finalCategoryId && req.body.category) {
        const catName = req.body.category;
        // Seeded categories are Capitalized. Let's try matching.
        const cat = await prisma.category.findFirst({
            where: { name: { equals: catName, mode: 'insensitive' } }
        });
        if (cat) finalCategoryId = cat.id;
    }

    let slug = createPostSlug(title);
    // Simple check for uniqueness, in production might need suffix logic
    const existingSlug = await prisma.post.findUnique({ where: { slug } });
    if (existingSlug) {
        slug = `${slug}-${Date.now()}`;
    }

    try {
        const post = await prisma.post.create({
            data: {
                title,
                slug,
                content,
                authorId,
                categoryId: finalCategoryId,
                tags: tags || [],
                status: status || 'DRAFT',
            },
        });
        res.status(201).json(post);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

const getPosts = async (req, res) => {
    const { category, tag } = req.query;
    const where = { status: 'PUBLISHED' }; // Default public view

    if (category) {
        where.category = { name: category };
    }
    // Tag filtering implementation depends on array overlap, simple string match for now if simple
    // Prisma array filtering:
    if (tag) {
        where.tags = { has: tag };
    }

    try {
        const posts = await prisma.post.findMany({
            where,
            include: { author: { select: { name: true } }, category: true },
            orderBy: { createdAt: 'desc' },
        });
        res.json(posts);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

const getPostBySlug = async (req, res) => {
    const { slug } = req.params;
    try {
        // If user is writer/admin they might want to see drafts, but for public endpoint:
        // We can handle permission logic here or separate endpoints.
        // For now, let's assume public access to this route, so only PUBLISHED unless we check token.

        // We can conditionally check token if provided in header, but standard flow:
        // Public view: only PUBLISHED.

        const post = await prisma.post.findUnique({
            where: { slug },
            include: { author: { select: { name: true, id: true } }, category: true },
        });

        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        // View counting (simple increment)
        // In production, use more robust tracking to avoid refresh spam
        await prisma.post.update({
            where: { id: post.id },
            data: { views: { increment: 1 } },
        });

        try {
            getIo().emit('view_update', { slug, views: post.views + 1 });
        } catch (e) {
            console.error("Socket emit error:", e.message);
        }

        res.json(post);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Writer/Admin only
const updatePost = async (req, res) => {
    const { slug } = req.params;
    const { title, content, status, tags } = req.body;

    try {
        const post = await prisma.post.findUnique({ where: { slug } });
        if (!post) return res.status(404).json({ message: 'Post not found' });

        // Check ownership or Admin
        if (post.authorId !== req.user.id && req.user.role !== 'ADMIN') {
            return res.status(403).json({ message: 'Access denied' });
        }

        const updatedPost = await prisma.post.update({
            where: { id: post.id },
            data: {
                title,
                content,
                status,
                tags,
            },
        });
        res.json(updatedPost);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

const deletePost = async (req, res) => {
    const { slug } = req.params;
    try {
        const post = await prisma.post.findUnique({ where: { slug } });
        if (!post) return res.status(404).json({ message: 'Post not found' });

        if (post.authorId !== req.user.id && req.user.role !== 'ADMIN') {
            return res.status(403).json({ message: 'Access denied' });
        }

        await prisma.post.delete({ where: { id: post.id } });
        res.json({ message: 'Post deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// For Dashboard (My Posts)
const getMyPosts = async (req, res) => {
    try {
        const posts = await prisma.post.findMany({
            where: { authorId: req.user.id },
            include: { category: true },
            orderBy: { updatedAt: 'desc' },
        });
        res.json(posts);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = { createPost, getPosts, getPostBySlug, updatePost, deletePost, getMyPosts };
