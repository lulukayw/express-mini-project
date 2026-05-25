import axios from 'axios';
import { useEffect } from "react";
import PostDisplay from "./components/PostDisplay";
import PostForm from "./components/PostForm";
import { useState } from "react";

function Home() {
    const [posts, setPosts] = useState([]);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function getPosts() {
            try {
                const response = await axios('http://localhost:5000/posts');
                setPosts(response.data);
            } catch (err) {
                console.error(err);
                setError('Could not load posts');
            } finally {
                setIsLoading(false);
            }
        }

        getPosts();
    }, []);

    async function createPost(user, content) {
        try {
            const response = await axios.post('http://localhost:5000/posts', { user: user, content: content });
            setPosts((currentPosts) => [...currentPosts, response.data]);
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || 'Could not create post.');
        }
    }

    async function editPost(id, content) {
        try {
            const response = await axios.patch(`http://localhost:5000/posts/${id}/content`, { content });
            setPosts((currentPosts) =>
                currentPosts.map((post) => post.id === id ? response.data : post)
            );
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || 'Could not edit post.');
        }
    }

    async function deletePost(id) {
        if (!window.confirm("Are you sure you want to delete this post?")) return;
        try {
            await axios.delete(`http://localhost:5000/posts/${id}`);

            setPosts((currentPosts) =>
                currentPosts.filter((post) => post.id !== id)
            );
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || 'Could not delete post.');
        }
    }


    return (
        <>
            <PostForm
                handleCreatePost={createPost}
            />
            <PostDisplay
                posts={posts}
                handleEdit={editPost}
                handleDelete={deletePost}
            />
        </>
    )
}

export default Home;