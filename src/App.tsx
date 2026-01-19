import { useState } from 'react'
import { useEffect} from "react";
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import Blog from './Components/Blog.tsx';
import Banner from './Components/Banner.tsx';
import BlogList from './Components/BlogList.jsx';
import BlogDetails from "./Components/BlogDetails";
import ca_monk from "../assets/ca_monk.png"


const logo = "../assets/ca_monk.png";

function App() {
  const [selectedBlogId, setSelectedBlogId] = useState("1"); // default first blog

  return (
    <div className='Navv'>
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
  <a className="navbar-brand">CA Monk</a>
  <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
    <span className="navbar-toggler-icon"></span>
  </button>
  <div className="collapse navbar-collapse" id="navbarNav">
    <ul className="navbar-nav">
      <li className="nav-item active nav-link">
        Home
      </li>
      <li className="nav-item nav-link">
        Blogs
      </li>
      <li className="nav-item nav-link">
        About us
      </li>
      
    </ul>
  </div>
</nav>

<div style={{margin:"40px", marginBottom:"80px",marginTop:"70px"}}>
  <h1 >CA Monk Blog</h1>
  <p style={{padding:"20px"}}>Stay updated with the latest trends in finance, accounting, and career growth </p>
</div>

    <div style={{ display: "flex", height: "100vh" }}>
           
      {/* LEFT SIDE - BLOG LIST */}
      <div
        style={{
          width: "30%",
          borderRight: "1px solid #ddd",
          overflowY: "auto",
          padding: "10px",
        }}
      >
        <h2>Blogs</h2>
        <BlogList onSelectBlog={setSelectedBlogId} />
      </div>

      {/* RIGHT SIDE - BLOG DETAILS */}
      <div
        style={{
          width: "70%",
          overflowY: "auto",
          padding: "24px"
        }}
      >
        <BlogDetails blogId={selectedBlogId} />
      </div>

    </div>
    </div>
  );
}

export default App
