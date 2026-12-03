/**
 * The parent's guide as a PDF: a front section on how to play, the spelling
 * screen, the parent panel and quick answers for a stuck child, followed by
 * the whole atlas (every guardian's route, every hidden door, every map).
 *
 * Run after the atlas:
 *   npx tsx tools/dump-world.ts > /tmp/world.json
 *   WORLD=/tmp/world.json OUT=/tmp/atlas.html node tools/build-atlas.mjs
 *   ATLAS=/tmp/atlas.html PDF=public/parents-guide.pdf node tools/build-parents-guide.mjs
 */
import { chromium } from 'playwright'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const ATLAS = resolve(process.env.ATLAS ?? '/tmp/atlas.html')
const PDF = resolve(process.env.PDF ?? 'public/parents-guide.pdf')
const SITE = 'https://jluijke.github.io/zelda-spelling/'

const FRONT = `
<section class="front">
  <p class="eyebrow">For the grown-ups · read this when he is stuck</p>
  <h1>Zelda Spelling Quest<br>Parent's Guide</h1>
  <p class="lede">Three worlds, one rule: spelling opens doors. This guide has the answers to "where do I go now", every monster's address, every hidden door, and the panel that lets you skip ahead to check something. Hand it to a child only in an emergency.</p>

  <h2>The game in one minute</h2>
  <p>He plays at <b>${SITE}</b> in any browser, no password. Progress saves itself in that browser, so the same child on two devices has two games unless you move the save with the parent panel's export and import.</p>
  <p>The land (Level 1) has four dungeons with a guardian at the end of each. Beating all four wakes a machine that carries him a thousand years forward to a sky-ship (Level 2) with four rocks and a mech on each. Beating all four mechs brings him back to the present: New York (Level 3), where three guardians hold the princess on Liberty Island. Every important door is a <b>spelling barrier</b>: walking into it starts the next exercise, and the door opens when the exercise is finished. Side doors ask for a short review instead.</p>

  <h2>Controls</h2>
  <table class="plain">
    <tr><th></th><th>Keyboard</th><th>Mouse or touch</th></tr>
    <tr><td>Move</td><td>Arrows, WASD or the number pad</td><td>Click or hold where he wants to go; a d-pad on a touch screen</td></tr>
    <tr><td>Sword or weapon</td><td>Z or Space</td><td>Right-click, or the on-screen button</td></tr>
    <tr><td>Use the item in the B slot</td><td>X</td><td>On-screen button</td></tr>
    <tr><td>Change item (B slot)</td><td>C or Tab</td><td>On-screen ↻ button</td></tr>
    <tr><td>Change weapon</td><td>Q or V</td><td></td></tr>
    <tr><td>Map (once he has one)</td><td>M</td><td></td></tr>
    <tr><td>Music on or off</td><td>N</td><td></td></tr>
    <tr><td>Pause, and every key on one screen</td><td>Tap Control or Escape</td><td>On-screen ? button</td></tr>
  </table>
  <p>The status bar shows the weapon in his hand and the item in the B slot, so he can see what Z and X will do before he presses them.</p>

  <h2>The spelling screen</h2>
  <ul>
    <li><b>Hear it</b> says the word again, as many times as he likes. On the class-list words it says the word, then the word in a sentence.</li>
    <li><b>Slower</b> says it at half speed, twice. Replays are free and never count against him.</li>
    <li><b>Need a hint?</b> climbs a ladder, one step per press: listen again, say it in beats, the rule, the word with its tricky part hidden, then two spellings of that part to choose from. A hint means the answer no longer proves the pattern, but he still moves on.</li>
    <li><b>The written-in start.</b> While a pattern is new, every other hear-and-type question shows the first two letters already filled in. An answer finished from those counts as helped; the next question comes plain.</li>
    <li><b>The blue card</b> on pattern lessons gives the rule and three words that spell the same way. Class lists have no card.</li>
    <li><b>Leave for now</b> (or Escape) steps out after asking. The door stays shut, nothing is skipped, and the exercise starts again from the beginning next time. He can go and explore somewhere else.</li>
    <li><b>What counts.</b> A pattern is proved only by a right answer first time with no hint and no written-in start. A mistake queues a different word on the same pattern a few questions later, and the exercise cannot end until every pattern it teaches has been proved once.</li>
  </ul>

  <h2>The parent panel</h2>
  <p>Press <b>Ctrl+Shift+P</b> (<b>⌘+Shift+P</b> on a Mac) during the game, or use the <b>For grown-ups</b> link at the foot of the title screen (Firefox takes the key combination for itself). It shows which patterns have stuck, which are shaky, how many hints he used, which words keep going wrong, and the balance between playing and spelling. It also:</p>
  <ul>
    <li><b>Exports and imports</b> the progress file, to move a game between devices or keep a backup.</li>
    <li><b>Hands over any item</b> instantly, or every item at once with 999 rupees, skipping both price and spelling. Useful to check a corner of the game without playing up to it. A new weapon goes straight into his hand; Q cycles weapons, C cycles items.</li>
    <li><b>Jumps between the three levels</b> at any time. Gear and money are put aside per world and come back when he returns; he starts at the beginning of the other world with his hearts and his animal.</li>
    <li><b>Drops a sack of animal food</b> on the spot, and opens the <b>rooftop rat shoot</b> directly.</li>
    <li><b>Names the voice</b> reading the words, with a Hear it button. The game picks the clearest voice the browser has; there is nothing to set.</li>
    <li><b>Start again</b> wipes everything after you type NEW. Download the progress file first if you might want it back.</li>
  </ul>

  <h2>If he is stuck: quick answers</h2>
  <table class="plain qa">
    <tr><th>He says</th><th>The answer</th></tr>
    <tr><td>"It's dark in the cave."</td><td>The village shop sells the Blue Candle. The shopkeeper asks two quick words first, which pay 70 rupees; the candle costs 60. The Hollow on the square has a chest with 100 rupees two rooms in.</td></tr>
    <tr><td>"Where is the sword?"</td><td>Lying in the grass at the bottom right of the Village Square. Walk over it.</td></tr>
    <tr><td>"Where are the monsters?"</td><td>Level 1: Sunken Hall (door on the Shrine Steps), Hollow Keep (through the Inner Yard crypt door and up the Mountain Track), Ember Vault (bomb the cracked rock on the Waterfall screen) and Sunless Spire (bomb the cracked rock on the Old Graves). The full routes are on the next pages.</td></tr>
    <tr><td>"I can't find the way into the dungeon."</td><td>Two of the four need a bomb; nothing in the game says so. Bombs are 40 rupees in the village shop, four at a time. The table "Where every bomb goes" lists all nine cracked rocks and which matter.</td></tr>
    <tr><td>"I can't get over the water."</td><td>The Wings from the shop carry him over once and tear. The island has a 500-rupee chest and a castaway who sells the pair home. The lake near the waterfall is the same idea.</td></tr>
    <tr><td>"The door says I need to spell but nothing happens."</td><td>He has finished every exercise there is. That door opens for him anyway with a short review.</td></tr>
    <tr><td>"I died at the airlock." (Level 2)</td><td>He walked out without the suit. Inside every airlock is a locker; walking into it puts the suit on. The suit comes off by itself back on the ship.</td></tr>
    <tr><td>"Where are the rocks?" (Level 2)</td><td>Through four airlocks: the Long Deck (hatch by the far crates), Cargo Bay Two (under the loose cabling in the bottom alcove, once the screwdriver has cleared it), the Coolant Deck (bottom left) and the Reactor (behind the keeper droid). The screwdriver is at the Outpost, across the void by rocket from the Hangar; the stranded pilot there sells the rocket home.</td></tr>
    <tr><td>"My hearts went down to four!" (arriving in Level 3)</td><td>On purpose. The ring back to the present takes its toll, and the story says so. Heart containers in the city build him back up.</td></tr>
    <tr><td>"I can't hurt Trump / Xi / Putin." (Level 3)</td><td>Nothing he swings or shoots touches them. Love bombs do: Flowers by Rosa on West 4th sells them, twelve dollars each, thrown with X. Twelve for Trump, sixteen for Putin, twenty for Xi.</td></tr>
    <tr><td>"Where is Trump Tower?"</td><td>Subway uptown to 59th Street, east from the green onto Fifth Avenue. The doorman turns him away; the way in is the steel service door on West 56th, then the lift in the lobby to the penthouse.</td></tr>
    <tr><td>"Where is Xi?"</td><td>Subway downtown to Canal Street, east through Columbus Park to Mott Street, into Wu's Garden, through the dining room to the kitchen. A firecracker shifts the cabinet on the back wall; Xi is in the back room.</td></tr>
    <tr><td>"Where is Putin?"</td><td>Subway to Brighton Beach, in Brooklyn. He is on the boardwalk.</td></tr>
    <tr><td>"The ferry man wants a ticket."</td><td>Whichever of the three guardians falls last hands over the ferry ticket. Hold it in the B slot (press C until it shows) and walk onto the ferry at Battery Park. The binoculars there show who is in the statue's crown.</td></tr>
    <tr><td>"The turnstile won't let me through."</td><td>The subway fare is three words from any finished exercise, every time he goes down. The subway map is free on the West 4th mezzanine, before the turnstile.</td></tr>
    <tr><td>"The cars keep killing me."</td><td>Two hearts a hit. Wait for the little walking man at the crosswalk. City Hall station, between Canal Street and Atlantic Avenue, is a haven with five hearts every visit.</td></tr>
    <tr><td>"I can't select the thing I just got."</td><td>Press C to cycle items in the B slot, Q to cycle weapons. Anything new goes straight into his hand or the slot when picked up.</td></tr>
  </table>

  <h2>Where the class lists are</h2>
  <p>The words he misspelled at school last term come back as six short exercises, at doors 10, 19, 29, 38, 48 and 53 in the order the doors are met. Each says the word, then the word in a sentence. The lists also come round as review in later exercises, so a word he slips on turns up again.</p>

  <h2>Reading the rest of this guide</h2>
  <p>Everything that follows is drawn from the game's own map data, so it cannot be out of date. For each level: the guardians and the exact walk to each, the doors nothing marks, where every bomb goes, and every screen as a small map. Pins: <b>black</b> is the way into a monster's lair, <b>red</b> the guardian's own room, <b>yellow</b> a cracked rock a bomb opens, <b>orange</b> a bush the candle burns, <b>purple</b> a spelling barrier, <b>green</b> a chest.</p>
</section>
`

const PRINT_CSS = `
  @page { size: A4; margin: 14mm 12mm 16mm; }
  html, body { background: #fff !important; }
  body { color: #1b1d22 !important; font-size: 12px !important; line-height: 1.45 !important; }
  .front { font-size: 13.5px; line-height: 1.5; }
  .front h1 { font-size: 34px; margin: 4px 0 10px; }
  .front h2 { font-size: 18px; margin: 22px 0 6px; page-break-after: avoid; }
  .front .lede { max-width: none; }
  .front ul { padding-left: 18px; margin: 4px 0 10px; }
  .front li { margin: 3px 0; }
  table.plain { border-collapse: collapse; width: 100%; margin: 6px 0 10px; }
  table.plain th, table.plain td { text-align: left; vertical-align: top; padding: 6px 10px 6px 0; border-bottom: 1px solid #d8d6cc; font-size: 12.5px; }
  table.plain th { font-family: inherit !important; font-size: 10px !important; letter-spacing: .08em; text-transform: uppercase; color: #5d6472; }
  table.qa td:first-child { width: 30%; font-weight: 600; }
  table.qa { page-break-inside: avoid; page-break-before: auto; }
  .front h2 + table { page-break-before: avoid; }
  .atlas-start { page-break-before: always; }
  h2 { page-break-after: avoid; margin-top: 26px !important; }
  h2:not(.front h2):not(.no-break) { page-break-before: always; }
  .guardian, .screen, section.region, tr { page-break-inside: avoid; }
  .shot canvas { max-width: 100%; }
  a { color: inherit; text-decoration: none; }
`

const browser = await chromium.launch({ executablePath: process.env.CHROME })
const page = await browser.newPage({ viewport: { width: 1000, height: 1400 } })
await page.goto(`file://${ATLAS}`, { waitUntil: 'load' })
await page.waitForTimeout(1500)
await page.evaluate(([front, css]) => {
  const style = document.createElement('style')
  style.textContent = css
  document.head.appendChild(style)
  const holder = document.createElement('div')
  holder.innerHTML = front
  document.body.prepend(holder.firstElementChild)
  // The atlas's own title starts on a fresh page.
  const h1s = document.querySelectorAll('h1')
  const atlasTitle = h1s[1]
  const header = atlasTitle?.closest('header') ?? atlasTitle?.parentElement
  header?.classList.add('atlas-start')
  // The first atlas section shares the atlas title's page rather than leaving it alone.
  let next = header?.nextElementSibling
  while (next && next.tagName !== 'H2') next = next.nextElementSibling
  next?.classList.add('no-break')
}, [FRONT, PRINT_CSS])
await page.emulateMedia({ media: 'print' })
await page.pdf({ path: PDF, format: 'A4', printBackground: true, margin: { top: '14mm', bottom: '16mm', left: '12mm', right: '12mm' } })
const bytes = readFileSync(PDF).length
console.log(`Wrote ${PDF} (${Math.round(bytes / 1024)} KB)`)
await browser.close()
