export interface Memory {
  id: number;
  title: string;
  description: string;
  imageKey: string;
  date: string;
  quote: string;
}

export const memories: Memory[] = [
  {
    id: 1,
    title: "The Day We First Met",
    description: "The very first time we met — two strangers who had no idea how much they'd come to mean to each other. This moment started it all.",
    imageKey: "gallery-first-met",
    date: "The Beginning",
    quote: "Where our story began",
  },
  {
    id: 2,
    title: "Our 2nd Lunch Date",
    description: "A memorable lunch date that brought us even closer. Good food, great company, and a connection that kept growing stronger.",
    imageKey: "gallery-lunch-date",
    date: "Early Days",
    quote: "Every meal with you is a celebration",
  },
  {
    id: 3,
    title: "Officially Together — March 9th",
    description: "The day we made it official. March 9th — the day two hearts decided they belonged together, no more doubts, just us.",
    imageKey: "gallery-official",
    date: "March 9th",
    quote: "The day I became yours, and you became mine",
  },
  {
    id: 4,
    title: "Our First Festival Together",
    description: "Dressed up, smiling wide, and celebrating our first festival side by side. A tradition that started here and will last forever.",
    imageKey: "gallery-festival",
    date: "Festival Season",
    quote: "Every festival is brighter with you",
  },
  {
    id: 5,
    title: "First Movie Together — Drishyam 3",
    description: "Our very first movie date! Drishyam 3 on the big screen, but honestly, the best part was just being next to you.",
    imageKey: "gallery-movie",
    date: "Movie Night",
    quote: "You're my favorite story",
  },
  {
    id: 6,
    title: "First Shopping Together",
    description: "Our first shopping trip — trying things on, laughing at silly choices, and making even a mall feel like an adventure.",
    imageKey: "gallery-shopping",
    date: "Shopping Day",
    quote: "Every moment with you is a treasure",
  },
  {
    id: 7,
    title: "First Outing Together",
    description: "Our first real outing — sitting on the grass, soaking in the moment, just happy to be together in the open air.",
    imageKey: "gallery-outing",
    date: "Our First Outing",
    quote: "With you, everywhere feels like home",
  },
  {
    id: 8,
    title: "First Travel Together",
    description: "Our first trip together! The excitement of traveling side by side, sharing laughs, and creating memories on the road.",
    imageKey: "gallery-travel",
    date: "Travel Day",
    quote: "The journey is beautiful with you",
  },
  {
    id: 9,
    title: "Your First Birthday Together",
    description: "Celebrating your birthday together for the first time — cake, smiles, and a whole lot of love. Here's to many more!",
    imageKey: "gallery-birthday",
    date: "Birthday Celebration",
    quote: "Happy birthday to my favorite person",
  },
];
