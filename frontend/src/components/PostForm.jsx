import { useState } from "react";

export default function PostForm({ handleCreatePost }) {
    const [user, setUser] = useState('');
    const [content, setContent] = useState('');

    return (
        <p>
            Create New Post:
            <input
                type="text"
                placeholder="Username"
                value={user}
                onChange={(e) => setUser(e.target.value)}
            />
            <input
                type="text"
                placeholder="What's on your mind?"
                value={content}
                onChange={(e) => setContent(e.target.value)}
            />
            <button onClick={() => handleCreatePost(user, content)}>
                Submit
            </button>
        </p>
    );
}