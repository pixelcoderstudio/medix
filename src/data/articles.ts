const images = ["photo-1505751172876-fa1923c5c528", "photo-1490645935967-10de6ba17061", "photo-1518611012118-696072aa579a", "photo-1506126613408-eca07ce68773", "photo-1544367567-0f2fcb009e0b"];
const articleSeeds = [
  ["Small habits, steadier wellbeing", "General Wellness", "A practical look at how gentle routines can help make everyday wellbeing feel more achievable."],
  ["Making space for better sleep", "Healthy Lifestyle", "Explore simple ways to create a more restful evening routine and a calmer sleep environment."],
  ["Building a balanced plate", "Nutrition", "A general guide to variety, balance and making food choices that work for your everyday life."],
  ["Movement that fits your day", "Fitness", "Small opportunities to move can add up. Here are approachable ideas for a more active routine."],
  ["Why preventive visits matter", "Preventive Healthcare", "Learn what a routine checkup can involve and how to prepare questions for your care team."],
  ["Understanding your care conversation", "Medical Education", "A few simple tips can help you feel more prepared when speaking with a health professional."],
  ["Creating healthy family routines", "Family Health", "Ideas for building sustainable wellbeing habits together, at every age and stage."],
  ["Hydration through the seasons", "Nutrition", "A friendly overview of everyday hydration and ways to make drinking water more convenient."],
  ["Finding moments to reset", "Healthy Lifestyle", "Brief pauses and mindful moments can bring a little more balance to a busy day."],
  ["Getting ready for a first visit", "Medical Education", "What to bring, what to ask and how to make the most of a general healthcare appointment."],
  ["A gentle introduction to stretching", "Fitness", "General movement ideas to discuss with a qualified professional before starting something new."],
  ["Seasonal wellbeing for the whole family", "Family Health", "A practical checklist for making everyday routines work for the changing seasons."],
  ["Everyday ways to support heart health", "Preventive Healthcare", "General heart-health education and questions you may wish to discuss with your clinician."],
  ["The value of a consistent routine", "General Wellness", "Why small, repeatable actions can be more practical than trying to change everything at once."],
  ["How to navigate reliable health information", "Medical Education", "A few prompts for checking sources and bringing your questions to a trusted professional."],
];

export const articles = articleSeeds.map(([title, category, excerpt], index) => ({
  title, category, excerpt,
  slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
  image: `https://images.unsplash.com/${images[index % images.length]}?auto=format&fit=crop&w=1000&q=85`,
  author: ["Dr. Elise Morgan", "Medix Editorial Team", "Dr. Samuel Chen"][index % 3],
  date: `May ${4 + index}, 2025`,
  readTime: `${4 + (index % 5)} min read`,
  content: [
    "Health information is most useful when it feels clear, balanced and easy to apply to everyday life. This article shares general educational ideas to help you start a conversation with a qualified health professional.",
    "There is no single routine that works for everyone. Personal circumstances, preferences and access to care all matter. Small changes that feel realistic are often easier to revisit and adapt over time.",
    "If you have questions about your own health, speak with a qualified clinician who understands your situation. This article is general information and is not a substitute for professional medical advice, diagnosis or treatment.",
  ],
}));