import React, { useEffect, useState } from "react";
import { getAllBlogs } from "../services/api";

const BlogList = ({ onSelectBlog }) => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    getAllBlogs().then(setBlogs);
  }, []);

  return (
    <div>
      {blogs.map((blog) => (
        <div
          key={blog.id}
          onClick={() => onSelectBlog(blog.id)}
          style={{
            padding: "12px",
            marginBottom: "12px",
            border: "1px solid #ccc",
            cursor: "pointer",
            borderRadius: "6px"
          }}
        >
          <h4 style={{ margin: "0 0 6px 0" }}>{blog.title}</h4>
          <small>{blog.category.join(", ")}</small>
        </div>
      ))}
    </div>
  );
};

export default BlogList;
