import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axiosClient from '../api/axiosClient';
import '../styles/AddExpense.css';

const AddExpense = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preselectedGroupId = searchParams.get('groupId');

  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    groupId: preselectedGroupId || '',
    paidBy: user?.id || '',
    participants: ''
  });
  const [groups, setGroups] = useState([]);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);
  const [groupsLoading, setGroupsLoading] = useState(true);

  useEffect(() => {
    fetchGroups();
  }, []);

  useEffect(() => {
    if (user?.id && !formData.paidBy) {
      setFormData(prev => ({ ...prev, paidBy: user.id }));
    }
  }, [user]);

  const fetchGroups = async () => {
    try {
      const response = await axiosClient.get('/groups');
      setGroups(response.data || []);
    } catch (err) {
      // Demo groups
      setGroups([
        { id: 1, groupName: 'Roommates' },
        { id: 2, groupName: 'Trip to Paris' },
        { id: 3, groupName: 'Office Lunch' }
      ]);
    } finally {
      setGroupsLoading(false);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    
    if (!formData.amount) {
      newErrors.amount = 'Amount is required';
    } else if (isNaN(parseFloat(formData.amount)) || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Please enter a valid positive amount';
    }
    
    if (!formData.date) {
      newErrors.date = 'Date is required';
    }
    
    if (!formData.groupId) {
      newErrors.groupId = 'Please select a group';
    }
    
    if (!formData.paidBy) {
      newErrors.paidBy = 'Please specify who paid';
    } else if (isNaN(parseInt(formData.paidBy))) {
      newErrors.paidBy = 'Please enter a valid user ID';
    }
    
    if (!formData.participants.trim()) {
      newErrors.participants = 'Please add at least one participant';
    } else {
      const ids = formData.participants.split(',').map(id => id.trim());
      const invalidIds = ids.filter(id => isNaN(parseInt(id)) || parseInt(id) <= 0);
      if (invalidIds.length > 0) {
        newErrors.participants = 'Please enter valid participant IDs';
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
    
    const participantIds = formData.participants
      .split(',')
      .map(id => parseInt(id.trim()))
      .filter(id => !isNaN(id) && id > 0);
    
    try {
      await axiosClient.post('/expenses/add', {
        description: formData.description.trim(),
        amount: parseFloat(formData.amount),
        paidBy: parseInt(formData.paidBy),
        date: formData.date,
        participants: participantIds,
        group: { id: parseInt(formData.groupId) }
      });
      
      if (formData.groupId) {
        navigate(`/groups/${formData.groupId}`);
      } else {
        navigate('/dashboard');
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to add expense. Please try again.';
      setApiError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-expense-page">
      <div className="add-expense-container">
        <header className="page-header">
          <Link to="/dashboard" className="back-link">← Back to Dashboard</Link>
          <h1>Add New Expense</h1>
          <p>Record a new expense to split with your group</p>
        </header>

        <form onSubmit={handleSubmit} className="add-expense-form">
          {apiError && (
            <div className="error-alert">
              {apiError}
            </div>
          )}
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="description">Description</label>
              <input
                type="text"
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="e.g., Dinner at restaurant"
                className={errors.description ? 'input-error' : ''}
              />
              {errors.description && <span className="field-error">{errors.description}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="amount">Amount ($)</label>
              <input
                type="number"
                id="amount"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="0.00"
                step="0.01"
                min="0"
                className={errors.amount ? 'input-error' : ''}
              />
              {errors.amount && <span className="field-error">{errors.amount}</span>}
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="date">Date</label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className={errors.date ? 'input-error' : ''}
              />
              {errors.date && <span className="field-error">{errors.date}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="groupId">Group</label>
              <select
                id="groupId"
                name="groupId"
                value={formData.groupId}
                onChange={handleChange}
                className={errors.groupId ? 'input-error' : ''}
                disabled={groupsLoading}
              >
                <option value="">Select a group</option>
                {groups.map(group => (
                  <option key={group.id} value={group.id}>
                    {group.groupName || group.name}
                  </option>
                ))}
              </select>
              {errors.groupId && <span className="field-error">{errors.groupId}</span>}
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="paidBy">Paid By (User ID)</label>
              <input
                type="number"
                id="paidBy"
                name="paidBy"
                value={formData.paidBy}
                onChange={handleChange}
                placeholder="User ID who paid"
                min="1"
                className={errors.paidBy ? 'input-error' : ''}
              />
              <span className="field-hint">Your ID: {user?.id || 'N/A'}</span>
              {errors.paidBy && <span className="field-error">{errors.paidBy}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="participants">Participants (User IDs)</label>
              <input
                type="text"
                id="participants"
                name="participants"
                value={formData.participants}
                onChange={handleChange}
                placeholder="e.g., 1, 2, 3"
                className={errors.participants ? 'input-error' : ''}
              />
              <span className="field-hint">Comma-separated user IDs</span>
              {errors.participants && <span className="field-error">{errors.participants}</span>}
            </div>
          </div>
          
          <div className="form-actions">
            <Link to="/dashboard" className="btn-secondary">Cancel</Link>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Adding...' : 'Add Expense'}
            </button>
          </div>
        </form>

        <div className="help-section">
          <h3>💡 Tips</h3>
          <ul>
            <li>The expense will be split equally among all participants</li>
            <li>Include yourself in participants if you're part of the split</li>
            <li>Double-check the amount before submitting</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AddExpense;
