import { Mail, MessageCircle, UserPlus } from 'lucide-react';
import { teamMembers } from '../data/initialData';

export default function TeamPage() {
  return (
    <div className="single-column-page">
      <div className="page-heading split"><div><span className="eyebrow">Collaboration</span><h1>Team</h1><p>See the people working across your projects.</p></div><button className="primary-button"><UserPlus size={18} /> Invite Member</button></div>
      <div className="team-grid">
        {teamMembers.map((member) => (
          <article className="panel team-card" key={member.id}>
            <div className="avatar avatar-xl">{member.initials}</div>
            <span className={`availability ${member.availability.toLowerCase().replace(' ', '-')}`}>{member.availability}</span>
            <h3>{member.name}</h3><p>{member.role}</p>
            <div className="member-stats"><span><strong>{member.tasks}</strong>Assigned Tasks</span></div>
            <div className="member-actions"><button className="secondary-button"><Mail size={17} /> Email</button><button className="icon-button"><MessageCircle size={18} /></button></div>
          </article>
        ))}
      </div>
    </div>
  );
}
