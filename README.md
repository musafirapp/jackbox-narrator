# 🎙️ Jackbox-Style Intelligent Party Narrator (`jackbox-narrator`)

A zero-API-cost, context-aware, sarcastic game-show host & narrator engine inspired by **Jackbox Party Pack / Fibbage**.

## ✨ Features
- **10,000+ Unique Spoken Lines:** Combines hundreds of hand-crafted one-liners with a 3-tier combinatorial comedy matrix (`openers × cores × closers`) so you virtually never hear the same roast twice.
- **Player-Aware Intelligence:** Knows who is lagging behind (*"What's up Jack? Having a rough time?"*), who is stuck in last place, who is on a bluffing streak, when someone fools the whole room, and when nobody finds the truth.
- **Escalating Memory:** Remembers if a player was slow twice in a row or keeps falling for lies and escalates the teasing.
- **Built-In Voice + Audio Ducking:** Uses the free browser **Web Speech API** (`speechSynthesis`) with automatic background-music ducking callbacks and live TV subtitles.
- **Zero Dependencies & \$0 Cost:** Runs 100% client-side in any browser or Smart TV.

## 🚀 Usage

```ts
import { PartyNarrator } from './src/narrator';

const narrator = new PartyNarrator({
  onSubtitle: (text) => console.log('HOST:', text),
  onSpeakingChange: (speaking) => musicPlayer.setDucked(speaking),
});

// Call out a slow player!
narrator.say('slow_player', { player: 'Jack' });
// -> "What's up Jack? Having a rough time?"

// Roast last place on the scoreboard!
narrator.say('last_place_roast', { player: 'Jack', leader: 'Sarah', score: 500 });
```

## 📦 Push to GitHub
```bash
cd jackbox-narrator
git init
git add .
git commit -m "Initial commit: Jackbox-style intelligent narrator engine"
git branch -M main
git remote add origin https://github.com/<your-username>/jackbox-narrator.git
git push -u origin main
```
