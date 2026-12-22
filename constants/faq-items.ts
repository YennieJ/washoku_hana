export interface FAQItem {
  question: string;
  answer: string;
  /** 가격 숨김(SHOW_PRICES=false)일 때 대신 보여줄 답변 */
  answerWithoutPrice?: string;
  /** 인원 숨김(SHOW_GUEST_LIMITS=false)일 때 대신 보여줄 답변 */
  answerWithoutGuestLimits?: string;
}

export const faqItems: FAQItem[] = [
  {
    question: 'How far do you travel for events?',
    answer:
      'We serve the GTA area, and a travel fee applies depending on distance (approximately $50–$250).',
    answerWithoutPrice:
      'We serve the GTA area, and a travel fee applies depending on distance. Please contact us by email for details.',
  },
  {
    question: 'Is a kitchen required?',
    answer:
      "At minimum, a sink with running water is required. Sushi Omakase / Catering: If there's no kitchen setup, please contact us in advance. Kaiseki Course: A full kitchen is required as it involves extensive preparation.",
  },
  {
    question: 'Do you offer vegetarian options?',
    answer:
      "We don't offer a full vegetarian course, but we can provide a Vegetable Sushi Maki Platter ($40) as an alternative.",
    answerWithoutPrice:
      "We don't offer a full vegetarian course, but we can provide a Vegetable Sushi Maki Platter as an alternative.",
  },
  {
    question: "What if someone can't eat raw fish?",
    answer:
      'All sushi and sashimi can be lightly torched (seared) upon request.',
  },
  {
    question: 'What if there are allergies?',
    answer:
      'Please inform us in advance at the time of booking so we can make appropriate arrangements.',
  },
  {
    question: 'Can the menu be done without seafood?',
    answer: 'The Sushi Omakase course cannot be done without seafood.',
  },
  {
    question: "Do you have a kids' menu?",
    answer:
      "Yes! Includes miso soup, kids' sushi platter, and dessert for $50.",
    answerWithoutPrice: "Yes! Includes miso soup, kids' sushi platter, and dessert.",
  },
  {
    question: 'What are the minimum and maximum group sizes?',
    answer:
      'Sushi Omakase: 6–20 guests. Catering: 15–50 guests. Kaiseki Course: 4–8 guests.',
    answerWithoutGuestLimits:
      'Group sizes vary by course. Please contact us by email and we will be happy to help.',
  },
  {
    question: 'Can I book both Omakase and Kaiseki courses together?',
    answer:
      "Unfortunately not — since the formats and service styles differ, they can't be combined.",
  },
  {
    question: 'What should the host prepare?',
    answer:
      'Please prepare beverages and napkins for guests. We provide all plates, serving ware, and utensils.',
  },
  {
    question: 'Do you require parking?',
    answer:
      "Yes, a parking space is required. If paid parking is necessary, the cost and ticket are the client's responsibility.",
  },
  {
    question: 'Is the portion size enough?',
    answer:
      "We've served over 300 events and 1,000 guests — never once receiving a complaint about portion size.",
  },
  {
    question: 'Can the menu be customized?',
    answer:
      'Yes, customization is available. Additional charges may apply depending on ingredients and requests.',
  },
  {
    question: 'Do you provide serving staff?',
    answer:
      'Yes, staff are arranged depending on event size and type. Costs vary by menu and will be discussed during booking.',
  },
  {
    question: 'Do you offer lunch service?',
    answer:
      'Currently, private dining is available for dinner only. Lunch service may be available for large events or parties upon request.',
  },
  {
    question: 'Is table setting included?',
    answer:
      'Yes, basic tableware and setup are included. We can tailor the setup to match your table style or event theme.',
  },
  {
    question: 'Do you provide outdoor service?',
    answer:
      "Yes, we do. If there's no access to running water or dishwashing, disposable tableware will be used.",
  },
  {
    question: 'How long is the service?',
    answer: 'Typically about 2 hours, depending on group size.',
  },
  {
    question: 'When do you arrive for setup?',
    answer:
      'We usually arrive 30–60 minutes before the event to prepare and set up.',
  },
];
