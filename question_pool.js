// Question Pool Data
const questionPool = [
  {
    id: 1,
    text: "I enjoy solving complex mathematical problems and equations",
    options: [
      { text: "Strongly Agree", scores: { science: 3, commerce: 2, arts: 0, vocational: 1 } },
      { text: "Agree", scores: { science: 2, commerce: 1, arts: 0, vocational: 0 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 0, commerce: 0, arts: 2, vocational: 1 } },
      { text: "Strongly Disagree", scores: { science: 0, commerce: 0, arts: 3, vocational: 2 } }
    ]
  },
  {
    id: 2,
    text: "I love creating art, music, or writing stories",
    options: [
      { text: "Strongly Agree", scores: { science: 0, commerce: 0, arts: 3, vocational: 1 } },
      { text: "Agree", scores: { science: 0, commerce: 0, arts: 2, vocational: 1 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 1, commerce: 2, arts: 0, vocational: 1 } },
      { text: "Strongly Disagree", scores: { science: 2, commerce: 3, arts: 0, vocational: 0 } }
    ]
  },
  {
    id: 3,
    text: "I'm interested in how businesses operate and make money",
    options: [
      { text: "Strongly Agree", scores: { science: 0, commerce: 3, arts: 0, vocational: 1 } },
      { text: "Agree", scores: { science: 0, commerce: 2, arts: 0, vocational: 1 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 2, commerce: 0, arts: 1, vocational: 1 } },
      { text: "Strongly Disagree", scores: { science: 3, commerce: 0, arts: 2, vocational: 0 } }
    ]
  },
  {
    id: 4,
    text: "I prefer working with my hands and building things",
    options: [
      { text: "Strongly Agree", scores: { science: 1, commerce: 0, arts: 1, vocational: 3 } },
      { text: "Agree", scores: { science: 1, commerce: 0, arts: 1, vocational: 2 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 1, commerce: 2, arts: 2, vocational: 0 } },
      { text: "Strongly Disagree", scores: { science: 0, commerce: 3, arts: 3, vocational: 0 } }
    ]
  },
  {
    id: 5,
    text: "I enjoy conducting experiments and observing results",
    options: [
      { text: "Strongly Agree", scores: { science: 3, commerce: 0, arts: 0, vocational: 1 } },
      { text: "Agree", scores: { science: 2, commerce: 0, arts: 0, vocational: 1 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 0, commerce: 1, arts: 2, vocational: 1 } },
      { text: "Strongly Disagree", scores: { science: 0, commerce: 2, arts: 3, vocational: 2 } }
    ]
  },
  {
    id: 6,
    text: "I'm good at managing money and budgets",
    options: [
      { text: "Strongly Agree", scores: { science: 0, commerce: 3, arts: 0, vocational: 1 } },
      { text: "Agree", scores: { science: 0, commerce: 2, arts: 0, vocational: 1 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 1, commerce: 0, arts: 2, vocational: 1 } },
      { text: "Strongly Disagree", scores: { science: 2, commerce: 0, arts: 3, vocational: 2 } }
    ]
  },
  {
    id: 7,
    text: "I love reading novels and poetry",
    options: [
      { text: "Strongly Agree", scores: { science: 0, commerce: 0, arts: 3, vocational: 0 } },
      { text: "Agree", scores: { science: 0, commerce: 0, arts: 2, vocational: 0 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 2, commerce: 2, arts: 0, vocational: 2 } },
      { text: "Strongly Disagree", scores: { science: 3, commerce: 3, arts: 0, vocational: 3 } }
    ]
  },
  {
    id: 8,
    text: "I enjoy learning about different cultures and languages",
    options: [
      { text: "Strongly Agree", scores: { science: 1, commerce: 1, arts: 3, vocational: 0 } },
      { text: "Agree", scores: { science: 1, commerce: 1, arts: 2, vocational: 0 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 1, commerce: 2, arts: 0, vocational: 2 } },
      { text: "Strongly Disagree", scores: { science: 2, commerce: 3, arts: 0, vocational: 3 } }
    ]
  },
  {
    id: 9,
    text: "I'm interested in technology and how computers work",
    options: [
      { text: "Strongly Agree", scores: { science: 3, commerce: 1, arts: 0, vocational: 2 } },
      { text: "Agree", scores: { science: 2, commerce: 1, arts: 0, vocational: 2 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 0, commerce: 1, arts: 2, vocational: 0 } },
      { text: "Strongly Disagree", scores: { science: 0, commerce: 2, arts: 3, vocational: 0 } }
    ]
  },
  {
    id: 10,
    text: "I enjoy taking things apart to see how they work",
    options: [
      { text: "Strongly Agree", scores: { science: 2, commerce: 0, arts: 0, vocational: 3 } },
      { text: "Agree", scores: { science: 2, commerce: 0, arts: 0, vocational: 2 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 0, commerce: 2, arts: 2, vocational: 0 } },
      { text: "Strongly Disagree", scores: { science: 0, commerce: 3, arts: 3, vocational: 0 } }
    ]
  },
  {
    id: 11,
    text: "I'm good at persuading people and selling ideas",
    options: [
      { text: "Strongly Agree", scores: { science: 0, commerce: 3, arts: 1, vocational: 1 } },
      { text: "Agree", scores: { science: 0, commerce: 2, arts: 1, vocational: 1 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 2, commerce: 0, arts: 1, vocational: 1 } },
      { text: "Strongly Disagree", scores: { science: 3, commerce: 0, arts: 2, vocational: 2 } }
    ]
  },
  {
    id: 12,
    text: "I prefer practical subjects over theoretical ones",
    options: [
      { text: "Strongly Agree", scores: { science: 0, commerce: 1, arts: 0, vocational: 3 } },
      { text: "Agree", scores: { science: 0, commerce: 1, arts: 0, vocational: 2 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 2, commerce: 1, arts: 2, vocational: 0 } },
      { text: "Strongly Disagree", scores: { science: 3, commerce: 0, arts: 3, vocational: 0 } }
    ]
  },
  {
    id: 13,
    text: "I enjoy analyzing data and finding patterns",
    options: [
      { text: "Strongly Agree", scores: { science: 3, commerce: 2, arts: 0, vocational: 1 } },
      { text: "Agree", scores: { science: 2, commerce: 2, arts: 0, vocational: 1 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 0, commerce: 0, arts: 2, vocational: 1 } },
      { text: "Strongly Disagree", scores: { science: 0, commerce: 0, arts: 3, vocational: 2 } }
    ]
  },
  {
    id: 14,
    text: "I like helping people solve their problems",
    options: [
      { text: "Strongly Agree", scores: { science: 1, commerce: 1, arts: 2, vocational: 3 } },
      { text: "Agree", scores: { science: 1, commerce: 1, arts: 2, vocational: 2 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 2, commerce: 2, arts: 0, vocational: 0 } },
      { text: "Strongly Disagree", scores: { science: 3, commerce: 3, arts: 0, vocational: 0 } }
    ]
  },
  {
    id: 15,
    text: "I'm interested in how the stock market works",
    options: [
      { text: "Strongly Agree", scores: { science: 0, commerce: 3, arts: 0, vocational: 0 } },
      { text: "Agree", scores: { science: 0, commerce: 2, arts: 0, vocational: 0 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 2, commerce: 0, arts: 2, vocational: 2 } },
      { text: "Strongly Disagree", scores: { science: 3, commerce: 0, arts: 3, vocational: 3 } }
    ]
  },
  {
    id: 16,
    text: "I enjoy creative writing and storytelling",
    options: [
      { text: "Strongly Agree", scores: { science: 0, commerce: 0, arts: 3, vocational: 0 } },
      { text: "Agree", scores: { science: 0, commerce: 0, arts: 2, vocational: 0 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 2, commerce: 2, arts: 0, vocational: 2 } },
      { text: "Strongly Disagree", scores: { science: 3, commerce: 3, arts: 0, vocational: 3 } }
    ]
  },
  {
    id: 17,
    text: "I like working on cars or fixing mechanical things",
    options: [
      { text: "Strongly Agree", scores: { science: 1, commerce: 0, arts: 0, vocational: 3 } },
      { text: "Agree", scores: { science: 1, commerce: 0, arts: 0, vocational: 2 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 1, commerce: 2, arts: 2, vocational: 0 } },
      { text: "Strongly Disagree", scores: { science: 0, commerce: 3, arts: 3, vocational: 0 } }
    ]
  },
  {
    id: 18,
    text: "I'm fascinated by how the human body works",
    options: [
      { text: "Strongly Agree", scores: { science: 3, commerce: 0, arts: 0, vocational: 1 } },
      { text: "Agree", scores: { science: 2, commerce: 0, arts: 0, vocational: 1 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 0, commerce: 2, arts: 2, vocational: 1 } },
      { text: "Strongly Disagree", scores: { science: 0, commerce: 3, arts: 3, vocational: 2 } }
    ]
  },
  {
    id: 19,
    text: "I enjoy organizing events and managing teams",
    options: [
      { text: "Strongly Agree", scores: { science: 0, commerce: 3, arts: 1, vocational: 1 } },
      { text: "Agree", scores: { science: 0, commerce: 2, arts: 1, vocational: 1 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 2, commerce: 0, arts: 1, vocational: 1 } },
      { text: "Strongly Disagree", scores: { science: 3, commerce: 0, arts: 2, vocational: 2 } }
    ]
  },
  {
    id: 20,
    text: "I like drawing, painting, or graphic design",
    options: [
      { text: "Strongly Agree", scores: { science: 0, commerce: 0, arts: 3, vocational: 1 } },
      { text: "Agree", scores: { science: 0, commerce: 0, arts: 2, vocational: 1 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 2, commerce: 2, arts: 0, vocational: 1 } },
      { text: "Strongly Disagree", scores: { science: 3, commerce: 3, arts: 0, vocational: 2 } }
    ]
  },
  {
    id: 21,
    text: "I'm interested in environmental issues and sustainability",
    options: [
      { text: "Strongly Agree", scores: { science: 3, commerce: 1, arts: 2, vocational: 1 } },
      { text: "Agree", scores: { science: 2, commerce: 1, arts: 2, vocational: 1 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 0, commerce: 2, arts: 0, vocational: 1 } },
      { text: "Strongly Disagree", scores: { science: 0, commerce: 3, arts: 0, vocational: 2 } }
    ]
  },
  {
    id: 22,
    text: "I enjoy learning about history and historical events",
    options: [
      { text: "Strongly Agree", scores: { science: 0, commerce: 1, arts: 3, vocational: 0 } },
      { text: "Agree", scores: { science: 0, commerce: 1, arts: 2, vocational: 0 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 2, commerce: 1, arts: 0, vocational: 2 } },
      { text: "Strongly Disagree", scores: { science: 3, commerce: 2, arts: 0, vocational: 3 } }
    ]
  },
  {
    id: 23,
    text: "I like learning about cooking and culinary arts",
    options: [
      { text: "Strongly Agree", scores: { science: 1, commerce: 1, arts: 2, vocational: 3 } },
      { text: "Agree", scores: { science: 1, commerce: 1, arts: 2, vocational: 2 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 1, commerce: 2, arts: 0, vocational: 0 } },
      { text: "Strongly Disagree", scores: { science: 2, commerce: 3, arts: 0, vocational: 0 } }
    ]
  },
  {
    id: 24,
    text: "I'm good at understanding and following instructions",
    options: [
      { text: "Strongly Agree", scores: { science: 2, commerce: 2, arts: 1, vocational: 3 } },
      { text: "Agree", scores: { science: 2, commerce: 2, arts: 1, vocational: 2 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 0, commerce: 0, arts: 2, vocational: 0 } },
      { text: "Strongly Disagree", scores: { science: 0, commerce: 0, arts: 3, vocational: 0 } }
    ]
  },
  {
    id: 25,
    text: "I enjoy debating and discussing different viewpoints",
    options: [
      { text: "Strongly Agree", scores: { science: 1, commerce: 2, arts: 3, vocational: 0 } },
      { text: "Agree", scores: { science: 1, commerce: 2, arts: 2, vocational: 0 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 2, commerce: 0, arts: 0, vocational: 2 } },
      { text: "Strongly Disagree", scores: { science: 3, commerce: 0, arts: 0, vocational: 3 } }
    ]
  },
  {
    id: 26,
    text: "I'm interested in space exploration and astronomy",
    options: [
      { text: "Strongly Agree", scores: { science: 3, commerce: 0, arts: 1, vocational: 0 } },
      { text: "Agree", scores: { science: 2, commerce: 0, arts: 1, vocational: 0 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 0, commerce: 2, arts: 1, vocational: 2 } },
      { text: "Strongly Disagree", scores: { science: 0, commerce: 3, arts: 2, vocational: 3 } }
    ]
  },
  {
    id: 27,
    text: "I like planning and organizing events or projects",
    options: [
      { text: "Strongly Agree", scores: { science: 1, commerce: 3, arts: 1, vocational: 2 } },
      { text: "Agree", scores: { science: 1, commerce: 2, arts: 1, vocational: 2 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 1, commerce: 0, arts: 2, vocational: 0 } },
      { text: "Strongly Disagree", scores: { science: 2, commerce: 0, arts: 3, vocational: 0 } }
    ]
  },
  {
    id: 28,
    text: "I enjoy playing musical instruments or composing music",
    options: [
      { text: "Strongly Agree", scores: { science: 0, commerce: 0, arts: 3, vocational: 1 } },
      { text: "Agree", scores: { science: 0, commerce: 0, arts: 2, vocational: 1 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 2, commerce: 2, arts: 0, vocational: 1 } },
      { text: "Strongly Disagree", scores: { science: 3, commerce: 3, arts: 0, vocational: 2 } }
    ]
  },
  {
    id: 29,
    text: "I'm interested in learning about different career opportunities",
    options: [
      { text: "Strongly Agree", scores: { science: 1, commerce: 3, arts: 2, vocational: 2 } },
      { text: "Agree", scores: { science: 1, commerce: 2, arts: 2, vocational: 2 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 2, commerce: 0, arts: 0, vocational: 0 } },
      { text: "Strongly Disagree", scores: { science: 3, commerce: 0, arts: 0, vocational: 0 } }
    ]
  },
  {
    id: 30,
    text: "I prefer working with concrete materials rather than abstract concepts",
    options: [
      { text: "Strongly Agree", scores: { science: 0, commerce: 1, arts: 0, vocational: 3 } },
      { text: "Agree", scores: { science: 0, commerce: 1, arts: 0, vocational: 2 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 2, commerce: 1, arts: 2, vocational: 0 } },
      { text: "Strongly Disagree", scores: { science: 3, commerce: 0, arts: 3, vocational: 0 } }
    ]
  },
  {
    id: 31,
    text: "I enjoy learning about psychology and human behavior",
    options: [
      { text: "Strongly Agree", scores: { science: 2, commerce: 1, arts: 3, vocational: 1 } },
      { text: "Agree", scores: { science: 2, commerce: 1, arts: 2, vocational: 1 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 0, commerce: 2, arts: 0, vocational: 1 } },
      { text: "Strongly Disagree", scores: { science: 0, commerce: 3, arts: 0, vocational: 2 } }
    ]
  },
  {
    id: 32,
    text: "I like working in teams and collaborating with others",
    options: [
      { text: "Strongly Agree", scores: { science: 1, commerce: 3, arts: 2, vocational: 2 } },
      { text: "Agree", scores: { science: 1, commerce: 2, arts: 2, vocational: 2 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 2, commerce: 0, arts: 1, vocational: 0 } },
      { text: "Strongly Disagree", scores: { science: 3, commerce: 0, arts: 0, vocational: 0 } }
    ]
  },
  {
    id: 33,
    text: "I'm interested in fashion and style trends",
    options: [
      { text: "Strongly Agree", scores: { science: 0, commerce: 2, arts: 3, vocational: 1 } },
      { text: "Agree", scores: { science: 0, commerce: 2, arts: 2, vocational: 1 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 2, commerce: 0, arts: 0, vocational: 1 } },
      { text: "Strongly Disagree", scores: { science: 3, commerce: 0, arts: 0, vocational: 2 } }
    ]
  },
  {
    id: 34,
    text: "I enjoy learning about different types of engineering",
    options: [
      { text: "Strongly Agree", scores: { science: 3, commerce: 0, arts: 0, vocational: 2 } },
      { text: "Agree", scores: { science: 2, commerce: 0, arts: 0, vocational: 2 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 0, commerce: 2, arts: 2, vocational: 0 } },
      { text: "Strongly Disagree", scores: { science: 0, commerce: 3, arts: 3, vocational: 0 } }
    ]
  },
  {
    id: 35,
    text: "I'm good at public speaking and presentations",
    options: [
      { text: "Strongly Agree", scores: { science: 0, commerce: 3, arts: 2, vocational: 1 } },
      { text: "Agree", scores: { science: 0, commerce: 2, arts: 2, vocational: 1 } },
      { text: "Neutral", scores: { science: 1, commerce: 1, arts: 1, vocational: 1 } },
      { text: "Disagree", scores: { science: 2, commerce: 0, arts: 0, vocational: 1 } },
      { text: "Strongly Disagree", scores: { science: 3, commerce: 0, arts: 0, vocational: 2 } }
    ]
  }
];

// Function to get random questions
function getRandomQuestions(count = 10) {
  const shuffled = [...questionPool].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}