import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import ExpenseCard from '../components/ExpenseCard';
import '../styles/GroupDetails.css';

const GroupDetails = () => {
  const { id } = useParams();
  const [group, setGroup] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchGroupDetails();
  }, [id]);

  const fetchGroupDetails = async () => {
    setLoading(true);
    setError('');
    
    try {
      // Fetch group details
      try {
        const groupResponse = await axiosClient.get(`/groups/${id}`);
        setGroup(groupResponse.data);
      } catch (err) {
        // Demo group data
        setGroup({
          id: parseInt(id),
          groupName: id === '1' ? 'Roommates' : 'Trip to Paris',
          members: [
            { id: 1, name: 'You' },
            { id: 2, name: 'Alex' },
            { id: 3, name: 'Jordan' }
          ]
        });
      }

      // Fetch expenses for this group
      try {
        const expensesResponse = await axiosClient.get(`/expenses/group/${id}`);
        setExpenses(expensesResponse.data || []);
      } catch (err) {
        // Demo expenses
        setExpenses([
          { id: 1, description: 'Groceries', amount: 45.50, date: '2025-01-15', paidBy: 1, paidByName: 'You' },
          { id: 2, description: 'Electric Bill', amount: 120.00, date: '2025-01-10', paidBy: 2, paidByName: 'Alex' },
          { id: 3, description: 'Internet', amount: 60.00, date: '2025-01-05', paidBy: 3, paidByName: 'Jordan' },
          { id: 4, description: 'Water Bill', amount: 35.25, date: '2025-01-01', paidBy: 1, paidByName: 'You' }
        ]);
      }
    } catch (err) {
      setError('Failed to load group details');
    } finally {
      setLoading(false);
    }
  };

  const calculateTotal = () => {
    return expenses.reduce((sum, exp) => sum + (exp.amount || 0), 0);
  };

  if (loading) {
    return (
      <div className="group-details-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading group details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="group-details-page">
        <div className="error-container">
          <p>{error}</p>
          <Link to="/groups" className="btn-primary">Back to Groups</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="group-details-page">
      <div className="group-details-container">
        <header className="page-header">
          <Link to="/groups" className="back-link">← Back to Groups</Link>
          <div className="group-title">
            <span className="group-icon">👥</span>
            <div>
              <h1>{group?.groupName || 'Group'}</h1>
              <p>{group?.members?.length || 0} members</p>
            </div>
          </div>
        </header>

        <div className="group-stats">
          <div className="stat-item">
            <span className="stat-label">Total Expenses</span>
            <span className="stat-value">${calculateTotal().toFixed(2)}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Per Person</span>
            <span className="stat-value">
              ${(calculateTotal() / (group?.members?.length || 1)).toFixed(2)}
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Expenses Count</span>
            <span className="stat-value">{expenses.length}</span>
          </div>
        </div>

        <section className="group-section">
          <div className="section-header">
            <h2>Members</h2>
          </div>
          <div className="members-list">
            {(group?.members || []).map((member, index) => (
              <div key={member.id || index} className="member-item">
                <div className="member-avatar">
                  {(member.name || `User ${member}`).charAt(0).toUpperCase()}
                </div>
                <span className="member-name">{member.name || `User #${member}`}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="group-section">
          <div className="section-header">
            <h2>Expenses</h2>
            <Link to={`/expenses/add?groupId=${id}`} className="btn-link">+ Add Expense</Link>
          </div>
          {expenses.length > 0 ? (
            <div className="expenses-list">
              {expenses.map(expense => (
                <ExpenseCard key={expense.id} expense={expense} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span className="empty-icon">🧾</span>
              <p>No expenses in this group yet</p>
              <Link to={`/expenses/add?groupId=${id}`} className="btn-primary">
                Add First Expense
              </Link>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default GroupDetails;
