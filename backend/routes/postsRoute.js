const express = require('express');
const { fetchAllPosts, fetchPostById, updatePostContent, createPost, deletePost } = require('../db/postsDb.js');

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const posts = await fetchAllPosts();

        res.status(200).json(posts);
    } catch (error) {
        console.error('Error getting posts:', error);
        res.status(500).json({ message: 'Error getting posts' });
    }
});

router.post('/', async (req, res) => {
    const { user, content } = req.body;

    if (!user?.trim() || !content?.trim()) {
        return res.status(400).json({ message: 'All fields must be filled in.' });
    }

    try {
        const post = await createPost(user, content);

        if (!post) {
            return res.status(404).json({ message: 'Error creating post' });
        }
        res.status(201).json(post);
    } catch (error) {
        console.error('Error creating post:', error);
        res.status(500).json({
            message: 'Error creating posts',
            error: error.message,
            code: error.code
        });
    }
});


router.get('/:id', async (req, res) => {
    try {
        const post = await fetchPostById(req.params.id);

        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        res.status(200).json(post);
    } catch (error) {
        console.error('Error getting post:', error);
        res.status(500).json({ message: 'Error getting post' });
    }
});

router.patch('/:id/content', async (req, res) => {
    const { content } = req.body;

    if (content === '') {
        return res.status(400).json({ message: 'The post cannot be empty' });
    }

    try {
        const updatedPost = await updatePostContent(req.params.id, content);

        if (!updatedPost) {
            return res.status(404).json({ message: 'Post not found' });
        }

        res.status(200).json(updatedPost);
    } catch (error) {
        console.error('Error updating content:', error);
        res.status(500).json({
            message: 'Error updating content',
            error: error.message,
            code: error.code,
        });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const deleted = await deletePost(req.params.id);

        if (!deleted) {
            return res.status(404).json({ message: 'Post not found' });
        }

        res.status(200).json({ message: 'Post deleted successfully' });
    } catch (error) {
        console.error('Error deleting content:', error);
        res.status(500).json({
            message: 'Error deleting content',
            error: error.message,
            code: error.code,
        });
    }
});

module.exports = router;