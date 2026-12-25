const effect = (text, delta = {}, set = []) => ({ text, delta, set });
const choice = (label, win, extra = {}) => ({ label, win, ...extra });

const chapters = [
  {
    title: 'The Empty Strongbox',
    text: () => `Captain Vane's boots are still drying by the brazier when the quartermaster, old Master Hobb, sets the ironbound ledger on your camp table. Vane took a crossbow bolt in the throat at the Red Mill three days ago, leaving you his tarnished sash, his unpaid debts, and the **Grey Lanterns**.

Hobb turns the vellum pages with a thumb stained black from tallow and ink. "Two hundred and forty pikes, bills, and horse on the muster roll," he says, tapping the column of tallies. "Three hundred and eighty gold crowns in the chest—which sounds like a fortune until you divide it by a week's wages. And thirty-five in wagon-supply, mostly salt pork, split peas, and wet oats."

Outside the command tent, autumn rain drums steadily on oiled canvas. The camp smells of wet wool, woodsmoke, and horse-dung. Since dawn, riders from both Duke Alden of the Riverlands and Duke Morvain of the High Marches have been waiting beyond the ditch. Neither duke loves mercenaries; both need seasoned steel before the river freezes and the passes lock.

"Payday falls tonight," Hobb adds, closing the brass clasps of the book. "Every sergeant in the lines is watching to see whether you open the chest like a captain or guard it like a clerk. How you settle tonight sets the tone for the whole campaign."`,
    choices: [
      choice(
        'Pay every man his full crown and promise double shares on the first contract',
        effect(
          'The coin clinks into calloused palms by lantern-light until midnight. Sergeants who had already packed their bedrolls unpack them again, and the drummers beat a ragged salute outside your tent. Yet the oak chest is visibly lighter when Hobb locks the iron hasp, and the sutlers already sense your haste.',
          { Treasury: -140, Company: 10, Renown: 10, Supply: -5 },
          ['paidFull']
        )
      ),
      choice(
        'Pay half-wage in coin and issue stamped parchment tallies against future prize money',
        effect(
          'Grumbling runs through the pike lines like damp fire. A dozen drifters from the baggage train slip over the ditch before midnight with whatever they can carry. Still, the chest keeps its weight, and the older veterans—men who have seen worse captains—pocket the tallies without a word.',
          { Treasury: -65, Company: -15, Renown: -4 }
        )
      ),
      choice(
        'Audit the muster roll with Hobb and muster out the sick and the double-listed',
        effect(
          'By tallow-candle you strike twenty phantom names Vane had been drawing pay for, and send twelve fevered boys home with two crowns apiece for the road. The company shrinks on paper, yet every man who remains under the Grey Lantern draws honest coin and knows his captain cannot be cheated.',
          { Treasury: -90, Company: -20, Renown: 6, Supply: 6 },
          ['cleanRoll']
        ),
        {
          check: ['Treasury', 300],
          lose: effect(
            'There is barely enough coin to buy out the sick; they leave cursing your name along the mud track.',
            { Treasury: -50, Company: -28, Renown: -6 }
          ),
        }
      ),
      choice(
        'Send Hobb to buy hardtack, salt beef, and dry powder before the sutlers double their prices',
        effect(
          'Your wagons groan back into camp before dusk with tarred powder kegs, dry flints, and casks of salt beef. The men eye their thin pay-bags with tight jaws and cold silence, yet when the rain turns to sleet before morning, they have dry priming and hot stew in the kettles.',
          { Treasury: -120, Company: -10, Supply: 22 }
        )
      ),
    ],
  },
  {
    title: 'Two Wax Seals',
    text: (s) => `At first light, both ducal envoys wait beyond the picket rope—Alden's herald in river-blue velvet trimmed with otter fur, Morvain's captain in oiled mail with a scarred chin. Between them sits a mile of trampled mud and the whole brittle politics of a divided realm.

Alden offers steady coin: a formal retainer paid at every full moon, plus garrison rights in the river towns, provided you hold his eastern flank along the willow crossings. Morvain offers less upfront gold but promises **half the plunder** of the Riverlands granaries and a charter of free passage if his banners reach Oakhaven before winter.

Your men watch from the cookfires, leaning on ash-wood pikes. With **${s.stats.Treasury} crowns** in the chest and **${s.stats.Company} men** under the Grey Lantern, your choice of employer will decide whether this company eats like regular soldiers or hunts like wolves.`,
    choices: [
      choice(
        'Sign Duke Alden’s river-blue contract for steady retainer coin and town billets',
        effect(
          'Alden’s herald counts out a heavy purse of stamped silver-gold crowns on your drumhead and seals the parchment in blue wax. Morvain’s rider spits into the mud, wheels his roan, and gallops north without a farewell. Your clerks breathe easier; the younger pikemen wonder if they have traded glory for guard duty.',
          { Treasury: 180, Renown: 6, Supply: 8 },
          ['dukeAlden']
        ),
        {
          check: ['Company', 230],
          lose: effect(
            'Alden’s herald counts your thinned ranks twice from horseback and trims the signing purse accordingly, though he still leaves the blue writ on your drumhead.',
            { Treasury: 110, Renown: 2, Supply: 5 },
            ['dukeAlden']
          ),
        }
      ),
      choice(
        'Take Duke Morvain’s marcher writ and claim the ancient right of plunder',
        effect(
          'Morvain’s captain claps your shoulder with a gauntleted hand and hands over a modest advance plus a foraging warrant stamped with the black boar. The hard-bitten veterans cheer at the prospect of river-town silver; Master Hobb sighs and opens a fresh column for damaged wagons.',
          { Treasury: 95, Company: 15, Renown: -4, Supply: 12 },
          ['dukeMorvain']
        )
      ),
      choice(
        'Play both envoys against each other in the rain to bid up the signing price',
        effect(
          'You keep both men cooling their heels by the ditch while Hobb conspicuously weighs imaginary offers. By noon, Alden’s herald matches Morvain’s plunder clause with hard gold to keep you off his flank. Word spreads fast through the camps: Vane’s successor knows the market price of blood.',
          { Treasury: 230, Renown: 12 },
          ['dukeAlden']
        ),
        {
          check: ['Renown', 35],
          lose: effect(
            'Both envoys see through the bluff after an hour of wet silence. Alden’s herald folds his writ and rides off; Morvain’s captain tosses a light purse at your boots and tells you to earn the rest.',
            { Treasury: 75, Renown: -8 },
            ['dukeMorvain']
          ),
        }
      ),
      choice(
        'Demand a neutral escort-fee first and march to Millford unpledged until the terms improve',
        effect(
          'Neither envoy likes being kept at arm’s length, yet both fear the other will hire you on the road. Morvain’s captain grudgingly leaves a small retainer for your neutrality while you strike camp and head for the crossroads.',
          { Treasury: 60, Renown: 4, Supply: 4 }
        )
      ),
    ],
  },
  {
    title: 'The Market at Millford',
    text: (s) => `Three days' march along the sunken cart-track brings the Grey Lanterns to Millford, a walled market town where three trade roads meet and deserters from both ducal armies sell stolen harness in the back alleys. Rain-streaked timber gables overhang the cobbles, and the smell of roasting chestnuts mixes with horse-liniment and wet iron.

Master Hobb reports the weekly payroll is due again, and the town's smiths have steel pike-heads, brigandine coats, and fresh draught horses—at wartime prices. Meanwhile, a disbanded company of fifty-five crossbowmen drinks in the low-beamed taproom of the Copper Goose, their leather coats patched, looking for a banner that actually pays.

${s.flags.paidFull ? 'Because you paid full coin at the start, tavern rumours already paint the Grey Lanterns as honest employers who keep their word.' : 'Whispers of your cautious purse have reached Millford ahead of you; the drifters watch your belt and your wagons closely.'}`,
    choices: [
      choice(
        'Recruit the disbanded crossbowmen and buy their harness out of the chest',
        effect(
          'Fifty-five seasoned quarrel-shooters fall in behind your standard, their windlasses oiled and their quivers full of bodkin bolts. The oak chest groans under the outlay, yet your battle-line suddenly has teeth at two hundred paces.',
          { Treasury: -155, Company: 55, Supply: -6 }
        ),
        {
          check: ['Treasury', 420],
          lose: effect(
            'When Hobb counts out the silver, you can only afford a handful of the most desperate shooters; the rest drain their mugs and drift off toward another banner.',
            { Treasury: -75, Company: 15 }
          ),
        }
      ),
      choice(
        'Buy wagon-loads of grain, salted fish, and horse-shoes from the Millford guild',
        effect(
          'You leave the tavern brawlers to their ale and spend your coin on things that keep an army moving in November: dry barley, iron shoes, and spare axle-pins. The men grumble at the lack of new comrades, yet your supply train looks fit for a month.',
          { Treasury: -115, Supply: 26 }
        )
      ),
      choice(
        'Hold a loud tavern muster and win the best men with silver and reputation',
        effect(
          'You buy a barrel of strong October ale for the taproom, lay a dozen bright crowns on the oak bar, and speak plainly about shares and discipline. Thirty veterans—pikemen and two farriers among them—swear to the Grey Lantern before the candles burn down.',
          { Treasury: -85, Company: 30, Renown: 6 }
        ),
        {
          check: ['Renown', 34],
          lose: effect(
            'The tavern crowd laughs over your ale and drinks it dry, but few trust a new captain enough to take your shilling.',
            { Treasury: -55, Company: 8, Renown: -2 }
          ),
        }
      ),
      choice(
        'Drill the company on the town green and let the smiths repair broken pikes on credit',
        effect(
          'The Millford bailiff watches your pike-blocks wheel in crisp order through the mud and agrees to extend credit for forty ash staves and iron tips. You save coin and sharpen what you already have.',
          { Treasury: -30, Renown: 8, Supply: 10 }
        )
      ),
    ],
  },
  {
    title: 'The Toll at Redwater Ford',
    text: (s) => `Two days east of Millford, the road drops into a wide gravel valley where the Redwater runs high and brown from autumn storms. A timber palisade and two stone watch-towers command the only stone-paved ford for twenty miles. Above the gate flies the ragged green pennant of Baronet Corvin, a local toll-lord who owes allegiance to neither duke—and charges silver for every axle that crosses his planks.

Corvin's bailiff meets your scouts at the barrier with twenty crossbowmen on the walkway and a brass scale in his hand. "Two crowns per horse, one per pikeman, and five for every covered wagon," he calls down. "Pay at the gate, or swim the current."

Behind you, Master Hobb murmurs that the river is rising an inch an hour. With **${s.stats.Treasury} crowns** left and **${s.stats.Supply} supply** in the carts, a delay here could cost more than the toll.`,
    choices: [
      choice(
        'Pay Corvin’s toll in hard coin and cross before dusk without losing a man',
        effect(
          'You count out the silver onto the bailiff’s brass scale while the pikemen mutter at paying a hedge-lord. Still, the heavy bar lifts, your wagons roll dry over the stone ford, and by nightfall the Grey Lanterns are camped on high ground.',
          { Treasury: -130, Supply: 4, Renown: -2 }
        ),
        {
          check: ['Treasury', 250],
          lose: effect(
            'Your purse comes up short at the gate. You are forced to leave two spare wagons and a cask of salt pork as pledge before Corvin’s men let the column pass.',
            { Treasury: -90, Supply: -14, Renown: -6 }
          ),
        }
      ),
      choice(
        'Deploy your pikemen and storm the palisade at first fog to seize the ford',
        effect(
          'Before dawn, your vanguard wades waist-deep through the willow shallows and takes the timber gate in a sharp, brutal rush. Corvin’s retainers surrender in their shirts. You take the toll-chest—and a clean crossing—at the price of a dozen wounded men.',
          { Treasury: 95, Company: -18, Renown: 10, Supply: 8 },
          ['tookFord']
        ),
        {
          check: ['Company', 235],
          lose: effect(
            'Your assault stalls in the chest-deep current under a hail of bolts from the watch-towers. You pull back with soaked powder and bruised pride, forced to detour two days upstream.',
            { Company: -32, Supply: -12, Renown: -8 }
          ),
        }
      ),
      choice(
        'Parley with Corvin personally and offer your duke’s letter of credit instead of coin',
        effect(
          'Corvin is a practical man who knows which way the wind blows. Over watered wine in his gatehouse, he accepts a stamped ducal draft and a promise of future protection for his granaries. The gate swings wide at no cost to your chest.',
          { Renown: 8, Supply: 6 }
        ),
        {
          check: ['Renown', 36],
          lose: effect(
            'Corvin laughs at your parchment draft and refuses to lift the bar until you leave forty crowns of earnest-money on his table.',
            { Treasury: -65, Renown: -4 }
          ),
        }
      ),
      choice(
        'Send scouts upstream to rope a log-raft crossing through the drowned meadows',
        effect(
          'It takes a full day of freezing work in the reeds, and one cart overturns in the shallows, losing half a load of oats. Yet you keep your silver in the chest and leave Corvin’s bailiff staring at an empty road.',
          { Supply: -10, Company: -6, Renown: 4 }
        )
      ),
    ],
  },
  {
    title: 'The Salt-Pork Reckoning',
    text: (s) => `Two weeks of unbroken autumn rain turn the border roads into grey porridge. Wagon wheels sink to the hubs; bowstrings slacken; men sleep in sodden cloaks with their boots still laced. On the seventh night without dry firewood, Master Hobb sets the ironbound ledger down again—his face drawn and grey in the lantern-light.

"The salt pork has turned in two barrels, Captain," he says quietly. "Three days' marches left to the river-crossings, and the men's bellies are hollow. Meanwhile, a merchant convoy carrying dry rye, tallow, and woollens is bogged down two miles north under a broken axle—with only six hired guards."

${s.flags.dukeAlden ? 'Duke Alden’s writ explicitly forbids foraging in Riverlands parishes—violation means forfeiting your retainer.' : 'Duke Morvain’s warrant winks at foraging, though the local farmers still hide their cattle in the woods and sharpen their scythes.'}`,
    choices: [
      choice(
        'Buy out the stranded merchant’s rye and woollens at a fair wartime price',
        effect(
          'The merchant weeps with relief when you pay in stamped gold instead of steel. Your wagons return stacked with dry loaves, tallow candles, and thick blankets. The camp sings around smokeless charcoal fires for the first time in a week.',
          { Treasury: -135, Supply: 28, Renown: 8 }
        ),
        {
          check: ['Treasury', 200],
          lose: effect(
            'Your purse is too thin for the merchant’s prices; you can only buy a few sacks of damp meal and a bundle of tallow.',
            { Treasury: -80, Supply: 10 }
          ),
        }
      ),
      choice(
        'Seize the convoy’s wagons as "military necessity" and give the merchant an IOU',
        effect(
          'Your sergeants surround the bogged wagons in the rain and unload the rye while the guards keep their hands off their hilts. The men eat hot porridge tonight, though the merchant rides straight for the nearest town with your name on his lips.',
          { Supply: 24, Renown: -14, Company: 8 },
          ['seizedConvoy']
        )
      ),
      choice(
        'Cut rations to half-measure and send out disciplined hunting parties for deer and boar',
        effect(
          'Tight belts and quiet discipline hold the line together. Your archers bring back four roe deer and a wild sow from the oak woods; only a few weaklings slip away into the dark.',
          { Company: -16, Supply: 6, Renown: 4 }
        ),
        {
          check: ['Company', 220],
          lose: effect(
            'With too few archers to cover the woods, the hunting parties return empty-handed. Hunger gnaws at the ranks and twenty men desert before dawn.',
            { Company: -28, Supply: -6, Renown: -4 }
          ),
        }
      ),
      choice(
        'Pay the local abbey a modest purse to bake bread and shelter your sick in the barns',
        effect(
          'The abbot opens his stone bakehouse and dry haylofts for forty crowns and a pledge of peace. Your wounded mend out of the rain, and the company marches on with warm loaves tucked under their belts.',
          { Treasury: -65, Supply: 14, Company: 6, Renown: 6 }
        )
      ),
    ],
  },
  {
    title: 'The Skirmish at Thornhill',
    text: (s) => `Dawn lifts off a ridge of stunted hawthorns to reveal enemy outriders—sixty light lancers wearing the crest of the rival duke, watering their mounts in a sunken lane below your camp. They have not yet spotted your pickets, and behind them two pack-mules carry saddlebags stamped with a paymaster's seal.

Your lieutenant, Sergeant Bram, leans on his halberd beside you, his eyes bright. "Give me forty horse and the crossbowmen, Captain. We can trap them in the hollow before they mount, take their horses, and see what’s in those saddlebags."

Yet the ridge is slippery with wet clay, and if their main vanguard lies just beyond the next hill, a hasty charge could leave your **${s.stats.Company} men** strung out in the mud.`,
    choices: [
      choice(
        'Spring the ambush with your crossbowmen on the bank and pikes closing the lane',
        effect(
          'A single whistle-blast drops twenty lancers in the first volley. Before the survivors can wheel their horses in the narrow mud, your pikes seal both ends of the lane. You capture thirty remounts and a leather chest of silver coin.',
          { Treasury: 150, Company: -8, Renown: 12, Supply: 10 },
          ['wonThornhill']
        ),
        {
          check: ['Company', 225],
          lose: effect(
            'Your line is too thin to close the far end of the lane. Half the lancers break through and ride back to their vanguard, cutting down a dozen of your flankers as they go.',
            { Company: -26, Renown: -6, Supply: -4 }
          ),
        }
      ),
      choice(
        'Hold the hawthorn ridge in tight formation and let the enemy outriders pass',
        effect(
          'You keep the horns silent and the banners lowered behind the crest. The lancers ride away none the wiser, and your column preserves every man and every bolt for the larger fight ahead.',
          { Supply: 4, Renown: -2 }
        )
      ),
      choice(
        'Send a fast parley flag and offer to ransom their trapped scouts for horses and oats',
        effect(
          'Startled to find themselves under forty cocked crossbows, the enemy lieutenant agrees to leave twelve pack-horses and twenty sacks of oats in the lane in exchange for free passage. You gain supply without spilling a drop of blood.',
          { Supply: 18, Renown: 6 }
        ),
        {
          check: ['Renown', 38],
          lose: effect(
            'The enemy lieutenant smells hesitation, spurs his horse through the hedge, and escapes with only a grazing bolt—leaving you nothing but wet grass.',
            { Renown: -5 }
          ),
        }
      ),
      choice(
        'Circle behind their camp at dusk to raid their baggage train instead of the lancers',
        effect(
          'While the lancers water their horses, Bram’s detachment slips into their unguarded camp and makes off with three carts of salt pork, spare boots, and a small pay-pouch.',
          { Treasury: 65, Supply: 16, Company: -6 }
        )
      ),
    ],
  },
  {
    title: 'The Deserters’ Gallows',
    text: (s) => `Three nights before the main armies converge on the river valley, your provost catches Sergeant Kell and nine pikemen leading loaded pack-horses toward the northern pass—along with two stolen pay-pouches from the command tent.

Kell served under old Captain Vane for six years. Half the company drank with him at Millford; the other half lost wages because of his theft. When the provost drags him before your brazier, Kell does not beg. He only points out that winter is coming, the chests are thin, and a man has to look after his own.

By dawn, the whole camp stands in a silent square around the baggage wagons, watching what kind of law the new captain keeps.`,
    choices: [
      choice(
        'Hang Kell at dawn as a thief and return the nine pikemen to the ranks with double watch',
        effect(
          'Nobody speaks while the rope tightens against the grey sky. The stolen pouches are emptied back into the chest in full view of the square. After that morning, not a single lantern goes missing from the wagons.',
          { Treasury: 85, Company: -1, Renown: 10 },
          ['hungKell']
        )
      ),
      choice(
        'Spare Kell’s life, strip him of his sergeant’s sash, and fine him tenfold into the chest',
        effect(
          'Kell’s kinsmen exhale slowly as the noose is coiled away. Yet the veterans mutter that stealing from the company chest now carries only a clerk’s penalty, and two strict old corporals ask for their discharge.',
          { Treasury: 55, Company: -8, Renown: -6 }
        )
      ),
      choice(
        'Flog the whole party at the cart-wheel and drum them out of camp without their boots',
        effect(
          'Ten bare-backed men limp into the mist toward the hills. The camp is quieter—and smaller—for their going, though the iron chest stays intact.',
          { Treasury: 85, Company: -10, Renown: 2 }
        )
      ),
      choice(
        'Force Kell to lead a perilous night-scout to earn back his sash and his neck',
        effect(
          'Kell rides out alone into the dark and returns before frost-melt with three captured enemy dispatch-bags and a bruised shoulder. The company respects a captain who turns even a thief to use.',
          { Treasury: 70, Renown: 8, Supply: 6 }
        ),
        {
          check: ['Renown', 40],
          lose: effect(
            'Kell rides out into the dark and never comes back—taking his horse, his mail, and two nights of watch-passwords straight to the enemy.',
            { Company: -10, Renown: -10 }
          ),
        }
      ),
    ],
  },
  {
    title: 'The Bridge at Willowmere',
    text: (s) => `Two days after the provost’s reckoning, your column reaches the stone arches of **Willowmere Bridge**, where a narrow causeway crosses a mile of flooded fen. Halfway across the central span, a party of rival engineers has already stacked pitch-barrels and dry brush against the keystone, guarded by forty dismounted men-at-arms behind an upturned timber cart.

If that bridge goes into the river, both your wagons and your duke’s main supply line will be forced forty miles north through the hills—where winter snows are already closing the tracks. Yet the causeway is only four pikes wide, and the enemy’s crossbows command every yard of wet cobble.

Master Hobb eyes the smoke curling from the pitch-barrels. "We have **${s.stats.Company} men** and **${s.stats.Supply} supply** in the train, Captain. Lose that bridge, and every loaf of bread in this valley doubles in price before Sunday."`,
    choices: [
      choice(
        'Send your crossbowmen into the reeds to pin the engineers while pikes rush the cart',
        effect(
          'Wading waist-deep through icy sedge, your shooters catch the enemy engineers from the flank and drop the torch-bearer before he reaches the pitch. Your vanguard storms the timber cart, throws the barrels into the river, and secures the stone span intact.',
          { Treasury: 75, Company: -14, Renown: 12, Supply: 8 },
          ['savedBridge']
        ),
        {
          check: ['Company', 225],
          lose: effect(
            'The reeds are too deep and the enemy bolts rake the causeway. You save the central arch before it collapses, but leave twenty good men in the black water.',
            { Company: -30, Renown: 2, Supply: -6 }
          ),
        }
      ),
      choice(
        'Offer the enemy captain safe conduct and twenty crowns apiece to abandon the barrels',
        effect(
          'Mercenaries know mercenaries. When you shout across the parapet that you will pay their arrears and let them march out with their packs, half the garrison lowers its bows. The bridge changes hands without a single shattered bone.',
          { Treasury: -95, Company: 12, Renown: 6 }
        ),
        {
          check: ['Treasury', 210],
          lose: effect(
            'Your purse is too light to tempt forty hungry men-at-arms; they light the pitch-barrels anyway, forcing you to quench the blaze under crossbow fire.',
            { Treasury: -45, Company: -18, Supply: -8 }
          ),
        }
      ),
      choice(
        'Let them burn the central span and buy flat-bottomed barges from the fen-fishermen',
        effect(
          'The keystone cracks with a roar like thunder, sending a plume of steam into the grey sky. Rather than bleed on the cobbles, you pay the local eel-men to lash six broad barges together downstream, ferrying your wagons across before dusk.',
          { Treasury: -80, Supply: 6, Renown: 2 }
        )
      ),
      choice(
        'Use damp woollen blankets and smoke-pots to blind the barricade before charging',
        effect(
          'Wet straw and green willow-boughs send thick white smoke rolling down the causeway. Under cover of the stinging cloud, your sergeants tip the enemy cart into the fen and kick the burning pitch into the current.',
          { Supply: -10, Company: -8, Renown: 10 },
          ['savedBridge']
        )
      ),
    ],
  },
  {
    title: 'The Widow of Oakhaven',
    text: (s) => `Two marches south of the river, your vanguard halts outside Oakhaven—a stone-walled wool town whose mayor fled weeks ago, leaving the town council led by Mistress Clara, a cloth-merchant’s widow with steel in her voice and three hundred armed townsmen on the parapet.

She invites you alone into the gatehouse over a pot of spiced cider. "Your duke’s riders want our looms and our winter wheat," she says, laying a velvet purse on the table between you. "Keep your pikes out of our streets for three days while we hide our wool-bales, and this silver is yours—plus forty carts of dry oats for your horses."

Outside the narrow window, your hungry men eye the town’s warm bakeries and slate roofs. Taking Oakhaven by storm would yield far more loot—if you are willing to pay the butcher’s bill.`,
    choices: [
      choice(
        'Accept Mistress Clara’s silver and sign a strict billet-ban to protect the town',
        effect(
          'You post guards at every gate with orders to hang any man who climbs a garden wall. Clara’s purse clinks heavily into your chest, and forty carts of clean oats roll out to your lines at dusk.',
          { Treasury: 160, Supply: 22, Renown: 10 },
          ['sparedOakhaven']
        ),
        {
          check: ['Renown', 42],
          lose: effect(
            'Clara distrusts your men’s discipline and halves the purse until the last cart is safely clear of the town gates.',
            { Treasury: 90, Supply: 14, Renown: 4 }
          ),
        }
      ),
      choice(
        'Demand double the silver and quarter your whole company inside the town halls',
        effect(
          'The council yields under the shadow of your pikes. Your men sleep dry under slate roofs and eat hot meat pies, though the townsfolk bar their shutters and curse the Grey Lanterns behind closed doors.',
          { Treasury: 210, Supply: 12, Renown: -12, Company: 10 }
        )
      ),
      choice(
        'Refuse her offer and hire Oakhaven’s smiths and wheelwrights at honest wages',
        effect(
          'Instead of taking tribute, you put coin back into the town’s forges. By morning, every axle in your train is iron-shod and twenty young apprentices have signed on as pioneers.',
          { Treasury: -70, Company: 20, Supply: 16, Renown: 8 }
        )
      ),
      choice(
        'Trade your surplus powder and captured lances to Clara for woollen cloaks and silver',
        effect(
          'Clara’s weavers need iron; your men need dry wool. The barter leaves both sides satisfied, and the Grey Lanterns march on in thick grey cloaks.',
          { Treasury: 80, Supply: 14, Renown: 6 }
        )
      ),
    ],
  },
  {
    title: 'The Siege-Master’s Workshop',
    text: (s) => `Word reaches camp that both dukes are converging on **Blackstone Keep**, a squat limestone toll-fortress commanding the river road. Whoever holds Blackstone when the hard frost locks the passes can starve the other out before spring.

In the ruined abbey outside the keep, an old siege-master named Master Orlov has set up his forge—surrounded by oak timbers, iron hoops, and three brass bombard-barrels left behind from an earlier war.

"Give me coin for charcoal and iron, Captain," Orlov says, squinting through his spectacles, "and I'll put two breaching-rams and a pair of mantlets on wheels before dawn. Or keep your gold in the chest and try the limestone wall with ladders and prayers."`,
    choices: [
      choice(
        'Pay Orlov’s full fee for iron-shod rams, mantlets, and dry bombard powder',
        effect(
          'Hammers ring against anvils all night behind the abbey walls. By dawn, two oak-beam rams and rolled iron mantlets stand ready behind your vanguard—built to crack Blackstone’s gate like a walnut.',
          { Treasury: -165, Supply: 12, Renown: 10 },
          ['siegeEngines']
        ),
        {
          check: ['Treasury', 260],
          lose: effect(
            'Your chest cannot cover the brass barrels; Orlov builds one hasty pine ram that splinters easily under stone.',
            { Treasury: -95, Supply: 4 }
          ),
        }
      ),
      choice(
        'Skip the engines and spend the night building scaling ladders from abbey rafters',
        effect(
          'Your carpenters tear down the ruined cloister roof and lash forty ash ladders with rawhide. It costs nothing from the chest, though the veterans stare grimly at Blackstone’s high parapets.',
          { Treasury: -20, Supply: -6, Renown: 2 }
        )
      ),
      choice(
        'Hire Orlov’s apprentices to undermine the north gatehouse under cover of fog',
        effect(
          'Sappers burrow through wet clay all night, propping the tunnel with barrel-staves and packing it with damp-proofed powder kegs. Expensive in powder, cheap in blood.',
          { Treasury: -85, Supply: -14, Renown: 8 },
          ['underminedGate']
        ),
        {
          check: ['Supply', 45],
          lose: effect(
            'Without enough dry powder and timber props, the tunnel floods halfway to the gatehouse, wasting a whole night’s labour.',
            { Treasury: -60, Supply: -12, Renown: -4 }
          ),
        }
      ),
      choice(
        'Send scouts to bribe a disgruntled postern-guard inside the keep',
        effect(
          'A crooked cellar-door opens at the third watch for sixty crowns in silver. Your vanguard slips inside without waking the main wall.',
          { Treasury: -90, Renown: 6 },
          ['bribedPostern']
        )
      ),
    ],
  },
  {
    title: 'The Storming of Blackstone',
    text: (s) => `Mist clings to the river below **Blackstone Keep** as the horns blow the stand-to. Above the limestone curtain, torches flicker along the battlements; boiling pitch and loose stones wait behind the merlons.

Your duke’s marshal expects the **Grey Lanterns** to break the outer gate before noon. Whether you succeed—and what it costs your **${s.stats.Company} men**—will echo in every tavern from Millford to the capital.

${s.flags.siegeEngines ? 'Master Orlov’s iron-shod rams and wheeled mantlets roll smoothly forward to the moat’s edge.' : s.flags.underminedGate ? 'Your sappers wait by the ditch with slow-match burning beside the mine.' : s.flags.bribedPostern ? 'A single lantern blinks twice from the narrow postern by the water-gate.' : 'Only rawhide ladders and iron nerve stand between your men and the parapet.'}`,
    choices: [
      choice(
        'Drive the main assault straight at the river gate behind your heaviest shields',
        effect(
          'The gate timbers groan and burst inward under iron-shod blows. Your pikemen pour into the courtyard, overwhelm the garrison in twenty fierce minutes, and claim the keep’s war-chest before the marshal arrives.',
          { Treasury: 210, Company: -24, Renown: 18, Supply: 14 },
          ['tookBlackstone']
        ),
        {
          check: ['Company', 230],
          lose: effect(
            'Crossbow bolts and dropped stones rake the causeway. You force the gate at last, but the courtyard is bought with heavy blood and half your baggage.',
            { Treasury: 90, Company: -52, Renown: 4, Supply: -10 },
            ['tookBlackstone']
          ),
        }
      ),
      choice(
        'Feint at the main gate while your best climbers scale the blind river-wall',
        effect(
          'While the garrison rushes to the gatehouse, Sergeant Bram leads sixty climbers up the slick limestone above the river. They seize the tower stairs from behind and drop the portcullis before the enemy can turn.',
          { Treasury: 165, Company: -16, Renown: 14, Supply: 8 },
          ['tookBlackstone']
        ),
        {
          check: ['Renown', 44],
          lose: effect(
            'A sentry spots the grappling hooks in the mist. Two ladders are thrown down into the current before your climbers gain the parapet.',
            { Company: -34, Renown: -6, Supply: -6 }
          ),
        }
      ),
      choice(
        'Hold back behind the abbey walls and let the ducal levies take the first bloody rush',
        effect(
          'You save your own men while the duke’s peasant levies bleed against the ditch, then march cleanly through the breach they open. Your ranks stay full; the marshal’s eyes turn cold as river ice.',
          { Treasury: 75, Company: -6, Renown: -12, Supply: 6 }
        )
      ),
      choice(
        'Shell the gatehouse from Orlov’s range until the garrison agrees to ransom the keep',
        effect(
          'Three hours of steady bombardment crack the inner lintel. Rather than face a sack, the castellan lowers his banner and marches out with his sidearms—leaving you a half-intact fortress and its stores.',
          { Treasury: 120, Company: -8, Renown: 10, Supply: 18 },
          ['tookBlackstone']
        ),
        {
          check: ['Supply', 34],
          lose: effect(
            'Your powder runs low before the lintel gives way; the garrison laughs from the wall until nightfall forces you to break off.',
            { Supply: -14, Renown: -8 }
          ),
        }
      ),
    ],
  },
  {
    title: 'The Ducal Audit',
    text: (s) => `Three days after Blackstone, a cold mist rises off the river as a ducal clerk rides into camp with two mounted guards and a brass-bound balance scale. Whether you serve Alden, Morvain, or your own banner, the treasury wants proof that the **Grey Lanterns** are worth their salt—and rumours of ghost-rolls, plundered wagons, and late wages have reached headquarters.

The clerk opens his parchment beside your drumhead. "Two hundred and forty men on the original writ," he reads aloud. "I am instructed to count every pike in person—and inspect your supply wagons—before the winter retainer is released."

${s.flags.cleanRoll ? 'Master Hobb smiles faintly; your clean muster roll has nothing to hide.' : 'Hobb glances nervously at the gaps in the line where dead or vanished men still sit on old tallies.'}`,
    choices: [
      choice(
        'Parade the company in full kit and lay Master Hobb’s ledger open on the drumhead',
        effect(
          'Every pike gleams, every horse is accounted for, and Hobb’s ink columns match the men standing in the mud to the last farthing. The clerk seals your voucher with a rare nod of respect and pays out the winter retainer in full.',
          { Treasury: 215, Renown: 14 },
          ['passedAudit']
        ),
        {
          check: ['Company', 225],
          lose: effect(
            'When the clerk counts the ranks, the gaps are too plain to hide. He docks your retainer for missing pikes and rides off with a sharp report.',
            { Treasury: 65, Renown: -10 }
          ),
        }
      ),
      choice(
        'Slip the clerk a quiet purse of fifty crowns to sign the voucher without a head-count',
        effect(
          'The clerk’s fingers close smoothly over the leather pouch. He scratches his seal across the parchment over a cup of mulled wine and never steps into the mud. Your chest swells, though Hobb worries what the clerk will charge next time.',
          { Treasury: 120, Renown: -8 }
        )
      ),
      choice(
        'Show him your full supply wagons instead of your numbers and demand hazard-pay',
        effect(
          'You march the clerk past stacked oats, repaired rams, and tarred powder kegs, reminding him who broke Blackstone. Impressed—or intimidated—he signs a supply-bonus alongside the retainer.',
          { Treasury: 155, Renown: 6 }
        ),
        {
          check: ['Supply', 45],
          lose: effect(
            'The clerk lifts the canvas on half-empty carts and shakes his head. No bonus is signed today.',
            { Treasury: 50, Renown: -4 }
          ),
        }
      ),
      choice(
        'Refuse the audit outright and threaten to march your company across to the rival duke',
        effect(
          'It is dangerous bluffing, yet both dukes need steel before the meadow freezes. The clerk retreats hastily, sending a nervous rider back with a compromise purse to keep you in line.',
          { Treasury: 105, Renown: -6, Company: 6 }
        )
      ),
    ],
  },
  {
    title: 'The Rival’s Envoy',
    text: (s) => `That same night, after the ducal clerk’s torches vanish down the river road, a hooded rider slips past your outer pickets under a white kerchief. He bears no herald’s velvet—only a heavy sealed letter from the **opposing duke** and a velvet bag of foreign gold florins.

"My master knows your present employer owes you arrears," the envoy murmurs inside your tent, warming his fingers over the brazier. "Cross the river before dawn, burn the bridge behind you, and my master will double your retainer, grant you Blackstone’s toll-rights for five years, and forgive every debt on Vane’s old ledger."

Outside, the Grey Lanterns sleep by banked fires. With **${s.stats.Treasury} crowns** in the chest and **${s.stats.Renown} renown** in the realm, treason is profitable—if your men will follow you across.`,
    choices: [
      choice(
        'Reject the bribe, seize the envoy’s horse, and send his letter straight to your duke',
        effect(
          'You send the hooded rider packing on foot and lay his sealed offer before your duke’s marshal at dawn. The marshal rewards your fidelity with a heavy purse and a place of honour in the vanguard.',
          { Treasury: 145, Renown: 16 }
        )
      ),
      choice(
        'Accept the foreign florins and march the Grey Lanterns across the river before dawn',
        effect(
          'Gold is gold, and promises from a desperate duke spend better than arrears from an stingy one. Your chest overflows with foreign florins as you switch banners in the dark—though thirty honourable veterans throw down their sashes and stay behind.',
          { Treasury: 320, Company: -32, Renown: -22 },
          ['switchedSides']
        )
      ),
      choice(
        'Pocket the envoy’s earnest-gold, promise nothing, and leak false march-orders',
        effect(
          'You take the velvet bag as "a courtesy for listening" and send the envoy back with a forged march-table. By noon, your duke’s scouts trap an enemy foraging column using the false road.',
          { Treasury: 110, Renown: 8 }
        ),
        {
          check: ['Renown', 46],
          lose: effect(
            'The envoy sees through your double game and slips away with his florins intact, leaving rumours of your greed in both camps.',
            { Renown: -10 }
          ),
        }
      ),
      choice(
        'Show the envoy’s offer to your sergeants and let the company council vote',
        effect(
          'Around the midnight brazier, Bram and the older pikemen weigh gold against name. They vote to stay true—but only if you promise them first claim on the enemy’s baggage at the coming battle.',
          { Treasury: 60, Company: 12, Renown: 8 }
        )
      ),
    ],
  },
  {
    title: 'Mutiny in the Mud',
    text: (s) => `Frost bites hard into the river meadows, and with it comes the oldest enemy of every free company: idle men with cold feet and empty pockets. On the third morning of waiting for the main armies to form, a hundred pikemen gather around the baggage wagons—not in formation, but in a tight, angry ring with their weapons unslung.

A scarred corporal named Pike-Tom steps forward. "We bled at the ford and we bled at Blackstone," he shouts so every tent can hear. "Now the frost is here, the oats are sour, and the clerks talk of waiting till spring for our shares. Open the chest now, Captain, or we divide it ourselves!"

Master Hobb stands with his back pressed against the locked strongbox, holding a short iron bar. Everything you have built hangs on the next sixty seconds.`,
    choices: [
      choice(
        'Step into the ring alone, face Pike-Tom down, and offer any deserter his boot-money to leave',
        effect(
          'Silence falls so sharp you can hear the river ice cracking. You stare Pike-Tom down without drawing steel, toss ten crowns onto the frost for anyone who wants to quit, and dare the rest to touch the chest. Not a man steps forward; Pike-Tom lowers his halberd and returns to his fire.',
          { Treasury: -25, Renown: 16, Company: 4 },
          ['facedMutiny']
        ),
        {
          check: ['Renown', 48],
          lose: effect(
            'The crowd jeers when you step forward. Before your sergeants can rally, thirty angry pikemen smash a supply cart and march off toward the hills.',
            { Treasury: -60, Company: -32, Renown: -12, Supply: -10 }
          ),
        }
      ),
      choice(
        'Open the strongbox and pay an immediate frost-bonus to quiet the lines',
        effect(
          'Silver speaks louder than speeches in November. Two crowns into every palm melts the mutiny before noon, though Hobb’s ledger bleeds red ink across the page.',
          { Treasury: -175, Company: 10, Renown: 4 }
        ),
        {
          check: ['Treasury', 220],
          lose: effect(
            'There is not enough coin in the chest to satisfy the ring. Half the men take what little you have and scatter into the fog.',
            { Treasury: -110, Company: -40, Renown: -10 }
          ),
        }
      ),
      choice(
        'Order your loyal crossbowmen and horse to surround the ring and arrest the ringleaders',
        effect(
          'At a snap of your fingers, fifty cocked crossbows level at the wagons. Pike-Tom and three others are bound in rope before a blow is struck. The camp obeys—with cold, watchful eyes.',
          { Company: -12, Renown: -4 }
        ),
        {
          check: ['Company', 220],
          lose: effect(
            'Your loyalists are outnumbered around the wagons. A ugly scuffle breaks out in the mud before the sergeants separate the lines, leaving twenty men wounded or fled.',
            { Company: -38, Renown: -10, Supply: -8 }
          ),
        }
      ),
      choice(
        'Break out the last casks of strong ale and butcher two draught-oxen for a camp feast',
        effect(
          'Roasting beef and hot spiced ale do what sermons cannot. By midnight, the men are singing old marching songs around the fires, though your wagon-supply takes a sharp dip.',
          { Supply: -18, Company: 8, Renown: 6 }
        )
      ),
    ],
  },
  {
    title: 'The Cold Camp at Highbridge',
    text: (s) => `Two days' march brings the **Grey Lanterns** to the frozen meadows below Highbridge, where both dukes are gathering their banners for the final test of arms. Smoke from a hundred cookfires hangs low beneath a leaden sky, and camp-followers hawk horse-blankets, tallow candles, and whetstones along the muddy lanes.

Master Hobb spreads a fresh sheet of vellum on the strongbox. "With **${s.stats.Company} men** on the roll and **${s.stats.Treasury} crowns** left, we are drawing near the end of the campaign," he says, rubbing his frost-red knuckles. "Meanwhile, the garrison commander at Highbridge is selling off surplus oats and spare iron—and a wandering priest offers to bless the standard if you fund his field-hospital."`,
    choices: [
      choice(
        'Buy the garrison’s surplus oats and spare iron to bolster your baggage train',
        effect(
          'Six heavy carts of dry oats and bundled iron-shod pikes roll into your park before dusk. The chest feels lighter, yet your horses and men are ready for a hard week.',
          { Treasury: -95, Supply: 22 }
        ),
        {
          check: ['Treasury', 180],
          lose: effect(
            'Your purse cannot match the garrison commander’s asking price; you settle for two sacks of damp oats and a handful of horseshoes.',
            { Treasury: -55, Supply: 8 }
          ),
        }
      ),
      choice(
        'Fund the field-hospital with silver and win the blessing of the camp priests',
        effect(
          'Your wounded are carried out of the sleet into dry canvas tents with clean linen and hot broth. Word spreads through the allied lines that the Grey Lanterns care for their own.',
          { Treasury: -75, Company: 14, Renown: 10 }
        )
      ),
      choice(
        'Send out your lightest riders to forage the abandoned manors east of the river',
        effect(
          'Your scouts return at nightfall with salted hams, two casks of cider, and three stray mules—though two riders take minor wounds from local watchmen.',
          { Supply: 16, Company: -4, Renown: -4 }
        )
      ),
      choice(
        'Keep the chest locked, double the night pickets, and rest every man under arms',
        effect(
          'You spend neither coin nor blood in the market lanes. The Grey Lanterns sleep wrapped in their cloaks with sharpened steel beside them, conserving every crown for the final payroll.',
          { Renown: 4, Supply: -4 }
        )
      ),
    ],
  },
  {
    title: 'The Winter Payroll',
    text: (s) => `Three days later, scouts bring word that both ducal armies have deployed across the **Ashen Meadow** five miles east. There will be no more marches, no more sieges—only one frozen afternoon of iron and mud to settle the war.

Your camp is quiet as smiths grind notches out of pike-heads and fletchers wax bowstrings over charcoal pans. Master Hobb sets the ledger open for the last reckoning before battle.

With **${s.stats.Treasury} crowns** in the chest, **${s.stats.Company} men** on the roll, and **${s.stats.Supply} supply** in the carts, how you spend your final night will decide whether the Grey Lanterns strike like an iron wedge or crumble at the first shock.`,
    choices: [
      choice(
        'Hire a squadron of sixty borderland heavy horse from a broken banner nearby',
        effect(
          'Sixty armoured lancers in scarred plate ride into your lines at dusk, their lances tipped with fresh ash. The chest takes a brutal blow, yet your flank now carries real shock weight.',
          { Treasury: -210, Company: 60, Supply: -10 }
        ),
        {
          check: ['Treasury', 280],
          lose: effect(
            'You promise more than the chest actually holds; the lancers take the advance at dusk and vanish into the fog before roll-call.',
            { Treasury: -140, Company: -20, Renown: -10 }
          ),
        }
      ),
      choice(
        'Pay winter-wages cleanly and issue dry wool, hot stew, and sixty arrows per bow',
        effect(
          'The chest takes a sharp dip, yet every Lantern sleeps in dry wool with a full belly, sharp steel, and sixty bodkin arrows in his quiver.',
          { Treasury: -130, Supply: 24, Renown: 8 }
        )
      ),
      choice(
        'Hold back half the winter-pay until after the battle on the meadow',
        effect(
          'You guard the gold like a miser on the eve of battle. The veterans curse under their breath, and thirty disgruntled riders pack their saddles and leave before dawn.',
          { Treasury: -50, Company: -32, Renown: -8 }
        )
      ),
      choice(
        'Distribute captured mail-coats and spare shields from the baggage train to strengthen the front rank',
        effect(
          'Every man in the first three files steps onto the frost with iron on his ribs and a stout ash shield on his arm, even if the wagons are lighter behind them.',
          { Supply: -12, Company: 14, Renown: 6 }
        )
      ),
    ],
  },
  {
    title: 'The Ashen Meadow',
    text: (s) => `Dawn breaks white with hoarfrost over the **Ashen Meadow**. Across the frozen stubble, the enemy’s main battle stretches half a mile—pikes bristling like winter reeds, banners snapping in the east wind, brass horns calling across the mist.

By noon, the centre is locked in a grinding wall of ash and iron. Your duke’s marshal rides up, his horse lathered and his surcoat torn: the left wing is wavering, and the enemy reserve is wheeling toward the baggage ridge. He points his baton straight at the **Grey Lanterns**.

You look back at your own line: **${s.stats.Company} men** under arms, **${s.stats.Treasury} crowns** in the locked wagon behind the standard, and **${s.stats.Supply} supply** left in the carts. One last entry in Vane’s ledger will decide what becomes of this company—and of you.`,
    choices: [
      choice(
        'Lead the Grey Lanterns in a full-weight flank charge into the enemy reserve',
        effect(
          'Drums hammer. Three hundred yards of frozen stubble vanish under iron-shod boots. Your pikes crumple the enemy wing in a single terrible crash, winning the field—and the rival duke’s abandoned war-chest.',
          { Treasury: 260, Company: -35, Renown: 22, Supply: -10 },
          ['wonMeadow']
        ),
        {
          check: ['Company', 250],
          lose: effect(
            'You throw everything you have into the breach, but the line is too short. The Lanterns are ground down in the freezing mud; you limp off the field at dusk with a handful of bleeding men.',
            { Treasury: -120, Company: -110, Renown: -14, Supply: -15 }
          ),
        }
      ),
      choice(
        'Hold the baggage ridge and sell your intervention only when the duke signs a land-charter',
        effect(
          'Cold steel and colder arithmetic: you hold your pikes motionless on the ridge until the desperate marshal promises twenty thousand crowns and a free town-charter, then plug the gap at the last possible hour.',
          { Treasury: 300, Company: -20, Renown: 10 },
          ['wonMeadow', 'charterSigned']
        ),
        {
          check: ['Renown', 50],
          lose: effect(
            'The marshal refuses to bargain under fire and curses your name. By the time you move, the centre collapses and your baggage train is overrun in the rout.',
            { Treasury: -180, Company: -80, Renown: -18 }
          ),
        }
      ),
      choice(
        'Form a hedgehog square around the pay-wagons and march off the field intact',
        effect(
          'Let the dukes bleed each other white. The Grey Lanterns lock shields around the strongbox and march south in iron order—hated by nobles, alive to spend every crown in their chest.',
          { Treasury: 60, Company: -10, Renown: -16 }
        )
      ),
      choice(
        'Anchor the duke’s broken left with a disciplined crossbow volley and steady pike-wall',
        effect(
          'You do not chase glory across the meadow; you simply refuse to yield an inch of frozen turf. Three enemy charges break against your bolts and ash staves before nightfall ends the slaughter.',
          { Treasury: 140, Company: -22, Renown: 14, Supply: -12 },
          ['wonMeadow']
        ),
        {
          check: ['Supply', 25],
          lose: effect(
            'Your quivers run empty after the second charge. Without bolts to keep their horse at bay, your pike-wall buckles under the third assault.',
            { Treasury: -80, Company: -65, Renown: -10 }
          ),
        }
      ),
    ],
  },
];

const endings = [
  {
    title: 'Rich and Respected',
    when: (s) => s.stats.Treasury >= 300 && s.stats.Company >= 180 && s.stats.Renown >= 55,
    text: (s) => `When the snow finally melts off the Riverlands, the **Grey Lanterns** are no longer a starving band of drifters—they are the sharpest free company between the sea and the High Marches.

Master Hobb balances the ironbound ledger one final time beside a warm hearth: **${s.stats.Treasury} gold crowns** in the strongbox, **${s.stats.Company} seasoned men** under arms, and a duke's signed charter hanging in your hall. Young captains ride forty miles through the mud just to ask what you paid for winter oats and how you kept your sergeants loyal.

You hang old Captain Vane's tarnished sash beside the standard. You kept the men fed, the chest full, and the banner clean.`,
  },
  {
    title: 'Victorious, Yet Broke',
    when: (s) => (s.flags.wonMeadow || s.stats.Renown >= 50) && s.stats.Company >= 120,
    text: (s) => `The ballads in the river taverns already sing of the **Grey Lanterns** at Blackstone Keep and the Ashen Meadow. Yet when the cheering dies and the frost lifts, you and Master Hobb sit over an almost-empty oak chest: only **${s.stats.Treasury} crowns** left to pay **${s.stats.Company} men**.

You won the war for a duke who now smiles politely behind velvet curtains and delays your arrears until spring. The men stay—out of pride, habit, and hard-earned loyalty to you—but already you are writing letters to southern princes, hunting the next contract before the credit runs out.`,
  },
  {
    title: 'The Company Dissolved',
    when: (s) => s.stats.Company >= 60 && s.stats.Treasury < 120,
    text: (s) => `A mercenary company does not die in one dramatic volley; it dies quietly when the quartermaster shuts the ironbound ledger and there is nothing left to divide.

With only **${s.stats.Treasury} crowns** in the chest and **${s.stats.Company} hollow-eyed men** left by the dead fires, the sergeants take down the Grey Lantern standard and fold it neatly onto your camp table. Half the men march west to hire on as city watch; the rest drift home to the plough. You walk out of camp with your sword, your boots, and an honest debt you could not pay.`,
  },
  {
    title: 'Ruined in the Mud',
    when: () => true,
    text: (s) => `By the end of the frost, nothing remains of Vane's company but splinters, wet canvas, and ink. Whether broken on the Ashen Meadow or hollowed out by unpaid marches, the Grey Lanterns scatter across the borderlands—leaving **${s.stats.Company} stragglers** and **${s.stats.Treasury} crowns** in a ditch.

A passing peddler buys the ruined ledger for the weight of its brass clasps. In the divided realm, another war will begin next spring, and another captain will learn too late that gold and steel are the same thing.`,
  },
];

const captain = {
  id: 'captain',
  title: "The Captain's Ledger",
  initial: {
    Treasury: 380,
    Company: 240,
    Renown: 30,
    Supply: 35,
  },
  statBounds: {
    Treasury: [0, 5000],
    Company: [0, 2000],
    Renown: [0, 100],
    Supply: [0, 100],
  },
  chapters,
  endings,
};

export default captain;
