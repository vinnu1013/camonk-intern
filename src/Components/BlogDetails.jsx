import React, { useEffect, useState } from "react";
import { getBlogById } from "../services/api";

const date = "{blog.date}"

const BlogDetails = ({ blogId }) => {
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    if (!blogId) return;

    getBlogById(blogId).then(setBlog);
  }, [blogId]);

  if (!blog) {
    return <p>Select a blog to view details</p>;
  }

  return (
    <div>
      <h1>{blog.title}</h1>

      <img
        src={blog.coverImage}
        alt={blog.title}
        style={{
            borderRadius:"10px",
          width: "100%",
          maxHeight: "300px",
          objectFit: "cover",
          marginBottom: "16px"
        }}
      />

      <table className="table">
        <tr>
            <td style={{border:"1px solid gray", padding:"10px", margin:"10px", borderRadius:"5px"}}>Category: {blog.category.join(", ")}</td>
            <td style={{border:"1px solid gray", padding:"10px", margin:"10px", borderRadius:"5px"}}>Read time: 5 Mins</td>
            <td style={{border:"1px solid gray", padding:"10px", margin:"10px", borderRadius:"5px"}}>Date: {blog.date} </td>
        </tr>
      </table>


      <p style={{ whiteSpace: "pre-line" }}>
        {blog.content}
      </p>
    </div>
  );
};

export default BlogDetails;
