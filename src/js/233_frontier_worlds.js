/* ============ THE FRONTIER: WORLDS ON THE TRADE ROUTE ============ */
/* The company travels with the relief fleet. Each planet has its own client
   and garrison. Four open ports restore traffic through a whole sector. */
const FRONT_WORLDS = 4;
const FRONT_PORTS = [
  ['Lift crews have been sleeping in their cabs. The blockade has stranded a thousand families at the upper terminal.', 'The first lift down was so full the crew had to ride on the roof.'],
  ['The pumps still work. The garrison has been selling back the drinking water by the cup.', 'The night shift cut the locks off the pumps. Water is running in every district.'],
  ['The grain barges are holding in orbit. Bakers in the capital have flour for one last batch.', 'The barges are down. You can smell fresh bread all the way out to the landing field.'],
  ['An entire shift is pinned below the salt flats. Command has commandeered the only rescue crawler.', 'The crawler came up with every lamp lit. The whole shift made it out.'],
  ['Someone switched off the harbour lights. Three hospital ships are flying circles in the dark.', 'All three ships are docked. The harbour pilot wants to buy the company a round.'],
  ['The lower wards have gone cold. The garrison is feeding the district boilers straight into its barracks.', 'Steam is rising from the lower wards again. The schools reopen tomorrow.'],
  ['The shipbreakers walked out over unpaid wages. Now the garrison has sealed the yard with the workers inside.', 'The gates swung open at noon. The workers took the yard and elected a new foreman.'],
  ['The last independent station is broadcasting from a moving tram. Command is closing the line one stop at a time.', 'The tram is back on its regular route. The morning show opened with your call sign.'],
  ['The orbital foundry is down to emergency air. Its relief shuttle has been refused launch clearance six times.', 'The shuttle docked with nine minutes of air to spare. Everyone aboard is breathing easy.'],
  ['A dust front is coming. Command has seized the storm shelters along the freight line.', 'The last freight crew got inside just as the sky went black.'],
  ['The garrison impounded every tug in port. An ice hauler is drifting toward the crowded inner docks.', 'The tugs caught the hauler. Dockhands are cutting souvenir ice off the bow.'],
  ['The seed vault is running on borrowed batteries. Command took the generators to power its perimeter.', 'The vault is cold again. The growers saved enough seed for next spring.'],
  ['An armoured train has blocked the pass for weeks. Relief crews can see the campfires on the other side.', 'The first convoy is through the pass. The camp is sharing a hot meal tonight.'],
  ['The rest of the sector depends on this refinery. Its crews are under orders to fill military tanks first.', 'The refinery is taking civilian orders. A line of freighters stretches halfway round the moon.'],
  ['The miners built their own landing strip. The garrison charges them a month’s pay every time a ship lands.', 'The miners tore the toll booth down and used the steel for a second landing pad.'],
  ['The beacon is sending false approach vectors. Every incoming ship gets diverted to a prison dock.', 'The beacon is true again. The dock register gave us the names of the missing crews.'],
];
const FRONT_SIGNALS = [
  'Our pilots just heard the all-clear over the uplink. The first relief flights are coming in low.',
  'We felt both reactors go from here. Their repair crews are packing up. Our mechanics want a look at those cooling loops.',
  'That upload gave us the gun crews’ shift codes. We walked a convoy right through their checkpoint.',
  'Those batteries are on the grid. I can see lights coming back on all the way down the valley.',
  'The hunters used to mark the names of our pilots on their hulls. Our people are out there taking the names back.',
  'For the first time in weeks we can hear the ships in orbit. They know we’re still here.',
];
function frontWorld(turn, weekly = false) {
  const sector = Math.floor(turn / FRONT_WORLDS), slot = turn % FRONT_WORLDS;
  /* Separate from the contract generator. Names, colours and local stories
     can change without moving a single objective on an existing save. */
  const seed = weekly ? frontWeekly(turn) : frontSeed(turn);
  const root = weekly ? 1723 : Math.abs(CO.seed);
  const names = ['Vesta','Halcyon','Orison','Talos','Caldera','Morrow','Neris','Hesper','Bastion','Sevrin','Meridian','Tycho','Iskra','Ferris','Delphi','Anvil','Selene','Lorca','Boreas','Kestrel','Aster','Carina','Sable','Solace','Tethys','Gannet','Perihel','Cyrene','Vesper','Sagan','Pallas','Haven',
    'Dione','Levant','Peregrine','Lumen','Tallis','Orchid','Saffron','Gale','Kiel','Spindle','Rime','Bellona','Varda','Triton','Calais','Fallow','Yarrow','Oberon','Ashkel','Tern','Osric','Argent','Lintel','Veldt','Auburn','Janus','Kite','Cay','Briar','Brass','Ilion','Malta'];
  const ends = [' Prime', ' Minor', ' Reach', ' Nova', ' Deep', ' Vale', ' IX'];
  const sectors = ['Lantern','Vigil','Kettle','Sundown','Pilgrim','Tarn','Narrows','Tinder','Vela','Keel','Longbow','Quarry','Horizon','Crown','Cairn','Solstice'];
  const n = turn + root % names.length, cycle = Math.floor(turn / names.length);
  const suffix = weekly || !cycle ? '' : cycle > ends.length ? ' ' + (cycle+1) : ends[(turn*3 + cycle) % ends.length];
  const name = names[(n * 13) % names.length] + suffix;
  const [crisis, relief] = FRONT_PORTS[(turn * 7 + root + Math.floor(turn / 16)) % FRONT_PORTS.length];
  const palette = (turn + Math.floor(mulberry(root)()*6)) % 6;
  return { name, seed, sector, slot, palette, route: sectors[(sector * 5 + root) % sectors.length], crisis, relief, weekly, turn };
}
