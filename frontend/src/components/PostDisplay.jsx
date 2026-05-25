export default function PostDisplay({ posts }) {
    return (
        <>
            {posts.map(post => (
                <div className="post">
                    <h2>{post.user}</h2>
                    <p>{post.content}</p>
                </div>
            ))}
        </>
    )
}