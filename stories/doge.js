export const STAT_KEYS = ['Treasury', 'Council', 'People', 'Fleet', 'Faith'];

export const INITIAL_STATS = {
  Treasury: 50,
  Council: 50,
  People: 50,
  Fleet: 50,
  Faith: 50,
};

export const TOTAL_TURNS = 45;

export const THEME_META = {
  treasury: { label: 'Exchequer', icon: 'scales' },
  council: { label: 'Great Council', icon: 'seal' },
  people: { label: 'The Commons', icon: 'lantern' },
  fleet: { label: 'The Arsenal', icon: 'galley' },
  faith: { label: 'The Synod', icon: 'dome' },
  crisis: { label: 'Republic Crisis', icon: 'crown' },
  consequence: { label: 'Reckoning', icon: 'ledger' },
};

const c = (id, speaker, theme, prompt, left, right, opts = {}) => ({
  id,
  speaker,
  theme,
  prompt,
  left,
  right,
  minTurn: opts.minTurn ?? 0,
  maxTurn: opts.maxTurn ?? TOTAL_TURNS,
  isDelayedOnly: opts.isDelayedOnly ?? false,
  requireFlags: opts.requireFlags ?? null,
  forbidFlags: opts.forbidFlags ?? null,
  requireLedger: opts.requireLedger ?? null,
  weight: opts.weight ?? 1,
});

const ch = (label, effects, result, opts = {}) => ({
  label,
  effects,
  result,
  requires: opts.requires ?? null,
  flagsSet: opts.flagsSet ?? null,
  flagsClear: opts.flagsClear ?? null,
  ledger: opts.ledger ?? null,
  queue: opts.queue ?? null,
  sound: opts.sound ?? null,
});

export const CARDS = [
  // === OPENING & EARLY YEARS (minTurn 0, moderate deltas) ===
  c(
    'coronation_banquet',
    'Master Orso · Guilds of Valmare',
    'people',
    'The bells of San Marco have barely cooled since your election. Master Orso of the Salt-Factors asks whether your first decree will fund a three-day public bread dole or a quiet audit of the harbor customs.',
    ch(
      'Fund the bread dole',
      { Treasury: -7, People: 9, Council: -3 },
      'The squares fill with warm loaves and cheers. A few elder senators mutter about populist theatre.',
      { flagsSet: ['bread_dole'], sound: 'coin' }
    ),
    ch(
      'Audit harbor customs',
      { Treasury: 8, People: -5, Council: 4 },
      'Your clerks uncover three unrecorded spice barges before sundown. Dockworkers grumble at the sudden inspections.',
      { flagsSet: ['harbor_audit'], sound: 'coin' }
    ),
    { minTurn: 0, maxTurn: 5, weight: 2 }
  ),
  c(
    'savio_credit_line',
    'Lorenzo Savio · House Savio',
    'treasury',
    'The republic’s coffers are thinner than the Grand Chancellor admitted during the vote. Lorenzo Savio offers an immediate chest of silver florins—no interest for two years, provided you grant his house first claim on future salt bonds.',
    ch(
      'Accept Savio’s silver',
      { Treasury: 12, Council: -4, Faith: -3 },
      'Gold and silver clink into the exchequer vaults. Savio’s notary seals the bond with a patient smile.',
      {
        flagsSet: ['savio_loan'],
        ledger: [{ id: 'oath_savio_bonds', type: 'oath', who: 'House Savio', summary: 'Promised first claim on salt bonds in exchange for emergency silver.' }],
        queue: { cardId: 'delay_savio_collection', delay: 7, reason: 'Your silver loan from House Savio' },
        sound: 'coin',
      }
    ),
    ch(
      'Decline and tighten belts',
      { Treasury: -5, Council: 6, People: -3 },
      'You refuse private strings on the public purse. The Great Houses respect your nerve, though clerks must trim stipends.',
      { flagsSet: ['refused_savio'], sound: 'quill' }
    ),
    { minTurn: 0, maxTurn: 7, weight: 2 }
  ),
  c(
    'arsenal_keels',
    'Admiral Vieri · The Arsenal',
    'fleet',
    'Timber prices have spiked along the northern coast, and four war galleys sit half-ribbed on the slips. Admiral Vieri warns that leaving the hulls exposed to winter rain will rot the oak.',
    ch(
      'Buy seasoned timber now',
      { Treasury: -9, Fleet: 10 },
      'Shipwrights swarm the slips before dusk, driving bronze spikes into dry oak.',
      { flagsSet: ['timely_keels'], sound: 'coin' }
    ),
    ch(
      'Patch with green pine',
      { Treasury: -3, Fleet: -5, People: 4 },
      'You save coin for the markets, though Vieri spits on the quay and predicts warped hulls by summer.',
      {
        queue: { cardId: 'delay_warped_hulls', delay: 8, reason: 'Using green pine in the Arsenal' },
        sound: 'snap',
      }
    ),
    { minTurn: 0, maxTurn: 8, weight: 2 }
  ),
  c(
    'synod_tithe',
    'Brother Cael · The Synod',
    'faith',
    'The Synod of the Sea requests that merchant captains returning from Qadim pay a candle-tithe for the cathedral’s leaking lead roof. The Silk-Weavers say it is a tax in vestments.',
    ch(
      'Enforce the candle-tithe',
      { Faith: 9, People: -4, Treasury: 3 },
      'Lead-workers climb the dome by morning. Captains pay at the customs house with tight jaws.',
      {
        flagsSet: ['synod_favored'],
        ledger: [{ id: 'favour_synod_roof', type: 'favour', who: 'The Synod', summary: 'Funded the cathedral lead roof through the candle-tithe.' }],
        sound: 'bell',
      }
    ),
    ch(
      'Exempt the merchants',
      { Faith: -7, Council: 6, People: 4 },
      'The guild halls toast your pragmatism. Brother Cael leaves the palace without a backward glance.',
      {
        ledger: [{ id: 'grudge_synod_tithe', type: 'grudge', who: 'Brother Cael', summary: 'Refused the Synod’s candle-tithe on returning ships.' }],
        sound: 'quill',
      }
    ),
    { minTurn: 0, maxTurn: 9, weight: 2 }
  ),
  c(
    'verani_betrothal',
    'Lady Elena Verani · Great Council',
    'council',
    'Lady Elena Verani seeks your ducal seal to marry her nephew into the mainland margraviate of Ostmark. The alliance could calm border tariffs—or give House Verani a foreign army at its back.',
    ch(
      'Seal the Ostmark match',
      { Council: 8, Fleet: -4, Treasury: 5 },
      'Verani’s voting bloc swings behind your chair. Harbor captains quietly double the watch on the landward gate.',
      {
        flagsSet: ['verani_ostmark'],
        ledger: [{ id: 'oath_verani_match', type: 'oath', who: 'House Verani', summary: 'Blessed the Ostmark marriage in return for Council loyalty.' }],
        queue: { cardId: 'delay_ostmark_envoy', delay: 9, reason: 'Sealing the Verani–Ostmark marriage' },
        sound: 'quill',
      }
    ),
    ch(
      'Forbid foreign matches',
      { Council: -8, People: 6, Fleet: 4 },
      'The commons applaud a Doge who keeps Valmare’s bloodlines inside the lagoon. Lady Elena’s smile turns to frost.',
      {
        ledger: [{ id: 'grudge_verani_match', type: 'grudge', who: 'House Verani', summary: 'Blocked the Verani marriage to Ostmark.' }],
        sound: 'snap',
      }
    ),
    { minTurn: 1, maxTurn: 10, weight: 2 }
  ),
  c(
    'salt_monopoly_petition',
    'Master Orso · Salt-Factors',
    'treasury',
    'The Salt-Factors offer a lump sum of eight thousand ducats if you grant them sole right to weigh and price all lagoon salt for five years. Independent fish-curers warn it will double the price of winter herring.',
    ch(
      'Grant the salt monopoly',
      { Treasury: 11, People: -9, Council: 4 },
      'The guild’s chest arrives under armed guard. Within a week, market women are shouting outside the fish-stalls.',
      {
        flagsSet: ['salt_monopoly'],
        ledger: [{ id: 'oath_salt_monopoly', type: 'oath', who: 'Salt-Factors', summary: 'Granted a five-year monopoly on lagoon salt.' }],
        queue: { cardId: 'delay_salt_riots', delay: 6, reason: 'Granting the Salt-Factors a monopoly' },
        sound: 'coin',
      }
    ),
    ch(
      'Keep the salt pans open',
      { Treasury: -4, People: 8, Council: -4 },
      'Herring stays cheap on every dockside brazier. The Salt-Factors close their purse and bow stiffly.',
      { sound: 'bell' }
    ),
    { minTurn: 1, maxTurn: 12 }
  ),
  c(
    'corsair_skiff',
    'Captain Miro · Harbor Watch',
    'fleet',
    'A fast Korvathi scout skiff ran aground on the outer sandbar in last night’s fog. Its young helmsman claims he is a deserter carrying charts of the corsair anchorage.',
    ch(
      'Spare him for the charts',
      { Fleet: 8, Faith: -4, People: -3 },
      'His salt-stained vellum reveals three hidden coves. Families who lost sons to raiders mutter at seeing a corsair walk free.',
      {
        flagsSet: ['corsair_charts'],
        queue: { cardId: 'delay_corsair_ambush', delay: 8, reason: 'Trusting the Korvathi deserter’s charts' },
        sound: 'quill',
      }
    ),
    ch(
      'Hang him from the mole',
      { Fleet: 3, People: 6, Faith: 4 },
      'The harbor watch makes an example before noon. Whatever he knew goes into the tide with him.',
      { sound: 'horn' }
    ),
    { minTurn: 1, maxTurn: 14 }
  ),
  c(
    'canal_dredging',
    'Guild of Stone & Silt',
    'people',
    'Silt from the spring floods has choked the western canals, stranding grain barges at low tide. Dredging requires pulling oarsmen off the guard galleys for a month.',
    ch(
      'Dredge the canals',
      { People: 9, Fleet: -7, Treasury: -5 },
      'Grain barges glide to the granaries again, though the sea-watch sails short-handed until midsummer.',
      { sound: 'bell' }
    ),
    ch(
      'Keep the galleys manned',
      { Fleet: 7, People: -7, Treasury: -2 },
      'The sea lanes stay tight, while bakers curse the mud-bound lighters.',
      { sound: 'snap' }
    ),
    { minTurn: 0, maxTurn: 16 }
  ),

  // === GENERAL & MID-REIGN POOL ===
  c(
    'coin_clipping',
    'Master Mint-Warden',
    'treasury',
    'Silver content in foreign ducats has fallen, and merchants are hoarding Valmare’s heavier coin for melting. Your Mint-Warden proposes shaving five percent off the republic’s next minting.',
    ch(
      'Trim the silver weight',
      { Treasury: 12, People: -8, Council: -6 },
      'The mint stamps out bright, lighter coins. By month’s end, foreign factors demand a premium on every bill of exchange.',
      {
        flagsSet: ['debased_coin'],
        queue: { cardId: 'delay_coin_panic', delay: 7, reason: 'Debasing the republic’s silver ducat' },
        sound: 'coin',
      }
    ),
    ch(
      'Hold the pure standard',
      { Treasury: -7, Council: 7, People: 5 },
      'Valmare’s ducat remains the gold standard of the gulf, though your own treasury clerks count every farthing twice.',
      { flagsSet: ['pure_coin'], sound: 'coin' }
    ),
    { maxTurn: TOTAL_TURNS - 1 - 7 }
  ),
  c(
    'silk_embargo',
    'House Cortese · Silk-Weavers',
    'council',
    'House Cortese wants a tariff wall against Genoese-style damasks arriving from the east. Local looms will thrive, but customs duties from foreign carracks will drop.',
    ch(
      'Raise the silk tariff',
      { Council: 7, People: 6, Treasury: -9 },
      'The weavers’ quarter rings with shuttle-clack and song. Foreign captains steer for rival ports.',
      { sound: 'coin' }
    ),
    ch(
      'Keep the port open',
      { Treasury: 9, Council: -7, People: -4 },
      'Customs gold flows into the exchequer, while Cortese’s looms stand half-silent.',
      {
        ledger: [{ id: 'grudge_cortese_silk', type: 'grudge', who: 'House Cortese', summary: 'Refused protective tariffs for Valmare’s silk looms.' }],
        sound: 'quill',
      }
    )
  ),
  c(
    'plague_galley',
    'Harbor Physician · Lazaretto',
    'crisis',
    'A spice carrack from the Levant has anchored off the outer island with three sailors dead of spotted fever. Its cargo is worth a year’s naval upkeep.',
    ch(
      'Quarantine forty days',
      { People: 9, Faith: 4, Treasury: -10, Council: -5 },
      'Yellow flags rise above the Lazaretto. The cargo spoils in the damp, yet the city’s alleys stay clean.',
      { flagsSet: ['strict_quarantine'], sound: 'bell' }
    ),
    ch(
      'Unload the spice at night',
      { Treasury: 11, Council: 5, People: -11, Faith: -6 },
      'Cloves and pepper reach the warehouses before dawn. Three days later, a fever breaks out in the porters’ ward.',
      {
        flagsSet: ['plague_breach'],
        queue: { cardId: 'delay_ward_fever', delay: 5, reason: 'Unloading the quarantined spice carrack' },
        sound: 'horn',
      }
    ),
    { maxTurn: TOTAL_TURNS - 1 - 5 }
  ),
  c(
    'condottiere_offer',
    'Captain Branko · Free Lances',
    'fleet',
    'A famed mercenary captain offers three hundred pike-and-crossbow veterans to guard the mainland salt-roads. He asks for double pay and quarters inside the inner city.',
    ch(
      'Hire the Free Lances',
      { Treasury: -9, Fleet: 8, People: -6 },
      'Steel boots echo on the bridges. The roads are safe, though tavern brawls with mercenaries test the watch.',
      { flagsSet: ['hired_branko'], sound: 'horn' }
    ),
    ch(
      'Train citizen militia',
      { People: 7, Council: -4, Fleet: 4, Treasury: -4 },
      'Artisans drill on Sundays with halberds. They are slower to form square, but they answer to no foreign captain.',
      { flagsSet: ['citizen_militia'], sound: 'bell' }
    )
  ),
  c(
    'cathedral_relic',
    'Synod Envoy · Brother Cael',
    'faith',
    'A Levantine trader offers to sell a silver reliquary said to hold the finger-bone of Saint Mark’s steersman. The Synod urges you to buy it; skeptics in the Council call it painted mutton.',
    ch(
      'Purchase the reliquary',
      { Treasury: -10, Faith: 11, Council: -4 },
      'Pilgrims crowd the basilica steps, dropping copper into the poor-boxes. Senators roll their eyes behind their sleeves.',
      { flagsSet: ['bought_relic'], sound: 'bell' }
    ),
    ch(
      'Decline the purchase',
      { Council: 6, Faith: -7, Treasury: 4 },
      'You keep the silver in the mint. Devout fisherfolk whisper that the Doge values ledgers above grace.',
      { sound: 'snap' }
    )
  ),
  c(
    'printing_press',
    'MasterAldo · Bookbinders',
    'people',
    'A German-trained printer has set up movable lead type near the Rialto bridge and is printing cheap broadsheets mocking bloated senator stipends. The Council demands you smash his press.',
    ch(
      'Protect the printing press',
      { People: 10, Council: -9, Faith: -4 },
      'Pamphlets flutter through every coffeehouse. The Great Houses are furious, but literacy and civic pride surge.',
      { flagsSet: ['free_press'], sound: 'quill' }
    ),
    ch(
      'Confiscate the type',
      { Council: 9, Faith: 4, People: -9 },
      'Your bailiffs dump the lead letters into the canal. The taverns fall sullen and quiet.',
      { flagsSet: ['censored_press'], sound: 'snap' }
    )
  ),
  c(
    'shipwright_strike',
    'The Arsenal Caulkers',
    'fleet',
    'Caulkers at the Arsenal have downed mallets over late tallow-rations and dangerous scaffolding. Two war galleys are due to launch before the equinox.',
    ch(
      'Grant rations & safer planks',
      { Treasury: -8, People: 8, Fleet: 6 },
      'Mallets ring out again by afternoon. The galleys slide down the greased ways right on schedule.',
      {
        ledger: [{ id: 'favour_shipwrights', type: 'favour', who: 'Arsenal Shipwrights', summary: 'Raised tallow-rations and rebuilt the scaffolding.' }],
        sound: 'success',
      }
    ),
    ch(
      'Send the harbor guard',
      { Fleet: -6, People: -10, Council: 6 },
      'The strike breaks in blood and bruised ribs. Half the master caulkers quietly take boats to rival ports.',
      {
        ledger: [{ id: 'grudge_shipwrights', type: 'grudge', who: 'Arsenal Shipwrights', summary: 'Sent armed guards to break the caulkers’ strike.' }],
        sound: 'horn',
      }
    )
  ),
  c(
    'qadim_treaty',
    'Envoy Tariq · Sultanate of Qadim',
    'treasury',
    'An envoy from Qadim proposes a mutual port-tax reduction for five years. Your spice houses will boom, yet the Synod warns against trading freely while Qadim’s galleys raid Christian islets.',
    ch(
      'Sign the trade treaty',
      { Treasury: 12, Council: 6, Faith: -9, Fleet: -3 },
      'Saffron and damascene steel flood the quays. From the pulpit, preachers thunder against gold bought with silence.',
      {
        flagsSet: ['qadim_treaty'],
        queue: { cardId: 'delay_synod_inquest', delay: 8, reason: 'Signing the trade treaty with Qadim' },
        sound: 'coin',
      }
    ),
    ch(
      'Refuse while raids continue',
      { Faith: 8, Fleet: 6, Treasury: -7 },
      'The envoy departs in silence. Your captains applaud, though spice prices climb in the markets.',
      { sound: 'horn' }
    ),
    { maxTurn: TOTAL_TURNS - 1 - 8 }
  ),
  c(
    'dragan_smugglers',
    'House Dragan · Border Wardens',
    'council',
    'Your watchmen seize three barges of untaxed iron ore belonging to House Dragan. Lord Dragan offers to settle the matter privately with a "gift" to the Arsenal if you burn the manifest.',
    ch(
      'Take the private settlement',
      { Fleet: 8, Council: 5, People: -6, Faith: -5 },
      'New cannons gleam on the sea-wall, and Dragan owes you a quiet debt. Dock clerks know the law was bent.',
      {
        flagsSet: ['dragan_bribe'],
        ledger: [{ id: 'favour_dragan', type: 'favour', who: 'House Dragan', summary: 'Burned the iron-smuggling manifest for an Arsenal gift.' }],
        sound: 'coin',
      }
    ),
    ch(
      'Confiscate & fine Dragan',
      { Treasury: 9, People: 7, Council: -10 },
      'The ore is auctioned in broad daylight. Lord Dragan swears before the Senate that you have declared war on the old families.',
      {
        ledger: [{ id: 'grudge_dragan', type: 'grudge', who: 'House Dragan', summary: 'Publicly fined House Dragan for iron smuggling.' }],
        sound: 'bell',
      }
    )
  ),
  c(
    'flood_tide',
    'Master Engineer · Sea-Walls',
    'crisis',
    'An autumn gale drives the lagoon over the low marble quays. The eastern sea-wall is buckling, and the water is inches from the state granaries.',
    ch(
      'Draft all hands & spend',
      { Treasury: -11, People: 7, Fleet: 4 },
      'Sandbags and oak pilings hold the breach through a sleepless night. Not a sack of flour is lost.',
      {
        requires: { stat: 'Treasury', min: 45, text: 'Requires Treasury 45+' },
        sound: 'success',
      }
    ),
    ch(
      'Abandon the lower docks',
      { People: -10, Treasury: -4, Council: 4 },
      'The granaries are saved, but twenty cooperages and fish-cellars flood to the rafters.',
      { sound: 'horn' }
    )
  ),
  c(
    'secret_ballot',
    'Younger Senators · Reform Bloc',
    'council',
    'A coalition of younger houses proposes replacing voice-votes in the Great Council with weighted ivory balls dropped into a locked urn, ending intimidation by the elders.',
    ch(
      'Adopt the secret urn',
      { Council: -6, People: 8, Faith: 4 },
      'Elder patrons lose their grip on junior seats. Debates grow sharper, fairer, and far less predictable.',
      { flagsSet: ['secret_urn'], sound: 'quill' }
    ),
    ch(
      'Preserve open voice-votes',
      { Council: 9, People: -7 },
      'The great families nod in relief. Clients continue to vote where their patrons can see them.',
      { sound: 'bell' }
    )
  ),
  c(
    'lighthouse_beacon',
    'Harbor Pilots · Outer Shoals',
    'fleet',
    'Winter fog has claimed two merchant cogs on the eastern shoals. The pilots beg for a stone tower with an oil-fed mirror beacon, funded by a small harbourage fee.',
    ch(
      'Build the stone beacon',
      { Treasury: -8, Fleet: 9, People: 4 },
      'Within a season, the amber beam cuts three leagues through the mist. Insurance rates fall across the exchange.',
      { flagsSet: ['beacon_built'], sound: 'success' }
    ),
    ch(
      'Rely on bell-buoys',
      { Treasury: 2, Fleet: -6, People: -4 },
      'Bell-buoys toll in the swell, but another spice hull breaks its back on the reef before spring.',
      { sound: 'failure' }
    )
  ),
  c(
    'usury_edict',
    'Brother Cael · The Synod',
    'faith',
    'Preachers have begun naming specific banking houses from the pulpit for charging twenty percent on war-loans. The Synod asks you to cap interest at eight percent by ducal law.',
    ch(
      'Cap interest at eight percent',
      { Faith: 9, People: 7, Treasury: -9, Council: -7 },
      'Debtors weep with relief in the piazzas. Bankers quietly move their silver chests to mainland vaults.',
      { flagsSet: ['usury_cap'], sound: 'bell' }
    ),
    ch(
      'Let the market set rates',
      { Treasury: 8, Council: 6, Faith: -9, People: -6 },
      'Capital stays abundant for fleet ventures, while small artisans sink deeper into arrears.',
      { sound: 'coin' }
    )
  ),
  c(
    'corsair_ransom',
    'Lady Loredo · Great Council',
    'crisis',
    'Korvathi galleys have captured a noble pilgrim ship carrying Lady Loredo’s daughter. They demand twelve thousand ducats in gold—or the Arsenal can launch a risky night raid.',
    ch(
      'Launch the night raid',
      { Fleet: -6, Council: 6, People: 5 },
      'Under muffled oars, your marines board the anchorage at moonset. The captives are freed with bruised pride and three lost cutters.',
      {
        requires: { stat: 'Fleet', min: 55, text: 'Requires Fleet 55+' },
        flagsSet: ['rescued_loredo'],
        ledger: [{ id: 'favour_loredo', type: 'favour', who: 'House Loredo', summary: 'Rescued Lady Loredo’s daughter by night raid.' }],
        sound: 'horn',
      }
    ),
    ch(
      'Pay the gold ransom',
      { Treasury: -12, Council: 5, Fleet: -5 },
      'The daughter returns unharmed, but corsair captains toast Valmare’s softness across the sea.',
      { sound: 'coin' }
    )
  ),
  c(
    'foundry_explosion',
    'Master Iron-Founder',
    'people',
    'A casting-pit at the cannon foundry has collapsed, killing four apprentices and scorching a row of tenements. Widows gather at the palace stairs demanding compensation.',
    ch(
      'Pay full pensions',
      { Treasury: -8, People: 9, Faith: 5 },
      'Your almoner distributes silver to every bereaved household. The foundrymen vow double shifts to replace the lost mould.',
      { sound: 'coin' }
    ),
    ch(
      'Blame guild negligence',
      { People: -10, Council: 4, Fleet: -4 },
      'The Iron-Founders pay nothing, and neither do you. Bitter graffiti appears on the Arsenal gate.',
      { sound: 'snap' }
    )
  ),
  c(
    'masquerade_conspiracy',
    'Captain of the Night Watch',
    'council',
    'During Carnival, your spies intercept masked messengers carrying ciphered letters between two minor senators and an Ostmark agent. Arresting them publicly will rattle the whole Council.',
    ch(
      'Arrest them in public',
      { Council: -8, People: 6, Fleet: 5 },
      'The conspirators are marched across the piazza in chains. Traitors take warning, though three innocent houses feel smeared.',
      { flagsSet: ['public_purge'], sound: 'horn' }
    ),
    ch(
      'Handle it in the dark',
      { Council: 7, Faith: -5, People: -3 },
      'The letters are bought back and the senators quietly exiled to their country estates. Order holds, though rumours linger.',
      { sound: 'quill' }
    )
  ),
  c(
    'grain_convoy',
    'Master Baker · Commons',
    'people',
    'Blight has ruined the mainland wheat harvest. A convoy of grain ships is anchored at Corfu, but its owner demands twice the usual price—or your galleys can escort rival hulls from the Black Sea.',
    ch(
      'Buy the Corfu grain now',
      { Treasury: -11, People: 10 },
      'Loaves stay affordable through winter. The exchequer bleeds, yet no child begs on the bridge.',
      { sound: 'coin' }
    ),
    ch(
      'Send galleys to the Black Sea',
      { Fleet: -7, People: -4, Treasury: -4, Council: 5 },
      'The voyage takes six weeks longer. Bread prices spike before the hulls finally crest the horizon.',
      { sound: 'horn' }
    )
  ),
  c(
    'doge_portrait',
    'Master Painter · Academy',
    'faith',
    'The Academy wishes to commission a grand fresco of your election in the Hall of the Ten. You can depict yourself kneeling before Saint Mark—or standing over the ledger of trade.',
    ch(
      'Kneeling before Saint Mark',
      { Faith: 8, Council: 4, Treasury: -5 },
      'The Synod praises your humility; the fresco glows with lapis lazuli and gold leaf.',
      { sound: 'bell' }
    ),
    ch(
      'Standing by the Ledger',
      { People: 6, Treasury: 2, Faith: -6 },
      'Merchants admire the plain-spoken realism. Traditionalists whisper of pride.',
      { sound: 'quill' }
    )
  ),
  c(
    'mercenary_mutiny',
    'Sergeant Marko · Watch',
    'fleet',
    'A company of crossbowmen guarding the landward fort refuses to march until three months’ arrears are paid in silver rather than promissory tallies.',
    ch(
      'Pay in hard silver',
      { Treasury: -10, Fleet: 7, Council: -3 },
      'Coin hits the drumhead and the pikes lift in salute. The fort stays manned.',
      { sound: 'coin' }
    ),
    ch(
      'Disband and arrest ringleaders',
      { Fleet: -10, People: -4, Council: 5 },
      'Order is restored at the point of a halberd, but the landward wall is dangerously thin.',
      { sound: 'horn' }
    )
  ),
  c(
    'university_charter',
    'Scholars of Valmare',
    'faith',
    'Astronomers and jurists ask for a ducal charter to teach navigation and Roman law free of Synod censorship. Brother Cael warns that unhindered lectures breed heresy.',
    ch(
      'Grant the free charter',
      { People: 7, Fleet: 5, Faith: -8 },
      'Young navigators crowd the lecture halls, charting stars and currents with brass astrolabes.',
      { flagsSet: ['free_academy'], sound: 'quill' }
    ),
    ch(
      'Keep Synod oversight',
      { Faith: 8, Council: 4, Fleet: -4 },
      'The curriculum stays orthodox, though the brightest cartographers drift away to Padua.',
      { sound: 'bell' }
    )
  ),
  c(
    'spice_fleet_storm',
    'Admiral Vieri · The Arsenal',
    'treasury',
    'Word reaches port that the autumn spice convoy was scattered by a gale off Crete. Two crippled carracks await tow-galleys, while insurers are already defaulting.',
    ch(
      'Dispatch every tow-galley',
      { Fleet: -6, Treasury: 9, People: 5 },
      'At heavy wear to your oars, both carracks are dragged into the lagoon. Half the exchange is saved from ruin.',
      {
        requires: { stat: 'Fleet', min: 50, text: 'Requires Fleet 50+' },
        sound: 'success',
      }
    ),
    ch(
      'Let insurers settle losses',
      { Treasury: -11, Council: -6, People: -4 },
      'Three counting-houses shutter their windows by Friday. Salvage crews pick over empty hulls.',
      { sound: 'failure' }
    )
  ),
  c(
    'guild_seat_demand',
    'Master Orso · Guilds',
    'council',
    'Wealthy master-artisans demand two permanent seats on the Great Council, arguing that their taxes pay half the republic’s oars.',
    ch(
      'Admit two guild seats',
      { People: 10, Council: -9, Treasury: 4 },
      'The guilds cheer their new voice in the palace. Old patricians wear black armbands for a week.',
      { flagsSet: ['guild_seats'], sound: 'bell' }
    ),
    ch(
      'Uphold patrician blood',
      { Council: 9, People: -9 },
      'The Golden Book remains closed. Guildmasters leave the chamber in stony silence.',
      { sound: 'snap' }
    )
  ),
  c(
    'heretic_preacher',
    'Watch Commander',
    'faith',
    'An ascetic friar draws crowds to the fish-market, preaching that all usury and silk-wearing are mortal sins. Shopkeepers complain he blocks traffic; the poor call him a prophet.',
    ch(
      'Banish him across the lagoon',
      { Council: 6, Treasury: 4, People: -7, Faith: -5 },
      'He is rowed to the mainland at dawn. Silk sales recover, though a few shrines stay dark.',
      { sound: 'snap' }
    ),
    ch(
      'Let him preach freely',
      { Faith: 8, People: 5, Council: -7 },
      'The friar’s sermons sting the rich and comfort the hungry. Senators demand you muzzle him.',
      { sound: 'bell' }
    )
  ),
  c(
    'copper_mine_lease',
    'Ostmark Factor',
    'treasury',
    'Ostmark offers to lease Valmare’s rights to a mainland copper vein for twenty years in exchange for immediate cash—vital metal for cannon-founding.',
    ch(
      'Take the cash lease',
      { Treasury: 12, Fleet: -7, Council: -3 },
      'Gold fills the mint, yet your foundrymen soon pay Ostmark prices for gun-bronze.',
      { sound: 'coin' }
    ),
    ch(
      'Retain the copper vein',
      { Treasury: -6, Fleet: 8, Council: 4 },
      'Long barges of raw ore continue to feed the Arsenal’s furnaces.',
      { sound: 'success' }
    )
  ),
  c(
    'orphanage_endowment',
    'Sister Mara · Mercy House',
    'people',
    'Sailors’ widows and orphans are sleeping under the fish-market arches. Sister Mara asks for a seized smuggler’s warehouse to turn into a hospice.',
    ch(
      'Donate the warehouse',
      { People: 9, Faith: 7, Treasury: -6 },
      'Chimneys smoke warmly above the canal. Every sailor in the fleet hears the news before nightfall.',
      { flagsSet: ['hospice_built'], sound: 'bell' }
    ),
    ch(
      'Auction it for coin',
      { Treasury: 8, People: -7, Faith: -6 },
      'A spice merchant outbids the nuns. The silver is real, and so are the stares in the street.',
      { sound: 'coin' }
    )
  ),
  c(
    'bank_run_rumor',
    'Chief Teller · Exchange',
    'treasury',
    'A false rumour of war with Qadim sparks a line of depositors outside the public bank at dawn. If the vaults look thin, panic will spread by noon.',
    ch(
      'Stack gold visibly on tables',
      { Treasury: -8, Council: 8, People: 6 },
      'Tellers pile coined gold in plain sight behind iron grilles. Seeing the shine, half the crowd goes home.',
      {
        requires: { stat: 'Treasury', min: 52, text: 'Requires Treasury 52+' },
        sound: 'coin',
      }
    ),
    ch(
      'Suspend withdrawals three days',
      { Treasury: 4, People: -9, Council: -7 },
      'The doors bolt shut. Panic cools slowly, but merchants never quite trust a locked bank again.',
      { sound: 'failure' }
    )
  ),
  c(
    'naval_academy',
    'Admiral Vieri · The Arsenal',
    'fleet',
    'Too many galley captains owe their posts to family names rather than seamanship. Vieri proposes mandatory navigation exams before any noble son takes a quarterdeck.',
    ch(
      'Mandate sea exams',
      { Fleet: 10, Council: -8, People: 4 },
      'Three well-born youths fail on the first morning and storm out. The fleet’s discipline sharpens overnight.',
      { flagsSet: ['merit_captains'], sound: 'success' }
    ),
    ch(
      'Preserve family appointments',
      { Council: 8, Fleet: -7 },
      'The Great Houses keep their sons in command. Vieri shakes his head and returns to his charts.',
      { sound: 'snap' }
    )
  ),
  c(
    'foreign_ambassador_gift',
    'Archduke’s Envoy',
    'council',
    'The Archduke of Ostmark sends you a jeweled ceremonial sword—and a private note asking Valmare to close its port to his rebel cousins.',
    ch(
      'Accept & bar the rebels',
      { Council: 6, Treasury: -5, People: -5, Fleet: 4 },
      'Ostmark’s border stays quiet, though exiles who spent coin in your taverns are turned away at the mole.',
      { sound: 'quill' }
    ),
    ch(
      'Return the sword politely',
      { People: 7, Treasury: 6, Council: -6 },
      'Valmare remains a free port for all buyers. The envoy leaves with a cold bow.',
      { sound: 'bell' }
    )
  ),
  c(
    'dry_dock_fire',
    'Night Watch · Arsenal',
    'crisis',
    'Sparks from a pitch cauldron ignite the northern rope-walk. Wind drives the flames toward the powder magazine and the dry-docked flagship.',
    ch(
      'Save the flagship first',
      { Fleet: 6, Treasury: -8, People: -5 },
      'Bucket chains drench the flagship’s hull while two rope-sheds burn to ash.',
      { sound: 'horn' }
    ),
    ch(
      'Protect the tenements behind',
      { People: 8, Faith: 4, Fleet: -9 },
      'Families escape unharmed, though the flagship’s stern-castle chars black.',
      { sound: 'bell' }
    )
  ),
  c(
    'sumptuary_law',
    'Elder Senators',
    'faith',
    'Excessive display at noble weddings—cloth-of-gold, sixty-course banquets—is breeding envy in the streets and debt among the houses. The Synod backs a strict sumptuary law.',
    ch(
      'Pass the sumptuary law',
      { Faith: 8, People: 5, Council: -6, Treasury: -3 },
      'Pearls vanish into velvet boxes. Tailors grumble at lost orders, while sermons applaud sober grace.',
      { sound: 'bell' }
    ),
    ch(
      'Let houses spend freely',
      { Treasury: 6, Council: 5, People: -6, Faith: -5 },
      'Luxury artisans prosper, though the poor watch gilded barges glide past empty bowls.',
      { sound: 'coin' }
    )
  ),
  c(
    'pirate_truce',
    'Korvathi Parley Boat',
    'fleet',
    'A Korvathi captain flies a white pennant off the sandbars, offering a three-year truce on Valmare’s wheat ships in exchange for annual "pilotage" fees.',
    ch(
      'Pay the quiet tribute',
      { Treasury: -9, People: 5, Fleet: -8, Council: -4 },
      'Wheat ships pass unmolested, yet every captain in the tavern knows the republic bought peace with coin.',
      {
        flagsSet: ['paid_corsairs'],
        queue: { cardId: 'delay_corsair_extortion', delay: 9, reason: 'Paying tribute to the Korvathi corsairs' },
        sound: 'coin',
      }
    ),
    ch(
      'Sink the parley boat’s pride',
      { Fleet: 8, Council: 5, Treasury: -4 },
      'You send him back with iron shot across his bow. The sea lanes stay contested, and proud.',
      { sound: 'horn' }
    ),
    { maxTurn: TOTAL_TURNS - 1 - 9 }
  ),

  // === MID-TO-LATE REIGN & ESCALATION (minTurn 10-44) ===
  c(
    'customs_farmer',
    'House Savio · Tax-Farmers',
    'treasury',
    'Collecting port duties yourself requires forty clerks and invites bribery. House Savio offers to buy the customs farm outright for a guaranteed sum every quarter.',
    ch(
      'Lease the customs farm',
      { Treasury: 11, People: -8, Council: 5 },
      'Savio’s collectors squeeze every crate twice as hard. Your coffers fill while merchants curse.',
      { flagsSet: ['leased_customs'], sound: 'coin' }
    ),
    ch(
      'Keep public collectors',
      { People: 7, Council: -5, Treasury: -4 },
      'Accountability stays in the palace, even if the tallies arrive slower.',
      { sound: 'quill' }
    ),
    { minTurn: 10, maxTurn: 38 }
  ),
  c(
    'admiral_ambition',
    'Great Council · Whisperers',
    'council',
    'Admiral Vieri’s victories have made him the idol of the dockyards. Two senators warn he is appointing loyalists to every fort and may soon dictate terms to the Senate.',
    ch(
      'Rotate his commands',
      { Council: 9, Fleet: -8, People: -4 },
      'Vieri obeys with a tight jaw, reassigned to shore inspections. Sailors miss his hand at the helm.',
      { sound: 'quill' }
    ),
    ch(
      'Trust the Admiral',
      { Fleet: 9, People: 4, Council: -8 },
      'The fleet remains razor-sharp, though senators glance nervously whenever marines march past the hall.',
      { flagsSet: ['trusted_vieri'], sound: 'horn' }
    ),
    { minTurn: 12, maxTurn: 40 }
  ),
  c(
    'canal_toll_bridge',
    'Bridge-Wardens',
    'people',
    'A timber bridge across the Grand Canal has rotted. Rebuilding it in white stone will last a century—if you levy a half-penny foot toll for five years.',
    ch(
      'Build in stone with toll',
      { Treasury: 5, Council: 4, People: -7 },
      'Arches of white stone rise cleanly, though porters grumble every time they cross with a sack.',
      { sound: 'coin' }
    ),
    ch(
      'Fund stone toll-free',
      { Treasury: -10, People: 10 },
      'Citizens cross free from the first day, carving your initials into the keystone.',
      {
        requires: { stat: 'Treasury', min: 45, text: 'Requires Treasury 45+' },
        sound: 'success',
      }
    ),
    { minTurn: 8, maxTurn: 42 }
  ),
  c(
    'synod_inquisition',
    'Brother Cael · The Synod',
    'faith',
    'Foreign books questioning church tithes have surfaced in the bookstalls. The Synod asks for ducal bailiffs to search printers’ attics at night.',
    ch(
      'Grant the search writs',
      { Faith: 10, People: -8, Council: -4 },
      'Bonfires crackle in the courtyard. Scholars lock their shutters and hide their folios.',
      { sound: 'bell' }
    ),
    ch(
      'Refuse midnight searches',
      { People: 7, Council: 5, Faith: -10 },
      'Valmare’s press stays open. Brother Cael warns that tolerance is a slow poison.',
      { sound: 'quill' }
    ),
    { minTurn: 12, maxTurn: 44 }
  ),
  c(
    'korvathi_blockade',
    'Signal Tower · Outer Lido',
    'crisis',
    'Twelve Korvathi war-galleys have formed a line off the outer lido, stopping incoming grain and spice hulls. You can sally out with the Arsenal—or bribe the neighbouring Duke for naval aid.',
    ch(
      'Sally with the Arsenal',
      { Fleet: -6, People: 8, Council: 6, Treasury: 4 },
      'Your ramming prows smash the blockade at dawn, driving three corsair hulls onto the shoals.',
      {
        requires: { stat: 'Fleet', min: 58, text: 'Requires Fleet 58+' },
        flagsSet: ['broke_blockade'],
        sound: 'horn',
      }
    ),
    ch(
      'Pay the Duke for escort',
      { Treasury: -12, Fleet: -4, Council: -5, People: 3 },
      'Foreign banners clear the sea lanes, leaving your own captains humiliated on the quay.',
      { sound: 'coin' }
    ),
    { minTurn: 14, maxTurn: 42 }
  ),
  c(
    'public_granary_sale',
    'Granary Warden',
    'treasury',
    'Last year’s surplus wheat is sitting in the public vaults while mainland prices are triple normal. Selling half abroad would refill the treasury; holding it shields against a bad harvest.',
    ch(
      'Sell half abroad',
      { Treasury: 12, People: -8, Faith: -3 },
      'Gold barges return from the coast. Bakers pray the autumn rains do not fail.',
      { sound: 'coin' }
    ),
    ch(
      'Hold the grain in reserve',
      { People: 8, Faith: 4, Treasury: -5 },
      'The vaults stay full. Citizens sleep easier knowing bread is backed by stone walls.',
      { sound: 'bell' }
    ),
    { minTurn: 10, maxTurn: 40 }
  ),
  c(
    'patrician_duel',
    'Palace Marshal',
    'council',
    'Two young heirs from Houses Verani and Cortese drew rapiers on the palace steps over a shipping slight. Both families demand you punish the other.',
    ch(
      'Fine both houses equally',
      { Treasury: 7, People: 6, Council: -7 },
      'Law stands above lineage. Both houses pay, and both remember the sting.',
      { sound: 'bell' }
    ),
    ch(
      'Quietly pardon both',
      { Council: 7, People: -6, Faith: -4 },
      'The nobles bow and sheathe their blades. Street folk mutter that steel has one law and rags another.',
      { sound: 'quill' }
    ),
    { minTurn: 6, maxTurn: 44 }
  ),
  c(
    'glassmakers_guild',
    'Master Blowers · Murano Isle',
    'treasury',
    'A rival prince is offering triple wages to lure Valmare’s master crystal-blowers abroad. Keeping the secret of clear glass requires either state pensions or strict travel bans.',
    ch(
      'Grant state pensions',
      { Treasury: -9, People: 7, Council: 5 },
      'The furnaces glow bright on the island, and crystal goblets continue to fetch fortunes in Paris.',
      { sound: 'coin' }
    ),
    ch(
      'Forbid artisans to leave',
      { Fleet: 3, People: -8, Council: 4 },
      'Patrol boats watch the ferries. Artisans stay, though resentment simmers beside the kilns.',
      { sound: 'snap' }
    ),
    { minTurn: 8, maxTurn: 42 }
  ),
  c(
    'winter_tax_revolt',
    'Ward Constables',
    'people',
    'Dockworkers in the Rope-Walk Ward have barricaded their bridge over a new hearth-tax. Your constables await orders.',
    ch(
      'Repeal the hearth-tax',
      { People: 10, Treasury: -9, Council: -5 },
      'The barricades come down before dusk. Senators complain you yield too easily to noise.',
      { sound: 'bell' }
    ),
    ch(
      'Clear the bridge by force',
      { Council: 7, Fleet: -4, People: -11 },
      'Pikes clear the cobblestones in an hour. Nobody forgets the blood on the frost.',
      { sound: 'horn' }
    ),
    { minTurn: 14, maxTurn: 43 }
  ),
  c(
    'cathedral_bell',
    'Master Bell-Founder',
    'faith',
    'The great bronze bell of San Marco has cracked. Casting a new one requires two tons of gun-bronze—metal Admiral Vieri wants for culverins.',
    ch(
      'Cast the cathedral bell',
      { Faith: 10, People: 5, Fleet: -7, Treasury: -4 },
      'When the new bell tolls across the water, even sailors cross themselves at the oars.',
      { sound: 'bell' }
    ),
    ch(
      'Forge the culverins',
      { Fleet: 9, Faith: -8, Treasury: -4 },
      'Fourteen bronze cannon roll onto the sea-wall, while the bell-tower stays silent.',
      { sound: 'horn' }
    ),
    { minTurn: 10, maxTurn: 44 }
  ),
  c(
    'ledger_audit_scandal',
    'State Auditors',
    'treasury',
    'Your own brother-in-law’s clerk has been caught skimming three thousand ducats from the dike-repair fund. Exposing him embarrasses your name; hiding it rots the ledger.',
    ch(
      'Prosecute him publicly',
      { People: 8, Faith: 6, Council: -6, Treasury: 4 },
      'The money is recovered and the trial is swift. Even your critics admit the Doge spares not his own kin.',
      { flagsSet: ['honest_audit'], sound: 'bell' }
    ),
    ch(
      'Repay it quietly yourself',
      { Treasury: -8, Council: 5, People: -4 },
      'The dike fund is whole, though rumours of a cover-up linger in the wine-shops.',
      { sound: 'quill' }
    ),
    { minTurn: 12, maxTurn: 43 }
  ),
  c(
    'eastern_crusade_call',
    'Papal Legate',
    'faith',
    'The Legate demands Valmare commit ten war-galleys to an eastern expedition this summer. Refusing risks an interdict; sailing leaves the home lagoon thinly guarded.',
    ch(
      'Send the ten galleys',
      { Faith: 11, Fleet: -9, Treasury: -6 },
      'Banners bless the departing fleet. Home merchants pray no corsair tests the harbour.',
      { sound: 'bell' }
    ),
    ch(
      'Keep the fleet at home',
      { Fleet: 7, Council: 6, Faith: -10 },
      'Your hulls stay in the lagoon. The Legate departs with cold warnings of ecclesiastical censure.',
      { sound: 'horn' }
    ),
    { minTurn: 16, maxTurn: 43 }
  ),
  c(
    'ivory_charter',
    'Grand Chancellor',
    'council',
    'With your term entering its final stretch, reformers urge you to codify the Doge’s powers in a written Charter—limiting future rulers’ war-loans without Council consent.',
    ch(
      'Sign the limiting Charter',
      { Council: 10, People: 7, Treasury: -4 },
      'The Charter is engraved on bronze. You surrender personal whim to secure the republic’s law.',
      { flagsSet: ['signed_charter'], sound: 'quill' }
    ),
    ch(
      'Keep ducal prerogative',
      { Fleet: 5, Treasury: 5, Council: -9, People: -5 },
      'You keep a freer hand for crises, though senators whisper of ambition.',
      { sound: 'snap' }
    ),
    { minTurn: 26, maxTurn: 44 }
  ),
  c(
    'final_armada_test',
    'Admiral Vieri · The Arsenal',
    'fleet',
    'Ostmark and Korvath have signed a secret pact to squeeze Valmare’s trade lanes at once. A decisive fleet muster now could break their nerve before war begins.',
    ch(
      'Muster the Grand Fleet',
      { Fleet: 9, Treasury: -10, Council: 6 },
      'Forty galleys form line-of-battle off the lido. Envoys from both rivals ask for terms within a week.',
      {
        requires: { stat: 'Treasury', min: 50, text: 'Requires Treasury 50+' },
        flagsSet: ['grand_muster'],
        sound: 'horn',
      }
    ),
    ch(
      'Sue for neutral mediation',
      { Treasury: -4, Council: -6, Faith: 6, Fleet: -6 },
      'The Synod brokers a fragile truce, bought with concessions at two outer islands.',
      { sound: 'bell' }
    ),
    { minTurn: 28, maxTurn: 44 }
  ),

  // === ADDITIONAL VARIETY CARDS FOR 100+ DECK ===
  c('olive_oil_fleet', 'Guild of Oil-Merchants', 'treasury',
    'Apulian olive oil prices have doubled after frost killed the southern groves. Speculators want state barges to corner the remaining stock.',
    ch('Back the syndicate', { Treasury: 10, People: -7, Council: 4 }, 'The exchequer profits handsomely, while lamp-oil grows dear in every tenement.', { sound: 'coin' }),
    ch('Ban price-hoarding', { People: 8, Treasury: -5, Council: -4 }, 'Lamps stay lit in the alleys; speculators grumble at lost windfalls.', { sound: 'bell' })
  ),
  c('harbor_chain', 'Master of Chains', 'fleet',
    'The great iron harbour-chain has rusted through three links. Forging a replacement takes silver and a week of closed port traffic.',
    ch('Forge the new chain', { Treasury: -8, Fleet: 8, Council: 3 }, 'Heavy iron links splash into place across the harbour mouth.', { sound: 'success' }),
    ch('Patch the old links', { Treasury: 2, Fleet: -6 }, 'Traffic flows uninterrupted, though the Master of Chains sleeps poorly.', { sound: 'snap' })
  ),
  c('foreign_bankers', 'Lombard Factors', 'treasury',
    'Rival bankers from the northern plains ask permission to open stalls on the Rialto, promising cheaper credit for shipbuilders.',
    ch('License the foreign stalls', { Treasury: 8, Fleet: 5, Council: -7 }, 'Credit loosens and keels are laid, though native houses resent the competition.', { sound: 'coin' }),
    ch('Reserve the Rialto for natives', { Council: 7, Treasury: -5, Fleet: -3 }, 'Local houses keep their monopoly on exchange tables.', { sound: 'quill' })
  ),
  c('carnival_safety', 'Night Watch', 'people',
    'Rowdy masked apprentices have been pelting noble gondolas with rotten oranges during Carnival. Senators demand a curfew.',
    ch('Enforce a dusk curfew', { Council: 7, People: -8, Faith: 3 }, 'Quiet returns to the canals, along with bitter songs about joyless rule.', { sound: 'horn' }),
    ch('Double the watch, keep Carnival', { Treasury: -5, People: 8, Council: -4 }, 'Lanterns burn late and music echoes without bloodshed.', { sound: 'bell' })
  ),
  c('chart_theft', 'Cartographer’s Guild', 'fleet',
    'A junior clerk is caught copying secret shoal-charts of the northern channels for an Ostmark merchant.',
    ch('Make a public trial', { Fleet: 6, Council: 4, People: 3, Treasury: -3 }, 'The clerk is exiled and the guild tightens its locks.', { sound: 'bell' }),
    ch('Feed him false charts', { Fleet: 8, Council: -3, Faith: -4 }, 'Two months later, an Ostmark supply barge grounds squarely on a mudbank.', { sound: 'quill' })
  ),
  c('monastery_marsh', 'Abbot of San Niccolò', 'faith',
    'The outer island monastery asks to drain twenty acres of brackish marsh for vineyards—land the fishermen use for drying nets.',
    ch('Side with the Abbot', { Faith: 8, Treasury: 4, People: -7 }, 'New stone dikes rise around the cloister while fishermen crowd the inner quay.', { sound: 'bell' }),
    ch('Protect the net-grounds', { People: 8, Faith: -7 }, 'Nets dry in the sea-wind as they have for three hundred years.', { sound: 'snap' })
  ),
  c('copper_small_change', 'Market Wardens', 'people',
    'Small copper pennies have grown scarce, leaving bakers unable to make change for day-labourers.',
    ch('Mint copper tokens', { People: 8, Treasury: -4, Council: -3 }, 'Taverns and stalls hum smoothly again with fresh copper.', { sound: 'coin' }),
    ch('Leave coinage to silver', { Treasury: 4, People: -7 }, 'Workers are forced to buy on tally-sticks at steep markups.', { sound: 'snap' })
  ),
  c('embassy_spy', 'Council of Three', 'council',
    'Your intelligence clerks can bribe the Ostmark ambassador’s valet for six hundred ducats, gaining early warning of border troop moves.',
    ch('Pay the valet', { Treasury: -6, Fleet: 6, Council: 4, Faith: -4 }, 'Copies of coded dispatches arrive in your study every Tuesday.', { sound: 'quill' }),
    ch('Refuse espionage', { Faith: 5, Treasury: 3, Fleet: -4 }, 'Your hands stay clean, though Ostmark’s movements remain a guessing game.', { sound: 'bell' })
  ),
  c('ship_insurance_guild', 'Sea-Insurers', 'treasury',
    'A syndicate of insurers asks the state to backstop catastrophic storm losses in return for a two-percent stamp fee on all policies.',
    ch('Backstop the policies', { Treasury: 9, Council: 5, Fleet: -4 }, 'Stamp fees pour in during calm months, though a bad autumn could sting.', { sound: 'coin' }),
    ch('Keep risk private', { Council: -4, Treasury: -3, People: 4 }, 'Merchants bear their own storms without leaning on the public purse.', { sound: 'quill' })
  ),
  c('well_cisterns', 'Water-Carriers’ Guild', 'people',
    'Summer drought has turned three neighbourhood cisterns brackish. Water-carriers are charging triple for fresh mainland barrels.',
    ch('Subsidize fresh barges', { Treasury: -8, People: 9, Faith: 3 }, 'Cool water flows at every fountain by noon.', { sound: 'success' }),
    ch('Ration the remaining wells', { People: -8, Treasury: 3 }, 'Long lines form at dawn with wooden buckets.', { sound: 'snap' })
  ),
  c('noble_tax_exemption', 'House Verani', 'council',
    'Ancient custom exempts the Twelve Founding Houses from the canal-maintenance levy. Younger houses call it an insult.',
    ch('End the exemption', { Treasury: 9, People: 6, Council: -10 }, 'Even marble palazzi pay for dredging now. The Twelve Houses seethe.', { sound: 'coin' }),
    ch('Respect ancient custom', { Council: 8, People: -6, Treasury: -4 }, 'Tradition holds, and the canal levy falls heavier on workshops.', { sound: 'quill' })
  ),
  c('galley_slaves_vs_free', 'Admiral Vieri', 'fleet',
    'Other navies chain convicts to the oars. Valmare has always paid free citizens, which costs more but keeps morale fierce in boarding actions.',
    ch('Keep free citizen oarsmen', { People: 7, Fleet: 6, Treasury: -8 }, 'Free men fight with pikes when hulls touch, not just oars.', { sound: 'success' }),
    ch('Use convict rowers', { Treasury: 7, People: -6, Faith: -6, Fleet: -3 }, 'Costs drop, yet boarding parties grow wary of their own benches.', { sound: 'horn' })
  ),
  c('relic_procession', 'Cathedral Chapter', 'faith',
    'After a mild tremor shakes the campanile, the Chapter urges a city-wide penitential procession to calm public nerves.',
    ch('Lead the procession barefoot', { Faith: 9, People: 6, Council: -3 }, 'Citizens watch their Doge walk the stones in plain wool.', { sound: 'bell' }),
    ch('Send engineers to inspect', { Council: 6, Treasury: -4, Faith: -5 }, 'Masons shore up the bell-tower arches while sermons call you cold.', { sound: 'quill' })
  ),
  c('wool_staple', 'Flemish Merchants', 'treasury',
    'Flemish wool-factors offer to make Valmare their southern staple port if you build three weatherproof stone warehouses.',
    ch('Build the wool warehouses', { Treasury: -9, Council: 6, People: 6 }, 'Within a year, dyeing vats and fulling mills employ hundreds.', {
      requires: { stat: 'Treasury', min: 45, text: 'Requires Treasury 45+' },
      sound: 'success',
    }),
    ch('Decline the expense', { Treasury: 3, Council: -5, People: -4 }, 'The Flemings take their wool—and their customs coin—down the coast.', { sound: 'snap' })
  ),
  c('harbor_dues_rebate', 'Small Boatmen', 'people',
    'Fishermen and small coastal ketches pay the same flat anchorage fee as three-masted carracks.',
    ch('Scale fees by tonnage', { People: 9, Treasury: -5, Council: -3 }, 'Small boats swarm the quays again with fresh catch.', { sound: 'coin' }),
    ch('Keep the flat fee', { Treasury: 6, People: -7 }, 'Clerks appreciate the simple arithmetic; fishermen tighten their belts.', { sound: 'snap' })
  ),
  c('opera_house_fire', 'Theatre Patrons', 'council',
    'The wooden Grand Theatre has burned to its foundations. Noble patrons ask for state timber to rebuild it in marble.',
    ch('Grant state timber', { Council: 8, People: -5, Treasury: -7 }, 'The new theatre promises splendour, though dockworkers eye the wasted beams.', { sound: 'coin' }),
    ch('Let patrons fund it', { People: 6, Council: -6, Treasury: 3 }, 'The houses grumble and pass the hat among themselves.', { sound: 'quill' })
  ),
  c('gunpowder_mill', 'Master Artillerist', 'fleet',
    'Valmare buys its saltpetre from foreign caravans. Building a state powder-mill on an outer marsh isle would end that dependence.',
    ch('Build the island mill', { Treasury: -9, Fleet: 10 }, 'Barges of home-milled powder soon stack the Arsenal magazines.', { sound: 'horn' }),
    ch('Keep buying from caravans', { Treasury: 3, Fleet: -5 }, 'Cheaper in peacetime, risky if the passes close.', { sound: 'snap' })
  ),
  c('jewellers_assay', 'Goldsmiths’ Guild', 'treasury',
    'Complaints have reached the palace of brass-cored chains sold as solid gold to foreign pilgrims.',
    ch('Enforce strict assay stamps', { Faith: 5, People: 5, Treasury: 4, Council: -4 }, 'Valmare’s hallmark regains its shine across the sea.', { sound: 'coin' }),
    ch('Let buyers beware', { Council: 4, Faith: -6, People: -5 }, 'Shady workshops thrive while the city’s good name tarnishes.', { sound: 'snap' })
  ),
  c('ambassador_daughter', 'House Cortese', 'council',
    'A young Cortese diplomat humiliated himself at the Qadim court over a drunken wager. Recall him in disgrace or quietly transfer him?',
    ch('Recall him publicly', { Faith: 4, People: 4, Council: -7 }, 'Foreign courts see Valmare’s standards; House Cortese seethes.', { sound: 'bell' }),
    ch('Quietly transfer him', { Council: 7, Faith: -5 }, 'The scandal fades behind polite letters.', { sound: 'quill' })
  ),
  c('winter_fuel_barge', 'Woodcutters’ Guild', 'people',
    'An early freeze has iced the river mouths, halting firewood barges. Prices in the tenements have tripled.',
    ch('Open state timber yards', { People: 10, Fleet: -5, Treasury: -5 }, 'Scrap oak keeps hearths warm until the thaw.', { sound: 'success' }),
    ch('Guard naval timber', { Fleet: 6, People: -9 }, 'The Arsenal stays stocked while families burn broken crates.', { sound: 'snap' })
  ),
  c('synod_hospital', 'Order of Saint Lazarus', 'faith',
    'The monks of Saint Lazarus offer to staff a fever-ward if granted exemption from wine-taxes.',
    ch('Grant the wine exemption', { Faith: 8, People: 6, Treasury: -5 }, 'The fever-ward opens with clean linen and quiet prayers.', { sound: 'bell' }),
    ch('Keep the wine-tax', { Treasury: 6, Faith: -7, People: -4 }, 'Tax receipts hold steady; the ward stays half-built.', { sound: 'coin' })
  ),
  c('corsair_bounty', 'Captain Miro · Harbor Watch', 'fleet',
    'Merchant captains propose pooling a bounty for every corsair pennant brought into the Arsenal, matched coin-for-coin by the state.',
    ch('Match the bounty', { Treasury: -8, Fleet: 9, People: 4 }, 'Privateers and patrol cutters scour the coves within a month.', { sound: 'horn' }),
    ch('Rely on regular patrols', { Treasury: 3, Fleet: -4 }, 'Regular patrols hold the main lanes, leaving outer islets exposed.', { sound: 'snap' })
  ),
  c('census_rolls', 'Grand Chancellor', 'council',
    'No full count of citizens and workshops has been taken in twenty years. A new census will sharpen tax fairness—and expose hidden noble tenants.',
    ch('Order the full census', { Treasury: 8, People: 5, Council: -7 }, 'Clerks knock on every door. Hidden rents come to light.', { sound: 'quill' }),
    ch('Use the old rolls', { Council: 6, Treasury: -4, People: -4 }, 'The houses keep their private tallies unexamined.', { sound: 'snap' })
  ),
  c('leper_colony_boat', 'Island Wardens', 'faith',
    'The ferry serving the outer leper hospice has rotted. No private boatman will take the route without hazard pay.',
    ch('Fund a state ferryman', { Treasury: -5, Faith: 8, People: 5 }, 'Fresh bread and medicine cross the water every morning.', { sound: 'bell' }),
    ch('Leave it to charity', { Faith: -8, People: -5, Treasury: 3 }, 'Collections fall short, and the island signals with smoke.', { sound: 'failure' })
  ),
  c('arsenal_night_shift', 'Admiral Vieri', 'fleet',
    'Rumours of an Ostmark river-flotilla prompt Vieri to ask for double night-shifts at the rope-walk and cannon-foundry.',
    ch('Order double shifts', { Fleet: 9, Treasury: -7, People: -5 }, 'Forges glow till dawn; six new gun-barges hit the water.', { sound: 'horn' }),
    ch('Keep normal hours', { People: 5, Treasury: 4, Fleet: -5 }, 'Workers rest, though Vieri eyes the mainland horizon.', { sound: 'snap' })
  ),
  c('silk_dye_vat', 'Dyers’ Guild', 'people',
    'Tanners and crimson-dyers are dumping foul alum water into the inner canals, ruining drinking cisterns nearby.',
    ch('Move vats to the outer mudflats', { People: 8, Faith: 3, Council: -5, Treasury: -4 }, 'The inner canals clear; guildmasters grumble at the longer barge haul.', { sound: 'bell' }),
    ch('Leave the workshops in place', { Treasury: 5, Council: 4, People: -8 }, 'Cloth output stays brisk while the canal reeks at low tide.', { sound: 'snap' })
  ),
  c('palace_guard_pay', 'Palace Marshal', 'council',
    'The ceremonial Halberdiers of the Ducal Staircase are fifty years behind on modern muskets. Upgrading them signals strength to foreign envoys.',
    ch('Equip them with muskets', { Treasury: -7, Council: 6, Fleet: 4 }, 'Brass-bound matchlocks gleam at every state reception.', { sound: 'horn' }),
    ch('Keep traditional halberds', { Treasury: 4, Council: -4, Faith: 3 }, 'The old steel blades look venerable, if quaint.', { sound: 'quill' })
  ),
  c('merchant_court', 'Rialto Judges', 'treasury',
    'Foreign captains complain that contract disputes drag on for years in patrician courts. A fast Merchant Court could settle bills in ten days.',
    ch('Create the Merchant Court', { Treasury: 9, People: 5, Council: -6 }, 'Trade speeds up noticeably, though noble lawyers lose fat retainers.', { sound: 'coin' }),
    ch('Keep traditional courts', { Council: 6, Treasury: -5 }, 'Lawyers prosper while cargo rots waiting for verdicts.', { sound: 'quill' })
  ),
  c('bell_tower_lightning', 'Master Mason', 'faith',
    'Summer lightning has cracked the golden angel atop the campanile. Many citizens take it as an omen.',
    ch('Regild and raise it at once', { Treasury: -7, Faith: 9, People: 5 }, 'The angel gleams again above the lagoon, calming the squares.', { sound: 'bell' }),
    ch('Replace with a simple iron cross', { Treasury: -2, Faith: -6, Council: 3 }, 'Practical and sturdy, though folk miss the bright gold.', { sound: 'snap' })
  ),
  c('salt_fish_export', 'Fishermen’s Guild', 'people',
    'Mainland armies are buying salted herring at high prices. Exporting half the catch brings coin, but raises local fish prices.',
    ch('Allow unrestricted export', { Treasury: 9, Council: 4, People: -7 }, 'Silver rolls in from army quartermasters; supper pots grow thinner.', { sound: 'coin' }),
    ch('Cap exports for home tables', { People: 8, Treasury: -5 }, 'Every dockside skillet sizzles, while factors sigh.', { sound: 'bell' })
  ),
  c('foreign_mercenary_general', 'Great Council', 'council',
    'By ancient custom, Valmare hires a foreign land-general so no native patrician can march on the palace. A brilliant but arrogant Kondottiere seeks the baton.',
    ch('Award him the baton', { Fleet: 7, Council: 5, People: -5, Treasury: -6 }, 'He drills the mainland forts into iron order, sneering at merchants.', { sound: 'horn' }),
    ch('Promote a native captain', { People: 6, Council: -7, Fleet: 4 }, 'The crowd cheers a son of the lagoon, while senators watch him closely.', { sound: 'bell' })
  ),
  c('spice_monopoly_test', 'House Savio', 'treasury',
    'A bumper pepper harvest in the East has crashed prices. Savio urges you to buy and warehouse surplus pepper until winter.',
    ch('Buy and hold pepper', { Treasury: -9, Council: 5 }, 'Vaults smell of black gold; by winter, prices rebound handsomely—if ships don’t flood in.', {
      requires: { stat: 'Treasury', min: 48, text: 'Requires Treasury 48+' },
      queue: { cardId: 'delay_pepper_glut', delay: 6, reason: 'Cornering the winter pepper market' },
      sound: 'coin',
    }),
    ch('Stay out of the market', { Treasury: 3, People: 4 }, 'Housewives buy cheap spice while Savio shrugs.', { sound: 'quill' }),
    { maxTurn: TOTAL_TURNS - 1 - 6 }
  ),
  c('oarsmen_pensions', 'Widows’ Guild', 'people',
    'Disabled veterans from the sea-watch are begging on the Rialto steps. A small pension fund would clear the bridges with dignity.',
    ch('Establish veterans’ pensions', { Treasury: -7, People: 9, Fleet: 5 }, 'Old sailors wear their ribbons with pride instead of rags.', { sound: 'success' }),
    ch('Refer them to parish alms', { People: -7, Faith: -3, Treasury: 3 }, 'Parish boxes cannot keep pace with the need.', { sound: 'snap' })
  ),
  c('rival_port_canal', 'Ostmark Engineers', 'fleet',
    'Ostmark is digging a rival river-canal to bypass Valmare’s customs altogether. Sabotage is risky; undercutting their tolls is costly.',
    ch('Cut Valmare’s transit tolls', { Treasury: -8, People: 6, Fleet: 4 }, 'Captains stick to the familiar lagoon rather than gamble on a muddy ditch.', { sound: 'coin' }),
    ch('Send covert sappers', { Treasury: -5, Fleet: 5, Council: -5, Faith: -5 }, 'A mysterious dike collapse delays Ostmark’s canal by two years.', { sound: 'horn' })
  ),
  c('synod_library', 'Brother Cael', 'faith',
    'The Synod asks for funds to copy crumbling Greek and Latin manuscripts rescued from eastern monasteries.',
    ch('Fund the scriptorium', { Treasury: -6, Faith: 9, Council: 3 }, 'Scribes bend over vellum by tallow light, preserving centuries of law and verse.', { sound: 'quill' }),
    ch('Decline the grant', { Treasury: 3, Faith: -6 }, 'The manuscripts are sold piecemeal to northern collectors.', { sound: 'snap' })
  ),
  c('customs_bribe_ring', 'Chief Auditor', 'treasury',
    'A ring of night-watchmen has been letting wine-casks pass the mole unweighed. Prosecuting all twelve leaves the night-gate unstaffed.',
    ch('Hang the ringleaders, fine the rest', { Treasury: 8, People: 4, Fleet: -4, Faith: 3 }, 'Smuggling drops sharply, though the watch is short-handed for a month.', { sound: 'bell' }),
    ch('Fine them quietly and reassign', { Treasury: 4, Council: 3, People: -5 }, 'The coins enter the purse, and whispers of leniency spread.', { sound: 'coin' })
  ),
  c('shipyard_timber_theft', 'Arsenal Warden', 'fleet',
    'Mainland charcoal-burners have been felling marked oak in the state reserve forests.',
    ch('Send mounted rangers', { Treasury: -5, Fleet: 8, People: -3 }, 'The oak groves are ringed with boundary stones and patrolmen.', { sound: 'horn' }),
    ch('Issue warning edicts', { Fleet: -6, People: 3 }, 'Paper edicts do not stop axes in the dark.', { sound: 'snap' })
  ),
  c('noble_bankruptcy', 'House Loredo', 'council',
    'A proud branch of House Loredo has lost three ships and faces ruin. A discreet state loan would save their Council seat from being bought by outsiders.',
    ch('Extend a discreet loan', { Treasury: -8, Council: 8, People: -4 }, 'Loredo keeps its seat and votes your way on every naval bill.', { sound: 'coin' }),
    ch('Let the market take its course', { Council: -8, People: 5, Treasury: 4 }, 'The palazzo is auctioned to a rising wool-factor.', { sound: 'quill' })
  ),
  c('plague_doctors', 'Lazaretto Board', 'people',
    'With fever reported in two mainland towns, the Board wants to hire six full-time physicians on annual retainer.',
    ch('Retain the physicians', { Treasury: -7, People: 8, Faith: 4 }, 'Beaked masks and vinegar sponges patrol the wards before trouble starts.', { sound: 'success' }),
    ch('Wait until fever arrives', { Treasury: 3, People: -7 }, 'You save coin this quarter and pray the wind blows seaward.', { sound: 'snap' })
  ),
  c('sea_lane_convoy', 'Admiral Vieri', 'fleet',
    'Instead of letting merchant cogs sail alone, Vieri wants mandatory armed convoys—safer, but slower for perishable cargo.',
    ch('Mandate armed convoys', { Fleet: 8, Treasury: -5, Council: -4 }, 'Corsair losses drop near zero, though fruit-merchants grumble at delays.', { sound: 'horn' }),
    ch('Allow fast solo sailings', { Treasury: 6, Fleet: -7 }, 'Swift hulls beat the market, and two fall prey to raiders.', { sound: 'coin' })
  ),
  c('civic_pageant', 'Master of Ceremonies', 'faith',
    'The Feast of the Sea approaches, when the Doge casts a gold ring into the lagoon. A grand pageant lifts spirits after hard winters.',
    ch('Hold the grand pageant', { Treasury: -6, People: 7, Faith: 7 }, 'Gilded barges and choirs turn the lagoon to liquid gold.', { sound: 'bell' }),
    ch('Keep a modest rite', { Treasury: 4, People: -5, Faith: -5 }, 'The ring splashes quietly; crowds disperse early.', { sound: 'snap' })
  ),

  // === FLAG-GATED FOLLOW-UPS (requireFlags / forbidFlags) ===
  c('bread_dole_guild_petition', 'Master Orso · Guilds of Valmare', 'people',
    'Encouraged by your coronation bread dole, the Bakers’ and Salt-Factors’ guilds ask you to make the winter grain subsidy permanent.',
    ch('Charter the permanent subsidy', { Treasury: -8, People: 9, Council: -4 }, 'Public ovens stay lit through every frost, and the wards cheer your name.', { sound: 'bell' }),
    ch('Keep it a one-time mercy', { Council: 6, People: -6, Treasury: 4 }, 'Orso folds his petition in silence; dockers mutter that promises cool fast.', { sound: 'quill' }),
    { minTurn: 6, requireFlags: ['bread_dole'], forbidFlags: ['harbor_audit'], weight: 2 }
  ),
  c('harbor_audit_retaliation', 'Customs Wharfingers', 'treasury',
    'The harbor audit you ordered at coronation uncovered a shadow ledger of unpaid spice duties. Three minor houses beg to settle quietly.',
    ch('Collect full back-duties', { Treasury: 10, Council: -6, People: 4 }, 'Clerks haul chests of recovered florins up the palace steps.', { sound: 'coin' }),
    ch('Accept a quiet penance', { Council: 7, Treasury: 4, Faith: -4 }, 'The houses breathe easier, though auditors whisper of selective justice.', { sound: 'quill' }),
    { minTurn: 6, requireFlags: ['harbor_audit'], forbidFlags: ['bread_dole'], weight: 2 }
  ),
  c('savio_bond_syndicate', 'Lorenzo Savio · House Savio', 'treasury',
    'Because you took House Savio’s opening silver, Savio now invites the republic to co-underwrite a lucrative Levantine convoy.',
    ch('Co-underwrite the convoy', { Treasury: 9, Fleet: 4, Council: -4 }, 'Savio’s factors share the spoils, tightening their hold on the Rialto.', { sound: 'coin' }),
    ch('Keep the exchequer independent', { Council: 6, Treasury: -4 }, 'You decline further entanglement; Savio notes your caution.', { sound: 'quill' }),
    { minTurn: 8, requireFlags: ['savio_loan'], forbidFlags: ['defaulted_savio'], weight: 2 }
  ),
  c('independent_credit_praise', 'Syndic of Merchants', 'council',
    'Foreign bankers noticed you refused Savio’s private strings at coronation. Antwerp brokers offer Valmare a clean public credit line at low rates.',
    ch('Open the public credit line', { Treasury: 8, Council: 6 }, 'Valmare borrows on its own seal without kneeling to any single house.', { sound: 'coin' }),
    ch('Stay debt-free altogether', { Council: 4, People: 4, Treasury: -3 }, 'Thrift wins quiet admiration across the squares.', { sound: 'bell' }),
    { minTurn: 8, requireFlags: ['refused_savio'], forbidFlags: ['savio_loan'], weight: 2 }
  ),
  c('debased_coin_rumors', 'Rialto Moneychangers', 'treasury',
    'Merchants are weighing ducats on brass scales after your earlier coin clipping. A guild delegation demands a mint assay.',
    ch('Re-mint at full silver', { Treasury: -10, Council: 7, People: 5 }, 'The old ring returns to the ducat, at steep cost to the vaults.', { flagsClear: ['debased_coin'], flagsSet: ['pure_coin'], sound: 'coin' }),
    ch('Outlaw private scales', { Treasury: 4, People: -7, Council: -5 }, 'Constables smash brass scales in the stalls, deepening suspicion.', { sound: 'snap' }),
    { minTurn: 10, requireFlags: ['debased_coin'], forbidFlags: ['pure_coin'], weight: 2 }
  ),
  c('free_press_pamphlets', 'Aldo the Printer', 'people',
    'With the printing press left uncensored, broadsheets now mock a senator’s crooked dock contract. The Great Council demands you shut the shop.',
    ch('Defend the printer’s charter', { People: 8, Council: -7, Faith: -3 }, 'Satire stays legal on the bridges, and patricians watch their step.', { sound: 'bell' }),
    ch('Fine Aldo for libel', { Council: 6, People: -6 }, 'The press keeps running, though ink flows a little more cautiously.', { sound: 'quill' }),
    { minTurn: 10, requireFlags: ['free_press'], forbidFlags: ['censored_press'], weight: 2 }
  ),

  // === DELAYED CONSEQUENCE CARDS (only triggered by queue) ===
  c(
    'delay_savio_collection',
    'Lorenzo Savio · House Savio',
    'consequence',
    'Lorenzo Savio’s clerks arrive at the exchequer with your sealed salt-bond parchment. They demand immediate first claim on the autumn salt revenues—just as naval payroll comes due.',
    ch(
      'Honour the bond in full',
      { Treasury: -12, Council: 8, Fleet: -5 },
      'You keep your word to House Savio. The ledger is clean, though the Arsenal’s pay-chests run thin.',
      {
        ledger: [{ id: 'oath_savio_kept', type: 'favour', who: 'House Savio', summary: 'Honoured the salt-bond repayment in full.' }],
        sound: 'coin',
      }
    ),
    ch(
      'Defer payment by decree',
      { Treasury: 4, Council: -11, Faith: -4 },
      'Savio’s face hardens to stone. Credit across the Rialto tightens overnight.',
      {
        flagsSet: ['defaulted_savio'],
        ledger: [{ id: 'grudge_savio_default', type: 'grudge', who: 'House Savio', summary: 'Deferred payment on sealed salt bonds by ducal decree.' }],
        sound: 'failure',
      }
    ),
    { isDelayedOnly: true }
  ),
  c(
    'delay_warped_hulls',
    'Admiral Vieri · The Arsenal',
    'consequence',
    'Just as Vieri warned, two galleys planked with green pine have sprung their seams in heavy swell. They limp back into harbour taking water fast.',
    ch(
      'Pay emergency dry-dock refit',
      { Treasury: -11, Fleet: 4 },
      'Shipwrights rip out the warped strakes and re-plank with seasoned oak at double cost.',
      { sound: 'coin' }
    ),
    ch(
      'Decommission both hulls',
      { Fleet: -11, People: -4 },
      'Two proud keels are broken up for firewood. Sailors curse penny-wise clerks.',
      { sound: 'failure' }
    ),
    { isDelayedOnly: true }
  ),
  c(
    'delay_ostmark_envoy',
    'Ostmark Marshal · Border',
    'consequence',
    'Through the Verani marriage, Ostmark’s Archduke now claims "brotherly transit" for armed wagons across Valmare’s mainland road—without paying bridge tolls.',
    ch(
      'Allow toll-free transit',
      { Council: 7, Treasury: -9, People: -7 },
      'Verani smiles in the Senate, while border towns watch foreign pikes march past unpaid.',
      { sound: 'quill' }
    ),
    ch(
      'Bar armed wagons at the gate',
      { Fleet: 6, People: 7, Council: -10 },
      'Your captains drop the portcullis. Lady Elena Verani rises in wrath.',
      {
        ledger: [{ id: 'grudge_verani_transit', type: 'grudge', who: 'House Verani', summary: 'Barred Ostmark’s armed wagons despite the marriage pact.' }],
        sound: 'horn',
      }
    ),
    { isDelayedOnly: true }
  ),
  c(
    'delay_salt_riots',
    'Ward Constables · Fish-Market',
    'consequence',
    'Under the Salt-Factors’ monopoly, winter herring has doubled in price. Crowds of fishwives and dockers have overturned Master Orso’s weighing stalls.',
    ch(
      'Revoke the monopoly now',
      { People: 10, Council: -8, Treasury: -6 },
      'The stalls reopen at fair weight. Master Orso swears you broke a signed seal.',
      {
        ledger: [{ id: 'grudge_orso_broken', type: 'grudge', who: 'Master Orso', summary: 'Revoked the Salt-Factors’ monopoly after market riots.' }],
        sound: 'bell',
      }
    ),
    ch(
      'Send constables to guard the stalls',
      { Council: 6, Treasury: 5, People: -12 },
      'Baton and shield hold the market square, leaving a bitter chill across the lagoon.',
      { sound: 'horn' }
    ),
    { isDelayedOnly: true }
  ),
  c(
    'delay_corsair_ambush',
    'Admiral Vieri · Outer Shoals',
    'consequence',
    'The Korvathi deserter’s charts led your patrol into a narrow cove—only to find the channel staked with chains and three corsair galleys waiting in ambush.',
    ch(
      'Fight out under full oars',
      { Fleet: -10, People: 4, Council: 4 },
      'Your crews row through a hail of fire-pots, losing one cutter to save the rest.',
      { sound: 'horn' }
    ),
    ch(
      'Strike sails and ransom the crews',
      { Treasury: -11, Fleet: -5, Council: -6 },
      'The captains return alive, but the lagoon buzzes with tales of a trap.',
      { sound: 'failure' }
    ),
    { isDelayedOnly: true }
  ),
  c(
    'delay_coin_panic',
    'Rialto Exchange',
    'consequence',
    'Foreign factors have assayed your lighter silver ducat and now refuse it at face value. Bakers are demanding payment in old heavy coin.',
    ch(
      'Recoin at full silver weight',
      { Treasury: -13, Council: 8, People: 7 },
      'The mint works day and night to restore trust. It is a brutal expense, but the panic ends.',
      { flagsClear: ['debased_coin'], sound: 'coin' }
    ),
    ch(
      'Force acceptance by decree',
      { People: -10, Council: -8, Treasury: 3 },
      'Shops shutter rather than take light silver. Trade slows to a crawl.',
      { sound: 'failure' }
    ),
    { isDelayedOnly: true }
  ),
  c(
    'delay_ward_fever',
    'Lazaretto Physician',
    'consequence',
    'The spotted fever from that secretly unloaded spice carrack has reached the porters’ ward. Twenty households are barred with red crosses.',
    ch(
      'Lock down & feed the ward',
      { Treasury: -11, People: 6, Faith: 5 },
      'Food baskets are lowered by rope for three weeks until the fever burns itself out.',
      { sound: 'bell' }
    ),
    ch(
      'Burn the infected tenements',
      { People: -13, Faith: -7, Council: 4 },
      'Smoke rises over the western canal. The fever stops, and so does any love for your name in the ward.',
      { sound: 'horn' }
    ),
    { isDelayedOnly: true }
  ),
  c(
    'delay_synod_inquest',
    'Brother Cael · The Synod',
    'consequence',
    'Word arrives that Qadim galleys raided a pilgrim island using iron bought under your trade treaty. Brother Cael stands before the Council demanding penance.',
    ch(
      'Pay a war-chest penance',
      { Treasury: -10, Faith: 9, Council: -4 },
      'Silver funds a relief fleet for the islanders. The Synod lowers its banners.',
      { sound: 'bell' }
    ),
    ch(
      'Defend the republic’s trade',
      { Treasury: 5, Faith: -11, People: -4 },
      'You refuse to bend to priests. Interdict whispers begin in the parish churches.',
      { sound: 'failure' }
    ),
    { isDelayedOnly: true }
  ),
  c(
    'delay_corsair_extortion',
    'Korvathi Parley Boat',
    'consequence',
    'Emboldened by your earlier tribute, the Korvathi captains return—demanding double the gold this year or they will burn the outer fishing villages.',
    ch(
      'Refuse & hunt them down',
      { Fleet: -6, People: 7, Council: 6 },
      'Your patrol squadrons catch two raiders off the sandbars and hang their banners at the mole.',
      {
        requires: { stat: 'Fleet', min: 52, text: 'Requires Fleet 52+' },
        sound: 'horn',
      }
    ),
    ch(
      'Pay the doubled tribute',
      { Treasury: -13, Fleet: -8, Council: -7 },
      'Gold leaves the lagoon in silence. Even street urchins spit when the parley boat glides past.',
      { sound: 'failure' }
    ),
    { isDelayedOnly: true }
  ),
  c(
    'delay_pepper_glut',
    'House Savio · Exchange',
    'consequence',
    'Three unexpected Portuguese-rigged carracks have rounded the cape laden with cheap pepper, crashing the market just as your warehouses sit full.',
    ch(
      'Sell at a loss now',
      { Treasury: -10, Council: -4 },
      'You swallow the loss before the cargo moulds in the damp.',
      { sound: 'failure' }
    ),
    ch(
      'Dump it as soldiers’ rations',
      { Treasury: -6, People: 5, Fleet: 4 },
      'Garrisons eat spiced stew all winter; at least the loss buys full bellies.',
      { sound: 'coin' }
    ),
    { isDelayedOnly: true }
  ),

  // === LEDGER-REACTIVE CARDS (oaths, grudges & favours biting back) ===
  c(
    'shipwrights_emergency_refit',
    'Arsenal Shipwrights',
    'fleet',
    'Remembering how you raised their tallow-rations, the master caulkers offer to refit three storm-battered hulls over a single weekend for half the usual wage.',
    ch(
      'Accept the half-cost refit',
      { Treasury: -4, Fleet: 10, People: 4 },
      'Old favours pay compound interest: three galleys gleam on the water by Monday.',
      { sound: 'success' }
    ),
    ch(
      'Pay them full guild rate anyway',
      { Treasury: -8, Fleet: 10, People: 7 },
      'The dockyards roar your name across the lagoon.',
      { sound: 'coin' }
    ),
    { minTurn: 10, requireLedger: 'favour_shipwrights' }
  ),
  c(
    'cortese_silk_boycott',
    'House Cortese · Great Council',
    'council',
    'House Cortese has not forgotten your refusal on the silk tariffs. Their senators threaten to stall the quarterly fleet budget unless you grant them a crimson-dyeing charter.',
    ch(
      'Grant the dye charter',
      { Council: 7, People: -5, Treasury: -3 },
      'Cortese’s bloc falls into line, though smaller dyers grumble.',
      { sound: 'quill' }
    ),
    ch(
      'Outvote them in open session',
      { Council: -8, People: 6 },
      'The budget passes on narrow margins, deepening the feud.',
      { sound: 'bell' }
    ),
    { minTurn: 12, requireLedger: 'grudge_cortese_silk' }
  ),
  c(
    'dragan_border_toll',
    'House Dragan · Border Wardens',
    'council',
    'Still smarting from the iron-smuggling fine, Lord Dragan’s bailiffs are holding two grain wagons at his mainland bridge on "inspection" pretexts.',
    ch(
      'Send ducal marshals to clear it',
      { People: 6, Fleet: 3, Council: -7 },
      'The wagons roll through under armed escort. Dragan’s jaw tightens.',
      { sound: 'horn' }
    ),
    ch(
      'Pay the inspection fee',
      { Treasury: -6, Council: 4, People: -4 },
      'Coin greases the gate, though it galls the exchequer.',
      { sound: 'coin' }
    ),
    { minTurn: 12, requireLedger: 'grudge_dragan' }
  ),
  c(
    'loredo_council_shield',
    'Lady Loredo · Great Council',
    'council',
    'In gratitude for the night raid that freed her daughter, Lady Loredo offers to rally five undecided houses behind your next naval appropriation.',
    ch(
      'Call in Loredo’s favour for the Fleet',
      { Fleet: 8, Council: 6 },
      'Five noble houses rise in unison to fund new war-oars.',
      { sound: 'success' }
    ),
    ch(
      'Ask her to back poor-relief instead',
      { People: 8, Faith: 5 },
      'Bread and firewood funds pass without a single dissenting vote.',
      { sound: 'bell' }
    ),
    { minTurn: 12, requireLedger: 'favour_loredo' }
  ),
];

export const STAT_EXTREME_ENDINGS = {
  Treasury: {
    low: {
      id: 'end_treasury_low',
      title: 'The Empty Vault',
      subtitle: 'Bankrupt Republic',
      why: 'Treasury fell to 0 — the republic defaulted on its payrolls and bonds.',
      prose: 'When the mint doors fail to open on a Monday morning, no decree can hold the bridges. Mercenaries stack their pikes, foreign creditors seize two spice carracks at the mole, and the Great Council quietly votes to dissolve your chair into a receivership.',
      victory: false,
    },
    high: {
      id: 'end_treasury_high',
      title: 'The Gilded Cage',
      subtitle: 'Hoarded Wealth',
      why: 'Treasury reached 100 — hoarding coin starved the living republic.',
      prose: 'Your vaults groan with coined gold while the canals silt up, the galleys rot, and every guildhall sits dark. On a quiet autumn night, the Council decides a Doge who loves metal more than citizens is no longer needed.',
      victory: false,
    },
  },
  Council: {
    low: {
      id: 'end_council_low',
      title: 'The Night of White Cloaks',
      subtitle: 'Patrician Coup',
      why: 'Council fell to 0 — the Great Houses united to depose you.',
      prose: 'At the third watch of the night, armed retainers from Houses Verani, Dragan, and Savio bar the palace stair. The Grand Chancellor reads a brief scroll of deposition, and by dawn a pliant senator wears the ducal cap.',
      victory: false,
    },
    high: {
      id: 'end_council_high',
      title: 'The Marble Oligarchy',
      subtitle: 'Rubber-Stamp Doge',
      why: 'Council reached 100 — the Great Houses absorbed all ducal power.',
      prose: 'You gave the patricians everything they asked for, until your own seal became a ceremonial trinket. At term’s end, the Senate thanks you warmly for your obedience and locks the Golden Book forever.',
      victory: false,
    },
  },
  People: {
    low: {
      id: 'end_people_low',
      title: 'The Bridge of Knives',
      subtitle: 'Popular Revolt',
      why: 'People fell to 0 — dockworkers and guilds rose in open insurrection.',
      prose: 'When bread and salt both fail, the Arsenal bell rings backward. Dockers and weavers swarm the Rialto bridges with iron hooks and torches; your guard melts into the alleys, and you board a night-skiff for the mainland.',
      victory: false,
    },
    high: {
      id: 'end_people_high',
      title: 'The Mob’s Crown',
      subtitle: 'Populist Tumult',
      why: 'People reached 100 — street assemblies swept aside every institution.',
      prose: 'Having cheered every tax repeal and bread dole, the plaza crowds now demand the arrest of every banker and captain. Unable to govern without law or coin, you watch the republic dissolve into faction.',
      victory: false,
    },
  },
  Fleet: {
    low: {
      id: 'end_fleet_low',
      title: 'The Open Lagoon',
      subtitle: 'Shattered Sea Power',
      why: 'Fleet fell to 0 — the Arsenal could no longer defend the harbour.',
      prose: 'Without seaworthy galleys to guard the lido, Korvathi sails and Ostmark barges anchor in plain sight of the basilica. A republic built on water cannot outlive its oars.',
      victory: false,
    },
    high: {
      id: 'end_fleet_high',
      title: 'The Admiral’s Junta',
      subtitle: 'Military Rule',
      why: 'Fleet reached 100 — the Arsenal eclipsed the civil republic.',
      prose: 'Marines stand at every bridge and captains sit in the Senate. Valmare is invincible at sea, yet its citizens whisper that the Doge’s palace has become a barracks.',
      victory: false,
    },
  },
  Faith: {
    low: {
      id: 'end_faith_low',
      title: 'The Silent Bells',
      subtitle: 'Anathema & Schism',
      why: 'Faith fell to 0 — the Synod laid an interdict upon the republic.',
      prose: 'Every church door in Valmare is bolted, every bell lashed silent. Foreign ports refuse to trade with an excommunicated harbour, and civic oaths crumble without trust.',
      victory: false,
    },
    high: {
      id: 'end_faith_high',
      title: 'The Inquest of Ash',
      subtitle: 'Theocratic Rule',
      why: 'Faith reached 100 — the Synod’s courts superseded the republic.',
      prose: 'Sermons dictate exchange rates and censors inspect every ship’s manifest for heresy. You kept the bells ringing, only to find the Doge now kneels to the Chapter.',
      victory: false,
    },
  },
};

export function resolveTermEnding(state) {
  const { stats, flags, ledger } = state;
  const grudges = ledger.filter((e) => e.type === 'grudge').length;
  const hasFlag = (f) => Boolean(flags[f]);

  if (hasFlag('defaulted_savio')) {
    return {
      id: 'end_creditors_pawn',
      title: "The Creditor's Pawn",
      subtitle: 'Term Complete · Tainted Credit',
      why: 'You survived your term, but defaulting on House Savio’s sealed bond crippled the republic’s credit.',
      prose: 'You step down at the end of fifteen years with the harbour intact, yet every foreign exchange charges Valmare double interest. Your successor inherits a gilded chair chained to private ledgers.',
      victory: false,
    };
  }

  if (grudges >= 2) {
    return {
      id: 'end_broken_oaths',
      title: 'The Ledger of Grudges',
      subtitle: 'Term Complete · Bitter Legacy',
      why: `You finished your term carrying ${grudges} active grudges among the republic’s houses and guilds.`,
      prose: 'You outlasted every vote and crisis, yet the Chronicle is scarred with slighted houses and angry guilds. As the bells toll your retirement, half the Great Council turns its back.',
      victory: false,
    };
  }

  if (stats.Treasury >= 62 && stats.Council >= 48 && stats.People >= 48 && !hasFlag('debased_coin')) {
    return {
      id: 'end_golden_ledger',
      title: 'The Golden Ledger',
      subtitle: 'Term Complete · Master of Trade',
      why: 'High Treasury (62+), pure coinage, and balanced Council & People.',
      prose: 'From the Rialto exchange to the spice quays, Valmare’s ducat rings true across every sea. You lay down the ducal cap leaving full granaries, solvent banks, and a republic envied by kings.',
      victory: true,
    };
  }

  if (stats.Fleet >= 62 && (hasFlag('broke_blockade') || hasFlag('grand_muster') || hasFlag('merit_captains'))) {
    return {
      id: 'end_iron_thalassocracy',
      title: 'The Iron Thalassocracy',
      subtitle: 'Term Complete · Mistress of the Sea',
      why: 'High Fleet (62+) backed by decisive naval leadership.',
      prose: 'Corsairs give the lido a wide berth and rival princes salute Valmare’s crimson pennant. Your reign forged the Arsenal into a shield that will guard the lagoon for a century.',
      victory: true,
    };
  }

  if (stats.People >= 62 && (hasFlag('guild_seats') || hasFlag('free_press') || hasFlag('hospice_built'))) {
    return {
      id: 'end_peoples_doge',
      title: "The People's Doge",
      subtitle: 'Term Complete · Citizen Republic',
      why: 'High People (62+) and lasting civic or guild reforms.',
      prose: 'When you walk down the palace steps for the last time, caulkers, weavers, and fishwives line the bridge with lanterns. You leave behind a freer, fairer city than the one you inherited.',
      victory: true,
    };
  }

  if (stats.Faith >= 62) {
    return {
      id: 'end_synod_shield',
      title: "The Synod's Shield",
      subtitle: 'Term Complete · Sacred Concord',
      why: 'High Faith (62+) kept civic trust and the Synod united.',
      prose: 'San Marco’s dome gleams with fresh lead and gold leaf, and treaties sworn on your seal are honoured from Qadim to Ostmark. Piety and commerce walked hand in hand.',
      victory: true,
    };
  }

  if (stats.Council >= 62 && hasFlag('signed_charter')) {
    return {
      id: 'end_shadow_architect',
      title: 'The Lawgiver of Valmare',
      subtitle: 'Term Complete · Constitutional Peace',
      why: 'High Council (62+) and you signed the Charter limiting ducal whim.',
      prose: 'The bronze Charter stands at the entrance to the Great Hall. Even rival houses admit your term tamed factional feuds into enduring law.',
      victory: true,
    };
  }

  if (stats.Treasury >= 45 && stats.Council >= 45 && stats.People >= 45 && stats.Fleet >= 45 && stats.Faith >= 45) {
    return {
      id: 'end_storm_survivor',
      title: 'Through Storm and Salt',
      subtitle: 'Term Complete · Steady Helm',
      why: 'All five pillars of the republic finished at 45 or higher.',
      prose: 'No single faction owned you, and no storm sank the ship of state. Fifteen years of steady arithmetic leave Valmare whole, solvent, and ready for the next tide.',
      victory: true,
    };
  }

  return {
    id: 'end_quiet_architect',
    title: 'The Quiet Architect',
    subtitle: 'Term Complete · Mixed Reckoning',
    why: 'You completed the fifteen-year term without falling to any extreme.',
    prose: 'Your reign was neither a golden age nor a catastrophe—a long sequence of compromises, patched hulls, and balanced books. History will remember you as a Doge who kept the republic standing.',
    victory: true,
  };
}
