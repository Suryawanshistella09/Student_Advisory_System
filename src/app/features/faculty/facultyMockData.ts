export interface FacultyStudent {
  id: string;
  name: string;
}

export const semesters = [1, 2, 3, 4, 5, 6, 7, 8];
export const sections = ['A', 'B', 'C'];

const firstNames = [
  'Aarav', 'Vihaan', 'Ishaan', 'Rohan', 'Aditya', 'Rahul', 'Karthik', 'Nikhil', 'Sanjay', 'Tejas',
  'Maya', 'Aisha', 'Saanvi', 'Ananya', 'Kavya', 'Nitya', 'Priya', 'Ritika', 'Sneha', 'Diya',
];

const lastNames = [
  'Reddy', 'Sharma', 'Patel', 'Rao', 'Iyer', 'Singh', 'Mehta', 'Kumar', 'Das', 'Verma',
  'Kapoor', 'Jain', 'Naidu', 'Pillai', 'Mishra', 'Gupta', 'Joshi', 'Chowdhury', 'Yadav', 'Bose',
];

export const subjectsBySemester: Record<number, string[]> = {
  1: ['Mathematics I', 'Physics', 'Programming Fundamentals', 'Communication Skills'],
  2: ['Mathematics II', 'Chemistry', 'Data Structures', 'Digital Logic'],
  3: ['Algorithms', 'OOP', 'Database Systems', 'Computer Organization'],
  4: ['Operating Systems', 'Web Technologies', 'Discrete Mathematics', 'Software Engineering'],
  5: ['Computer Networks', 'DBMS Advanced', 'AI Fundamentals', 'Cloud Basics'],
  6: ['Machine Learning', 'Distributed Systems', 'Information Security', 'Compiler Design'],
  7: ['Big Data', 'DevOps', 'NLP', 'Elective I'],
  8: ['Project', 'Seminar', 'Elective II', 'Professional Ethics'],
};

export function buildStudents(section: string): FacultyStudent[] {
  const sectionOffset = Math.max(sections.indexOf(section), 0) * 100;

  return Array.from({ length: 60 }, (_, idx) => {
    const first = firstNames[idx % firstNames.length];
    const last = lastNames[(idx * 3) % lastNames.length];
    const idNum = idx + 1 + sectionOffset;

    return {
      id: `STU${String(idNum).padStart(3, '0')}`,
      name: `${first} ${last}`,
    };
  });
}
