// Lists from the deck (D:\ecco\Chairman Book Launch - Roll out (1).pptx, revised 8 Dec), word for word. Shared by the pitch and the demo.

export const DAY = 864e5;
export const DAY1 = new Date('2026-12-01T00:00:00+05:30'); // deck slides 3 + 10: SRK opens the 100 stories on Day 17 = 17 December 2026
export const LAUNCH = new Date('2027-01-09T00:00:00+05:30'); // launch day, 9 January 2027
export const DAYS = Math.round((LAUNCH - DAY1) / DAY) + 1; // Day 1 … launch day = Day 40

// deck slide 13
export const audiences = [
  { name: 'The Builders', line: 'Founders, entrepreneurs, small business owners' },
  { name: 'The Achievers', line: 'Athletes, artists, performers, aspiring professionals' },
  { name: 'The Change Makers', line: 'People building community, education or social impact' },
  { name: 'The Breakthrough Seekers', line: 'First-generation graduates, students, barrier-breakers' },
  { name: 'The Dreamers', line: 'People pursuing an unconventional or deeply personal ambition' },
];

// deck slide 15
export const chapters = [
  ['01 / About you', 'Name • age • city/state • email • photograph • mobile • occupation'],
  ['02 / Your dream', 'What is the one dream you are working towards? Why does it matter? When did it begin?'],
  ['03 / The odds', 'Biggest obstacle? A moment you nearly gave up? What made you continue?'],
  ['04 / Your journey', 'What have you done so far? What are you proud of? Who or what supports you?'],
  ['05 / The future', 'What is your next step? Who else could benefit? What does Against All Odds mean to you?'],
];

// deck slide 3, in the deck's order; content seeding runs Day 1 to launch day (team note, 8 Dec). Day 1 = 1 Dec 2026,
// launch day = 9 Jan 2027 = Day 40. Oprah's POV dropped; #ThenAndNow takes its place from 15 Dec (user, 8 Dec).
export const phases = [
  { name: 'Own the space', days: 'Day 1', from: 1, to: 1, line: 'Secure and block social media handle and page for the campaign' },
  { name: 'Stories of Perseverance', days: 'Day 1 – Day 5', from: 1, to: 5, line: 'The Chairman celebrates 5 inspiring journeys of individuals who dared to dream, faced failure, persevered through setbacks, and ultimately found success, brought to life through a collaboration with the book’s social handle.' },
  { name: 'The Journey Behind the Dream', days: 'Day 6', from: 6, to: 6, line: 'A personal video where the Chairman reflects on his own journey; the dreams, challenges and moments of perseverance that shaped it. He then introduces the book and invites fellow dreamers to share their own stories of ambition, setbacks and success.' },
  { name: 'The People Behind the Journey', days: 'Day 7 – Day 16', from: 7, to: 16, line: 'We turn the spotlight to the Chairman’s family, friends and associates. Through personal notes, cherished memories and anecdotes, they share their reflections on the book and reveal how its stories have inspired them personally.' },
  { name: 'The 100 stories begin', days: 'Day 17 – till launch day', from: 17, to: 40, line: 'Bringing together our CAT-A faces from industry to talk about their story, with a mention of the book. Each video is tied with a common closing line, inviting dreamers to share their stories, starting with SRK.' },
  { name: 'Content seeding', days: 'Day 1 – launch day', from: 1, to: 40, line: 'Amplify the narrative through archival clips of the Chairman and the specially created resume video simultaneously with 100 stories where they share personal stories of failure, highlighting how the Chairman’s journey resonates with their own struggles and inviting dreamers.' },
  { name: '#ThenAndNow', days: 'Day 15 – launch day', from: 15, to: 40, line: 'Then: an old photograph from their early days, first job, first performance, first office or initial breakthrough. Now: where they stand today and what they have built. Amplified via celebrity posting (stories), later picked up organically.' },
];
