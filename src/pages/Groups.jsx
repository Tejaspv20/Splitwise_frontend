import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import GroupCard from '../components/GroupCard';
import '../styles/Groups.css';

const Groups = () => {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchGroups();
  }, []);

  const fetchGroups = async () => {
    setLoading(true);
    try {
      const response = await axiosClient.get('/groups');
      setGroups(response.data || []);
    } catch (err) {
      // Use demo data if backend not connected
      console.log('Using demo data - backend may not be connected');
      setGroups([
        { id: 1, groupName: 'Roommates', members: [1, 2, 3] },
        { id: 2, groupName: 'Trip to Paris', members: [1, 4] },
        { id: 3, groupName: 'Office Lunch', members: [1, 2, 3, 4, 5] },
        { id: 4, groupName: 'Birthday Party', members: [1, 6, 7] }
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="groups-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading groups...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="groups-page">
      <div className="groups-container">
        <header className="groups-header">
          <div className="header-content">
            <h1>Your Groups</h1>
            <p>Manage your expense groups</p>
          </div>
          <Link to="/groups/create" className="btn-primary">
            <span>+</span> Create Group
          </Link>
        </header>

        {error && <div className="error-alert">{error}</div>}

        {groups.length > 0 ? (
          <div className="groups-grid">
            {groups.map(group => (
              <GroupCard key={group.id} group={group} />
            ))}
          </div>
        ) : (
          <div className="empty-state-large">
            <div className="empty-illustration">👥</div>
            <h2>No Groups Yet</h2>
            <p>Create a group to start splitting expenses with friends, family, or colleagues.</p>
            <Link to="/groups/create" className="btn-primary">Create Your First Group</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Groups;
