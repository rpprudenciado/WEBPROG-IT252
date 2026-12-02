import { useState } from 'react';

function AddMemberForm({ onAddMember }) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [isOnline, setIsOnline] = useState(true);

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedRole = role.trim();
    if (!trimmedName || !trimmedRole) {
      return;
    }

    onAddMember({
      name: trimmedName,
      role: trimmedRole,
      isOnline,
    });

    setName('');
    setRole('');
    setIsOnline(true);
  }

  return (
    <section className="panel" aria-labelledby="add-member-heading">
      <h2 id="add-member-heading" className="section-title">
        Add Team Member
      </h2>

      <form className="member-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="member-name">Full Name</label>
          <input
            id="member-name"
            type="text"
            placeholder="e.g., Evan Exanes"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="member-role">Role</label>
          <input
            id="member-role"
            type="text"
            placeholder="e.g., Cloud Engineer"
            value={role}
            onChange={(event) => setRole(event.target.value)}
            required
          />
        </div>

        <label className="checkbox-field" htmlFor="member-online">
          <input
            id="member-online"
            type="checkbox"
            checked={isOnline}
            onChange={(event) => setIsOnline(event.target.checked)}
          />
          <span>Start as Online</span>
        </label>

        <button type="submit" className="btn btn-primary">
          Add Member
        </button>
      </form>
    </section>
  );
}

export default AddMemberForm;
