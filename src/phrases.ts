export type NarratorEvent =
  | 'player_join'
  | 'game_start'
  | 'round_intro'
  | 'final_round'
  | 'slow_player'
  | 'slow_player_repeat'
  | 'voting_start'
  | 'lie_reveal_single'
  | 'lie_reveal_multi'
  | 'lie_reveal_sweep'
  | 'lie_reveal_decoy'
  | 'truth_reveal_some'
  | 'truth_reveal_nobody'
  | 'truth_reveal_everyone'
  | 'scoreboard_leader'
  | 'last_place_roast'
  | 'game_winner'
  | 'paused'
  | 'resumed';

export interface PhraseMatrix {
  /** Hand-crafted signature one-liners */
  singles: string[];
  /** Combinatorial 3-part matrix: openers x cores x closers = 1000s of unique lines */
  openers?: string[];
  cores?: string[];
  closers?: string[];
}

export const PHRASE_BANK: Record<NarratorEvent, PhraseMatrix> = {
  player_join: {
    singles: [
      'Look who finally showed up—it\'s {player}!',
      'Welcome to the arena of lies, {player}.',
      '{player} has entered the building! Hide your valuables.',
      'Oh great, {player} is here. Now nobody is safe.',
      'Make some noise for {player}! Or just mild polite clapping.',
      '{player} joined! Statistically, someone has to finish last.',
      'Step right up, {player}! Hope your poker face is warmed up.',
      'Alert the press, {player} figured out how to type four letters!',
    ],
    openers: [
      'Well well well,',
      'Hold everything,',
      'Breaking news:',
      'Ladies and gentlemen,',
      'Sound the alarms,',
      'Look alive everybody,',
      'Fresh off the couch,',
      'Against all odds,',
      'Just in time,',
      'Oh boy,',
    ],
    cores: [
      '{player} just slid into the lobby',
      '{player} has officially joined the chaos',
      '{player} is ready to lie to your faces',
      '{player} brought their phone and questionable morals',
      '{player} just walked onto the stage',
      '{player} is locked, loaded, and ready to bluff',
      '{player} just entered the deception zone',
      '{player} has arrived to ruin friendships',
      '{player} is in the game',
      '{player} made it past the room code boss fight',
    ],
    closers: [
      '—let\'s see how long that confidence lasts.',
      '—good luck, you\'re gonna need it.',
      '—may the sneakiest liar win.',
      '—try not to embarrass yourself!',
      '—your friends already don\'t trust you.',
      '—the crowd goes mildly wild!',
      '—buckle up!',
      '—no pressure or anything.',
    ],
  },

  game_start: {
    singles: [
      'Alright {playerCount} brave souls, let the lying begin!',
      'Welcome to Fibbage Cloud! Remember: the truth is boring, make up something better.',
      'Phones out, trust out the window! Let\'s play!',
      'Time to find out which of your friends is a terrifyingly good liar.',
      'Lights, camera, blatant deception! Here we go!',
    ],
    openers: [
      'Alright everyone,',
      'Showtime, folks!',
      'Let\'s get this party started!',
      'Welcome to the main event!',
      'Grab your phones,',
      'Clear the living room,',
      'Attention all {playerCount} players:',
      'Deep breath everybody,',
    ],
    cores: [
      'we\'ve got {playerCount} players ready to bend the truth',
      'it\'s time to lie straight to your friends\' faces',
      'we\'re about to separate the masterminds from the gullible',
      'friendship is temporary, trivia glory is forever',
      'real facts are about to get ruined by your terrible lies',
      'prepare for total chaos and questionable trivia',
    ],
    closers: [
      'Let\'s kick off Round 1!',
      'May the best bluffer survive!',
      'Eyes on the screen, thumbs on the glass!',
      'Let\'s roll!',
      'No mercy!',
    ],
  },

  round_intro: {
    singles: [
      'Round {round}! Category: {category}. Give me your best lie!',
      'Here comes Round {round}—we\'re diving into {category}.',
      'Round {round} is all about {category}. Fool everybody!',
      'Time for Round {round}! The category is {category}.',
    ],
    openers: [
      'Moving right along to Round {round}!',
      'Here we go, Round {round}!',
      'Next up, Round {round}:',
      'Alright, Round {round} is live!',
      'Fresh off the internet for Round {round}:',
      'Let\'s crank it up for Round {round}!',
    ],
    cores: [
      'Your category is {category}.',
      'We\'re talking {category}.',
      'Get ready for some {category}.',
      'Time to bluff your way through {category}.',
      'Hope you studied {category}—just kidding, make something up.',
    ],
    closers: [
      'Type a believable lie on your phone!',
      'Make it sound smart, or make it hilarious!',
      'Clock is ticking—start fibbing!',
      'Fool your friends and collect the cash!',
      'Don\'t accidentally type the truth!',
    ],
  },

  final_round: {
    singles: [
      'IT\'S THE FINAL ROUND! Double points on everything—anybody can steal this!',
      'Final Round! 2X points! Even last place has a mathematical miracle left!',
      'This is it—the Final Round! Everything is worth DOUBLE!',
    ],
    openers: [
      'Drumroll please—it\'s the FINAL ROUND!',
      'This is the big one! FINAL ROUND!',
      'All or nothing! FINAL ROUND!',
      'Everything comes down to this—FINAL ROUND!',
    ],
    cores: [
      'Every lie and every truth is worth DOUBLE POINTS.',
      'We\'re doubling the stakes on {category}.',
      'Points are 2X—so bring your absolute A-game.',
      'Double points means nobody is safe on that scoreboard.',
    ],
    closers: [
      'Make this last lie legendary!',
      'Leave it all on the keyboard!',
      'Go big or go home!',
      'Let\'s finish with a bang!',
    ],
  },

  slow_player: {
    singles: [
      'What\'s up {player}? Having a rough time?',
      'Earth to {player}! The timer is not a suggestion!',
      'Hey {player}, we\'re all waiting on your Pulitzer-Prize-winning lie.',
      '{player}, did your phone fall asleep or did you?',
      'Just waiting on {player}... no rush, we only have all night.',
      'Yo {player}! Type literally anything before the buzzer!',
      'Paging {player} to the keyboard! Paging {player}!',
      '{player} is overthinking this like it\'s a job interview.',
      'Come on {player}, even a terrible lie is better than nothing!',
      'Someone poke {player}, I think they froze.',
    ],
    openers: [
      'What\'s up {player}?',
      'Hey {player},',
      'Earth to {player}!',
      'Hello? {player}?',
      'Quick check-in on {player}:',
      'Uh, {player}...',
      'Excuse me {player},',
      'Yo {player},',
      'Friendly reminder for {player}:',
      'Meanwhile, in {player}\'s corner:',
    ],
    cores: [
      'having a rough time over there?',
      'did your thumbs forget how to type?',
      'are you writing a whole novel on that phone?',
      'everyone else is already done and staring at you.',
      'the clock is ticking louder than your thoughts.',
      'you know there\'s a "Lie For Me" button, right?',
      'we\'re growing old waiting for your answer.',
      'is the Wi-Fi slow or is it just your brain?',
      'you\'re holding up the entire studio audience!',
      'even a random vegetable would work right now.',
    ],
    closers: [
      'Hurry it up!',
      'Lock it in!',
      'Time\'s almost up!',
      'Hit submit already!',
      'Chop chop!',
      'Don\'t leave us hanging!',
      'Move those thumbs!',
      'Tick tock!',
    ],
  },

  slow_player_repeat: {
    singles: [
      'Again, {player}?! You\'re making a career out of running down the clock!',
      '{player} is lagging behind AGAIN. Honestly, I respect the commitment.',
      'Shocking news: we\'re waiting on {player} for the second time!',
      'What\'s up {player}, still having a rough time? We might need to get you a faster keyboard.',
    ],
    openers: [
      'Once again,',
      'Like clockwork,',
      'Surprise surprise,',
      'In totally predictable news,',
      'Not to name names, {player}, but',
    ],
    cores: [
      '{player} is keeping the entire room in suspense',
      '{player} is taking the scenic route to the submit button',
      'we are waiting on {player} yet again',
      '{player} refuses to be rushed by mere mortal timers',
    ],
    closers: [
      '—please put us out of our misery!',
      '—speed it up, champ!',
      '—hit send before tomorrow!',
      '—we believe in you... mostly!',
    ],
  },

  voting_start: {
    singles: [
      'All lies are in! Now tap the REAL truth on your phone!',
      'Time to vote! One of these is real, the rest are pure nonsense from your friends.',
      'Pencils down! Spot the real fact and dodge the traps!',
      'Let\'s see who\'s gullible! Find the truth!',
    ],
    openers: [
      'Alright, all answers are locked in!',
      'Time to separate fact from fiction!',
      'Here come the choices!',
      'Look up at the board, folks!',
      'Voting is open!',
      'Moment of truth—literally!',
    ],
    cores: [
      'One of these is a genuine verified fact',
      'Your friends wrote some truly suspicious stuff',
      'Hidden among these ridiculous lies is the actual truth',
      'Trust nobody in this room',
      'Channel your inner detective',
    ],
    closers: [
      '—tap the truth on your phone!',
      '—don\'t get fooled!',
      '—choose wisely!',
      '—lock in your vote!',
    ],
  },

  lie_reveal_single: {
    singles: [
      'Ooh! {victim} fell straight for "{lie}"—courtesy of {author}!',
      '{author} just tricked {victim} with "{lie}". Classic!',
      'Sorry {victim}, "{lie}" was a total lie written by {author}!',
      'Gotcha! {victim} bought "{lie}" hook, line, and sinker—nice work {author}!',
    ],
    openers: [
      'Busted!',
      'Oh no!',
      'Yikes!',
      'Trap sprung!',
      'Got \'em!',
      'Boom!',
      'Oof!',
      'Walked right into it!',
    ],
    cores: [
      '{victim} totally fell for "{lie}"',
      '{victim} actually believed "{lie}" was real',
      '{author} completely bamboozled {victim} with "{lie}"',
      '{victim} handed free points straight to {author}',
      '"{lie}" was pure fiction from {author}, and {victim} bought it',
    ],
    closers: [
      'Nice bluff, {author}!',
      'Better luck next time, {victim}!',
      'Easy points for {author}!',
      'You hate to see it, {victim}!',
      'Smooth move, {author}!',
    ],
  },

  lie_reveal_multi: {
    singles: [
      'WHOA! {author} fooled {victimCount} players with "{lie}"!',
      'Masterclass in deception! {victimCount} people fell for {author}\'s lie "{lie}"!',
      '"{lie}" just wrecked {victimCount} players! Take a bow, {author}!',
    ],
    openers: [
      'Unbelievable!',
      'Absolute carnage!',
      'Call the police!',
      'What a heist!',
      'Cold-blooded!',
      'Genius move!',
    ],
    cores: [
      '{author} tricked {victimCount} players with "{lie}"',
      '{victimCount} people actually fell for "{lie}"',
      '{author} just cashed in big on {victimCount} gullible friends',
      '"{lie}" fooled {victimCount} people in one shot',
    ],
    closers: [
      'Huge payday for {author}!',
      'Never trust {author} again!',
      'That\'s how you play Fibbage!',
      'Points raining from the sky!',
    ],
  },

  lie_reveal_sweep: {
    singles: [
      'TOTAL SWEEP!! {author} fooled the ENTIRE ROOM with "{lie}"!',
      'STOP THE PRESSES! Every single person fell for {author}\'s lie "{lie}"!',
      'Bow down to {author}—a clean sweep of the whole room!',
    ],
    openers: [
      'OH MY GOODNESS!',
      'CLEAN SWEEP!',
      'HALL OF FAME BLUFF!',
      'TOTAL DOMINATION!',
    ],
    cores: [
      '{author} fooled EVERYBODY with "{lie}"',
      'literally everyone bought "{lie}" from {author}',
      '{author} just swept the entire living room',
    ],
    closers: [
      'Give {author} an Oscar!',
      'Legendary!',
      'Nobody stood a chance!',
    ],
  },

  lie_reveal_decoy: {
    singles: [
      'Haha! That was a House Decoy lie—nobody gets points, just embarrassment!',
      '"{lie}" was our decoy! You got fooled by the game itself!',
      'Ouch! Falling for the house decoy "{lie}" hurts the soul.',
    ],
    openers: [
      'Hahaha!',
      'Oops!',
      'Plot twist:',
      'Oh dear,',
    ],
    cores: [
      '"{lie}" wasn\'t even written by a human—it was our house decoy',
      'the game itself just fooled you with "{lie}"',
      'you just got outsmarted by a random decoy',
    ],
    closers: [
      'No points awarded, just shame!',
      'Better luck next round!',
      'We\'ll pretend that didn\'t happen!',
    ],
  },

  truth_reveal_some: {
    singles: [
      'The actual truth is "{truth}"! {truthCount} of you nailed it!',
      'Ding ding ding! "{truth}" is 100% real! Nice job to the {truthCount} truth seekers!',
      'Believe it or not, "{truth}" is the real answer!',
    ],
    openers: [
      'And the REAL truth is:',
      'Drumroll please—the truth is',
      'Believe it or not, the real answer is',
      'Survey says the actual truth is',
      'Here\'s the real deal:',
    ],
    cores: [
      '"{truth}"! Big points for the {truthCount} players who spotted it.',
      '"{truth}"! {truthCount} sharp minds saw right through the lies.',
      '"{truth}"! Shoutout to the {truthCount} detectives in the room.',
    ],
    closers: [
      'Wild, right?',
      'Reality is weirder than fiction!',
      'Nice detective work!',
      'Well played!',
    ],
  },

  truth_reveal_nobody: {
    singles: [
      'The truth was "{truth}"—and NOBODY got it! Zero out of everyone!',
      '"{truth}" was the real answer! Not a single person picked it. Amazing.',
      'Oof! Nobody found "{truth}"! The lies were just too good this round.',
    ],
    openers: [
      'Ouch!',
      'Plot twist!',
      'Believe it or not,',
      'Swing and a miss!',
      'Total blackout!',
    ],
    cores: [
      'the real truth was "{truth}" and literally NOBODY picked it',
      'not a single soul guessed "{truth}"',
      'everyone got fooled—the truth was actually "{truth}"',
    ],
    closers: [
      'Truly inspiring collective confusion!',
      'You all played yourselves!',
      'Better luck next round!',
      'What a disaster—I love it!',
    ],
  },

  truth_reveal_everyone: {
    singles: [
      'The truth is "{truth}" and EVERYBODY got it! You guys need better lies!',
      '100% accuracy on "{truth}"! Either you\'re geniuses or those lies were terrible.',
      'Everyone nailed "{truth}"! Nobody fooled anybody!',
    ],
    openers: [
      'Well well well,',
      'Too easy!',
      'Clean sweep for the truth!',
      'Wait a second,',
    ],
    cores: [
      'every single player nailed "{truth}"',
      'nobody fell for a single lie—the truth was "{truth}"',
      'the whole room spotted "{truth}" from a mile away',
    ],
    closers: [
      'Step up your lying game, folks!',
      'Points for everybody!',
      'Way too smart for your own good!',
    ],
  },

  scoreboard_leader: {
    singles: [
      '{leader} is sitting pretty at the top with {score} points!',
      'Look at {leader} leading the pack with {score} points!',
      '{leader} is currently running away with this game!',
    ],
    openers: [
      'Checking the scoreboard:',
      'Scoreboard time!',
      'Let\'s see the damage:',
      'Looking at the standings:',
      'Who\'s winning this thing?',
    ],
    cores: [
      '{leader} holds the crown with {score} points',
      '{leader} is out in front at {score} points',
      '{leader} is dominating the board with {score} points',
      '{leader} is the one to beat right now',
    ],
    closers: [
      'Can anyone catch them?',
      'Still plenty of game left!',
      'Target acquired, everybody!',
      'Heavy is the head that wears the crown!',
    ],
  },

  last_place_roast: {
    singles: [
      'What\'s up {player}? Hanging out in last place with {score} points—having a rough time?',
      'Meanwhile, {player} is keeping the bottom of the scoreboard warm.',
      'Don\'t worry {player}, somebody has to make {leader} look good.',
      '{player} is in last place, which means they have the most room for a comeback!',
      'Hey {player}, the points are supposed to go UP, not stay at {score}!',
      'Sending thoughts and prayers to {player} down there in last place.',
    ],
    openers: [
      'Meanwhile down in last place,',
      'On the bright side for {player},',
      'Quick check on the bottom of the board:',
      'Not to rub it in, {player}, but',
      'Hey {player},',
      'Somebody check on {player}:',
    ],
    cores: [
      'you\'re rocking a bold {score} points while {leader} is way up there',
      'at least you can\'t fall any further down the scoreboard',
      'having a rough time keeping up with {leader}?',
      'your comeback story starts... hopefully next round',
      'gravity seems to be pulling your score straight to the floor',
      '{score} points is definitely a... unique strategy',
    ],
    closers: [
      'I believe in a miracle!',
      'Time to lock in!',
      'Prove \'em all wrong next round!',
      'Hey, participation counts too... kinda!',
      'Nowhere to go but up!',
    ],
  },

  game_winner: {
    singles: [
      'AND YOUR CHAMPION IS {winner} with {score} points! Certified master of deception!',
      'Bow down to {winner}! {score} points and zero morals—what a victory!',
      '{winner} takes the crown! Sorry {trailer}, maybe try lying better next game!',
    ],
    openers: [
      'Ladies and gentlemen, we have a winner!',
      'Cue the confetti!',
      'Game over! Sound the trumpets!',
      'That\'s a wrap!',
    ],
    cores: [
      '{winner} wins the whole thing with {score} points',
      '{winner} is officially the greatest liar in the room',
      '{winner} takes home the trophy with {score} points',
    ],
    closers: [
      'Never believe a word {winner} says ever again!',
      'Hit Play Again for a brand-new set of facts!',
      'What a game!',
    ],
  },

  paused: {
    singles: [
      'Game paused! Go grab snacks, we\'ll wait.',
      'Hold everything—the VIP hit pause! Bathroom break!',
      'Freeze! Nobody move a muscle until the VIP unpauses.',
      'Intermission time! Stretch those lying thumbs.',
    ],
  },

  resumed: {
    singles: [
      'And we\'re back! Eyes on the TV!',
      'Unpaused! Let\'s get back to the deception!',
      'Break\'s over—back to the action!',
      'Welcome back! Hope you brought snacks for the host.',
    ],
  },
};

/** Compute total unique lines available across all events */
export function getTotalPhraseCount(): number {
  let total = 0;
  for (const matrix of Object.values(PHRASE_BANK)) {
    total += matrix.singles.length;
    if (matrix.openers && matrix.cores && matrix.closers) {
      total += matrix.openers.length * matrix.cores.length * matrix.closers.length;
    }
  }
  return total;
}
