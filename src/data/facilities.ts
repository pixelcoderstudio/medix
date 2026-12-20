export const facilities = [
  { name: "Patient suites", image: "photo-1519494026892-80bbd2d6fd0d", description: "Quiet, thoughtfully designed rooms that support rest and privacy." },
  { name: "Diagnostic laboratory", image: "photo-1579154204601-01588f351e67", description: "A bright and organised environment for sample collection and testing." },
  { name: "Imaging centre", image: "photo-1511174511562-5f7f18b874f8", description: "Purpose-built imaging spaces designed to make visits feel straightforward." },
  { name: "Surgical theatre", image: "photo-1551076805-e1869033e561", description: "A clean, modern clinical environment with a focus on safety and teamwork." },
  { name: "Welcome reception", image: "photo-1519494080410-f9aa8f52fddd", description: "An open, friendly arrival point with clear wayfinding and helpful staff." },
  { name: "Family waiting lounge", image: "photo-1600210492486-724fe5c67fb0", description: "Comfortable seating and natural light for patients and visitors." },
  { name: "Consultation rooms", image: "photo-1629909613654-28e377c37b09", description: "Private spaces for thoughtful conversations and care planning." },
  { name: "Rehabilitation studio", image: "photo-1571019613454-1cb2f99b2d8b", description: "A flexible movement space for guided physiotherapy sessions." },
];

export const unsplash = (id: string, width = 1000) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;