import type { Difficulty, Question, Show } from '../types'

type Row = [Show, Difficulty, string, string[], number, string, string]
const RATE: Record<Difficulty, number> = { easy: 0.85, medium: 0.55, hard: 0.25 }

// Curated starter bank. Every entry is an UNVERIFIED DRAFT until checked against a
// trusted source (see STATUS.md). Rates are provisional difficulty estimates, not player data.
const rows: Row[] = [
  ['Friends', 'easy', 'What is the name of Ross\u2019s pet monkey?', ['Marcel', 'Bobo', 'Clyde', 'Rizzo'], 0, 'Marcel is Ross\u2019s capuchin monkey.', 'Characters'],
  ['Friends', 'medium', 'Which soap opera character does Joey play?', ['Dr. Ben Hartley', 'Dr. Drake Ramoray', 'Dr. Jack Ryan', 'Dr. Tom Hale'], 1, 'Joey plays Dr. Drake Ramoray on Days of Our Lives.', 'Characters'],
  ['Friends', 'hard', 'What is the apartment number of Monica\u2019s apartment?', ['19', '4', '15', '20'], 3, 'Monica\u2019s apartment is number 20; Joey and Chandler live in 19.', 'Locations'],
  ['The Office (US)', 'easy', 'What is the name of the company Michael Scott starts after leaving Dunder Mifflin?', ['Scott\u2019s Tots Paper', 'Michael Scott Paper Company', 'Scranton Paper Co.', 'Prince Family Paper'], 1, 'He founds the Michael Scott Paper Company.', 'Storylines'],
  ['The Office (US)', 'medium', 'What crop does Dwight Schrute grow on his family farm?', ['Corn', 'Soybeans', 'Beets', 'Potatoes'], 2, 'Schrute Farms is a beet farm.', 'Characters'],
  ['The Office (US)', 'hard', 'Which university did Andy Bernard attend?', ['Yale', 'Dartmouth', 'Harvard', 'Cornell'], 3, 'Andy is a proud Cornell graduate.', 'Character history'],
  ['Brooklyn Nine-Nine', 'easy', 'What is the name of Captain Holt\u2019s dog?', ['Cheddar', 'Biscuit', 'Pretzel', 'Gouda'], 0, 'Holt\u2019s corgi is named Cheddar.', 'Characters'],
  ['Brooklyn Nine-Nine', 'medium', 'What is the name of the annual competition between Jake and Captain Holt?', ['The Great Pursuit', 'The Precinct Games', 'The Halloween Heist', 'The Brooklyn Cup'], 2, 'The Halloween Heist is their yearly contest.', 'Recurring jokes'],
  ['Brooklyn Nine-Nine', 'hard', 'What is Detective Scully\u2019s first name?', ['Gary', 'Norm', 'Paul', 'Hank'], 1, 'Scully is Norm Scully, partner of Michael Hitchcock.', 'Supporting characters'],
  ['How I Met Your Mother', 'easy', 'What is the name of the bar the main characters regularly visit?', ['Paddy\u2019s', 'The Drunken Clam', 'Moe\u2019s', 'MacLaren\u2019s'], 3, 'The gang\u2019s regular bar is MacLaren\u2019s.', 'Locations'],
  ['How I Met Your Mother', 'medium', 'What is the name of Robin\u2019s teen pop star alter ego?', ['Robin Glitter', 'Robin Sparkles', 'Robin Starlight', 'Robin Shimmer'], 1, 'Robin Sparkles is her Canadian pop persona.', 'Character history'],
  ['How I Met Your Mother', 'hard', 'Which university did Ted Mosby attend?', ['Columbia', 'NYU', 'Wesleyan', 'Princeton'], 2, 'Ted attended Wesleyan University.', 'Character history'],
  ['Modern Family', 'easy', 'What is Phil Dunphy\u2019s profession?', ['Lawyer', 'Real estate agent', 'Teacher', 'Dentist'], 1, 'Phil is a realtor.', 'Characters'],
  ['Modern Family', 'medium', 'What does Jay Pritchett\u2019s company manufacture?', ['Closets', 'Windows', 'Doors', 'Kitchens'], 0, 'Jay runs Pritchett\u2019s Closets.', 'Characters'],
  ['Modern Family', 'hard', 'What breed is Jay\u2019s dog Stella?', ['Pug', 'Beagle', 'Poodle', 'Bulldog'], 3, 'Stella is a bulldog.', 'Characters'],
  ['The Big Bang Theory', 'easy', 'Where does Penny work when the series begins?', ['The Cheesecake Factory', 'A coffee shop', 'A bookstore', 'A bank'], 0, 'Penny waits tables at The Cheesecake Factory.', 'Characters'],
  ['The Big Bang Theory', 'medium', 'How many times does Sheldon knock on a door?', ['Two', 'Three', 'Four', 'Five'], 1, 'He knocks three times, saying the person\u2019s name each time.', 'Recurring jokes'],
  ['The Big Bang Theory', 'hard', 'What is the highest degree Howard Wolowitz holds?', ['PhD', 'Bachelor\u2019s degree', 'Master\u2019s degree', 'Associate degree'], 2, 'Howard has a master\u2019s degree in engineering from MIT.', 'Character history'],
]

export const QUESTIONS: Question[] = rows.map(([show, difficulty, text, options, correctIndex, explanation, category], i) => ({
  id: `seed-${String(i + 1).padStart(3, '0')}`,
  show, format: 'multiple_choice', text, options, correctIndex, explanation, difficulty, category,
  source: 'curated-seed (needs verification)',
  provisionalCorrectRate: RATE[difficulty],
  rarityIsProvisional: true,
  validation: 'unverified_draft',
  createdAt: '2026-12-19T00:00:00Z',
}))
