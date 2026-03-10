import type { ReactNode } from 'react';
import { Mail, Clock3, GraduationCap, Users } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

interface FacultyMember {
  name: string;
  subject: string;
  email: string;
  officeHours: string;
}

const sectionData = {
  sectionName: 'Section A - Semester 5',
  batchStrength: 60,
  coordinator: 'Dr. Kavitha Rao',
  faculty: [
    {
      name: 'Dr. Kavitha Rao',
      subject: 'Operating Systems',
      email: 'kavitha.rao@edupulse.edu',
      officeHours: 'Mon, Wed 10:00 AM - 12:00 PM',
    },
    {
      name: 'Prof. Arun Mehta',
      subject: 'Computer Networks',
      email: 'arun.mehta@edupulse.edu',
      officeHours: 'Tue, Thu 2:00 PM - 4:00 PM',
    },
    {
      name: 'Dr. Sana Iqbal',
      subject: 'AI Fundamentals',
      email: 'sana.iqbal@edupulse.edu',
      officeHours: 'Mon, Fri 1:00 PM - 3:00 PM',
    },
    {
      name: 'Prof. Ritesh Jain',
      subject: 'DBMS Advanced',
      email: 'ritesh.jain@edupulse.edu',
      officeHours: 'Wed 3:00 PM - 5:00 PM',
    },
  ] as FacultyMember[],
};

export function SectionOverview() {
  const { user } = useAuth();

  return (
    <div className="space-y-5">
      <section className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-indigo-700 via-blue-700 to-cyan-700 text-white shadow-xl">
        <h1 className="text-3xl font-semibold">Student Section Overview</h1>
        <p className="text-blue-100 mt-2">Welcome {user?.name ?? 'Student'} - your faculty mapping and office support details.</p>
      </section>

      <div className="grid sm:grid-cols-3 gap-4">
        <SummaryCard title="Section" value={sectionData.sectionName} icon={<GraduationCap className="w-4 h-4" />} />
        <SummaryCard title="Class Strength" value={`${sectionData.batchStrength} Students`} icon={<Users className="w-4 h-4" />} />
        <SummaryCard title="Coordinator" value={sectionData.coordinator} icon={<GraduationCap className="w-4 h-4" />} />
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {sectionData.faculty.map((member) => (
          <article
            key={`${member.name}-${member.subject}`}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm"
          >
            <h2 className="text-lg font-semibold">{member.name}</h2>
            <p className="text-sm text-slate-500 mt-1">{member.subject}</p>

            <div className="mt-4 space-y-2 text-sm">
              <p className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <Mail className="w-4 h-4 text-blue-500" />
                {member.email}
              </p>
              <p className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <Clock3 className="w-4 h-4 text-emerald-500" />
                {member.officeHours}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function SummaryCard({ title, value, icon }: { title: string; value: string; icon: ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm">
      <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 grid place-items-center mb-2">{icon}</div>
      <p className="text-sm text-slate-500">{title}</p>
      <p className="text-lg font-semibold mt-1">{value}</p>
    </div>
  );
}

