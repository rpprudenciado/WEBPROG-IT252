function MemberCard({ member, onToggleStatus, onDeleteMember }) {
  const initials = member.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

  return (
    <article className="member-card">
      <div className="member-header">
        <div className="member-avatar" aria-hidden="true">
          {initials}
        </div>
        <div className="member-info">
          <h3 className="member-name">{member.name}</h3>
          <p className="member-role">{member.role}</p>
        </div>
        <span
          className={`status-badge ${member.isOnline ? 'badge-online' : 'badge-offline'}`}
        >
          <span
            className={`status-dot ${member.isOnline ? 'dot-online' : 'dot-offline'}`}
            aria-hidden="true"
          />
          {member.isOnline ? 'Online' : 'Offline'}
        </span>
      </div>

      <div className="member-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => onToggleStatus(member.id)}
        >
          Set {member.isOnline ? 'Offline' : 'Online'}
        </button>
        <button
          type="button"
          className="btn btn-danger"
          onClick={() => onDeleteMember(member.id)}
          aria-label={`Remove ${member.name}`}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default MemberCard;
