/* ============ THE WIRE HOME: WHAT IS NEW, THE LAUNCH COUNT, AND THE FEEDBACK BOX ============ */
/* WHATS is the game's changelog, newest first: { n, d, t, l }. n only ever goes up, and the newest n is the build number (BUILD), which is what the page tells the server it is.
   A change a player would notice gets an entry here, in the commit that makes it. What a browser has already been shown is stompymechs.seen (the n of the newest entry it has
   read): whatsFresh() is what is newer than that, and it is what puts the NEW marker on every SETTINGS button and the chip at the top of the page (425_feedback.js draws both).
   Somebody opening the game for the first time has nothing to catch up on; somebody with a company from before any of this was kept is shown the newest entry. */
const WHATS = [
  { n: 30, d: '13 DEC 2026', t: 'THIRTY NEW FRONTIER MISSIONS', l: [
    'Each Frontier site now has six different jobs. See the mission on the planet map before you sign. Across twelve planets you’ll see all 36 offers.',
    'Shadow a smuggler, steer a refugee crawler through an ambush, steal flight codes from under a cruiser or hold three overheating furnaces in check.',
    'Look for extra pay on the ground. Bring back every stranded crew, take Ransom alive or win three duels without stopping for repairs.',
    'Campaign and weekly operations both get the new missions. Finish any operation already underway on its original route.' ] },
  { n: 29, d: '13 DEC 2026', t: 'OFF DUTY', l: [
    'The crew have layered hair that catches the light as they turn. Watch the ends of Varga’s bob swing and settle, or the loose strands around Mira’s headset.' ] },
  { n: 28, d: '13 DEC 2026', t: 'FAMILIAR FACES', l: [
    'Varga and her crew have new faces, haircuts and builds. Look closely for Rook’s freckles, Brandt’s silver streak and the lines around Dutch’s eyes.',
    'The deck lights pick up the texture of skin along the brow, nose and cheekbones. You can see sun spots and fine stubble up close.',
    'People shift their weight, turn into a walk and gesture to the rhythm of their speech. The deck map dims during conversations and the briefing camera moves closer to the speaker.' ] },
  { n: 27, d: '13 DEC 2026', t: 'CROSSFIRE', l: [
    'The Vulcan and Helios stay clearer in a crowd. Distant fire sits further back, volleys share a shorter rumble and the mixer keeps explosions, comms and music from clipping together.' ] },
  { n: 26, d: '13 DEC 2026', t: 'WORLDS OF THE FRONTIER', l: [
    'Each Frontier operation now takes place on a named planet. Capture two sites, defeat the commander and bring the port back online. Four open ports secure a sector.',
    'Select a planet to scout it or revisit your victories. Your existing wins count. The last 32 new victories keep a flight log with your route, tier, time and stars.',
    'The weekly operation has its own world. Your campaign waits for you.' ] },
  { n: 25, d: '13 DEC 2026', t: 'VULCAN ROTARY', l: [
    'The Vulcan has a shorter, punchier report so you can hear individual rounds during sustained fire.' ] },
  { n: 24, d: '12 DEC 2026', t: 'THE FRONTIER', l: [
    'Open FRONTIER in the bay or on the deck after shakedown. Capture two sites, keep their bonuses and face the sector commander with the third site at their back. Choose a threat tier before each new sector.',
    'After three wins, manufacturers post bounties on regular contracts. Win while meeting the range or weapon challenge and the promised part goes straight to stores.',
    'Bring different machines. Four and five diamond contracts and Frontier units adapt to the weapon family that did the most damage on your last win. Your briefing tells you what to expect.',
    'Win in each weight class to research eight field rigs. Fit one and press Q in the field. Earn badges on 53 weapons to unlock five techniques, order missing gear in Arsenal and collect the six commanders’ paint schemes.',
    'The daily order and weekly operation run on UTC. Your campaign waits while you play the weekly and an unfinished weekly waits for you. Story missions keep their own combat rules.' ] },
  { n: 23, d: '12 DEC 2026', t: 'READ MY LIPS', l: [
    'The crew have a more natural resting expression. Watch their lips and jaws follow the sounds of each line on the deck, in the briefing room and at the bar.' ] },
  { n: 22, d: '12 DEC 2026', t: 'AFTERSHOCK', l: [
    'Explosions roll away in a low rumble. Mech footsteps sit quieter under the music, and a hard landing still shakes the cab.' ] },
  { n: 21, d: '12 DEC 2026', t: 'NIGHT SHIFT', l: [
    'Slide guitar on the command deck and a brass march in the briefing room. Listen to NIGHT WATCH and FIRST LIGHT under SETTINGS · AUDIO.',
    'All seven field scores have new arrangements. Listen for the electric piano in the city or the steel strings out on the lava. When the shooting starts the band picks up the beat.',
    'The bay radio has lost its crackle. Out in the field, hear the plates settle after each step and the echoes come back from a heavy hit.' ] },
  { n: 20, d: '12 DEC 2026', t: 'GROUND CREW', l: [
    'The Dingo runs on six wheels, the Mammoth rides on four sets of tracks and the Harpy has a pair of ducted fans. New hulls and paint across the motor pool, right up to the capital ships.',
    'Watch the wake curl behind a rail shot and the fire roll through a wreck. Street lamps come up at dusk and rain shines on the crossings.',
    'Out past the works there are broken ridges, stands of pine, palm groves and split ice. The city has new rooflines and the chase camera clears the parapets.',
    'Back aboard, look for the braid on Varga’s jacket and the buckles on the pilots’ harnesses. The crew have new faces and work clothes. The portraits on the wire are the ones you know.' ] },
  { n: 19, d: '12 DEC 2026', t: 'NEW STEEL, FRESH PAINT', l: [
    'The bay has rebuilt the catalogue. Look for the Kestrel’s twin tails, the moving rams on a walker’s knees and your own company badge on the chassis.',
    'Twelve finishes in the paint shop. Rest the pointer on a sample to try it on. Click to keep it.',
    'Choose INSPECT at the mech dealer to walk around any machine, see it in motion and try the paint before you buy.',
    'Two new machines at the dealer. VESPER spreads her vanes as she picks up speed. DREDGER carries a wrecking maul and a cab under a roll cage. Their hulls and the Lynx cockpit fit the other machines too.' ] },
  { n: 18, d: '12 DEC 2026', t: 'EVERYBODY ELSE, REWRITTEN', l: [
    'The rest of the talk has been written again to match the briefings, some sixteen hundred lines of it: what is said in the field, on the deck, in the bar and in the debriefing room, the offers on the board and the wire.',
    'The facts are what they were: every count, every key to press, every choice and what comes of it. The way people talk is new.',
    'In the field it is radio talk: what the contact is, how many, from where, and what to do about it.',
    'People sound like themselves out there too. Ferreira never shortens a word. Quintero is on a stage. Halloran counts the money. Hale reads everything out as if it were a form.' ] },
  { n: 17, d: '11 DEC 2026', t: 'THE BRIEFINGS, REWRITTEN', l: [
    'Every briefing in the game has been written again: all fifty chapters, some three hundred lines. The jobs, the facts and what the room leaves out are what they were. The way people talk is new.',
    'A briefing now runs like one: who is paying, what is out there, the ground, what nobody knows, and the orders.',
    'The people in the room sound like themselves. Varga gives the situation and the orders. Mira says where her figures come from and where they stop. Dutch talks about the machine. A guest talks the way that guest talks.',
    'Nothing about the sorties has changed, and what is said in the field and in the debriefing room is as it was.' ] },
  { n: 16, d: '3 DEC 2026', t: 'SLOW MOTION, SELDOM', l: [
    'The slow-motion camera came out far too often: for every machine in a chapter that carried so much as a unit name, for every lancemate of a rival company, and at the end of every wave. It is rare now.',
    'A pilot with a name still gets it, and that means somebody: the ace you were sent for, a bounty hunter, a company\'s commander, the one a chapter is about. Not their escort.',
    'A capital ship still gets it.',
    'The kill that ends a fight gets it only when ten hostiles have gone down since the camera was last out, the last of them is a mech or a vehicle, and the round was your own. That is about once in an ordinary sortie, and not at all in a small one.',
    'NAMED PILOTS BEATEN in the record counts the same people from here on.' ] },
  { n: 15, d: '26 NOV 2026', t: 'THE KILLS THAT MATTER, SLOWLY', l: [
    'Slow motion. When a pilot with a name goes down, or a capital ship, or the last hostile on the field falls to your own round, time slows and the camera leaves your machine to watch it happen, with you in the picture behind it. Then it comes home.',
    'You cannot be hurt while the view is away, and nobody talks over it: whatever the radio has to say about the kill waits until you have seen it.',
    'It can be turned off: SETTINGS · DISPLAY, SLOW-MOTION KILL CAMERA.',
    'One more line in the record: KILLS WATCHED IN SLOW MOTION.' ] },
  { n: 14, d: '26 NOV 2026', t: 'SHE WEIGHS SIXTY TONNES. USE IT', l: [
    'Stomping. Walk onto a hostile tank, hauler or gun mount and the foot that comes down on it does the rest: the heavier the machine and the faster she is going, the less is left. A light mech dents a tank; an assault mech leaves it flat. Tracks grind what they roll over. A hover skirt does not.',
    'Death from above. Come down off the jump jets onto something and it takes the landing, and so does everything round it. Land on another machine and it is the cockpit you land on, though your own legs pay for some of it.',
    'Your wingman and anybody flying on your side tread on things too. Nobody treads on anything of yours.',
    'Four new lines in the record, starting with VEHICLES STOMPED FLAT.'] },
  { n: 13, d: '23 NOV 2026', t: 'THE DEBRIEF, ONE VOICE AT A TIME', l: [
    'In the debriefing room the crew now have their say one at a time, at the top left: a head comes up, says its piece and fades for the next, instead of a column of them down each side. Rest the pointer on one to keep it there; click it to move on.',
    'CLAIM THE SALVAGE is a button of its own at the foot of the room, above the lifts, where it cannot be missed. It goes once the salvage is tagged. SEE THE MARKET is there with it when the market has turned over.'] },
  { n: 12, d: '22 NOV 2026', t: 'THE DEBRIEFING ROOM, AND A WAY TO ANSWER BACK', l: [
    'A sortie now ends in the debriefing room. How it went, the books, your standing and the figures for the sortie are on the wall, and the crew say their pieces round it all at once: nothing to click through.',
    'WHAT DID YOU WISH YOU COULD DO ON THAT CONTRACT? Asked at every debrief, and under SETTINGS · WHAT\'S NEW at any time. Whatever you type goes to the developer.',
    'This page. A NEW marker on SETTINGS, and a chip at the top of the screen, say when something has changed since you last played.',
    'There is a tip jar on the counter of the Last Round.'] },
  { n: 11, d: '21 NOV 2026', t: 'EASIER ON THE EYES', l: [
    'The floors of the bay, the deck and the bar no longer mirror the lights.',
    'City glass no longer flares white at night under a searchlight or your own fire.',
    'Every room has the same frame: its panels down the right with the way out at the foot, and the people who will talk along the bottom.'] },
  { n: 10, d: '21 NOV 2026', t: 'TWELVE MORE STORIES', l: [
    'Twelve new story threads of two chapters each: a plough-train with nobody aboard, a wedding where no guest may die, a train robbery, a works that has built unattended for eleven years, duels to first blood, and seven more.',
    'Four stories are under way at once. Closing one opens the ones behind it.'] },
  { n: 9, d: '21 NOV 2026', t: 'THE RECORD', l: [
    'Everything a company does is counted, from accuracy weapon by weapon to steps taken: some two hundred lines.',
    'A board in the bay, on the deck and behind the bar shows a few lines at a time. The whole book is under SETTINGS · STATS.'] },
  { n: 8, d: '21 NOV 2026', t: 'FALSE DAWN', l: [
    'A campaign: eight chapters in three acts that change the rest of the game as they go.',
    'Contracts are flown at an hour: dawn, day, dusk or night.',
    'A mech dealer in the stores sells whole machines.',
    'The board is a spread of difficulties, and the capital ships can be beaten.'] },
  { n: 7, d: '15 NOV 2026', t: 'A SORTIE IS NOT LOST BY ACCIDENT', l: [
    'The page asks before it is left in the middle of a sortie, and Back pauses instead of leaving.',
    'H has to be pressed twice to abandon a contract.'] },
  { n: 6, d: '15 NOV 2026', t: 'A NAME AND AN OPENING', l: [
    `The game is ${GAME_NAME}, and opens with eleven seconds of battle and its title.`,
    'Old IRONWORKS companies and settings come across by themselves.'] },
  { n: 5, d: '15 NOV 2026', t: 'THE FIRST DAY', l: [
    'A new company is shown round each room by its crew.',
    'A first sortie, the shakedown, teaches the controls before anybody will hire you.'] },
  { n: 4, d: '15 NOV 2026', t: 'MORE IRON', l: [
    'More machines and many more weapons, in families.',
    'Component damage: aim at an arm or the legs and shoot them off. It happens to you as well.',
    'Some contracts carry a weight limit.'] },
  { n: 3, d: '14 NOV 2026', t: 'HEAT, AND THE DERBY', l: [
    'A sprint costs heat, and the HUD warns at 80 percent from any source.',
    'The Derby keeps its field within reach until the last gate, and then lets it go.',
    'A paused sortie holds its picture instead of drawing it again and again.'] },
  { n: 2, d: '14 NOV 2026', t: 'STORIES, COMPANIES AND VOICES', l: [
    'Story missions, a briefing room, bigger theatres and a camera that goes to whoever is speaking.',
    'Three rival mech companies, standing with them and with the factions, and comms that hold the sortie while you read.',
    'Everybody speaks aloud. The bar opened: rumours, pilots for hire, two contests.'] },
  { n: 1, d: '12 NOV 2026', t: 'FIRST LAUNCH', l: ['A mech bay, a command deck, contracts and the field.'] },
];
const BUILD = WHATS[0].n;
const WNEW = { seen: 0 };
{
  const s = +lsGet('seen');
  /* nothing kept: a browser new to the game has read it all, and one with a company from before this was kept is owed the newest entry */
  WNEW.seen = s > 0 ? Math.min(s | 0, BUILD) : lsGet('co') ? BUILD - 1 : BUILD; if (!(s > 0) && WNEW.seen === BUILD) lsSet('seen', String(BUILD));
}
const whatsFresh = () => WHATS.filter(w => w.n > WNEW.seen);
function whatsSeen() { if (WNEW.seen === BUILD) return false; WNEW.seen = BUILD; lsSet('seen', String(BUILD)); return true; }

/* ---- the server beside the page (server/stompymechs_api.py, behind nginx at api/). It is told two things, and nothing else ever leaves the browser:
   · that the page was opened, with a random id this browser made up for itself (stompymechs.vid), so that people can be counted and the ones who come back told from the new.
     CFG.count turns that off (SETTINGS · WHAT'S NEW);
   · what a player typed into the feedback box and sent. If the server cannot be reached it is kept here (stompymechs.fbq) and sent the next time the page opens.
   Neither may ever get in the game's way: every failure is swallowed. NET.off stops all of it (the debug build sets it, so the test drivers never count as players;
   debug.html?net turns it back on) ---- */
const NET = { off: false, base: 'api/', busy: false };
function netId() {
  let v = lsGet('vid'); if (v && /^[0-9a-f]{32}$/.test(v)) return v;
  const b = new Uint8Array(16); try { crypto.getRandomValues(b); } catch (e) { for (let i = 0; i < 16; i++) b[i] = (Math.random() * 256) | 0; }
  v = [...b].map(x => x.toString(16).padStart(2, '0')).join(''); lsSet('vid', v); return v;
}
/* true if the server took it */
async function netPost(path, body) {
  if (NET.off) return false; const ac = typeof AbortController === 'function' ? new AbortController() : null, t = ac && setTimeout(() => ac.abort(), 9000);
  try { const r = await fetch(NET.base + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), keepalive: true, credentials: 'omit', cache: 'no-store', signal: ac ? ac.signal : undefined }); return r.ok; }
  catch (e) { return false; } finally { clearTimeout(t); }
}
const netQueue = () => { try { const q = JSON.parse(lsGet('fbq') || '[]'); return Array.isArray(q) ? q.filter(m => m && typeof m.text === 'string' && m.text.length <= 4000 && Date.now() - m.at < 45 * 864e5).slice(-6) : []; } catch (e) { return []; } };
/* send one piece of feedback: { kind: 'contract' | 'general', text, ctx }. Resolves true if it arrived, false if it is waiting here for the next launch */
async function netFeedback(m) {
  const body = { build: BUILD, kind: m.kind, text: String(m.text).slice(0, 4000), ctx: m.ctx || {} }; if (CFG.count) body.id = netId();
  if (await netPost('feedback', body)) return true;
  const q = netQueue(); q.push({ ...body, at: Date.now() }); lsSet('fbq', JSON.stringify(q.slice(-6))); return false;
}
async function netFlush() {
  if (NET.off || NET.busy) return; const q = netQueue(); if (!q.length) return; NET.busy = true;
  try { while (q.length) { const { at, ...body } = q[0]; if (!await netPost('feedback', body)) break; q.shift(); lsSet('fbq', JSON.stringify(q)); } } finally { NET.busy = false; }
}
/* the page has opened: called once, from the end of the module */
function netBoot() { if (NET.off) return; netFlush(); if (CFG.count) netPost('launch', { id: netId(), build: BUILD }); }
