// Lists from the deck (D:\ecco\Chairman Book Launch - Roll out.pptx), word for word. Shared by the pitch and the demo.

export const DAY = 864e5;
export const DAY1 = new Date('2026-12-08T00:00:00+05:30'); // deck slide 6: SRK opens the campaign on 8 December 2026
export const LAUNCH = new Date('2027-01-09T00:00:00+05:30'); // the closing lines: "see you on 9th January 2027"

// deck slide 11
export const audiences = [
  { name: 'The Builders', line: 'Founders, entrepreneurs, small business owners' },
  { name: 'The Achievers', line: 'Athletes, artists, performers, aspiring professionals' },
  { name: 'The Change Makers', line: 'People building community, education or social impact' },
  { name: 'The Breakthrough Seekers', line: 'First-generation graduates, students, barrier-breakers' },
  { name: 'The Dreamers', line: 'People pursuing an unconventional or deeply personal ambition' },
];

// deck slide 13
export const chapters = [
  ['01 / About you', 'Name • age • city/state • email • photograph • mobile • occupation'],
  ['02 / Your dream', 'What is the one dream you are working towards? Why does it matter? When did it begin?'],
  ['03 / The odds', 'Biggest obstacle? A moment you nearly gave up? What made you continue?'],
  ['04 / Your journey', 'What have you done so far? What are you proud of? Who or what supports you?'],
  ['05 / The future', 'What is your next step? Who else could benefit? What does Against All Odds mean to you?'],
];

// deck slide 3, in day order. Day numbers count from Day 1 = 8 Dec 2026; launch day = 9 Jan 2027 (Day 33).
export const phases = [
  { name: 'Own the space', days: 'Day 1', from: 1, to: 1, line: 'Secure and block social media handle and page for the campaign' },
  { name: 'The first stories', days: 'Day 1 – Day 5', from: 1, to: 5, line: 'Five celebrities change their bios to Against All Odds and share personal stories of failure, ending with a hint of an extraordinary success story coming soon' },
  { name: 'Reveal & contest', days: 'Day 6', from: 6, to: 6, line: 'Open the floor to 100 dreamers to share their aspirations, with select entries receiving an event invite' },
  { name: 'To Sir, With Love', days: 'Day 7 – Day 16', from: 7, to: 16, line: 'Friends, family and employees share personal notes celebrating the man behind the journey' },
  { name: 'Content seeding', days: 'Day 15 – Day 30', from: 15, to: 30, line: 'Amplify the narrative through archival clips of the Chairman and the specially created resume video' },
  { name: 'The 100 stories continue', days: 'Day 17 – till launch day', from: 17, to: 33, line: 'Sustain the stories of failure momentum with 4–5 celebrity collaborations every day' },
  { name: 'The big reveal', days: 'Launch day', from: 33, to: 33, line: 'An exclusive virtual interaction between Oprah and the Chairman reveals the book launch date and the significance of launching it in Mumbai' },
];
