/*
  PUZZLES: the only file you need to edit to add puzzles.

  HOW TO ADD A PUZZLE
  Copy any puzzle block below, paste it at the very end of the list (just before the
  closing bracket), then change the categories and words. New puzzles show up on the
  home screen right away, in the order they appear here.

  RULES
  - Every puzzle has four groups: yellow (easiest), green, blue and purple (hardest).
  - Each group has a category and exactly four words.
  - All 16 words in one puzzle must be different.
  - Keep a comma after every group and after every puzzle block.
  - Add new puzzles at the END. Puzzle numbers come from the order, and players'
    saved progress follows those numbers.
  - Optional: put a | inside a long word to show where it may split onto a second line
    on small phone screens, like 'Tortoise|shell'. The | never shows in the game.

  If something is wrong in a puzzle, the home page shows a red box saying which
  puzzle and what to fix.
*/
const PUZZLES = [
  // Puzzle 1
  {
    yellow:  { category: 'What can you do with your eyes', words: ['See', 'Watch', 'Observe', 'Perceive'] },
    green:   { category: 'What to call a woman formally',  words: ['Miss', 'Lady', 'Ma’am', 'Gentle|woman'] },
    blue:    { category: 'Honda vehicles',                 words: ['Accord', 'Odyssey', 'Fit', 'Element'] },
    purple:  { category: 'Palindromes',                    words: ['Radar', 'Civic', 'Racecar', 'Madam'] },
  },

  // Puzzle 2
  {
    yellow:  { category: 'Class Time',                                   words: ['Pencil', 'Calcu|lator', 'Notebook', 'Laptop'] },
    green:   { category: 'Found in a Minecraft Desert',                  words: ['Village', 'Cacti', 'Water well', 'Temple'] },
    blue:    { category: 'Popular early 2000s musical artists',          words: ['The Strokes', 'Eminem', '*NSYNC', 'TLC'] },
    purple:  { category: 'Words with laptop name homophones at the end', words: ['Adele', 'Oasis', 'Chapel', 'Eraser'] },
  },

  // Puzzle 3
  {
    yellow:  { category: 'Customers might',         words: ['Purchase', 'Buy', 'Get', 'Acquire'] },
    green:   { category: 'Occupations that police', words: ['Cop', 'Sheriff', 'Consta|ble', 'Enforcer'] },
    blue:    { category: 'Nicknames for Batman',    words: ['Ven|geance', 'The Night', 'Detec|tive', 'Dark Knight'] },
    purple:  { category: 'Species of eagle',        words: ['Bald', 'Harpy', 'Golden', 'Black'] },
  },

  // Puzzle 4
  {
    yellow:  { category: 'Five Nights at Freddy’s', words: ['Five', 'Nights', 'At', 'Freddy’s'] },
    green:   { category: 'Back to the Future',      words: ['Back', 'To', 'The', 'Future'] },
    blue:    { category: 'Fifty Shades of Grey',    words: ['Fifty', 'Shades', 'Of', 'Grey'] },
    purple:  { category: 'Bob Marley: One Love',    words: ['Bob', 'Marley', 'One', 'Love'] },
  },

  // Puzzle 5
  {
    yellow:  { category: 'Three Letter Words',             words: ['The', 'And', 'Saw', 'Wet'] },
    green:   { category: 'Tennis Scoring',                 words: ['Fifteen', 'Love', 'Thirty', 'Forty'] },
    blue:    { category: 'Last Words in Star Wars Titles', words: ['Hope', 'Menace', 'Clones', 'Awakens'] },
    purple:  { category: 'Minecraft Wood Types',           words: ['Pale', 'Oak', 'Birch', 'Warped'] },
  },

  // Puzzle 6
  {
    yellow:  { category: 'Textures',          words: ['Soft', 'Coarse', 'Squishy', 'Slippery'] },
    green:   { category: 'Sports',            words: ['Baseball', 'Hockey', 'Cricket', 'Tennis'] },
    blue:    { category: 'Phonetic Alphabet', words: ['Echo', 'Romeo', 'Papa', 'Golf'] },
    purple:  { category: 'Cat Breeds',        words: ['Tabby', 'Tortoise|shell', 'Calico', 'Solid'] },
  },

  // Puzzle 7
  {
    yellow:  { category: 'American Sport Leagues',         words: ['NFL', 'NBA', 'NHL', 'MLB'] },
    green:   { category: 'Common Messaging Abbreviations', words: ['LFG', 'BTW', 'IMO', 'NGL'] },
    blue:    { category: 'Colleges and Universities',      words: ['CSUN', 'SMU', 'MIT', 'RPI'] },
    purple:  { category: '3D Printing Materials',          words: ['PLA', 'TPU', 'ABS', 'PETG'] },
  },

  // Puzzle 8
  {
    yellow:  { category: 'Words Containing Z',                          words: ['Zero', 'Ozone', 'Organize', 'Lazy'] },
    green:   { category: 'First Four Prime Numbers',                    words: ['Two', 'Three', 'Five', 'Seven'] },
    blue:    { category: 'Students on a College Campus Sunday Morning', words: ['Tired', 'Hungover', 'Injured', 'Broke'] },
    purple:  { category: 'Words With Two Syllables Starting With B',    words: ['Bullfrog', 'Beside', 'Because', 'Baffle'] },
  },

  // Puzzle 9
  {
    yellow:  { category: 'Fruits',       words: ['Lemon', 'Orange', 'Grape|fruit', 'Kiwi'] },
    green:   { category: 'To Note',      words: ['Report', 'Document', 'Record', 'Log'] },
    blue:    { category: '______ Meter', words: ['Pico', 'Chrono', 'Speedo', 'Odo'] },
    purple:  { category: 'Key ______',   words: ['Board', 'Lime', 'Note', 'Card'] },
  },
];
