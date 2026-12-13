import React, { useState, useEffect } from 'react'
import axios from 'axios'

const Feed = () => {
    const [posts, setPosts] = useState([])

    useEffect(() => {
        axios.get('http://localhost:3000/posts')
            .then((res) => {
                setPosts(res.data.posts)
            })
    }, [])

    const handleDelete = async (id) => {
        await axios.delete(`http://localhost:3000/post/${id}`)
            .then(res => {
                console.log(res)
                setPosts(prevPosts => prevPosts.filter(post => post._id !== id))
            })
    }

    return (
        <section className='feed-section'>
            {
                posts.length > 0 ? (
                    <>
                        <a href="/create-post">Create Post</a>
                        {posts.map((post) => (

                            <div key={post._id} className='post-card'>
                                <img src={post.image} alt={post.caption} />
                                <div className='post-content'>
                                    <p>{post.caption}</p>
                                    <div><button type='submit' className='deltepost' onClick={() => { handleDelete(post._id) }}>Delete</button></div>
                                </div>
                            </div>
                        ))}
                    </>
                ) :
                    <div>
                        <h1 className='no-posts'>No posts available</h1>
                        <a href="/create-post">Create Post</a>
                    </div>
            }
        </section >
    )
}

export default Feed