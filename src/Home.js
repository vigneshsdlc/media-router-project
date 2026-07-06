import React from 'react'
import Feed from './Feed'

const Home = ({ posts, setPosts }) => {
    return (
        <div>
            {posts.length ? (<Feed posts={posts}
                setPosts={setPosts} />) : (<p style={{ marginTop: "2rem" }}>
                    No posts to display.
                </p>)}
        </div>
    )
}

export default Home