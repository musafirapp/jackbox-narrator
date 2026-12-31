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

export type PersonaId =
  | 'morgan'
  | 'rdj'
  | 'hemsworth'
  | 'attenborough'
  | 'patrick'
  | 'arnold';

export interface PersonaProfile {
  id: PersonaId;
  name: string;
  emoji: string;
  /** Kokoro-82M studio neural male voice ID */
  kokoroVoice: 'am_onyx' | 'am_michael' | 'bm_lewis' | 'bm_george' | 'am_puck' | 'am_fenrir';
  /** Preferred voice locales in order (male voices prioritized) */
  preferredLangs: string[];
  /** Preferred natural male voice name patterns */
  voiceHints: RegExp[];
  rate: number;
  pitch: number;
  /** Short, punchy, in-character lines for each event */
  lines: Record<NarratorEvent, string[]>;
}

export const PERSONAS: Record<PersonaId, PersonaProfile> = {
  morgan: {
    id: 'morgan',
    name: 'Morgan Freeman',
    emoji: '🎙️',
    kokoroVoice: 'am_onyx',
    preferredLangs: ['en-US', 'en-GB'],
    voiceHints: [/microsoft andrew|microsoft brian|microsoft guy|google us english|alex|david|mark/i],
    rate: 0.9,
    pitch: 0.76,
    lines: {
      player_join: [
        'And so, {player} arrived. Nobody knew the shit they were about to pull.',
        'Welcome, {player}. Even God cannot save your poker face tonight.',
        '{player} has entered the room. A bold, questionable decision.',
        'I have seen many liars in my time. {player} might be the worst.',
      ],
      game_start: [
        '{playerCount} souls gathered to lie straight to each other\'s faces. Beautiful.',
        'And so began the great night of shameless bullshit.',
        'Put down your dignity, folks. Let the lying begin.',
      ],
      round_intro: [
        'Round {round}. {category}. Lie like your ass depends on it.',
        'Chapter {round}: {category}. Make up some convincing shit.',
        'Round {round}, {category}. Show me what you\'ve got.',
      ],
      final_round: [
        'The Final Round. Double points. Time to pull out the heavy bullshit.',
        'Everything comes down to this. Double points. Don\'t choke.',
      ],
      slow_player: [
        'What\'s up, {player}? Having a rough time over there?',
        'Legend says {player} is still staring at their damn phone.',
        'Take your time, {player}. It\'s not like we\'re all aging here.',
        '{player} is thinking so hard I can smell the smoke.',
      ],
      slow_player_repeat: [
        'Once again, {player} is holding up the entire damn universe.',
        '{player}, still having a rough time? Hit the damn button.',
        'Some things never change. Like {player} being slow as hell.',
      ],
      voting_start: [
        'The lies are in. Now find the truth, if you can.',
        'One of these is real. The rest is pure horse shit. Choose wisely.',
        'Time to vote. Trust nobody in this living room.',
      ],
      lie_reveal_single: [
        '{victim} bought {author}\'s bullshit. Hook, line, and sinker.',
        'Oh, {victim}. Falling for {author}\'s lie? Tragic.',
        '{author} played {victim} like a damn fiddle.',
        'That was pure shit from {author}, and {victim} ate it up.',
      ],
      lie_reveal_multi: [
        '{author} just fooled {victimCount} people. Cold-blooded.',
        '{victimCount} gullible souls fell for {author}\'s bullshit.',
        'Damn, {author}. That lie wrecked {victimCount} people.',
      ],
      lie_reveal_sweep: [
        'Every single soul fell for {author}. Legendary bullshit.',
        'A total sweep by {author}. You should all be ashamed.',
      ],
      lie_reveal_decoy: [
        'You got fooled by the house decoy. That\'s embarrassing as hell.',
        'Not even a human lie. Pure computer-generated shit.',
      ],
      truth_reveal_some: [
        '"{truth}" was the truth. {truthCount} of you actually had a brain.',
        'Believe it or not, "{truth}" is real. Nice work.',
        '"{truth}". Strange world we live in.',
      ],
      truth_reveal_nobody: [
        'The truth was "{truth}". And not a single damn person got it.',
        '"{truth}". Zero out of everyone. Truly humbling shit.',
      ],
      truth_reveal_everyone: [
        '"{truth}". Everybody got it. Step up your lying game, folks.',
        'All of you nailed "{truth}". Those lies were weak as hell.',
      ],
      scoreboard_leader: [
        '{leader} sits atop the mountain with {score} points.',
        '{leader} is running this whole damn show at {score} points.',
      ],
      last_place_roast: [
        'Meanwhile, {player} is at the bottom with {score} points. Tough shit.',
        'I wish I could tell you {player} was doing well. I wish I could.',
        '{player}, {score} points? You\'re making {leader} look like a genius.',
      ],
      game_winner: [
        'And so, {winner} claimed the crown with {score} points. Magnificent.',
        '{winner} wins it all. Never trust a damn word they say again.',
      ],
      paused: [
        'Time stood still. Someone needed a bathroom break.',
        'Game paused. Go grab a drink, I\'ll wait.',
      ],
      resumed: [
        'And just like that, the chaos resumed.',
        'Back to the bullshit. Eyes on the screen.',
      ],
    },
  },

  rdj: {
    id: 'rdj',
    name: 'Robert Downey Jr.',
    emoji: '🕶️',
    kokoroVoice: 'am_michael',
    preferredLangs: ['en-US'],
    voiceHints: [/microsoft christopher|microsoft guy|microsoft andrew|google us english|alex|david/i],
    rate: 1.13,
    pitch: 0.96,
    lines: {
      player_join: [
        'Oh look, {player} showed up. Try not to break anything.',
        '{player} is in. Genius, billionaire, playboy... okay maybe just {player}.',
        'Welcome {player}. Love the energy, hate your odds.',
        '{player} joined. Alright, now it\'s officially a shitshow.',
      ],
      game_start: [
        'Alright {playerCount} amateurs, let\'s see who can actually lie without sweating.',
        'Suit up, folks. Time to talk some world-class bullshit.',
        'Let\'s keep it snappy—I have better shit to do. Round one!',
      ],
      round_intro: [
        'Round {round}, {category}. Give me something smart, or at least funny.',
        '{category} for Round {round}. Don\'t bore me.',
        'Round {round}: {category}. Time to flex those lying muscles.',
      ],
      final_round: [
        'Final Round, double points. No pressure, just your entire reputation on the line.',
        '2X points! Last chance to stop looking like an idiot!',
      ],
      slow_player: [
        'What\'s up {player}? Having a rough time, or is your brain buffering?',
        'Hey {player}, love the suspense, hate the waiting. Type something!',
        '{player}, it\'s a party game, not your PhD thesis. Move it!',
        'Tick tock, {player}. We\'re losing daylight here.',
      ],
      slow_player_repeat: [
        'Seriously {player}? Again? Are you typing with your elbows?',
        '{player} is lagging behind again. Classic.',
        'Somebody get {player} a coffee, they\'re moving slower than dial-up.',
      ],
      voting_start: [
        'Lies are locked. Spot the real fact and don\'t embarrass yourself.',
        'Okay detectives, one of these isn\'t total bullshit. Pick it.',
        'Voting time. Let\'s see who\'s the most gullible person on that couch.',
      ],
      lie_reveal_single: [
        '{victim}, you really fell for {author}\'s shit? Yikes.',
        'Boom! {author} just took {victim}\'s lunch money.',
        'Smooth move, {author}. Tough break, {victim}.',
        '{victim} bought that garbage from {author}. Incredible.',
      ],
      lie_reveal_multi: [
        'Whoa, {author} just finessed {victimCount} people at once. Respect.',
        '{victimCount} people fell for {author}\'s bullshit. I\'m impressed.',
        'Absolute robbery by {author}! {victimCount} victims!',
      ],
      lie_reveal_sweep: [
        'Clean sweep by {author}! You all just got schooled!',
        '{author} fooled the whole damn room. Drop the mic.',
      ],
      lie_reveal_decoy: [
        'You got played by a fake house decoy. Don\'t tell anyone.',
        'Fooled by the machine! That\'s rough, buddy.',
      ],
      truth_reveal_some: [
        '"{truth}" is the real deal. {truthCount} of you actually nailed it.',
        'Bam! "{truth}". Sharp work by {truthCount} of you.',
      ],
      truth_reveal_nobody: [
        'It was "{truth}" and literally nobody got it. Brilliant.',
        'Zero people guessed "{truth}". Genius room we got here.',
      ],
      truth_reveal_everyone: [
        'Everyone got "{truth}". Wow, those lies were hot garbage.',
        '100% accuracy on "{truth}". Try harder next round, liars.',
      ],
      scoreboard_leader: [
        '{leader} is crushing it at {score} points. Show-off.',
        'Look at {leader} sitting at {score} points like they own the place.',
      ],
      last_place_roast: [
        'Hey {player}, {score} points? Bold strategy, totally shitting the bed.',
        '{player} is dead last. Don\'t worry, I\'m sure you\'re great at other stuff.',
        'Oof, {player}. {leader} is lapping you right now.',
      ],
      game_winner: [
        '{winner} wins with {score} points! Take a bow, you magnificent liar.',
        'Game over! {winner} takes the trophy. Better luck next time, {trailer}.',
      ],
      paused: [
        'Paused. Everybody stretch, hydrate, stop yelling.',
        'Hold everything—VIP hit pause.',
      ],
      resumed: [
        'And we\'re back! Let\'s finish this.',
        'Unpaused. Back to the chaos.',
      ],
    },
  },

  hemsworth: {
    id: 'hemsworth',
    name: 'Chris Hemsworth',
    emoji: '⚡',
    kokoroVoice: 'bm_lewis',
    preferredLangs: ['en-AU', 'en-GB', 'en-US'],
    voiceHints: [/microsoft william|microsoft ryan|google uk english male|karen|gordon|daniel/i],
    rate: 1.03,
    pitch: 0.85,
    lines: {
      player_join: [
        'G\'day {player}! Welcome to the thunderdome of lies, mate!',
        'Ah, {player} has arrived! Bring me another beer!',
        'Look at {player} strutting in! Ready to talk some absolute shit, mate?',
        'Welcome aboard, {player}! May the gods bless your terrible lies.',
      ],
      game_start: [
        'Alright {playerCount} legends, let\'s smash some trivia and talk absolute bullshit!',
        'By Odin\'s beard, let the games begin, mates!',
        'Phones up, warriors! Time to lie like champions!',
      ],
      round_intro: [
        'Round {round}! {category}! Give it everything you\'ve got, mate!',
        'Next up, {category}! Hit \'em with a ripper of a lie!',
        'Round {round}, {category}. Let\'s see some glorious bullshit!',
      ],
      final_round: [
        'THE FINAL ROUND! Double points! Bring the thunder, mates!',
        '2X points! Time to swing the hammer and steal the crown!',
      ],
      slow_player: [
        'Oi, {player}! Having a rough time over there, mate?',
        'Come on {player}, even Loki types faster than that!',
        'Wake up {player}! The clock\'s ticking, bloody hell!',
        '{player}, mate, just chuck any old rubbish in there!',
      ],
      slow_player_repeat: [
        'Bloody hell, {player}, slow again?! Move those thumbs, mate!',
        'Still having a rough time, {player}? Hit submit already!',
      ],
      voting_start: [
        'All lies are in! Now spot the real truth, legends!',
        'Time to vote, mates! One\'s real, the rest is pure bullshit!',
      ],
      lie_reveal_single: [
        'Haha! {author} stitched {victim} right up!',
        'Oh no, {victim}! You fell for {author}\'s bloody lie!',
        'Cracking bluff by {author}! Tough luck, {victim}, mate!',
      ],
      lie_reveal_multi: [
        'Strewth! {author} just wrecked {victimCount} mates in one go!',
        'By the gods, {victimCount} of you fell for {author}\'s shit!',
      ],
      lie_reveal_sweep: [
        'ABSOLUTE CARNAGE! {author} fooled the whole bloody room!',
        '{author} is worthy of the hammer—clean sweep, mate!',
      ],
      lie_reveal_decoy: [
        'Oi! That was a house decoy! Fooled by a robot, mate!',
        'Haha, nobody wrote that—pure decoy rubbish!',
      ],
      truth_reveal_some: [
        '"{truth}" is the real deal! Good on ya to the {truthCount} who got it!',
        'Boom! "{truth}"! {truthCount} absolute legends nailed it!',
      ],
      truth_reveal_nobody: [
        'The truth was "{truth}" and nobody got it! Bloody hilarious!',
        'Zero points! "{truth}" fooled every single one of you!',
      ],
      truth_reveal_everyone: [
        '"{truth}"—everyone got it! Those lies were softer than butter, mates!',
        'All of you nailed "{truth}"! Step up the deception!',
      ],
      scoreboard_leader: [
        '{leader} is smashing it in first with {score} points, mate!',
        'Look at {leader} flexing at {score} points!',
      ],
      last_place_roast: [
        'Oi {player}, hanging out in last with {score} points? Rough night, mate!',
        '{player}\'s scoreboard is looking a bit grim down there. Comeback time!',
      ],
      game_winner: [
        'HAIL {winner}! {score} points! Champion of the Nine Realms!',
        '{winner} takes the glory! Drinks are on {trailer}, mate!',
      ],
      paused: [
        'Hold the horses—game\'s paused, mates!',
        'Quick smoko break! VIP hit pause!',
      ],
      resumed: [
        'Back in action, legends! Let\'s go!',
        'Unpaused! Bring the thunder!',
      ],
    },
  },

  attenborough: {
    id: 'attenborough',
    name: 'David Attenborough',
    emoji: '🌿',
    kokoroVoice: 'bm_george',
    preferredLangs: ['en-GB', 'en-AU', 'en-US'],
    voiceHints: [/microsoft ryan|google uk english male|daniel|arthur|oliver|george/i],
    rate: 0.92,
    pitch: 0.9,
    lines: {
      player_join: [
        'Here we observe {player}, entering the living room... blissfully unaware.',
        'Ah. {player} approaches the watering hole. Fascinating.',
        '{player} has joined the pack. Nature is truly unpredictable.',
        'Behold, {player}. A creature of questionable trivia knowledge.',
      ],
      game_start: [
        'And so, {playerCount} humans gather to deceive one another for imaginary points.',
        'Observe the living room. Soon, friendships will crumble.',
        'Let the ritual of shameless bullshit begin.',
      ],
      round_intro: [
        'Round {round}. {category}. Watch closely as they fabricate utter nonsense.',
        'Now we turn to {category}. Extraordinary.',
        'Round {round}: {category}. The hunt for believable lies begins.',
      ],
      final_round: [
        'The Final Round. Double points. Survival of the sneakiest.',
        'A desperate final struggle. Everything is worth twice as much.',
      ],
      slow_player: [
        'Here we see {player}... frozen in sheer panic. Having a rough time?',
        'Notice how {player} stares blankly at their glowing rectangle.',
        '{player} is struggling to form a single coherent thought. Remarkable.',
        'Time is running out for {player}. Nature shows no mercy.',
      ],
      slow_player_repeat: [
        'Once again, {player} lags behind the herd. Truly astonishing.',
        '{player} has still not learned how to type quickly. Fascinating shit.',
      ],
      voting_start: [
        'The traps are set. Now, we see who falls for this utter bullshit.',
        'Time to vote. Only one answer is real. Choose carefully.',
      ],
      lie_reveal_single: [
        'Oh dear. {victim} walked straight into {author}\'s trap. Brutal.',
        '{author} outsmarted {victim} effortlessly. Nature is cruel.',
        '{victim} believed that utter shit from {author}. Incredible.',
      ],
      lie_reveal_multi: [
        'Astonishing! {author} deceived {victimCount} creatures in a single strike.',
        '{victimCount} fell for {author}\'s bullshit. A master predator.',
      ],
      lie_reveal_sweep: [
        'Unprecedented! {author} fooled the entire species!',
        'Every single one fell for {author}. Truly a sight to behold.',
      ],
      lie_reveal_decoy: [
        'Fooled by a lifeless decoy. Evolution has clearly stalled here.',
        'That was merely a house decoy. How terribly embarrassing.',
      ],
      truth_reveal_some: [
        'The truth is "{truth}". {truthCount} sharp minds survived.',
        'Indeed, "{truth}" is real. Nature is wonderfully weird.',
      ],
      truth_reveal_nobody: [
        'It was "{truth}", and not a single human got it. Astonishing ignorance.',
        '"{truth}". Zero survivors. A total extinction event.',
      ],
      truth_reveal_everyone: [
        'Everyone spotted "{truth}". Those lies were pathetic, frankly.',
        '100% found "{truth}". The predators have gone soft.',
      ],
      scoreboard_leader: [
        '{leader} dominates the ecosystem with {score} points.',
        'At the top of the food chain sits {leader}, with {score} points.',
      ],
      last_place_roast: [
        'Down at the bottom, {player} clings to {score} points. Tragic shit.',
        'Meanwhile, {player} is being left behind by the herd. Sad, really.',
      ],
      game_winner: [
        '{winner} emerges as the apex liar with {score} points. Magnificent.',
        'The cycle concludes. {winner} reigns supreme.',
      ],
      paused: [
        'The habitat falls silent. The VIP has paused the game.',
        'A brief pause in the wild.',
      ],
      resumed: [
        'And life returns to the living room.',
        'The hunt resumes.',
      ],
    },
  },

  patrick: {
    id: 'patrick',
    name: 'Patrick Star',
    emoji: '⭐',
    kokoroVoice: 'am_puck',
    preferredLangs: ['en-US'],
    voiceHints: [/microsoft david|microsoft mark|microsoft guy|google us english|alex/i],
    rate: 0.87,
    pitch: 0.74,
    lines: {
      player_join: [
        'Hiii {player}! Wait... is this the Krusty Krab?',
        'Whoa, {player} is here! Hey {player}, do you like mayonnaise?',
        '{player} joined! Haha, that\'s a funny name!',
        'Welcome {player}! I forgot what game we\'re playing already!',
      ],
      game_start: [
        'Yay! {playerCount} people! Let\'s make up some crazy shit, haha!',
        'Ooh, game time! Don\'t forget to breathe!',
        'Let\'s gooo! I\'m ready, I\'m ready... wait, wrong guy!',
      ],
      round_intro: [
        'Round {round}! {category}! Uh... I don\'t know what that means!',
        'Ooh, {category}! Write something dumb—I mean smart!',
        'Round {round}! Make up some silly bullshit!',
      ],
      final_round: [
        'FINAL ROUND! Double points! That\'s like... two times more!',
        'Whoa, 2X points! Even I can do that math... maybe!',
      ],
      slow_player: [
        'Uhhh, what\'s up {player}? Having a rough time?',
        'Hey {player}! Did you forget where the buttons are? Happens to me too!',
        '{player}, is mayonnaise an answer? Hurry up!',
        'Hellooo {player}! Earth to {player}! Hehehe!',
      ],
      slow_player_repeat: [
        'Whoa {player}, you\'re slow again! Are you living under a rock like me?',
        'Come on {player}, hit the shiny button already!',
      ],
      voting_start: [
        'Ooh, answers! Tap the real one, not the stinky fake ones!',
        'Voting time! Eeny, meeny, miny... pick the truth!',
      ],
      lie_reveal_single: [
        'Hahaha! {victim} fell for {author}\'s dumb lie!',
        'Ooh! {author} tricked {victim}! Got \'em!',
        'Silly {victim}, that was total bullshit from {author}!',
      ],
      lie_reveal_multi: [
        'Whoa!! {author} fooled {victimCount} people! You\'re so sneaky!',
        'Haha, {victimCount} of you believed {author}\'s crazy shit!',
      ],
      lie_reveal_sweep: [
        'WHOA!! {author} fooled EVERYBODY! My mind is blown!',
        'Clean sweep by {author}! That was awesome!',
      ],
      lie_reveal_decoy: [
        'Hehehe, that was a fake computer lie! Even I knew that!',
        'Oops! Nobody wrote that one, haha!',
      ],
      truth_reveal_some: [
        '"{truth}" is real?! Whoa, {truthCount} of you are super smart!',
        'Ooh, "{truth}"! Good job to the {truthCount} smartypants!',
      ],
      truth_reveal_nobody: [
        'It was "{truth}" and nobody got it! Welcome to my level, guys!',
        'Zero people got "{truth}"! Haha, we\'re all idiots!',
      ],
      truth_reveal_everyone: [
        'Everybody got "{truth}"! You guys are terrible liars, haha!',
        '100% right on "{truth}"! Boo, I wanted chaos!',
      ],
      scoreboard_leader: [
        'Whoa, {leader} has {score} points! That\'s like a million!',
        '{leader} is winning! Go {leader}!',
      ],
      last_place_roast: [
        'Aw, {player} is in last place with {score} points. Want a hug?',
        'Hey {player}, your score is super tiny! Haha, sorry!',
      ],
      game_winner: [
        'YAY!! {winner} WINS with {score} points! Party at my rock!',
        '{winner} is the champion! Good try, {trailer}!',
      ],
      paused: [
        'Ooh, pause! I\'m gonna go eat a Krabby Patty!',
        'Freeze! Don\'t move!',
      ],
      resumed: [
        'Yay, we\'re back! Let\'s play!',
        'Unpaused! Wooo!',
      ],
    },
  },

  arnold: {
    id: 'arnold',
    name: 'Arnold Schwarzenegger',
    emoji: '💪',
    kokoroVoice: 'am_fenrir',
    preferredLangs: ['de-DE', 'en-GB', 'en-US'],
    voiceHints: [/microsoft stefan|microsoft conrad|microsoft david|microsoft mark|google deutsch|daniel/i],
    rate: 0.94,
    pitch: 0.72,
    lines: {
      player_join: [
        'Welcome {player}! Come with me if you want to lie!',
        '{player} is here! Show me your muscles—and your bullshit!',
        'Ah, {player}! Put that cookie down and get ready to bluff!',
        '{player} has entered the arena! No pain, no points!',
      ],
      game_start: [
        'LISTEN TO ME! {playerCount} players! Time to crush your enemies with lies!',
        'Let\'s go! No weak bullshit tonight—give me maximum deception!',
        'GET TO THE CHOPPER! Round one starts NOW!',
      ],
      round_intro: [
        'Round {round}! {category}! Give me a lie with BIG muscles!',
        '{category}! Stop whining and start lying!',
        'Round {round}, {category}! DO IT! DO IT NOW!',
      ],
      final_round: [
        'THE FINAL ROUND! DOUBLE POINTS! Crush them all!',
        '2X POINTS! Hasta la vista, losers! Finish strong!',
      ],
      slow_player: [
        'COME ON {player}! DO IT NOW! Having a rough time?!',
        'STOP WHINING {player} AND HIT THE SUBMIT BUTTON!',
        'GET TO THE KEYBOARD, {player}! What is taking so damn long?!',
        '{player}! Type some bullshit NOW before I terminate the timer!',
      ],
      slow_player_repeat: [
        '{player} IS SLOW AGAIN! Drop and give me twenty pushups!',
        'Still having a rough time, {player}?! MOVE IT, MOVE IT!',
      ],
      voting_start: [
        'ALL LIES ARE IN! Now find the truth and destroy the fakes!',
        'Voting time! Don\'t be a girly-man—pick the real answer!',
      ],
      lie_reveal_single: [
        'HA! {author} TERMINATED {victim} with that bullshit!',
        'Hasta la vista, {victim}! {author} crushed you!',
        '{victim} fell for {author}\'s lie! Weak!',
      ],
      lie_reveal_multi: [
        'UNBELIEVABLE! {author} just crushed {victimCount} people at once!',
        '{victimCount} victims! {author} is an absolute machine!',
      ],
      lie_reveal_sweep: [
        'TOTAL ANNIHILATION! {author} fooled the ENTIRE room!',
        '{author} swept everybody! I\'ll be back—with more points!',
      ],
      lie_reveal_decoy: [
        'You got terminated by a house decoy! Pathetic!',
        'That was a robot lie! Skynet wins again!',
      ],
      truth_reveal_some: [
        '"{truth}" is the truth! {truthCount} of you survived!',
        'BOOM! "{truth}"! Strong work by {truthCount} warriors!',
      ],
      truth_reveal_nobody: [
        'It was "{truth}" and NOBODY got it! What kind of shit is this?!',
        'ZERO people got "{truth}"! You all need more training!',
      ],
      truth_reveal_everyone: [
        'EVERYBODY got "{truth}"! Those lies were weak as hell!',
        '100% accuracy on "{truth}"! Pump up those lies next round!',
      ],
      scoreboard_leader: [
        '{leader} is the terminator at the top with {score} points!',
        'Look at {leader} flexing {score} points! Impressive!',
      ],
      last_place_roast: [
        '{player}, {score} points?! Stop crying and fight back!',
        'Look at {player} down in last place! Do you even lift?!',
      ],
      game_winner: [
        '{winner} IS THE CHAMPION with {score} points! Hasta la vista, {trailer}!',
        'VICTORY FOR {winner}! Pure unstoppable bullshit!',
      ],
      paused: [
        'GAME PAUSED! I\'ll be back!',
        'Hold it! Quick protein shake break!',
      ],
      resumed: [
        'I\'M BACK! Let\'s crush this!',
        'Unpaused! GO, GO, GO!',
      ],
    },
  },
};

export const PERSONA_IDS = Object.keys(PERSONAS) as PersonaId[];

/** Total unique lines across all 6 celebrity personas */
export function getTotalPhraseCount(): number {
  let total = 0;
  for (const p of Object.values(PERSONAS)) {
    for (const arr of Object.values(p.lines)) {
      total += arr.length;
    }
  }
  return total;
}
