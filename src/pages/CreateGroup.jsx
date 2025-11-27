import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import '../styles/CreateGroup.css';

const CreateGroup = () => {
  const [formData, setFormData] = useState({
    groupName: '',
    memberIds: ''
  });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.groupName.trim()) {
      newErrors.groupName = 'Group name is required';
    } else if (formData.groupName.trim().length < 2) {
      newErrors.groupName = 'Group name must be at least 2 characters';
    }
    
    if (!formData.memberIds.trim()) {
      newErrors.memberIds = 'Please add at least one member ID';
    } else {
      // Validate that all entries are numbers
      const ids = formData.memberIds.split(',').map(id => id.trim());
      const invalidIds = ids.filter(id => isNaN(parseInt(id)) || parseInt(id) <= 0);
      if (invalidIds.length > 0) {
        newErrors.memberIds = 'Please enter valid member IDs (positive numbers separated by commas)';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    setApiError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);
    setApiError('');
    
    // Parse member IDs from comma-separated string
    const memberIds = formData.memberIds
      .split(',')
      .map(id => parseInt(id.trim()))
      .filter(id => !isNaN(id) && id > 0);
    
    try {
      await axiosClient.post('/groups/create', {
        groupName: formData.groupName.trim(),
        members: memberIds
      });
      
      navigate('/groups');
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to create group. Please try again.';
      setApiError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-group-page">
      <div className="create-group-container">
        <header className="page-header">
          <Link to="/groups" className="back-link">← Back to Groups</Link>
          <h1>Create New Group</h1>
          <p>Set up a group to split expenses with others</p>
        </header>

        <form onSubmit={handleSubmit} className="create-group-form">
          {apiError && (
            <div className="error-alert">
              {apiError}
            </div>
          )}
          
          <div className="form-group">
            <label htmlFor="groupName">Group Name</label>
            <input
              type="text"
              id="groupName"
              name="groupName"
              value={formData.groupName}
              onChange={handleChange}
              placeholder="e.g., Roommates, Trip to Paris"
              className={errors.groupName ? 'input-error' : ''}
            />
            {errors.groupName && <span className="field-error">{errors.groupName}</span>}
          </div>
          
          <div className="form-group">
            <label htmlFor="memberIds">Member IDs</label>
            <input
              type="text"
              id="memberIds"
              name="memberIds"
              value={formData.memberIds}
              onChange={handleChange}
              placeholder="Enter user IDs separated by commas (e.g., 1, 2, 3)"
              className={errors.memberIds ? 'input-error' : ''}
            />
            <span className="field-hint">Enter the user IDs of members to add to this group</span>
            {errors.memberIds && <span className="field-error">{errors.memberIds}</span>}
          </div>
          
          <div className="form-actions">
            <Link to="/groups" className="btn-secondary">Cancel</Link>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Creating...' : 'Create Group'}
            </button>
          </div>
        </form>

        <div className="help-section">
          <h3>💡 Tips</h3>
          <ul>
            <li>Choose a descriptive name that helps identify the group's purpose</li>
            <li>You can add more members later after creating the group</li>
            <li>Member IDs are the unique identifiers for registered users</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CreateGroup;
