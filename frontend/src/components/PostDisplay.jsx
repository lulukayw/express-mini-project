import { useState } from "react";

export default function PostDisplay({ posts, handleEdit }) {
    const [editingId, setEditingId] = useState(null);
    const [content, setContent] = useState('');

    function startEdit(post) {
        setEditingId(post.id);
        setContent(post.content);
    }

    function saveEdit(post) {
        handleEdit(post.id, content);
        setEditingId(null);
    }

    return (
        <>
            {posts.map(post => (
                <div className="post" key={post.id}>
                    <h2>{post.user}</h2>

                    {editingId === post.id ? (
                        <>
                            <input
                                type="text"
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                            />
                            <button onClick={() => saveEdit(post)}>Save</button>
                        </>
                    ) : (
                        <>
                            <p>{post.content}</p>
                            <button onClick={() => startEdit(post)}>
                                Edit Post
                            </button>
                        </>
                    )}
                </div>
            ))}
        </>
    );
}