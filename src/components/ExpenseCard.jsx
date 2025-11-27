import '../styles/ExpenseCard.css';

const ExpenseCard = ({ expense }) => {
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount || 0);
  };

  return (
    <div className="expense-card">
      <div className="expense-card-left">
        <div className="expense-icon">
          <span>🧾</span>
        </div>
        <div className="expense-info">
          <h4 className="expense-description">{expense.description}</h4>
          <p className="expense-date">{formatDate(expense.date)}</p>
        </div>
      </div>
      <div className="expense-card-right">
        <span className="expense-amount">{formatAmount(expense.amount)}</span>
        <span className="expense-paid-by">
          Paid by {expense.paidByName || `User #${expense.paidBy}`}
        </span>
      </div>
    </div>
  );
};

export default ExpenseCard;
