import axios from 'axios';

// Use environment variable for API base URL, fallback to localhost for development
const API_BASE_URL = process.env.REACT_APP_API_URL 
  ? `${process.env.REACT_APP_API_URL}/api`
  : 'http://localhost:5000/api';

// Posts API
export const postsAPI = {
  getAllPosts: async () => {
    const response = await axios.get(`${API_BASE_URL}/posts`);
    return response.data;
  },

  getPostById: async (id) => {
    const response = await axios.get(`${API_BASE_URL}/posts/${id}`);
    return response.data;
  },

  createPost: async (postData) => {
    const token = localStorage.getItem('token');
    const response = await axios.post(`${API_BASE_URL}/posts`, postData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${token}`
      }
    });
    return response.data;
  },

  likePost: async (id) => {
    const token = localStorage.getItem('token');
    const response = await axios.post(`${API_BASE_URL}/posts/${id}/like`, {}, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    return response.data;
  }
};

// Comments API
export const commentsAPI = {
  getCommentsByPostId: async (postId) => {
    const response = await axios.get(`${API_BASE_URL}/comments/post/${postId}`);
    return response.data;
  },

  createComment: async (postId, content) => {
    const token = localStorage.getItem('token');
    const response = await axios.post(
      `${API_BASE_URL}/comments`,
      { postId, content },
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );
    return response.data;
  },

  updateComment: async (id, content) => {
    const token = localStorage.getItem('token');
    const response = await axios.put(
      `${API_BASE_URL}/comments/${id}`,
      { content },
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );
    return response.data;
  },

  deleteComment: async (id) => {
    const token = localStorage.getItem('token');
    const response = await axios.delete(`${API_BASE_URL}/comments/${id}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    return response.data;
  }
};
