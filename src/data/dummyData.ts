export interface Hospital {
  id: number;
  name: string;
  city: string;
  address: string;
  contact: string;
  rating: number;
  distance: string;
  specialties: string[];
  doctors: string[];
}

export interface Appointment {
  id?: number;
  hospitalId: number;
  hospitalName?: string;
  doctor: string;
  date: string;
  time: string;
  patientName?: string;
}

export interface Patient {
  id: number;
  name: string;
  age: number;
  gender: string;
  contact: string;
  email?: string;
  address: string;
  medicalHistory: string;
  lastAppointment?: string;
}

export interface Scheme {
  id: number;
  name: string;
  eligibility: string;
  benefits: string;
  description?: string;
}

export interface AwarenessArticle {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  content?: string;
}

export interface ChatMessage {
  id: number;
  sender: 'patient' | 'agent';
  message: string;
  timestamp: Date;
}

export const hospitals: Hospital[] = [
  {
    id: 1,
    name: "City Care Hospital",
    city: "Hyderabad",
    address: "Road No. 2, Banjara Hills",
    contact: "040-23232323",
    rating: 4.5,
    distance: "1.2 km",
    specialties: ["Cardiology", "General Medicine"],
    doctors: ["Dr. Meena", "Dr. Rajesh"]
  },
  {
    id: 2,
    name: "GreenLife Clinic",
    city: "Warangal",
    address: "MG Road, Hanamkonda",
    contact: "040-45454545",
    rating: 4.2,
    distance: "2.8 km",
    specialties: ["Pediatrics", "ENT"],
    doctors: ["Dr. Sneha", "Dr. Arjun"]
  },
  {
    id: 3,
    name: "Apollo Health Center",
    city: "Hyderabad",
    address: "Jubilee Hills",
    contact: "040-29876543",
    rating: 4.8,
    distance: "3.5 km",
    specialties: ["Orthopedics", "Neurology"],
    doctors: ["Dr. Varun", "Dr. Latha"]
  },
  {
    id: 4,
    name: "Government District Hospital",
    city: "Warangal",
    address: "Collectorate Road",
    contact: "0870-2567890",
    rating: 4.0,
    distance: "1.5 km",
    specialties: ["General", "Emergency"],
    doctors: ["Dr. Prasad", "Dr. Kavya"]
  },
  {
    id: 5,
    name: "Care & Cure Hospital",
    city: "Karimnagar",
    address: "Main Road",
    contact: "0878-2290456",
    rating: 4.3,
    distance: "2.0 km",
    specialties: ["Dermatology", "Cardiology"],
    doctors: ["Dr. Ramesh", "Dr. Neha"]
  }
];

export const initialAppointments: Appointment[] = [
  {
    id: 1,
    hospitalId: 1,
    hospitalName: "City Care Hospital",
    doctor: "Dr. Meena",
    date: "2025-10-18",
    time: "10:00 AM",
    patientName: "John Doe"
  },
  {
    id: 2,
    hospitalId: 2,
    hospitalName: "GreenLife Clinic",
    doctor: "Dr. Arjun",
    date: "2025-10-18",
    time: "09:30 AM",
    patientName: "Jane Smith"
  }
];

export const initialPatients: Patient[] = [
  {
    id: 1,
    name: "Ravi Kumar",
    age: 34,
    gender: "Male",
    contact: "9876543210",
    email: "ravi.kumar@email.com",
    address: "Warangal",
    medicalHistory: "Diabetes",
    lastAppointment: "2025-09-15"
  },
  {
    id: 2,
    name: "Sita Devi",
    age: 29,
    gender: "Female",
    contact: "9123456789",
    email: "sita.devi@email.com",
    address: "Hyderabad",
    medicalHistory: "Hypertension",
    lastAppointment: "2025-10-05"
  }
];

export const schemes: Scheme[] = [
  {
    id: 1,
    name: "Ayushman Bharat",
    eligibility: "BPL families",
    benefits: "Free treatment up to ₹5L/year",
    description: "The Ayushman Bharat scheme provides health coverage to economically vulnerable families, ensuring access to quality healthcare services."
  },
  {
    id: 2,
    name: "Maternal Health Scheme",
    eligibility: "Pregnant Women",
    benefits: "Free delivery & postnatal care",
    description: "This scheme focuses on providing comprehensive maternal healthcare, including free delivery services and postnatal care for mothers and newborns."
  },
  {
    id: 3,
    name: "Senior Citizen Health Support",
    eligibility: "60+ years",
    benefits: "Free health check-ups and medicines",
    description: "Designed to support senior citizens with regular health check-ups and access to essential medicines at no cost."
  }
];

export const awarenessArticles: AwarenessArticle[] = [
  {
    id: 1,
    title: "Preventing Dengue",
    description: "Avoid water stagnation and keep surroundings clean.",
    image: "/placeholder.svg",
    category: "hygiene",
    content: "Dengue is a mosquito-borne viral infection that poses a significant health risk. Prevention involves eliminating mosquito breeding sites by avoiding water stagnation in containers, flower pots, and other areas. Keep your surroundings clean and use mosquito repellents."
  },
  {
    id: 2,
    title: "Healthy Nutrition Tips",
    description: "Eat fruits, vegetables, and stay hydrated.",
    image: "/placeholder.svg",
    category: "nutrition",
    content: "A balanced diet is essential for maintaining good health. Include a variety of fruits, vegetables, whole grains, and lean proteins in your meals. Stay hydrated by drinking at least 8 glasses of water daily. Limit processed foods and sugary drinks."
  },
  {
    id: 3,
    title: "Mental Health Awareness",
    description: "Take breaks, talk to loved ones, and seek help when needed.",
    image: "/placeholder.svg",
    category: "wellness",
    content: "Mental health is as important as physical health. Take regular breaks from work, engage in activities you enjoy, and maintain social connections. Don't hesitate to seek professional help if you're experiencing persistent feelings of anxiety or depression."
  },
  {
    id: 4,
    title: "Importance of Regular Exercise",
    description: "Stay active for at least 30 minutes daily.",
    image: "/placeholder.svg",
    category: "wellness",
    content: "Regular physical activity is crucial for maintaining overall health. Aim for at least 30 minutes of moderate exercise daily. This can include walking, jogging, cycling, or any activity you enjoy. Exercise helps control weight, reduces disease risk, and improves mental health."
  }
];

export const initialChatMessages: ChatMessage[] = [
  {
    id: 1,
    sender: 'agent',
    message: 'Hello! I am your Health Desk Agent. How can I assist you today?',
    timestamp: new Date()
  }
];
