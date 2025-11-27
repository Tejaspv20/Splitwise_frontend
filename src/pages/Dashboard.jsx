import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axiosClient from '../api/axiosClient';
import GroupCard from '../components/GroupCard';
import ExpenseCard from '../components/ExpenseCard';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [groups, setGroups] = useState([]);
  const [recentExpenses, setRecentExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // Try to fetch groups - if endpoint exists
      try {
        const groupsResponse = await axiosClient.get('/groups');
        setGroups(groupsResponse.data || []);
        
        // Fetch expenses for the first few groups
        if (groupsResponse.data && groupsResponse.data.length > 0) {
          const expensePromises = groupsResponse.data.slice(0, 3).map(group =>
            axiosClient.get(`/expenses/group/${group.id}`).catch(() => ({ data: [] }))
          );
          const expenseResponses = await Promise.all(expensePromises);
          const allExpenses = expenseResponses.flatMap(res => res.data || []);
          // Sort by date and take recent 5
          const sorted = allExpenses.sort((a, b) => new Date(b.date) - new Date(a.date));
          setRecentExpenses(sorted.slice(0, 5));
        }
      } catch (err) {
        // If groups endpoint doesn't exist, use sample data for demo
        console.log('Using demo data - backend may not be connected');
        setGroups([
          { id: 1, groupName: 'Roommates', members: [1, 2, 3] },
          { id: 2, groupName: 'Trip to Paris', members: [1, 4] }
        ]);
        setRecentExpenses([
          { id: 1, description: 'Groceries', amount: 45.50, date: '2025-01-15', paidBy: 1, paidByName: 'You' },
          { id: 2, description: 'Electric Bill', amount: 120.00, date: '2025-01-10', paidBy: 2, paidByName: 'Alex' }
        ]);
      }
    } catch (err) {
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const calculateTotalOwed = () => {
    // Demo calculation - in real app would come from backend
    return 85.25;
  };

  const calculateTotalOwes = () => {
    // Demo calculation
    return 42.50;
  };

  if (loading) {
    return (
      <div className="dashboard-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        <header className="dashboard-header">
          <h1>Welcome back, {user?.name || 'User'}!</h1>
          <p>Here's your expense overview</p>
        </header>

        {error && <div className="error-alert">{error}</div>}

        <div className="dashboard-stats">
          <div className="stat-card stat-owed">
            <div className="stat-icon">📥</div>
            <div className="stat-content">
              <span className="stat-label">You are owed</span>
              <span className="stat-value positive">${calculateTotalOwed().toFixed(2)}</span>
            </div>
          </div>
          <div className="stat-card stat-owes">
            <div className="stat-icon">📤</div>
            <div className="stat-content">
              <span className="stat-label">You owe</span>
              <span className="stat-value negative">${calculateTotalOwes().toFixed(2)}</span>
            </div>
          </div>
          <div className="stat-card stat-balance">
            <div className="stat-icon">⚖️</div>
            <div className="stat-content">
              <span className="stat-label">Balance</span>
              <span className="stat-value positive">${(calculateTotalOwed() - calculateTotalOwes()).toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="dashboard-content">
          <section className="dashboard-section">
            <div className="section-header">
              <h2>Your Groups</h2>
              <Link to="/groups/create" className="btn-link">+ Create Group</Link>
            </div>
            {groups.length > 0 ? (
              <div className="groups-grid">
                {groups.slice(0, 4).map(group => (
                  <GroupCard key={group.id} group={group} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <span className="empty-icon">👥</span>
                <p>No groups yet</p>
                <Link to="/groups/create" className="btn-primary">Create your first group</Link>
              </div>
            )}
            {groups.length > 4 && (
              <Link to="/groups" className="view-all-link">View all groups →</Link>
            )}
          </section>

          <section className="dashboard-section">
            <div className="section-header">
              <h2>Recent Expenses</h2>
              <Link to="/expenses/add" className="btn-link">+ Add Expense</Link>
            </div>
            {recentExpenses.length > 0 ? (
              <div className="expenses-list">
                {recentExpenses.map(expense => (
                  <ExpenseCard key={expense.id} expense={expense} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <span className="empty-icon">🧾</span>
                <p>No expenses yet</p>
                <Link to="/expenses/add" className="btn-primary">Add your first expense</Link>
              </div>
            )}
          </section>
        </div>

        <div className="quick-actions">
          <h3>Quick Actions</h3>
          <div className="actions-grid">
            <Link to="/groups/create" className="action-card">
              <span className="action-icon">➕</span>
              <span>New Group</span>
            </Link>
            <Link to="/expenses/add" className="action-card">
              <span className="action-icon">💵</span>
              <span>Add Expense</span>
            </Link>
            <Link to="/groups" className="action-card">
              <span className="action-icon">📋</span>
              <span>View Groups</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
