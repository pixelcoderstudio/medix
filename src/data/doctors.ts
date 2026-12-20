import { departments } from "./departments";

const names = [
  ["Amelia", "Bennett"], ["Daniel", "Reynolds"], ["Leila", "Rahman"], ["Oliver", "Chen"],
  ["Sofia", "Martinez"], ["Ethan", "Brooks"], ["Maya", "Patel"], ["Noah", "Williams"],
  ["Nora", "Ibrahim"], ["Lucas", "Morgan"], ["Ava", "Thompson"], ["Gabriel", "Silva"],
  ["Hannah", "Kim"], ["Theo", "Anderson"], ["Zara", "Ahmed"], ["Milan", "Kovac"],
  ["Grace", "O'Neill"], ["Arjun", "Shah"], ["Elena", "Petrova"], ["Samuel", "Okafor"],
];

const portraits = [
  "photo-1559839734-2b71ea197ec2", "photo-1612349317150-e413f6a5b16d", "photo-1594824476967-48c8b964273f",
  "photo-1622253692010-333f2da6031d", "photo-1537368910025-700350fe46c7", "photo-1582750433449-648ed127bb54",
  "photo-1612531386530-97286d97c2d2", "photo-1622902046580-2b47f47f5471",
];

const specialtyLabels: Record<string, string> = {
  Cardiology: "Cardiologist",
  Neurology: "Neurologist",
  Dermatology: "Dermatologist",
  Pediatrics: "Pediatrician",
  Orthopedics: "Orthopedic specialist",
  Dentistry: "Dentist",
  Ophthalmology: "Ophthalmologist",
  Gynecology: "Gynecologist",
  Oncology: "Oncologist",
  "General Medicine": "General physician",
  Physiotherapy: "Physiotherapist",
  Radiology: "Radiologist",
};

export const doctors = names.map(([first, last], index) => {
  const department = departments[index % departments.length];
  return {
    id: `doctor-${index + 1}`,
    slug: `${first}-${last}`.toLowerCase().replace(/[^a-z-]/g, ""),
    name: `Dr. ${first} ${last}`,
    specialty: specialtyLabels[department.name] || department.name,
    department: department.name,
    departmentSlug: department.slug,
    qualification: ["MD, Board Certified", "MBBS, MSc", "MD, Clinical Fellowship"][index % 3],
    experience: 8 + ((index * 3) % 17),
    fee: 80 + ((index * 15) % 90),
    availability: ["Available today", "Next available tomorrow", "Appointments this week"][index % 3],
    image: `https://images.unsplash.com/${portraits[index % portraits.length]}?auto=format&fit=crop&w=800&q=85`,
    rating: (4.7 + (index % 4) * 0.1).toFixed(1),
    languages: ["English", index % 2 === 0 ? "Spanish" : "French"],
    bio: `${first} ${last} is a fictional ${department.name.toLowerCase()} specialist featured as sample content in the Medix template. Their profile demonstrates how your team can introduce its experience, approach and areas of interest.`,
    expertise: [department.focus, "Preventive care", "Patient education"],
  };
});

export const featuredDoctors = doctors.slice(0, 4);