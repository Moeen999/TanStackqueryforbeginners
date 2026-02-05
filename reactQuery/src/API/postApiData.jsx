import axios from "axios";
const baseURL = "https://jsonplaceholder.typicode.com";
const api = axios.create({
  baseURL,
});

export const FetchData = async (updatedPages) => {
  try {
    const res = await api.get(`/posts?start=${updatedPages}&_limit=3`);
    console.log(res);
    return res.status === 200 ? res.data : [];
  } catch (error) {
    console.log(error.message);
    return [];
  }
};

export const IndiviualPost = async (id) => {
  try {
    const response = await api.get(`/posts/${id}`);
    return response.status === 200 ? response.data : [];
  } catch (error) {
    return <h1>{error.message}</h1>;
    //  console.log(error.message)
  }
};

// delet post using mutation hook

export const deletePost = async (id) => {
  try {
    const res = await api.delete(`/posts/${id}`);
    return res.status === 200 ? res.data : [];
  } catch (error) {
    console.log(error.message);
  }
};

//  update post using mutation hook
export const updatePost = async (id) => {
  //  update post logic here
  try {
    const res = await api.patch(`/posts/${id}`, {
      title: "I have been updated",
    });
    return res.status === 200 ? res.data : [];
  } catch (error) {
    console.log(error.message);
  }
};

// API for infinite scrolling
export const FetchUsers = async ({ pageParam = 1 }) => {
  try {
    const res = await axios.get(
      `https://api.github.com/users?per_page=10&page=${pageParam}`
    );
    return res.data;
  } catch (error) {
    console.log(error);
  }
};
