// Slider quotes, keyed by image filename in src/img/slides/.
// A slide shows only when its image exists, so to add one: drop the still (landscape,
// at least 1920×1080, JPG) into src/img/slides/ under the name below and push.
// `position` is the CSS object-position used when the photo is cropped on narrow screens.
export default {
  'back_to_the_future.jpg': { quote: 'Roads? Where we’re going, we don’t need roads.', film: 'Back to the Future', year: 1985 },
  'karatekid.jpg': { quote: 'Wax on, wax off.', film: 'The Karate Kid', year: 1984 },
  'lord.jpg': { quote: 'My precious.', film: 'The Lord of the Rings', year: 2001 },
  'forrest.jpg': { quote: 'Mama says, ‘Stupid is as stupid does.’', film: 'Forrest Gump', year: 1994 },
  'buzz.jpg': { quote: 'To infinity and beyond!', film: 'Toy Story', year: 1995 },
  'fightclub.jpg': { quote: 'The first rule of Fight Club is: you do not talk about Fight Club.', film: 'Fight Club', year: 1999 },
  'diehard.jpg': { quote: 'Yippee-ki-yay, motherf—er!', film: 'Die Hard', year: 1988 },
  'starwars.jpg': { quote: 'May the Force be with you.', film: 'Star Wars', year: 1977 },
  'chewie.jpg': { quote: 'Chewie, we’re home.', film: 'Star Wars: The Force Awakens', year: 2015 },
  'braveheart.jpg': { quote: 'They may take our lives, but they’ll never take our freedom!', film: 'Braveheart', year: 1995 },
  'lebowski.jpg': { quote: 'The Dude abides.', film: 'The Big Lebowski', year: 1998 },
  'terminator2.jpg': { quote: 'Hasta la vista, baby.', film: 'Terminator 2: Judgment Day', year: 1991 },
  'scarface.jpg': { quote: 'Say hello to my little friend!', film: 'Scarface', year: 1983 },
  'terminator.jpg': { quote: 'I’ll be back.', film: 'The Terminator', year: 1984 },
  'bond.jpg': { quote: 'Bond. James Bond.', film: 'Dr. No', year: 1962 },
  'batman.jpg': { quote: 'Why so serious?', film: 'The Dark Knight', year: 2008 },

  // Ready to go: these appear once the matching still is added.
  'matrix.jpg': { quote: 'There is no spoon.', film: 'The Matrix', year: 1999, position: '20% 50%' },
  'apollo13.jpg': { quote: 'Houston, we have a problem.', film: 'Apollo 13', year: 1995 },
  'jaws.jpg': { quote: 'You’re gonna need a bigger boat.', film: 'Jaws', year: 1975 },
  'godfather.jpg': { quote: 'I’m gonna make him an offer he can’t refuse.', film: 'The Godfather', year: 1972 },
  'gladiator.jpg': { quote: 'Are you not entertained?', film: 'Gladiator', year: 2000, position: '95% 50%' },
  'topgun.jpg': { quote: 'I feel the need… the need for speed!', film: 'Top Gun', year: 1986 },
  'shawshank.jpg': { quote: 'Get busy living, or get busy dying.', film: 'The Shawshank Redemption', year: 1994, position: '28% 50%' },
  'interstellar.jpg': { quote: 'Mankind was born on Earth. It was never meant to die here.', film: 'Interstellar', year: 2014 },
  'dune.jpg': { quote: 'Fear is the mind-killer.', film: 'Dune', year: 2021, position: '78% 50%' },
  'martian.jpg': { quote: 'I’m gonna have to science the s— out of this.', film: 'The Martian', year: 2015 },
  'inception.jpg': { quote: 'You mustn’t be afraid to dream a little bigger, darling.', film: 'Inception', year: 2010 },
};
