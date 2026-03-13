import React, { useState, useEffect } from 'react';
import axios from 'axios';

const FakePostList = () => {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userIdFilter, setUserIdFilter] = useState('');
  const [userIds, setUserIds] = useState([]);

  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('https://dummyjson.com/posts');
      const allPosts = response.data.posts;
      setPosts(allPosts);
      
      const uniqueUserIds = [...new Set(allPosts.map(post => post.userId))].sort((a,b) => a - b);
      setUserIds(uniqueUserIds);
      
      if (userIdFilter) {
        setFilteredPosts(allPosts.filter(post => post.userId.toString() === userIdFilter));
      } else {
        setFilteredPosts(allPosts);
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleFilterChange = (e) => {
    const selectedUserId = e.target.value;
    setUserIdFilter(selectedUserId);
    
    if (selectedUserId === '') {
      setFilteredPosts(posts);
    } else {
      setFilteredPosts(posts.filter(post => post.userId.toString() === selectedUserId));
    }
  };

  return (
    <div className="component-container">
      <h2>Fake API Posts</h2>
      
      <div className="controls">
        <button onClick={fetchPosts} className="btn primary-btn">
          Refresh Posts
        </button>
        
        <div className="filter-group">
          <label htmlFor="userFilter">Filter by userId: </label>
          <select 
            id="userFilter" 
            value={userIdFilter} 
            onChange={handleFilterChange}
            className="filter-select"
          >
            <option value="">All Users</option>
            {userIds.map(id => (
              <option key={id} value={id}>User {id}</option>
            ))}
          </select>
        </div>
      </div>

      {loading && <p className="status-message">Loading posts...</p>}
      {error && <p className="status-message error">Error: {error}</p>}
      
      {!loading && !error && (
        <div className="posts-container">
          {filteredPosts.length === 0 ? (
            <p className="no-data">No posts found.</p>
          ) : (
            filteredPosts.map(post => (
              <div key={post.id} className="post-card">
                <h3>{post.title}</h3>
                <p>{post.body}</p>
                <small>User ID: {post.userId}</small>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default FakePostList;
