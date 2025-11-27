import { Link } from 'react-router-dom';
import '../styles/GroupCard.css';

const GroupCard = ({ group }) => {
  return (
    <Link to={`/groups/${group.id}`} className="group-card">
      <div className="group-card-icon">
        <span>👥</span>
      </div>
      <div className="group-card-content">
        <h3 className="group-card-title">{group.groupName || group.name}</h3>
        <p className="group-card-members">
          {group.members?.length || 0} member{group.members?.length !== 1 ? 's' : ''}
        </p>
      </div>
      <div className="group-card-arrow">
        →
      </div>
    </Link>
  );
};

export default GroupCard;
