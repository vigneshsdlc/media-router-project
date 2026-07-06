import React from 'react';
import { Link, useParams } from 'react-router-dom';

const PostPage = ({ posts, handleDelete }) => {
  const { id } = useParams();

  const post = posts.find(post => post.id.toString() === id)
  return (
    <>
      {post ? <div className="singlePostCard">
        <h2 className="singlePostTitle">{post.title}</h2>
        <p className="singlePostDate">{post.datetime}</p>
        <p className="singlePostBody">{post.body}</p>
        <Link to={`/edit/${post.id}`}>
          <button
            className='editbutton'>
            Edit Post
          </button>
        </Link>
        <button
          className="deleteBtn"
          onClick={() => handleDelete(post.id)}
        >
          Delete Post
        </button>
      </div> : <div className="postNotFound">
        <h2>Post Not Found</h2>
        <p>Well, that's disappointing.</p>
        <Link className="backHomeLink" to="/">
          Visit Our Home Page
        </Link>
      </div>}</>
  )
}

export default PostPage;
