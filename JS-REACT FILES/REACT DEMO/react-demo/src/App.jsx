import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import AddMemberForm from './components/AddMemberForm.jsx';
import MemberCard from './components/MemberCard.jsx';

const INITIAL_MEMBERS = [
  {
    id: 1,
    name: 'Rhona-Mae Prudenciado',
    role: 'Cloud & Frontend Lead',
    isOnline: true,
  },
  {
    id: 2,
    name: 'Evan Exanes',
    role: 'Security & Systems Engineer',
    isOnline: true,
  },
  {
    id: 3,
    name: 'Alex Rivera',
    role: 'UI/UX Designer',
    isOnline: false,
  },
];

function App() {
  const [members, setMembers] = useState(INITIAL_MEMBERS);

  function handleAddMember(newMemberData) {
    const createdMember = {
      id: Date.now(),
      ...newMemberData,
    };
    setMembers((prevMembers) => [...prevMembers, createdMember]);
  }

  function handleToggleStatus(targetId) {
    setMembers(
      members.map((member) =>
        member.id === targetId
          ? { ...member, isOnline: !member.isOnline }
          : member,
      ),
    );
  }

  function handleDeleteMember(targetId) {
    setMembers(members.filter((member) => member.id !== targetId));
  }

  // Derived State
  const onlineCount = members.filter((member) => member.isOnline).length;

  return (
    <div className="app-shell">
      <Navbar totalMembers={members.length} onlineCount={onlineCount} />

      <main className="main-container">
        <AddMemberForm onAddMember={handleAddMember} />

        <section aria-labelledby="directory-heading">
          <div className="directory-header">
            <h2 id="directory-heading" className="section-title">
              Team Roster
            </h2>
            <p className="directory-count">
              Showing {members.length} {members.length === 1 ? 'member' : 'members'}
            </p>
          </div>

          {members.length === 0 ? (
            <p className="empty-state">
              No team members in the directory yet. Add a member above to get started.
            </p>
          ) : (
            <div className="member-grid">
              {members.map((member) => (
                <MemberCard
                  key={member.id}
                  member={member}
                  onToggleStatus={handleToggleStatus}
                  onDeleteMember={handleDeleteMember}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
