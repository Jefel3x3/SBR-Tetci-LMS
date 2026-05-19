// ─── Mock Credentials (displayed on login page) ─────────────────────────────
export const MOCK_CREDENTIALS = {
  student: { email: 'maria@sbr.edu.ph', password: 'student123' },
  trainer: { email: 'josephine@sbr.edu.ph', password: 'trainer123' },
  admin:   { email: 'admin@sbr.edu.ph',   password: 'admin123'   },
}

// ─── Users ───────────────────────────────────────────────────────────────────
export const mockUsers = [
  // Students
  { id: 1,  name: 'Maria Santos',      email: 'maria@sbr.edu.ph',      password: 'student123', role: 'student', initials: 'MS', status: 'active',   enrolledCourses: [1, 2, 3], joinedDate: '2024-08-15', color: '#2D6A4F' },
  { id: 2,  name: 'Juan dela Cruz',    email: 'juan@sbr.edu.ph',       password: 'student123', role: 'student', initials: 'JD', status: 'active',   enrolledCourses: [1, 4],    joinedDate: '2024-09-01', color: '#1E40AF' },
  { id: 3,  name: 'Ana Maglasang',     email: 'ana@sbr.edu.ph',        password: 'student123', role: 'student', initials: 'AM', status: 'active',   enrolledCourses: [2, 3],    joinedDate: '2024-09-10', color: '#9D174D' },
  { id: 4,  name: 'Roberto Abella',    email: 'roberto@sbr.edu.ph',    password: 'student123', role: 'student', initials: 'RA', status: 'inactive', enrolledCourses: [1],       joinedDate: '2024-07-20', color: '#78350F' },
  { id: 5,  name: 'Lina Caballes',     email: 'lina@sbr.edu.ph',       password: 'student123', role: 'student', initials: 'LC', status: 'active',   enrolledCourses: [3, 4, 5], joinedDate: '2024-10-05', color: '#0E7490' },
  { id: 6,  name: 'Rico Jover',        email: 'rico@sbr.edu.ph',       password: 'student123', role: 'student', initials: 'RJ', status: 'active',   enrolledCourses: [1, 2],    joinedDate: '2024-10-12', color: '#5B21B6' },
  { id: 7,  name: 'Grace Butalid',     email: 'grace@sbr.edu.ph',      password: 'student123', role: 'student', initials: 'GB', status: 'active',   enrolledCourses: [3],       joinedDate: '2024-10-20', color: '#BE185D' },
  { id: 8,  name: 'Dennis Dacua',      email: 'dennis@sbr.edu.ph',     password: 'student123', role: 'student', initials: 'DD', status: 'inactive', enrolledCourses: [2, 5],    joinedDate: '2024-08-30', color: '#047857' },
  // Trainers
  { id: 9,  name: 'Josephine Reyes',   email: 'josephine@sbr.edu.ph',  password: 'trainer123', role: 'trainer', initials: 'JR', status: 'active',   courseIds: [1, 3], joinedDate: '2024-01-10', color: '#2D6A4F' },
  { id: 10, name: 'Rodel Cabaluna',    email: 'rodel@sbr.edu.ph',      password: 'trainer123', role: 'trainer', initials: 'RC', status: 'active',   courseIds: [2, 4], joinedDate: '2024-02-15', color: '#1E40AF' },
  { id: 11, name: 'Maricel Teves',     email: 'maricel@sbr.edu.ph',    password: 'trainer123', role: 'trainer', initials: 'MT', status: 'active',   courseIds: [5],    joinedDate: '2024-03-01', color: '#9D174D' },
  { id: 12, name: 'Ernesto Limpag',    email: 'ernesto@sbr.edu.ph',    password: 'trainer123', role: 'trainer', initials: 'EL', status: 'inactive', courseIds: [],     joinedDate: '2024-04-10', color: '#78350F' },
  // Admin
  { id: 13, name: 'Administrator',     email: 'admin@sbr.edu.ph',      password: 'admin123',   role: 'admin',   initials: 'AD', status: 'active',   joinedDate: '2024-01-01', color: '#374151' },
]

// ─── Courses ─────────────────────────────────────────────────────────────────
export const mockCourses = [
  {
    id: 1,
    title: 'Introduction to Bohol Tourism',
    description: 'Explore the rich tourism landscape of Bohol, from the iconic Chocolate Hills to the Philippine Tarsier sanctuary. This course covers the key attractions, responsible tourism practices, and how to guide visitors through Bohol\'s natural and cultural wonders.',
    category: 'Tourism',
    thumbnailGradient: ['#2D6A4F', '#10B981'],
    difficulty: 'Beginner',
    trainerName: 'Josephine Reyes',
    trainerId: 9,
    status: 'published',
    enrolledCount: 42,
    createdAt: '2024-08-01',
    lessons: [
      {
        id: 1,
        title: 'Overview of Bohol Province',
        description: 'A comprehensive introduction to the geography, culture, and history of Bohol province. We explore the island\'s unique landscape, from coastal areas to inland highlands.',
        videoUrl: 'https://www.youtube.com/embed/jNQXAC9IVRw',
        duration: '15 min',
        attachments: [],
        order: 1,
      },
      {
        id: 2,
        title: 'The Chocolate Hills of Carmen',
        description: 'Discover the iconic Chocolate Hills — over 1,200 perfectly cone-shaped hills that turn brown during the dry season. Learn their geological formation and their significance as a National Geological Monument.',
        videoUrl: 'https://www.youtube.com/embed/9bZkp7q19f0',
        duration: '22 min',
        attachments: [],
        order: 2,
      },
      {
        id: 3,
        title: 'Philippine Tarsier Sanctuary',
        description: 'Learn about the world\'s smallest primates, native to Bohol. Explore the sanctuary\'s conservation efforts and responsible wildlife tourism practices to protect these endangered animals.',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        duration: '18 min',
        attachments: [],
        order: 3,
      },
      {
        id: 4,
        title: 'Loboc River Cruise Experience',
        description: 'A deep dive into the famous Loboc River floating restaurant experience — its history, cultural significance, and tourism management along the scenic Loboc River.',
        videoUrl: 'https://www.youtube.com/embed/jNQXAC9IVRw',
        duration: '20 min',
        attachments: [],
        order: 4,
      },
    ],
  },
  {
    id: 2,
    title: 'Sustainable Agriculture in Bohol',
    description: 'Learn modern sustainable farming techniques suited for Bohol\'s climate and terrain. From organic rice farming to coconut-based agroforestry systems, this course equips learners with practical skills for eco-friendly agriculture.',
    category: 'Agriculture',
    thumbnailGradient: ['#78350F', '#F59E0B'],
    difficulty: 'Intermediate',
    trainerName: 'Rodel Cabaluna',
    trainerId: 10,
    status: 'published',
    enrolledCount: 28,
    createdAt: '2024-08-15',
    lessons: [
      {
        id: 1,
        title: 'Organic Farming Fundamentals',
        description: 'Introduction to organic farming principles and their application in Bohol\'s agricultural context. Covers soil health, natural pest control, and composting.',
        videoUrl: 'https://www.youtube.com/embed/9bZkp7q19f0',
        duration: '25 min',
        attachments: [],
        order: 1,
      },
      {
        id: 2,
        title: 'Coconut Farming Techniques',
        description: 'Bohol is one of the top coconut producers in the Philippines. Learn modern techniques for coconut cultivation, harvesting, and value-added processing.',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        duration: '30 min',
        attachments: [],
        order: 2,
      },
      {
        id: 3,
        title: 'Rice Farming in Upland Bohol',
        description: 'Techniques for upland rice farming adapted to Bohol\'s mountainous terrain, including terrace farming and water management strategies.',
        videoUrl: 'https://www.youtube.com/embed/jNQXAC9IVRw',
        duration: '20 min',
        attachments: [],
        order: 3,
      },
    ],
  },
  {
    id: 3,
    title: 'Hospitality Management Fundamentals',
    description: 'A foundational course in hospitality management tailored for Bohol\'s thriving hotel and resort industry. Covers front office operations, housekeeping, food & beverage service, and guest relations.',
    category: 'Hospitality',
    thumbnailGradient: ['#1E40AF', '#3B82F6'],
    difficulty: 'Beginner',
    trainerName: 'Josephine Reyes',
    trainerId: 9,
    status: 'published',
    enrolledCount: 55,
    createdAt: '2024-09-01',
    lessons: [
      {
        id: 1,
        title: 'Introduction to Hotel Operations',
        description: 'Overview of hotel departments and how they work together to deliver exceptional guest experience. Includes organizational chart and key responsibilities.',
        videoUrl: 'https://www.youtube.com/embed/9bZkp7q19f0',
        duration: '20 min',
        attachments: [],
        order: 1,
      },
      {
        id: 2,
        title: 'Front Desk and Reservations',
        description: 'Learn front office procedures, check-in/check-out processes, reservation management systems, and handling guest concerns professionally.',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        duration: '25 min',
        attachments: [],
        order: 2,
      },
      {
        id: 3,
        title: 'Housekeeping Standards',
        description: 'International housekeeping standards and best practices for maintaining room cleanliness, linen management, and hotel aesthetics.',
        videoUrl: 'https://www.youtube.com/embed/jNQXAC9IVRw',
        duration: '18 min',
        attachments: [],
        order: 3,
      },
      {
        id: 4,
        title: 'Guest Relations and Customer Service',
        description: 'Building excellent guest relationships, handling complaints professionally, and creating memorable experiences for tourists visiting Bohol.',
        videoUrl: 'https://www.youtube.com/embed/9bZkp7q19f0',
        duration: '22 min',
        attachments: [],
        order: 4,
      },
    ],
  },
  {
    id: 4,
    title: 'Marine Conservation and Diving',
    description: 'Explore Bohol\'s world-class marine ecosystems, including the Balicasag Island dive site and the Danajon Double Barrier Reef. Learn about coral reef conservation and responsible marine tourism practices.',
    category: 'Marine Science',
    thumbnailGradient: ['#0E7490', '#06B6D4'],
    difficulty: 'Intermediate',
    trainerName: 'Rodel Cabaluna',
    trainerId: 10,
    status: 'published',
    enrolledCount: 31,
    createdAt: '2024-09-20',
    lessons: [
      {
        id: 1,
        title: 'Bohol Marine Ecosystem Overview',
        description: 'Introduction to the diverse marine life surrounding Bohol, from the Danajon Double Barrier Reef to the Balicasag marine sanctuary and Pamilacan Island dolphin watching.',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        duration: '28 min',
        attachments: [],
        order: 1,
      },
      {
        id: 2,
        title: 'Responsible Diving Practices',
        description: 'Guidelines for eco-friendly diving that protects coral reefs and marine life while enjoying Bohol\'s world-renowned underwater biodiversity.',
        videoUrl: 'https://www.youtube.com/embed/jNQXAC9IVRw',
        duration: '35 min',
        attachments: [],
        order: 2,
      },
    ],
  },
  {
    id: 5,
    title: 'Filipino Cuisine and Culinary Arts',
    description: 'A culinary journey through traditional Visayan and Filipino dishes. Learn to prepare Boholano specialties like kalamay and peanut kisses alongside classic Filipino recipes. Hands-on cooking demonstrations included.',
    category: 'Culinary Arts',
    thumbnailGradient: ['#9D174D', '#EC4899'],
    difficulty: 'Beginner',
    trainerName: 'Maricel Teves',
    trainerId: 11,
    status: 'draft',
    enrolledCount: 0,
    createdAt: '2024-10-01',
    lessons: [
      {
        id: 1,
        title: 'Introduction to Visayan Cuisine',
        description: 'Explore the flavors, traditions, and cooking techniques of Visayan cuisine, with a focus on Bohol\'s unique culinary heritage and locally-sourced ingredients.',
        videoUrl: 'https://www.youtube.com/embed/9bZkp7q19f0',
        duration: '20 min',
        attachments: [],
        order: 1,
      },
      {
        id: 2,
        title: 'Traditional Bohol Delicacies',
        description: 'How to prepare kalamay, peanut kisses, ampao, and other beloved Bohol sweets and delicacies using traditional recipes passed down through generations.',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        duration: '40 min',
        attachments: [],
        order: 2,
      },
    ],
  },
]

// ─── Student Progress (keyed by studentId → courseId → array of completed lesson IDs) ──
export const mockStudentProgress = {
  1: { // Maria Santos
    1: [1, 2],       // Course 1: lessons 1 & 2 done  (50% of 4)
    2: [1],          // Course 2: lesson 1 done        (33% of 3)
    3: [1, 2, 3, 4], // Course 3: all done             (100% of 4)
  },
}

// ─── Platform Stats ───────────────────────────────────────────────────────────
export const mockStats = {
  totalUsers:     89,
  totalCourses:   12,
  activeTrainers:  8,
  activeStudents: 76,
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
export function getYouTubeEmbedUrl(url) {
  if (!url) return ''
  if (url.includes('youtube.com/embed/')) return url
  const shortMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/)
  if (shortMatch) return `https://www.youtube.com/embed/${shortMatch[1]}`
  const longMatch = url.match(/[?&]v=([a-zA-Z0-9_-]+)/)
  if (longMatch) return `https://www.youtube.com/embed/${longMatch[1]}`
  return url
}

export function formatFileSize(bytes) {
  if (!bytes) return '0 B'
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / 1048576).toFixed(1) + ' MB'
}

export function calcProgress(course, completedLessons = []) {
  if (!course?.lessons?.length) return 0
  return Math.round((completedLessons.length / course.lessons.length) * 100)
}
