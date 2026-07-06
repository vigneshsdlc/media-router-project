import { useState, useEffect } from "react";
import About from "./About";
import Footer from "./Footer";
import Header from "./Header";
import Home from "./Home";
import Missing from "./Missing";
import Nav from "./Nav";
import NewPost from "./NewPost";
import Post from "./Post";
import PostPage from "./PostPage";
import { format } from "date-fns";
import { Route, Routes } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import api from "./api/posts"
import EditPost from "./EditPost";


function App() {
  const [posts, setPosts] = useState([])
  const [search, setSearch] = useState('')
  const [searchresults, setSearchResults] = useState([]);

  const [postTitle, setPostTitle] = useState('');
  const [postBody, setPostBody] = useState('')

  const [editTitle, setEditTitle] = useState('')
  const [editBody, setEditBody] = useState('')

  const navigate = useNavigate();

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await api.get('/posts');
        setPosts(response.data)
      }
      catch (err) {
        console.log(err.message)
      }
    }

    fetchPosts()
  }, [])

  useEffect(() => {
    const filteredResults = posts.filter(post => (post.title.toLowerCase().includes(search.toLowerCase())) || (post.body.toLowerCase().includes(search.toLowerCase())));

    setSearchResults(filteredResults.reverse())

  }, [search, posts])

  const handleSubmit = async (e) => {
    e.preventDefault();
    const id = posts.length ? String(Number(posts[posts.length - 1].id) + 1) : id;
    const datetime = format(new Date(), 'MMMM dd, yyyy pp');
    const newPost = { id, title: postTitle, datetime, body: postBody };

    try {
      const response = await api.post('/posts', newPost);
      const allPosts = [...posts, response.data];
      setPosts(allPosts);
      setPostTitle('');
      setPostBody('');
      navigate('/');
    }
    catch (err) {
      console.log(err.message);
    }

  }

  const handleEdit = async (id) => {
    // console.log(`Edit process will start soon... ${id}`);
    const datetime = format(new Date(), 'MMMM dd, yyyy pp');
    const updatedPost = { id, title: editTitle, datetime, body: editBody };

    try {
      const response = await api.put(`/posts/${id}`, updatedPost)
      setPosts(posts.map(post => post.id === id ? { ...response.data } : post));
      setEditTitle('');
      setEditBody('');
      navigate('/');
    }
    catch (err) {
      console.log(`Error : ${err.message}`);
    }
  }

  const handleDelete = async (id) => {
    console.log('Post is going to delete soon', id);
    try {
      await api.delete(`/posts/${id}`);
      const postsList = posts.filter(post => post.id !== id);
      setPosts(postsList);
      navigate('/');
    }
    catch (err) {
      console.log(err.message);
    }
  }

  return (
    <div className="App">
      <Header title="Insta Media" />
      <Nav search={search}
        setSearch={setSearch} />

      <Routes>
        <Route path="/" element={<Home posts={searchresults}
          setPosts={setPosts} />}></Route>

        <Route path="post">
          <Route index element={<NewPost postTitle={postTitle}
            setPostTitle={setPostTitle}
            postBody={postBody}
            setPostBody={setPostBody}
            handleSubmit={handleSubmit} />}></Route>
          <Route path=":id" element={<PostPage posts={posts} handleDelete={handleDelete} />}></Route>
        </Route>

        <Route path="Edit/:id" element={<EditPost posts={posts}
          handleEdit={handleEdit}
          editTitle={editTitle}
          setEditTitle={setEditTitle}
          editBody={editBody}
          setEditBody={setEditBody} />}></Route>

        <Route path="/about" element={<About />}></Route>
        <Route path="*" element={<Missing />}></Route>
      </Routes>



      {/* <PostPage /> */}

      {/* <Footer /> */}
    </div>
  );
}

export default App;
