# Spelling exercises with a spoken voice: a brief for another game

Paste this into a new session as the prompt. It describes how the spelling
side of Zelda Spelling Quest works, so the same thing can be built into a
different game without the game itself mattering. Everything below runs in a
plain browser with no server, no accounts and no audio files.

## What the child does

A spelling exercise is a short run of seven to ten questions. The main kind is
"hear it, write it": the computer says a word, then says the word inside a
sentence, and the child types the word on the keyboard and presses Enter or a
Check button. A green "Correct!" moves on after half a second; a red "Not
quite. Try again." keeps the same question, selects what they typed so one
keystroke replaces it, and lights up a hint button. The exercise ends with a
card that states the pattern in two sentences and shows two to four example
words.

## The voice

- Use the browser's built-in speech (`window.speechSynthesis`). No API, no
  files, works offline. The voice is not a setting: the game picks it.
- Pick the voice by quality first and accent second. Refuse any voice that is
  not English, and refuse the novelty voices macOS ships (Bubbles, Grandma,
  Zarvox and friends) outright. Prefer known clear voices by name: Google UK
  English, Microsoft "Natural" voices, Karen, Daniel, Serena, Samantha, Alex,
  anything with "Premium" or "Enhanced". A network voice beats a local one.
  Only then rank by accent: en-AU, en-GB, en-NZ, en-IE, en-US. Never fall back
  to `voices[0]`, which on some machines is German.
- Voices load asynchronously in Chrome: pick again on `voiceschanged`.
- Browsers refuse to speak before the user has interacted with the page, and
  Safari and iOS need an empty utterance first. On the first click or keypress,
  speak a silent one-space utterance with volume 0, then pick the voice.
- Say a single word with a full stop after it: "guitar." Without it, voices
  clip the final consonant, and the end of the word is most of the task. Keep
  a short table of words that synthesisers mis-say and spell them phonetically
  for the voice only (read → "reed", live → "liv", bow → "boh").
- Cancel any speech in progress before starting new speech, and give every
  request a turn number so an old chained sequence stops when a new one starts.
- Word then sentence: speak the word, and on its `end` event wait about 320 ms,
  then speak the sentence at normal rate. Chain on the end event, never on a
  guessed timer, or a slow word gets cut off by the sentence behind it.
- No voice picker. A parent panel names the voice in use and has a "Hear it"
  button, so a bad pick is noticed, but the choice stays with the ranking.

## Slower

Two buttons sit under every spoken question: "Hear it" and "Slower".

- Slower says the word at half speed (`rate = 0.5`) twice, with a 650 ms gap,
  the way a teacher repeats a spelling word. Then, if the question has a
  sentence, the sentence follows at `rate = 0.55`; sentences turn to mud any
  slower than that.
- Replays are unlimited and never count against the child.
- Pitch 1, volume 1. Only the rate changes.

## Typing

- One text input, big monospace font, placeholder "Type the word". Set
  `autocomplete="off"`, `autocorrect="off"`, `autocapitalize="off"` and
  `spellcheck="false"`: the browser must not do the child's work. Enter
  submits. Focus goes to the input the moment a question appears.
- Grading forgives capitals, stray spaces and sentence punctuation, and unifies
  curly quotes and long dashes to plain ones, but never forgives a wrong
  letter. Apostrophes and hyphens are letters: "don't" and "well-known" must be
  typed as such.
- After a wrong answer, leave the attempt in the box and select it.

## Help, in a fixed order

A "Need a hint?" button climbs a ladder, one step per press, and the hints are
generated from data rather than written per question:

1. Have another listen (buttons to replay and to replay slowly).
2. Say it in beats: "bi / cy / cle". Spell one beat at a time. For a one-beat
   word: say it slowly and listen to each sound.
3. The pattern, in one or two plain sentences, from the concept the word
   belongs to.
4. The word with its tricky part hidden: "b i c _ _ _ e".
5. Two spellings of the tricky part to choose between, then type the whole
   word. Never hand over the whole word.

Any hint used means the answer no longer counts as proving the pattern.

## Finish the word

While a pattern is still being learned, every other "hear it, write it"
question shows the first two letters already written, as "st _ _ _ _ _ _ _",
with the line "The start is done for you. Listen, then type the whole word."
One letter for a word of three or four. It comes back after any wrong answer.
An answer given with the start written in counts as helped, so the next
question on that pattern comes plain and gives the child the chance to prove
it unaided. Pattern lessons also show a small card above the question with
the rule and three words that spell the same way; a plain list of class words
shows no card.

## What counts as learned

A pattern is proved only by a right answer on the first attempt with no hint
and no written-in start. A corrected mistake never counts. A wrong answer
queues a fresh question on the same pattern, using a different word, a few
questions later, and the exercise cannot end until every pattern it teaches
has been proved once. Each pattern keeps a small review pool of extra
questions on other words so a re-test never repeats a word the child just
saw. Later exercises mix in review questions from earlier patterns, about
forty percent of the run.

## Content as data

Exercises and words are data files; adding an exercise touches no logic.

- A word bank entry is one string: syllable breaks as hyphens and the tricky
  part in square brackets, with its sentence alongside:
  `['g[ui]-tar', { sentence: 'My cousin plays the guitar in a band.' }]`.
  Beats drive hint 2 and the "say it in beats" split; the bracketed span drives
  hints 4 and 5 and the hidden-part question; the sentence is what is read
  after the word. Australian spellings throughout, and never show an American
  form even as the wrong answer.
- A question is a one-liner: `aud('e10-1', 'class-words-1', 'strengths', { withSentence: true })`.
  Other kinds use the same shape: fill the hidden letters, pick the missing
  pattern from three choices, sort words into groups, split into beats, build
  from parts, find the one wrong word in a sentence and fix it.
- Never ask the child to guess a word from a clue; a gap in a sentence always
  offers three spellings to choose between. Never offer exactly two choices,
  which is a coin flip. A find-the-mistake must be a single word.
- A list of words a child misspelled at school works well as seven or eight
  "hear it, write it" questions with a sentence each, spaced through the game,
  with each list's review pool being the next list's words.

## Checks worth keeping

- A content validator that runs on every push: every word in a question is
  in the bank, every hidden part exists, every choice list has at least three
  entries including the answer, every mistake is one word that appears in the
  sentence, every pattern has at least six pool questions, and each exercise
  lands near its target minutes.
- A browser test that plays every exercise through to the end using the real
  UI and the app's own expected answers, so nothing is unanswerable as written.
- A silent speech engine that records what would have been spoken, so tests
  and the validator can run without a browser.
