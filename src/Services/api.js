const BASE_URL = "http://localhost:3001/blogs";

export const getAllBlogs = async () => {
  const response = await fetch(BASE_URL);
  return response.json();
};

export const getBlogById = async (id) => {
  const response = await fetch(`${BASE_URL}/${id}`);
  return response.json();
};
