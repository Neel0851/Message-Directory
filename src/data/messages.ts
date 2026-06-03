import { Message } from '../types';

const now = new Date();
function daysAgo(n: number) {
  return new Date(now.getTime() - n * 24 * 60 * 60 * 1000).toISOString();
}

const messages: Message[] = [
  // You
  { id: 'y1', categoryId: 'you', text: "Remember to breathe — you're doing great.", date: daysAgo(1) },
  { id: 'y2', categoryId: 'you', text: "Set small goals today and celebrate progress.", date: daysAgo(3) },
  { id: 'y3', categoryId: 'you', text: "A kind day starts with a kind thought.", date: daysAgo(7) },

  // Home
  { id: 'h1', categoryId: 'home', text: "Don't forget to water the plants.", date: daysAgo(2) },
  { id: 'h2', categoryId: 'home', text: "Groceries: eggs, spinach, milk.", date: daysAgo(4) },
  { id: 'h3', categoryId: 'home', text: "Friday is cleaning day — upbeat playlist!", date: daysAgo(6) },

  // Love
  { id: 'l1', categoryId: 'love', text: "You are seen, you are loved.", date: daysAgo(1) },
  { id: 'l2', categoryId: 'love', text: "Leave a little note for someone special.", date: daysAgo(5) },
  { id: 'l3', categoryId: 'love', text: "Small surprises make big memories.", date: daysAgo(10) },

  // Family
  { id: 'f1', categoryId: 'family', text: "Call grandma this weekend.", date: daysAgo(2) },
  { id: 'f2', categoryId: 'family', text: "Plan a family movie night.", date: daysAgo(6) },
  { id: 'f3', categoryId: 'family', text: "Share old photos and stories.", date: daysAgo(12) },

  // Friends
  { id: 'fr1', categoryId: 'friends', text: "Group dinner on Saturday?", date: daysAgo(3) },
  { id: 'fr2', categoryId: 'friends', text: "Send a meme to brighten a friend's day.", date: daysAgo(7) },
  { id: 'fr3', categoryId: 'friends', text: "Plan a short hike to disconnect.", date: daysAgo(9) },

  // School
  { id: 's1', categoryId: 'school', text: "Review notes before class tomorrow.", date: daysAgo(1) },
  { id: 's2', categoryId: 'school', text: "Start that assignment early to avoid rush.", date: daysAgo(4) },
  { id: 's3', categoryId: 'school', text: "Group study helps retention.", date: daysAgo(8) },
];

export default messages;
