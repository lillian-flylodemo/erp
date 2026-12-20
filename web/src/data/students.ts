import type { Student } from '../types'

export const students: Student[] = [
  {
    id: 'stu-1',
    studentId: '10023451',
    name: 'Aisha Rahman',
    preferredName: 'Aisha',
    email: 'aisha.rahman@student.example.edu',
    campus: 'Parkville',
    faculty: 'Science',
    program: 'BSc Data Science',
    status: 'Applicant',
    statusColor: '#579BFC',
    ownerId: 'p1',
    citizenship: 'Domestic',
    holds: [],
    study: [
      {
        term: 'Application 2026',
        units: [{ code: 'OFFER', title: 'Conditional offer pending post', status: 'Ready' }],
      },
    ],
    finance: [],
    support: [],
    awards: [{ id: 'aw1', title: 'Merit Scholarship', amount: 5000, status: 'Rider attached' }],
    files: [
      { id: 'f1', name: 'Passport.pdf', kind: 'ID' },
      { id: 'f2', name: 'Academic transcript.pdf', kind: 'Academic' },
    ],
    updates: [
      { id: 'u1', author: 'Amelia Chen', body: 'Assessment complete — moved to Ready to offer.', at: '2026-03-18 09:12' },
      { id: 'u2', author: 'System', body: 'Scholarship rider linked to offer worksheet.', at: '2026-03-18 09:14', system: true },
    ],
    audit: [
      { id: 'a1', actor: 'Amelia Chen', action: 'Updated application status → Ready to offer', at: '2026-03-18 09:13' },
      { id: 'a2', actor: 'System', action: 'Created offer worksheet line off-1', at: '2026-03-18 10:00' },
    ],
  },
  {
    id: 'stu-2',
    studentId: '10019882',
    name: 'Liam O’Connor',
    email: 'liam.oconnor@student.example.edu',
    campus: 'Parkville',
    faculty: 'Arts',
    program: 'BA Arts',
    status: 'Active',
    statusColor: '#00C875',
    ownerId: 'p2',
    gpa: 3.1,
    balance: 1250,
    citizenship: 'Domestic',
    holds: [{ type: 'academic', label: 'Academic progress', detail: 'GPA below AP_2 threshold — show cause required.' }],
    study: [
      {
        term: 'Semester 1 2026',
        units: [
          { code: 'ARTS2001', title: 'Critical Inquiry', status: 'Enrolled' },
          { code: 'ARTS2102', title: 'Media Cultures', status: 'Enrolled' },
          { code: 'ARTS3104', title: 'Research Methods', status: 'Pending add' },
        ],
      },
    ],
    finance: [
      { id: 'inv1', label: 'Tuition Sem 1', amount: 1250, status: 'Open', due: '2026-03-31' },
    ],
    support: [
      { id: 'c1', title: 'Enrolment advice', status: 'Triage', owner: 'Sofia Rossi' },
    ],
    awards: [],
    files: [{ id: 'f1', name: 'Show-cause notice.pdf', kind: 'Academic' }],
    updates: [
      { id: 'u1', author: 'Jordan Blake', body: 'Overload request submitted for ARTS3104.', at: '2026-03-18 11:05' },
      { id: 'u2', author: 'System', body: 'Academic hold applied by progression rules engine.', at: '2026-03-10 08:00', system: true },
    ],
    audit: [
      { id: 'a1', actor: 'System', action: 'Hold academic applied (AP_2)', at: '2026-03-10 08:00' },
      { id: 'a2', actor: 'Jordan Blake', action: 'Created enrolment exception ex-1', at: '2026-03-18 11:05' },
    ],
  },
  {
    id: 'stu-3',
    studentId: '10022109',
    name: 'Mei Lin',
    email: 'mei.lin@student.example.edu',
    campus: 'Southbank',
    faculty: 'Business',
    program: 'MCom Finance',
    status: 'On hold',
    statusColor: '#E2445C',
    ownerId: 'p5',
    citizenship: 'International',
    holds: [
      { type: 'compliance', label: 'Passport validity', detail: 'Passport expires within 6 months — offer blocked.' },
    ],
    study: [
      {
        term: 'Application 2026',
        units: [{ code: 'APP', title: 'Awaiting documents', status: 'Docs' }],
      },
    ],
    finance: [],
    support: [{ id: 'c1', title: 'Wellbeing check-in', status: 'Active', owner: 'Sofia Rossi' }],
    awards: [],
    files: [{ id: 'f1', name: 'Passport_scan.pdf', kind: 'ID' }],
    updates: [
      { id: 'u1', author: 'System', body: 'Compliance hold applied: passport validity.', at: '2026-03-16 11:02', system: true },
      { id: 'u2', author: 'Sofia Rossi', body: 'Appointment booked to collect renewed passport.', at: '2026-03-17 09:30' },
    ],
    audit: [
      { id: 'a1', actor: 'System', action: 'Hold compliance applied', at: '2026-03-16 11:02' },
      { id: 'a2', actor: 'Sofia Rossi', action: 'Opened restricted case cs-2', at: '2026-03-17 09:00' },
    ],
  },
  {
    id: 'stu-4',
    studentId: '10024567',
    name: 'Carlos Mendes',
    email: 'carlos.mendes@student.example.edu',
    campus: 'Parkville',
    faculty: 'Engineering',
    program: 'BEng Civil',
    status: 'Applicant',
    statusColor: '#579BFC',
    ownerId: 'p1',
    citizenship: 'International',
    holds: [],
    study: [{ term: 'Application 2026', units: [{ code: 'APP', title: 'New application', status: 'New' }] }],
    finance: [],
    support: [],
    awards: [],
    files: [],
    updates: [{ id: 'u1', author: 'System', body: 'Application received from agent portal.', at: '2026-03-18 07:40', system: true }],
    audit: [{ id: 'a1', actor: 'System', action: 'Created application app-4', at: '2026-03-18 07:40' }],
  },
  {
    id: 'stu-5',
    studentId: '10017664',
    name: 'Hannah Park',
    email: 'hannah.park@student.example.edu',
    campus: 'Parkville',
    faculty: 'Medicine',
    program: 'Doctor of Medicine',
    status: 'Completing',
    statusColor: '#FDAB3D',
    ownerId: 'p7',
    gpa: 6.8,
    balance: -200,
    citizenship: 'Domestic',
    holds: [],
    study: [
      {
        term: 'Final year',
        units: [
          { code: 'MEDS90012', title: 'Clinical Practice', status: 'Completed' },
          { code: 'ANAT90001', title: 'Advanced standing pending', status: 'Credit' },
        ],
      },
    ],
    finance: [{ id: 'inv1', label: 'Overpayment credit', amount: -200, status: 'Refund approved' }],
    support: [],
    awards: [{ id: 'aw1', title: 'Dean’s Prize', status: 'Nominated' }],
    files: [
      { id: 'f1', name: 'Graduation checklist.pdf', kind: 'Completion' },
      { id: 'f2', name: 'Advanced standing evidence.pdf', kind: 'Academic' },
    ],
    updates: [
      { id: 'u1', author: 'Elena Vargas', body: 'Progression validated — ready for conferral list.', at: '2026-03-18 13:10' },
    ],
    audit: [
      { id: 'a1', actor: 'Elena Vargas', action: 'Progression worksheet marked Ready', at: '2026-03-18 13:10' },
      { id: 'a2', actor: 'Priya Nair', action: 'Refund rf-1 approved', at: '2026-03-18 15:00' },
    ],
  },
  {
    id: 'stu-6',
    studentId: '10020991',
    name: 'Omar Hassan',
    email: 'omar.hassan@student.example.edu',
    campus: 'Online',
    faculty: 'Engineering',
    program: 'Master of IT',
    status: 'Active',
    statusColor: '#00C875',
    ownerId: 'p2',
    gpa: 5.4,
    balance: 4800,
    citizenship: 'International',
    holds: [{ type: 'financial', label: 'Fee outstanding', detail: 'Balance $4,800 — enrolment changes restricted.' }],
    study: [
      {
        term: 'Semester 1 2026',
        units: [
          { code: 'COMP9001', title: 'Programming', status: 'Enrolled' },
          { code: 'COMP9003', title: 'Algorithms', status: 'Clash' },
        ],
      },
    ],
    finance: [
      { id: 'inv1', label: 'Tuition Sem 1', amount: 4800, status: '30+ days', due: '2026-02-01' },
      { id: 'inv2', label: 'Payment plan', amount: 3600, status: 'Late' },
    ],
    support: [{ id: 'c1', title: 'Complaint — exam conditions', status: 'Waiting', owner: 'Sofia Rossi' }],
    awards: [],
    files: [{ id: 'f1', name: 'Offer letter.pdf', kind: 'Offer' }],
    updates: [
      { id: 'u1', author: 'Priya Nair', body: 'Payment plan instalment missed — aging moved to 30+.', at: '2026-03-05 10:00' },
      { id: 'u2', author: 'Jordan Blake', body: 'Class clash logged between COMP9001 and COMP9003.', at: '2026-03-18 12:20' },
    ],
    audit: [
      { id: 'a1', actor: 'System', action: 'Financial hold applied', at: '2026-03-05 10:01' },
      { id: 'a2', actor: 'Amelia Chen', action: 'Offer posted', at: '2026-01-12 09:00' },
    ],
  },
]

export function getStudent(id: string) {
  return students.find((s) => s.id === id)
}

export function searchStudents(query: string) {
  const q = query.trim().toLowerCase()
  if (!q) return students
  return students.filter(
    (s) =>
      s.name.toLowerCase().includes(q) ||
      s.studentId.includes(q) ||
      s.email.toLowerCase().includes(q) ||
      s.program.toLowerCase().includes(q),
  )
}
