import React, { useState } from 'react';
import LocalUserList from './LocalUserList';
import UserList from './UserList';
import FakePostList from './FakePostList';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('local');

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>API Integration Dashboard</h1>
        <nav className="tab-navigation">
          <button 
            className={`tab-btn ${activeTab === 'local' ? 'active' : ''}`}
            onClick={() => setActiveTab('local')}
          >
            Local Users
          </button>
          <button 
            className={`tab-btn ${activeTab === 'api' ? 'active' : ''}`}
            onClick={() => setActiveTab('api')}
          >
            Users API
          </button>
          <button 
            className={`tab-btn ${activeTab === 'fake' ? 'active' : ''}`}
            onClick={() => setActiveTab('fake')}
          >
            Fake API Posts
          </button>
        </nav>
      </header>
      
      <main className="dashboard-content">
        {activeTab === 'local' && <LocalUserList />}
        {activeTab === 'api' && <UserList />}
        {activeTab === 'fake' && <FakePostList />}
      </main>
    </div>
  );
};

export default Dashboard;
