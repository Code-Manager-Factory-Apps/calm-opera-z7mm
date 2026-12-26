// The Golden Eagle — An original interactive novel of a Roman soldier's rise.
// All characters, legions, campaigns, and prose are original works.

export const EAGLE_STORY = {
  id: 'eagle',
  title: 'The Golden Eagle',
  subtitle: 'Legio XIII Vindex · The Ister Frontier',
  stats: ['Glory', 'Discipline', 'Purse', 'Favour', 'Command'],
  initial: {
    Glory: 20,
    Discipline: 30,
    Purse: 15,
    Favour: 20,
    Command: 10,
  },
  rankFor(state) {
    const cmd = state.stats.Command || 0;
    const ch = state.i || 0;
    if (ch >= 16 && cmd >= 65) return 'Primus Pilus (First Spear)';
    if (ch >= 14 && cmd >= 50) return 'Senior Centurion';
    if (ch >= 10 || cmd >= 42) return 'Centurion';
    if (ch >= 6 || cmd >= 28) return 'Optio';
    if (ch >= 2) return 'Legionary';
    return 'Recruit';
  },
  chapters: [
    // 1
    {
      title: 'The Oath of Bronze',
      text: () =>
        `Rain needles the timber palisade of Viminacium as sixty raw recruits stand ankle-deep in churned mud. Before the turf tribunal, Tribune Quintus Petronius Gallus holds up the bronze-shod standard of the Thirteenth Vindex, its gilded eagle slick with wet mist. You have left a debt-ridden farm in Umbria and three seasons of hunger behind you, yet the iron-shod boots on your feet already chafe to the bone.\n\n"Speak the sacramentum," Gallus calls, his cloak pinned with silver and his eyes bored. Beside you, a lanky recruit named Decimus trembles so hard his wooden practice shield knocks against his greaves. Gallus steps down the line, tapping his ivory swagger-stick against chests, looking for someone to make an example of before dusk.`,
      choices: [
        {
          label: 'Step forward and roar the oath with steady eyes',
          hint: 'Boldness draws notice from both officers and men.',
          delta: { Glory: 4, Favour: 3, Command: 2 },
          flags: ['bold_oath'],
          outcome:
            'Your voice carries across the muddy parade ground before the cold rain can swallow it, ringing off the timber barracks behind the standards. Tribune Gallus pauses, his ivory stick hovering an inch from your collarbone, and gives a thin, approving nod. Behind you, two older legionaries trade a look of grudging respect while Decimus steadies his breathing at your shoulder, grateful that the officer’s glare has passed him by.',
        },
        {
          label: 'Steady Decimus with your elbow and recite the oath cleanly',
          hint: 'Keep your file-mate upright and earn quiet trust in the ranks.',
          delta: { Discipline: 5, Command: 2 },
          flags: ['steadied_decimus'],
          outcome:
            'You press your forearm firmly against Decimus’s ribs until his shivering stops, then speak every syllable of the sacred vow in crisp, measured Latin without breaking rank. Gallus paces past without striking either of you, his stick tapping the next man’s shield instead. That night by the smoky brazier, Decimus presses half his salted pork into your mess tin and swears he owes you his hide.',
        },
        {
          label: 'Pocket the loose silver denarius dropped near the tribunal step',
          hint: 'A soldier who watches the mud eats better than a hero.',
          delta: { Purse: 6, Favour: -3, Discipline: -2 },
          flags: ['insulted_gallus'],
          outcome:
            'Your hobnailed boot covers the glinting coin before anyone else in the front rank spots it, and your fingers snatch it up smoothly as you kneel for the oath. Yet Tribune Gallus catches the flick of your wrist from the corner of his eye. His lip curls in quiet, cold contempt; he says nothing before the standards, but he remembers the face of a recruit with quick hands.',
        },
      ],
    },
    // 2
    {
      title: 'The Wet Trench',
      text: () =>
        `Three weeks into winter drill, the camp smells of wet wool, woodsmoke, and sour posca wine. Centurion Sextus Aelius Rufus sets your tent-group to widening the outer ditch along the north rampart while sleet turns the clay into grey tallow. Your shoulders burn from swinging the dolabra pickaxe, and rumors drift from the sutlers’ carts that the Kostobokoi tribes across the frozen Ister have begun burning border watchtowers.\n\nNear sundown, Quartermaster Cnaeus Tremellius’s clerk arrives with the evening bread-loaves—half of them green-rimmed and short-weight. The men lean on their spades, muttering darkly as cold rain drips from their iron helmets.`,
      choices: [
        {
          label: 'Lead the tent-group in finishing the ditch before touching rations',
          hint: 'Iron discipline sets the standard for the century.',
          delta: { Discipline: 5, Command: 3, Glory: 2 },
          outcome:
            'You drive your pick into the heavy clay and bark the work cadence until the others fall in beside you without another complaint. By lantern-light, your section of the ditch is cut clean, drained, and revetted with fresh turf. Centurion Rufus inspects the wall in silence, measures the depth with his vine-staff, and then tosses an extra skin of sour wine to your fire-pit.',
        },
        {
          label: 'Slip the clerk four bronze coins for two fresh loaves from the officers’ crate',
          hint: 'Spend coin to keep your tent-mates fed and loyal.',
          requires: { stat: 'Purse', min: 4 },
          delta: { Purse: -4, Discipline: 4, Favour: -1 },
          flags: ['bribed_clerk'],
          outcome:
            'The clerk palms your coins without blinking, checks that no centurion is watching, and slides two warm wheat loaves beneath his oiled cloak. Back in the leather tent, eight freezing men tear the bread apart in grateful silence, watching you with new calculation. You have learned early in your service that coin spent on bellies buys a loyalty that speeches never reach.',
        },
        {
          label: 'Call out the short-weight bread in front of the whole century',
          hint: 'Stand up for the men, even if the supply officers resent it.',
          delta: { Glory: 3, Discipline: 3, Favour: -4 },
          flags: ['challenged_rations'],
          outcome:
            'Your shout brings Centurion Rufus and half the third century crowding to the rampart before the clerk can pack his scales. The clerk stammers and fetches full-weight loaves from the covered wagon, though his eyes narrow as he scratches your tent-number onto his wax tablet. The men cheer you around the braziers, while the quartermaster’s tent quietly marks your name.',
        },
      ],
    },
    // 3
    {
      title: 'The First Watch',
      text: () =>
        `Spring thaw swells the Ister into a brown, rushing torrent choked with driftwood. Your century is posted to the timber watchtower guarding the willow-choked ford three miles upriver from Viminacium. Midnight fog hangs waist-deep over the gravel bars, hiding the far bank where Kostobokoi horsemen have been spotted watering their mounts.\n\nJust before the third watch-horn, you hear the muffled thud of oars bumping against the reeds below the tower. Through a gap in the mist, a flat-bottomed skiff glides toward the Roman shore—no lantern, no challenge-word, and two heavy amphorae lashed amidships.`,
      choices: [
        {
          label: 'Sound the bronze horn and loose a volley of javelins into the reeds',
          hint: 'Treat every unannounced boat as an enemy probe.',
          delta: { Glory: 4, Discipline: 3, Command: 2 },
          outcome:
            'Your heavy pila hiss into the river fog, splintering the skiff’s oak gunwale just as the watch-horn wakes the entire picket line along the bank. Two dark figures splash frantically back toward the far shore, abandoning a waxed bundle of iron spearheads wrapped in oilcloth. By dawn, Centurion Rufus inspects the floating wreckage and commends your vigilance in the daily dispatches sent downriver.',
        },
        {
          label: 'Creep down to the shingle and seize the smuggler alive for questioning',
          hint: 'Requires steady authority to hold the picket silent.',
          requires: { stat: 'Command', min: 14 },
          delta: { Command: 5, Glory: 4, Favour: 4 },
          flags: ['captured_smuggler'],
          outcome:
            'With two crisp hand-signals you hold the picket silent in the willows, then tackle the boatman cleanly as his keel scrapes gravel. Under Rufus’s knife-point, the terrified ferryman confesses that Kostobokoi war-bands are paying silver for Roman salt and ford-charts along this stretch. Legate Aper himself reads your report before noon and remembers who brought him live intelligence from the river.',
        },
        {
          label: 'Wave the boatman off in exchange for a pouch of river-silver',
          hint: 'Look the other way and fatten your belt.',
          delta: { Purse: 8, Discipline: -4, Glory: -2 },
          flags: ['bribed_watch'],
          outcome:
            'A quiet whistle brings the boatman close enough to toss a heavy leather purse onto the wet shingle before pushing his skiff back into the mist. You split a few coins with your watch-mate to buy his silence beside the brazier, yet the cold weight of the river-silver sits uneasily against your ribs whenever the patrol horn blows along the bank.',
        },
      ],
    },
    // 4
    {
      title: 'Iron at the Ford',
      text: () =>
        `Three days later, the mist parts to reveal forty Kostobokoi riders splashing across the shallows with painted shields and barbed javelins. Your century locks shields along the gravel bank, forty paces from the willow thicket. Arrows clatter off iron bosses; a horse screams as javelins meet its chest.\n\nIn the second clash, a bearded rider breaks through the gap on your right, his long slashing sword catching Decimus across the thigh. Decimus tumbles backward into the crimson shallows while, twenty paces upriver, the enemy’s horse-tail standard dips as its bearer’s mount stumbles in the mud.`,
      choices: [
        {
          label: 'Lock your shield over Decimus and cut the rider down',
          hint: 'Save your comrade even if the glory of the standard passes you by.',
          delta: { Discipline: 6, Command: 3, Glory: 2 },
          flags: ['saved_decimus'],
          outcome:
            'You slam your iron boss into the horse’s muzzle, drag Decimus clear behind your bronze greaves, and drive your gladius upward beneath the rider’s mail shirt before he can wheel away. When the skirmish ends and the horns sound recall, Decimus grips your wrist with blood-slick fingers in the water. The third century remembers who stood over a fallen mate in the shallows.',
        },
        {
          label: 'Charge upriver through the mud to seize the horse-tail standard',
          hint: 'A captured banner makes a recruit’s name across the legion.',
          delta: { Glory: 8, Command: 4, Discipline: -3 },
          flags: ['took_banner'],
          outcome:
            'You vault the dead horse, wrench the horse-tail standard from its stunned bearer, and hold it aloft until the remaining riders wheel and flee across the ford. Back on the gravel bank, Decimus is being carried off on a woolen cloak, pale and silent with pain, while the tribunes crowd around you to admire the captured trophy in the morning sun.',
        },
        {
          label: 'Hold the center line and rally the wavering recruits with your shield',
          hint: 'Keep the whole century intact.',
          requires: { stat: 'Discipline', min: 35 },
          delta: { Command: 6, Discipline: 5, Glory: 4 },
          outcome:
            'You roar the century’s number and slam your shield-rim against the man beside you until the shaken line closes like a bronze gate across the ford. The Kostobokoi horses recoil from the unbroken hedge of iron, unable to find a single seam, and Centurion Rufus claps your shoulder hard as the bronze horn sounds general pursuit across the shallow gravel bars.',
        },
      ],
    },
    // 5
    {
      title: 'The Quartermaster’s Scales',
      text: () =>
        `Campaign rations grow leaner as summer heat dries the frontier roads into choking dust. Back at Viminacium’s stone granary, you are detailed to guard the supply wagons when you catch Quartermaster Cnaeus Tremellius himself altering the tally-sticks—shaving a tenth of the barley owed to the frontline centuries and loading the surplus onto a merchant’s mule-train bound for Sirmium.\n\nTremellius freezes, a bronze stylus poised in his ringed hand. "A sharp-eyed legionary," he murmurs, glancing at your worn tunic. "Keep your mouth shut, and your belt will jingle all the way to winter quarters."`,
      choices: [
        {
          label: 'March straight to Legate Aper’s clerk and lay the altered tallies on his desk',
          hint: 'Win clean honour, though Tremellius has friends in high tents.',
          delta: { Glory: 5, Discipline: 4, Favour: -3 },
          flags: ['exposed_tremellius'],
          outcome:
            'Legate Aper orders the merchant mule-train seized before it clears the south gate of the fort. Tremellius is stripped of his clerkship and transferred to the baggage train in disgrace, swearing quiet vengeance as he passes you in iron chains. The men’s barley bowls are full that night, and your name is spoken with new respect down all the barracks rows.',
        },
        {
          label: 'Accept Tremellius’s silver and look toward the ramparts',
          hint: 'Fill your purse while the quartermaster handles the risk.',
          delta: { Purse: 12, Discipline: -4, Favour: 3 },
          flags: ['took_cut'],
          outcome:
            'Tremellius drops twelve heavy silver denarii into your palm with a greasy, relieved smile and hurries the mule-train out through the gate. Your belt-purse grows thick, and the quartermaster’s clerks begin treating you with sudden courtesy around the granary—yet when the men of your tent-group complain of thin, watery porridge that week, you find yourself staring silently into the fire.',
        },
        {
          label: 'Force Tremellius to unload the stolen sacks directly into your century’s wagons',
          hint: 'Use his guilt to feed the men without starting a scandal.',
          requires: { stat: 'Command', min: 20 },
          delta: { Discipline: 6, Command: 4, Purse: 3 },
          flags: ['fed_century'],
          outcome:
            'With your hand resting calmly on your gladius pommel, you give Tremellius ten heartbeats to choose between the legate’s lash and unloading every stolen sack onto your carts. By midnight, every tent in the third century has full barley rations, a few loose silver coins find your palm for your discretion, and Tremellius dares not breathe a word against you.',
        },
      ],
    },
    // 6
    {
      title: 'The Broken Shield-Wall',
      text: () =>
        `Autumn brings the legion across the Ister into the forested hills of the Carpi borderlands. On the third day’s march, war-horns echo from the beech ridges. Ambushers roll blazing logs down the ravine, splitting the column in two. Ahead, Centurion Sextus Aelius Rufus takes a barbed lance through the shoulder and crashes into the ferns.\n\nSmoke blinds the trail. The baggage mules bolt, and half the century begins backing toward the stream. Without someone to seize the vine-staff and hold the ridge, the entire third century will be rolled up before the cohorts behind can deploy.`,
      choices: [
        {
          label: 'Snatch Rufus’s fallen vine-staff and form a wedge on the high bank',
          hint: 'Step into the centurion’s boots while iron flies.',
          delta: { Command: 8, Glory: 6, Discipline: 4 },
          flags: ['rallied_ridge'],
          outcome:
            'You lift the knotty vine-staff high above the drifting smoke and bellow the third century’s battle-cry until your throat tastes of copper and ash. Twenty men, then forty, lock shields around you on the mossy bank, turning the ravine ambush into a butcher’s yard for the charging tribesmen until the First Cohort arrives at the double to clear the ridge.',
        },
        {
          label: 'Challenge the painted Kostobokoi war-leader in the clearing',
          hint: 'Single combat can break an ambush—if your nerve holds.',
          requires: { stat: 'Glory', min: 30 },
          delta: { Glory: 10, Command: 5, Favour: 4 },
          flags: ['slew_champion'],
          outcome:
            'You vault the burning log and meet the bronze-helmed war-leader blade to blade in the trampled ferns while both lines pause to watch. Twice his heavy iron axe chips your shield-rim before you feint low and drive your point cleanly through his throat. Seeing their chief fall in the clearing, the ambushers lose heart and melt back into the beechwoods.',
        },
        {
          label: 'Fall back to shield the wounded Centurion and the legionary pay-chest',
          hint: 'Save the officer and the silver, even at the cost of ground.',
          delta: { Favour: 6, Purse: 5, Discipline: 2 },
          outcome:
            'You drag the bleeding Rufus beneath a rocky overhang and hold the narrow path beside the iron-bound pay-chest with your shield until the auxiliary cavalry sweeps the ridge above. Rufus survives his lance wound, though three tents of baggage are lost in the ravine. The legate’s paymaster thanks you warmly afterward and slips a heavy silver reward into your hand.',
        },
      ],
    },
    // 7
    {
      title: 'The Vine-Staff',
      dynamicText: (state) => {
        const extra = state.flags.saved_decimus
          ? 'At your elbow, Decimus—walking with a slight limp from the ford—tightens his grip on his spear, quietly ready to back your play.'
          : 'The century watches in tight, expectant silence, waiting to see how hard your new staff bites.';
        return `For your steadiness in the ravine, Legate Titus Domitius Aper promotes you to optio—second-in-command of the third century, with double pay and the long ash staff of office. Yet promotion brings its own thorns along the barracks street. Among the veterans stands Caelius, a scarred twenty-year man who expected the post himself and has spent the week muttering by the cookfires.\n\nAt first morning inspection, Caelius deliberately slouches out of alignment, his mail coat unpolished and his helmet strap hanging loose. ${extra}`;
      },
      choices: [
        {
          label: 'Strike Caelius’s shoulder with the ash staff and order him on night latrine duty',
          hint: 'Enforce the letter of Roman discipline without hesitation.',
          delta: { Discipline: 6, Command: 4, Glory: 2 },
          flags: ['broke_caelius'],
          outcome:
            'The ash staff cracks sharply across Caelius’s leather jerkin in full view of the formed ranks, echoing down the quiet barracks street. For three long heartbeats his hand twitches toward his belt dagger, then the iron habit of twenty years wins out and he snaps to rigid attention. Nobody slouches in your ranks for the rest of the autumn campaign.',
        },
        {
          label: 'Dismiss the line, then share a cup of wine with Caelius behind the tents',
          hint: 'Win the old soldier’s counsel instead of making an enemy.',
          requires: { stat: 'Purse', min: 3 },
          delta: { Command: 4, Discipline: 3, Purse: -3 },
          flags: ['spared_caelius'],
          outcome:
            'You buy a flask of decent Falernian from the sutler with three bronze coins and hand Caelius the first cup behind the quiet tent-lines. "I need your eyes on the rear rank, old man," you tell him plainly over the spiced wine. Caelius grunts, drains the cup in one long swallow, and by morning his mail shines like new silver.',
        },
        {
          label: 'Strip Caelius of his extra ration-chit and fine him five days’ pay',
          hint: 'Hit a veteran where it hurts—his belt-purse.',
          delta: { Purse: 4, Discipline: 3, Favour: 2 },
          outcome:
            'You scratch Caelius’s name onto the fine-roll in front of the formed tents and pocket the administrative fee allowed to an optio by camp custom. The veteran’s jaw locks hard, and he pays without a word of protest, though a cold, bitter silence follows you down the row of leather tents for the rest of that long, uneasy winter evening.',
        },
      ],
    },
    // 8
    {
      title: 'The Tribune’s Supper',
      dynamicText: (state) => {
        if (state.flags.insulted_gallus) {
          return `Winter settles early over the Danube forts, burying the ditches in sleet, and Tribune Quintus Petronius Gallus summons you to his heated stone quarters—not as a guest, but as a debtor. He still remembers the silver coin you pocketed on oath-day, and his charcoal brazier throws sharp shadows across his narrow face.\n\n"The governor in Rome audits our strength-rolls next month," Gallus says coldly, tapping a wax tablet. "My cohort is short thirty men on the books. Sign the muster-roll as full to prove you understand how Rome works, or spend the next five winters digging drainage ditches."`;
        }
        return `Winter settles early over the Danube forts, burying the ditches in sleet, and Tribune Quintus Petronius Gallus invites you to his heated stone quarters—a rare honour for a newly minted optio. Over roasted thrushes and spiced wine, Gallus leans close across the table, his silver signet glinting in the lamp-light.\n\n"The governor in Rome audits our strength-rolls next month," Gallus murmurs smoothly. "On paper, my cohort is at full strength; in truth, fever and desertion have cost us thirty men. Sign the muster-roll as full, and I will see your name on the next centurion’s list."`;
      },
      choices: [
        {
          label: 'Sign the falsified muster-roll and accept Gallus’s patronage',
          hint: 'Gain powerful backing at the cost of a dangerous secret.',
          delta: { Favour: 10, Purse: 8, Discipline: -5 },
          flags: ['falsified_roll'],
          outcome:
            'You dip the reed pen and scratch your seal beside Gallus’s on the wax tablet without letting your hand shake. The tribune smiles, pours you another cup of vintage wine, and slips a heavy pouch of gold into your sleeve. Yet as you walk back through the freezing frost to your barracks, you know Gallus now owns a piece of your name.',
        },
        {
          label: 'Refuse politely and leave the wax tablet unsigned',
          hint: 'Keep your honour clean, even if the tribune turns cold.',
          delta: { Discipline: 5, Glory: 4, Favour: -8 },
          flags: ['refused_gallus'],
          outcome:
            'You set the bronze stylus down beside the untouched wine cup and rise slowly from the couch. Gallus’s practiced smile vanishes like frost in a blacksmith’s forge. "A virtuous optio," he hisses softly as you salute and step out into the swirling snow. "Let us see how long virtue keeps you warm when the winter dispatches go south to Rome."',
        },
        {
          label: 'Propose filling the missing thirty names with local Dardanian auxiliaries',
          hint: 'Turn a paper fraud into real spears.',
          requires: { stat: 'Favour', min: 22 },
          delta: { Command: 5, Favour: 5, Discipline: 3 },
          outcome:
            'Gallus blinks in surprise, then laughs softly at the quiet elegance of your practical compromise. Within ten days, thirty tough Dardanian hill-men are sworn in under your eye and drilled hard along the timber palisade, giving the cohort real blades on the river wall while keeping the tribune’s parchment ledgers spotless for the governor’s formal audit in the coming spring.',
        },
      ],
    },
    // 9
    {
      title: 'The Salt-Marsh Ambush',
      text: () =>
        `With spring campaigns opening, you lead the century’s vanguard across the reeds of the Tisza salt-marshes, escorting twenty ox-wagons of heavy siege timber. White mist clings low to the narrow earthen causeway, hiding the dark water on either side. Suddenly, flaming arrows arc out of the alder thickets, setting the lead wagon’s oiled canvas ablaze.\n\nKostobokoi horsemen splash through the shallow salt-pans on both flanks, trying to trap the column between burning carts and waist-deep mire. The hired ox-drivers panic, cutting their leather traces while the men of the century look to you for orders.`,
      choices: [
        {
          label: 'Order the burning wagons tipped into the ditch and rush the high ridge',
          hint: 'Pay the drivers out of pocket to clear the causeway and seize dry ground.',
          requires: { stat: 'Purse', min: 4 },
          delta: { Command: 6, Discipline: 4, Glory: 4, Purse: -4 },
          flags: ['burned_wagons'],
          outcome:
            'You toss four silver pieces to the terrified teamsters to keep them steady, then your men heave the blazing carts off the earthen causeway into the ditch. Clearing a narrow lane through the choking smoke, you lead a disciplined wedge charge up the dry ridge, where your javelins break the horsemen’s encirclement. Every Roman legionary walks off that muddy salt-marsh alive.',
        },
        {
          label: 'Form a hollow square around the timber and fight through the reeds',
          hint: 'Requires iron cohesion under fire.',
          requires: { stat: 'Discipline', min: 42 },
          delta: { Glory: 8, Command: 6, Favour: 4 },
          outcome:
            'Locked shoulder-to-shoulder around the frightened oxen, the whole century inches forward through stinging smoke, dousing flames with cold marsh mud while spearing every horseman who rides within six paces. You bring all twenty heavy timber wagons into camp intact before dusk, earning a laurel-wreath mention in Legate Aper’s general dispatches for the coming spring campaign across the northern Danube frontier.',
        },
        {
          label: 'Hold the rear with ten picked men while the drivers whip the teams clear',
          hint: 'Pay in blood and bruises to buy the column time.',
          delta: { Glory: 6, Discipline: 5, Command: 3 },
          outcome:
            'You plant your hobnailed boots in the slippery salt-mud with ten grim volunteers, trading shield-blows for twenty brutal minutes until the last ox-wagon rumbles safely onto solid ground. A jagged iron arrow grazes your collarbone through the mail shirt, yet the men cheer loudly as they carry you back into the camp on crossed spears, oak shields, and blood-stained cloaks.',
        },
      ],
    },
    // 10
    {
      title: 'The Mutiny of the Ninth Cohort',
      text: () =>
        `Three months without silver pay—and grim news that the imperial treasury in Rome has delayed the frontier chest—ignites the Ninth Cohort in the winter quarters of Singidunum. At dusk, pitch torches flare around the Eagle shrine. Two hundred legionaries smash open the officers’ wine-cellar, shouting that they will march south over the tribunes’ bodies unless coin is weighed out tonight.\n\nCenturion Rufus is away riding with the cavalry screen. Tribune Gallus bars himself inside the stone headquarters, leaving the mutineers roaring outside the timber palisade with drawn swords and lifted standards.`,
      choices: [
        {
          label: 'Empty your own purse onto a drumhead and pledge your silver to the men’s bread',
          hint: 'Spend your coin to buy calm.',
          requires: { stat: 'Purse', min: 18 },
          delta: { Purse: -15, Discipline: 8, Command: 6, Glory: 4 },
          flags: ['paid_cohort'],
          outcome:
            'The heavy clatter of your own silver pouring onto the drumhead stills the shouting faster than any bronze trumpet in camp. Angry men stare at the gleaming coin, then at your bloodied tunic and steady eyes. By midnight the pitch torches are doused, the wine-cellar is barred, and the Ninth Cohort returns quietly to its leather tents chanting your name.',
        },
        {
          label: 'March into the torchlight with six loyal veterans and arrest the ringleaders',
          hint: 'Crush the mutiny at sword-point before it spreads.',
          delta: { Command: 7, Favour: 6, Discipline: -3, Glory: 4 },
          flags: ['crushed_mutiny'],
          outcome:
            'Steel rings sharply against iron in the smoky torchlight as your wedge hits the shrine steps. Before the drunken crowd can surge forward, your six veterans pin the three loudest instigators in iron chains. The mutiny collapses in sullen silence; Legate Aper pins a silver neck-torc to your armour at dawn, though the Ninth Cohort watches you with cold eyes.',
        },
        {
          label: 'Stand on the shrine steps and promise to carry their grievances to the Legate',
          hint: 'Bridge the gap between barracks and command.',
          delta: { Discipline: 5, Glory: 3, Favour: -3 },
          flags: ['mediated_mutiny'],
          outcome:
            'You speak plainly without drawing your blade, naming every hard march, frozen watch, and empty belly they have endured since spring. One by one, the drawn swords drop back into leather scabbards around the shrine. The senior officers call you soft for parleying with mutineers, yet not a single drop of Roman blood stains the Eagle’s stone steps before dawn.',
        },
      ],
    },
    // 11
    {
      title: 'Before the Eagle',
      dynamicText: (state) => {
        const threat = state.flags.falsified_roll
          ? 'Worst of all, a clerk holds up the cohort muster-roll you signed for Gallus—someone has leaked the discrepancy to the Legate, and Gallus sits in cold silence watching you take the fall before the whole legion.'
          : state.flags.exposed_tremellius
            ? 'In the gallery, allies of the disgraced Quartermaster Tremellius whisper loudly behind their sleeves, eager to see you humbled before the standards and stripped of your optio’s staff in front of the cohorts.'
            : 'The stone hall is crowded with centurions and standard-bearers, all waiting quietly to see whether frontier service outweighs camp politics when a veteran soldier’s career hangs in the balance.';
        return `A week after the tumult at Singidunum, Legate Titus Domitius Aper convenes a formal military tribunal beneath the gilded Eagle. Iron braziers hiss in the stone hall as clerks unroll wax tablets, sharpen reed pens, and usher witnesses along the wooden benches. Your own conduct during the Ninth Cohort uproar and the spring campaign stands at the very top of the docket.\n\n${threat}`;
      },
      choices: [
        {
          label: 'Present the century’s battle-tallies and demand judgement by your scars',
          hint: 'Let your record in the line speak.',
          requires: { stat: 'Glory', min: 42 },
          delta: { Command: 8, Glory: 5, Favour: 4 },
          flags: ['triumph_tribunal'],
          outcome:
            'You unbuckle your woolen tunic to show the Tisza arrow-scar and lay three captured enemy standards before the Eagle’s stone pedestal for all to see. Legate Aper rises slowly from his curule chair, silences the murmuring clerks with one raised hand, and proclaims you Centurion of the Third Century on the spot to a thunderous roar of approving bronze shields.',
        },
        {
          label: 'Call your veterans to testify to your fairness and steady hand',
          hint: 'Rely on the men’s trust to carry the tribunal.',
          delta: { Discipline: 6, Command: 5, Favour: -2 },
          outcome:
            'Decimus and six scarred legionaries step forward in polished mail, speaking plainly of the food you shared, the wet ditches you dug, and the ridges you held together under fire. Aper listens closely, fines you a nominal sum for irregular procedure, and confirms your promotion to Centurion while the tribunes look on in tight-lipped, resentful, and uneasy silence across the hall.',
        },
        {
          label: 'Quietly pass a sealed purse to the Legate’s chief clerk before the hearing',
          hint: 'Grease the wheels of Roman justice.',
          requires: { stat: 'Purse', min: 10 },
          delta: { Purse: -10, Favour: 5, Command: 4, Glory: -3 },
          outcome:
            'The chief clerk’s wax tablet mysteriously misplaces the sharpest accusations before Legate Aper ever breaks the red seal on the scroll. The hearing ends in ten brisk minutes with a mild reprimand and your centurion’s vine-staff laid across your palms, though a few older officers trade knowing, cynical glances across the crowded, torch-lit stone hall as you take your staff.',
        },
      ],
    },
    // 12
    {
      title: 'The Siege of Drubeta',
      text: () =>
        `As newly minted Centurion of the Third Century, you wear the transverse horsehair crest and lead eighty seasoned men against the timber-and-stone hillfort of Drubeta. King Zuras’s Kostobokoi warriors line the high palisade, pouring boiling pitch, iron darts, and heavy river stones down the steep earthen approach while war-horns bray from the watchtowers.\n\nLegate Aper rides along the muddy siege trench in his crimson cloak and gives your century the honour—and the butcher’s bill—of opening the eastern wall before the early autumn rains turn the siege lines into a flooded, impassable swamp.`,
      choices: [
        {
          label: 'Drive a covered sapper’s gallery under the corner tower by night',
          hint: 'Patient engineering breaks stone without wasting lives.',
          delta: { Command: 6, Discipline: 6, Glory: 4 },
          flags: ['sapped_drubeta'],
          outcome:
            'For four sleepless nights your men shore up heavy oak beams beneath the northeast tower while archers keep the wall-walkers ducking behind their painted shields. At dawn, you fire the pitch-soaked props; the stone tower collapses in a thunderous roar of grey dust, and your century pours cleanly through the smoking breach with iron shields locked tight against the defenders.',
        },
        {
          label: 'Lead a daylight ladder-assault straight up the gatehouse parapet',
          hint: 'First man over the wall wins the Mural Crown.',
          delta: { Glory: 10, Command: 5, Discipline: -4 },
          flags: ['mural_crown'],
          outcome:
            'With your transverse crest blazing in the morning sun, you climb through a hail of stones, cut down the gate-captain on the wooden walkway, and kick the barred oak doors open from inside. Half a dozen of your best men fall on the ladders, yet Legate Aper places the golden Mural Crown upon your scarred brow before the cheering cohorts.',
        },
        {
          label: 'Bribe a captured salt-trader to open the postern drain for twenty men',
          hint: 'Use coin and cunning.',
          requires: { stat: 'Purse', min: 12 },
          delta: { Purse: -10, Command: 7, Favour: 5, Glory: 3 },
          outcome:
            'Ten silver denarii and a written promise of safe-conduct unlock the rusted iron grate beneath the hillfort’s deep stone cistern. You slip twenty picked blades through the cold, waist-deep drain at midnight, taking the sleeping gatehouse in dead silence and swinging the main oak doors wide before King Zuras’s startled garrison even reaches their stacked spears in the inner courtyard.',
        },
      ],
    },
    // 13
    {
      title: 'The Envoy from Rome',
      text: () =>
        `Drubeta’s ashes are still warm when a Praetorian escort rides into camp, their cloaks purple-bordered and their horses lathered from the south road. Gaius Oppius Sabinus, special envoy from the Palatine, brings sealed dispatches—and a quiet warning. Rumours have reached Rome that Legate Aper is growing too popular with the Danube legions, paying bonuses in his own name.\n\nOppius summons you privately after dusk. "The Emperor values officers who remember where their pay is minted," he says smoothly. "Tell me honestly: is Aper loyal, or is he building a private army on the Ister?"`,
      choices: [
        {
          label: 'Vouch unreservedly for Legate Aper’s loyalty to Rome and the Eagle',
          hint: 'Stand by your commander, whatever the Palatine thinks.',
          delta: { Discipline: 5, Glory: 4, Favour: -4, Command: 3 },
          flags: ['defended_aper'],
          outcome:
            'Oppius studies your scarred face for a long, cold moment before dipping his reed quill into the bronze inkpot. "Loyalty to a general is admirable—until it becomes treason," he replies softly, sealing the ledger with red wax. Word of your blunt, unyielding stance reaches Aper by morning, binding the scarred Legate to you like forged Roman iron for the trials ahead.',
        },
        {
          label: 'Give Oppius carefully hedged praise while offering your own eyes on the frontier',
          hint: 'Play the Palatine’s game without outright betrayal.',
          requires: { stat: 'Favour', min: 30 },
          delta: { Favour: 8, Command: 4, Glory: 2 },
          flags: ['palatine_ear'],
          outcome:
            'You praise Aper’s hard-won victories along the river while noting smoothly that the men’s pay-chest needs regular imperial oversight from Rome. Oppius nods appreciatively, sealing a warm letter of commendation with your name upon it. You have gained a powerful friend on the Palatine Hill without spilling a single drop of ink against your own general on the northern frontier.',
        },
        {
          label: 'Hand Oppius a list of Aper’s irregular requisitions and private treaties',
          hint: 'Trade your Legate’s secrets for rapid imperial advancement.',
          delta: { Favour: 12, Purse: 10, Discipline: -8, Glory: -5 },
          flags: ['betrayed_aper'],
          outcome:
            'Oppius locks your parchment into his bronze dispatch-box with a thin, satisfied smile and pours you a cup of spiced wine. Within a week, heavy silver coin arrives in your tent by imperial courier, yet when you pass the Legate’s standard on the parade ground, even the scarred veterans of the third century lower their eyes in cold, heavy silence.',
        },
      ],
    },
    // 14
    {
      title: 'The Night of the Red Snow',
      dynamicText: (state) => {
        if (state.flags.insulted_gallus && !state.flags.saved_decimus) {
          return `First snow blankets the frontier forts, turning the Danube valley white and deceptive in the moonless dark. After midnight, screams erupt from the horse-lines as Kostobokoi raiders, guided through the ravines by a turncoat scout, slip past the outer pickets and fire the timber granaries with pitch-soaked arrows at the edge of the horse-lines.\n\nIn the red glare of burning roofs, Tribune Gallus’s personal bodyguard blocks the narrow alley outside your tent with drawn blades—your old insult on oath-day has not been forgotten, and tonight’s chaos is their chosen cover to silence you for good.`;
        }
        if (state.flags.saved_decimus) {
          return `First snow blankets the frontier forts, turning the Danube valley white and deceptive in the moonless dark. After midnight, screams erupt from the horse-lines as Kostobokoi raiders, guided through the ravines by a turncoat scout, slip past the outer pickets and fire the timber granaries with pitch-soaked arrows at the edge of the horse-lines.\n\nShadows in Roman cloaks close toward your tent with drawn daggers—until Decimus and three scarred mates from the willow ford burst through the snowdrifts at your flank, blades out and roaring your name into the freezing smoke.`;
        }
        return `First snow blankets the frontier forts, turning the Danube valley white and deceptive in the moonless dark. After midnight, screams erupt from the horse-lines as Kostobokoi raiders, guided through the ravines by a turncoat scout, slip past the outer pickets and fire the timber granaries with pitch-soaked arrows at the edge of the horse-lines.\n\nIn the confusion near the headquarters gate, three armed figures in Roman cloaks close around your tent with drawn daggers, hoping to settle an old barracks score under cover of the sudden winter raid on the fort.`;
      },
      choices: [
        {
          label: 'Cut your way through the ambushers and rally the cohort’s trumpet-line',
          hint: 'Turn survival into counterattack in the snow.',
          delta: { Glory: 7, Command: 5, Discipline: 4 },
          outcome:
            'Your gladius flashes in the orange firelight, dropping the nearest assassin in the red snow before his companions scatter into the drifting smoke. You seize the bronze watch-horn from a fallen trumpeter and blow the loud assembly, rallying two veteran centuries to drive the Kostobokoi raiders back over the timber palisade into the freezing river darkness beyond the outer camp ditch.',
        },
        {
          label: 'Signal Decimus’s veterans to seal the burning granary alley with a shield-cordon',
          hint: 'Your saved comrade’s contubernium flanks the plotters.',
          requiresFlag: 'saved_decimus',
          requiresFlagLabel: 'Saved Decimus',
          delta: { Command: 8, Favour: 6, Discipline: 4 },
          flags: ['caught_plotters'],
          outcome:
            'Decimus answers your sharp whistle from the snowdrifts, leading his veteran file to slam their shields across the far end of the alley. Trapped between two walls of iron, two assassins surrender alive and confess under questioning who paid them in silver to strike you down. By dawn, your quiet authority in the legion stands higher than any tribune’s in camp.',
        },
        {
          label: 'Shield the granary wells first so the legion does not starve this winter',
          hint: 'Put the army’s survival ahead of personal vengeance.',
          delta: { Discipline: 7, Command: 4, Glory: 3 },
          outcome:
            'Leaving the cloaked shadows to melt back into the night, you form a steady bucket-chain from the stone cisterns and save three-quarters of the winter barley before the burning roof beams fall. When snow buries the frontier roads a week later, the whole Thirteenth Vindex remembers whose foresight and steady command kept their winter mess-pots full through the bitter frost.',
        },
      ],
    },
    // 15
    {
      title: 'The Crossing of the Frozen Ister',
      text: () =>
        `By January, the great Ister freezes solid enough to bear iron-shod wagons and cavalry squadrons. King Zuras gathers his host on the far plain, believing Rome will huddle behind stone walls until spring thaw. Legate Aper disagrees: he appoints you acting Senior Centurion to lead the vanguard across the groaning river ice at dawn.\n\nHalfway across the white expanse, artillery stones from the far bank crack the ice ahead. A baggage wagon plunges through into black water, and the leading manipule hesitates as the frozen crust shudders beneath their hobnailed boots.`,
      choices: [
        {
          label: 'Spread the centuries in loose skirmish order and double-time to the far bank',
          hint: 'Lighten the weight on the ice and keep momentum.',
          delta: { Command: 7, Glory: 5, Discipline: 4 },
          outcome:
            'You bark the order to open files across the frozen river before panic can take hold among the leading ranks. Spread out over fifty paces, the legionaries sprint lightly over the groaning river ice and slam into the Kostobokoi pickets before they can reload their slings, securing a solid bridgehead on the northern bank before the pale winter sun clears the pines.',
        },
        {
          label: 'Haul the sinking wagon’s torsion-catapults onto dry ice before advancing',
          hint: 'Save the heavy engines for the coming battle.',
          requires: { stat: 'Discipline', min: 52 },
          delta: { Command: 6, Discipline: 6, Favour: 4 },
          flags: ['saved_artillery'],
          outcome:
            'Ten grim volunteers plunge into waist-deep freezing water with hemp ropes while you hold the perimeter on the cracked ice with locked shields. Together you drag the bronze-sprung scorpio engines clear onto thick ice and haul them ashore, giving the Thirteenth Vindex devastating long-range artillery fire for the pitched battle waiting ahead on the snow-covered northern plain beyond the river.',
        },
        {
          label: 'Order the pioneers to lay hurdles and shields across the cracked channel',
          hint: 'Build a floating causeway under arrow fire.',
          delta: { Discipline: 5, Glory: 4, Command: 4 },
          outcome:
            'Wicker hurdles and spare oak shields bridge the black, steaming gap in ten frantic minutes of labour under scattered arrow fire from the frosty reeds. Your men cross dry-shod in steady column while auxiliary archers cover the northern bank, earning a quiet, approving nod and a raised hand from Legate Aper as he rides his horse onto the snowy shore.',
        },
      ],
    },
    // 16
    {
      title: 'The Field of Eagles',
      text: () =>
        `On a wind-scoured plain ringed by snowy pines, King Zuras deploys six thousand Kostobokoi foot and heavy Sarmatian lancers in a deep wedge. The Thirteenth Vindex forms three iron lines, the gilded Eagle gleaming in the pale winter sun at the center of the First Cohort while war-horns echo across the frost.\n\nAt midday, Zuras’s lancers smash into the left flank, scattering the auxiliary horse and wheeling straight toward the exposed Eagle-bearer. Across the trampled snow, Legate Aper’s horse goes down in the bloody melee fifty paces away beneath a storm of lances.`,
      choices: [
        {
          label: 'Wheel the First Cohort’s reserve maniples to form a bronze wall around the Eagle',
          hint: 'Protect the sacred standard and break the lancer charge.',
          delta: { Command: 9, Discipline: 6, Glory: 6 },
          flags: ['saved_eagle'],
          outcome:
            'You slam your transverse-crested helmet down and pivot three hundred seasoned shields straight into the path of the charging Sarmatian lancers. Heavy pila bristling from the front rank impale the lead horses in mid-stride; the Golden Eagle never dips a single inch, and King Zuras’s armoured horsemen shatter in bloody confusion against your unbroken, bristling iron wall of legionary shields.',
        },
        {
          label: 'Lead a counter-charge straight at King Zuras’s royal banner',
          hint: 'Cut off the serpent’s head.',
          requires: { stat: 'Glory', min: 55 },
          delta: { Glory: 12, Command: 7, Favour: 5 },
          flags: ['broke_zuras'],
          outcome:
            'With your centurion’s gladius raised high above the swirling melee, you punch through a gap in the shield-wall and strike down Zuras’s standard-bearer in the trampled crimson snow. Seeing his royal banner fall, the king himself wheels his wounded stallion and flees toward the snowy pine hills, turning the Kostobokoi battle-line into a roaring, desperate rout across the plain toward the frozen river.',
        },
        {
          label: 'Ride into the melee to drag Legate Aper from beneath his fallen horse',
          hint: 'Save the general’s life in view of the whole army.',
          delta: { Favour: 10, Glory: 6, Command: 4 },
          flags: ['saved_aper'],
          outcome:
            'You vault a dying war-charger, hew aside two armoured Sarmatian lancers with your short blade, and haul the bruised Legate onto a spare cavalry mount amidst flying splinters of broken spears. Aper grasps your forearm firmly in front of the cheering standards: "Whatever I hold in Rome," he swears aloud before the assembled cohorts, "half of it is yours by right."',
        },
      ],
    },
    // 17
    {
      title: 'The General’s Tent',
      text: () =>
        `Victory leaves the plain littered with broken lances and smoking campfires, yet the hardest battle waits inside the Legate’s crimson pavilion. Legate Aper lies feverish from a deep lance-graze while Praetorian envoy Oppius waits outside with fresh imperial warrants—demanding Aper’s immediate recall to Rome to answer charges of dangerous ambition, and offering you interim command of the frontier cohorts.\n\nOutside, the weary legionaries chant both Aper’s name and yours around the braziers. A single word from you decides whether your wounded commander goes back to Rome in chains or in triumph.`,
      choices: [
        {
          label: 'Stand beside Aper’s litter and refuse Oppius’s warrant until the treaty is signed',
          hint: 'Risk imperial wrath to shield your commander.',
          delta: { Discipline: 6, Glory: 6, Favour: -8, Command: 5 },
          flags: ['shielded_aper'],
          outcome:
            'You step onto the crimson pavilion steps in blood-crusted armour, three hundred scarred veterans standing silent behind you in the trampled snow with scarred hands resting on their sword hilts. Oppius’s gloved hand freezes over the red wax warrant. Seeing cold steel gleaming in the brazier firelight, the Palatine envoy bows stiffly and agrees to delay the recall until the spring thaw.',
        },
        {
          label: 'Accept interim command and escort Aper south with full military honours',
          hint: 'Respect Rome’s law while preserving the general’s dignity.',
          requires: { stat: 'Command', min: 60 },
          delta: { Command: 8, Favour: 8, Glory: 5 },
          flags: ['honourable_succession'],
          outcome:
            'You sit beside the feverish Legate until dawn and persuade Aper to obey the Emperor’s summons with his head held high, escorted down the south road by an honour guard of your finest veteran centurions. Oppius breathes in quiet relief as the column departs, and the next Palatine dispatches confirm your promotion to Primus Pilus—First Spear of the entire Thirteenth Vindex legion.',
        },
        {
          label: 'Take Oppius’s seal and arrest Aper’s closest tribunes—starting with Gallus',
          hint: 'Clear the board and claim the frontier command outright.',
          delta: { Favour: 10, Purse: 10, Discipline: -6, Command: 4 },
          flags: ['seized_command'],
          outcome:
            'By midnight, Tribune Gallus and two of Aper’s closest aides sit under armed guard inside the cold stone strongroom with their signet rings confiscated. Oppius congratulates you smoothly on your decisive loyalty to the Palatine and places the interim command seal in your palm, though the campfires of the veteran cohorts burn strangely quiet around your crimson pavilion in the winter night.',
        },
      ],
    },
    // 18
    {
      title: 'The Final Standard',
      text: () =>
        `Spring thaw returns to the Ister, and envoys from the broken Kostobokoi tribes kneel before the turf tribunal at Viminacium. Behind them, the Golden Eagle of the Thirteenth Vindex catches the morning sun—the very same standard you swore upon as a shivering, penniless Umbrian recruit years ago.\n\nBefore you lie three futures: a summons to the Praetorian Guard in Rome, the permanent command of the frontier fortresses, or a quiet retirement with the silver you have carved from twenty hard campaigns. The bronze horn-blowers wait silently for your final word.`,
      choices: [
        {
          label: 'Raise the Golden Eagle and accept the Primus Pilus command on the frontier',
          hint: 'Give your life to the legion that made you.',
          delta: { Command: 8, Glory: 6, Discipline: 5 },
          flags: ['chose_eagle'],
          outcome:
            'You lift the heavy gilded standard-staff in both scarred hands until the bronze eagle wings catch the sharp spring wind. A thunderous roar rises from six thousand iron-clad throats, shaking the timber palisade along the swollen river. Whatever emperors rise or fall on the marble Palatine Hill, this northern frontier border belongs to you and the loyal men who bled beside you.',
        },
        {
          label: 'Accept the Palatine summons and march south toward Rome',
          hint: 'Step onto the grand stage of imperial politics.',
          requires: { stat: 'Favour', min: 35 },
          delta: { Favour: 8, Glory: 5, Command: 4 },
          flags: ['chose_rome'],
          outcome:
            'With sealed imperial letters tucked securely in your belt and a purple-bordered cloak pinned across your scarred shoulders, you ride south through the mountain passes toward the capital. Behind you, the horns of the Thirteenth Vindex sound a triple bronze salute—a soldier’s proud farewell to one of their own who climbed all the way from the mud to the marble halls of Rome.',
        },
        {
          label: 'Lay down the vine-staff and take your discharge grant for a quiet estate',
          hint: 'Walk away whole while your silver and scars are still yours.',
          delta: { Purse: 8, Discipline: 3 },
          flags: ['chose_peace'],
          outcome:
            'You unbuckle your transverse-crested bronze helmet and lay it gently beside the quiet Eagle shrine in the morning mist. Decimus and the scarred old veterans clasp your forearm one last time in heavy silence before you turn your horse south toward warm Umbrian vineyards, silver olive groves, and a quiet, sunlit bed that never hears a night-watch horn blow again.',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'praetorian-summons',
      title: 'The Eagle’s Shadow in Rome',
      when: (s) =>
        s.flags.chose_rome &&
        s.stats.Favour >= 35 &&
        s.stats.Command >= 50 &&
        s.stats.Glory >= 50,
      text: `You rode into Rome not as a supplicant, but as a Primus Pilus whose name was already whispered in the Palatine porticoes. Within a year, your frontier scars and steady judgement earned you a tribune’s sash in the Praetorian Guard, commanding the cohorts that watch the Emperor’s own threshold. Senators who had never held a gladius courted your nod in the colonnades, while old Praetorian centurions recognized the iron of the Danube in your stride.

Yet in the quiet hours before dawn, when marble courtyards smell of laurel oil rather than wet wool and woodsmoke, you still catch yourself listening for the groan of the frozen Ister. You never forgot the muddy ditch at Viminacium, nor the men who held the shield-wall beside you when the mist broke. Whenever a dusty dispatch arrives from the Thirteenth Vindex, you see to it personally that their pay-chest is full, their widows are pensioned, and their dead are carved in bronze—for a soldier who remembers his century rules both the camp and the city.`,
    },
    {
      id: 'iron-shepherd',
      title: 'The Iron Shepherd of the Frontier',
      when: (s) =>
        s.stats.Discipline >= 60 &&
        s.stats.Command >= 55 &&
        !s.flags.betrayed_aper,
      text: `For fifteen more winters, your name was the stone wall that held the northern border intact. Raised to Camp Prefect of Viminacium, you rebuilt the timber watchtowers in dressed limestone, kept the quartermasters’ bronze scales honest, and taught three generations of raw Umbrian and Illyrian recruits how to lock shields in river fog without flinching. Under your eye, no century ever marched on short rations or slept behind an unguarded ditch.

When the Kostobokoi chieftains rode in each spring to renew the peace, they asked not for the governor’s wax seal, but for your spoken word—knowing that the Centurion who had broken them on the frozen Ister never broke an oath once given. Old comrades stayed at your right hand until both your beards turned grey. When at last they carried you to the funeral pyre beside the Eagle shrine, six thousand iron-shod boots struck the earth in unison, and your name passed into the marching songs of the Thirteenth Vindex.`,
    },
    {
      id: 'golden-exile',
      title: 'The Golden Estate of Pannonia',
      when: (s) => s.flags.chose_peace || s.stats.Purse >= 38,
      text: `You left the frontier with your bones unbroken, a heavy chest of imperial silver, and enough hard-won wisdom to outlast three emperors and a dozen ambitious tribunes. On the sunny limestone slopes south of Sirmium, you bought eighty acres of terraced vines, a stout stone villa with a heated bath, and a flat-bottomed river-barge that carried grain to the very forts you once defended through sleet and arrow-storm.

Old comrades passing south from the Danube always found a warm hearth, salted pork, and a jug of unwatered wine waiting inside your courtyard gate. Sometimes, on winter evenings when sleet rattled the wooden shutters, you took down your dented gladius and the battered ash vine-staff from above the hearth and turned them in the firelight. You had not died beneath a golden Eagle on some nameless ridge—you had outlived the war, kept your soul intact, and bought the quiet peace that every shivering recruit only dreams of.`,
    },
    {
      id: 'tribunes-reckoning',
      title: 'The Tribune’s Reckoning',
      when: (s) =>
        (s.flags.insulted_gallus || s.flags.refused_gallus) &&
        s.stats.Favour < 25,
      text: `On the frontier, cold steel can win a ridge, yet ink in a warm tent can still unmake a soldier’s career. Though you fought through mud, frost, and pitched battle without once stepping backward, the enemies you made in headquarters never stopped writing careful dispatches to the governor’s clerks in Rome. When the final peace was signed and the laurel wreaths were handed out, your name on the promotion list was quietly crossed through in red wax.

Transferred to a dusty coastal garrison in Illyricum far from the Danube banners, you spent your remaining years training raw levies who had never seen a Sarmatian lancer. Yet the veterans of the Thirteenth Vindex never forgot who stood over them at the willow ford and the salt-marsh causeway. Years later, a small bronze plaque appeared unofficially beside the camp shrine at Viminacium—bearing your name, your century, and the simple words: He kept faith with the men.`,
    },
    {
      id: 'broken-vine-staff',
      title: 'The Broken Vine-Staff',
      when: (s) => s.stats.Discipline < 25 || s.flags.betrayed_aper,
      text: `Power bought through coin, whispered secrets, and broken trust proved brittle the moment the winter storms finally cleared. With Legate Aper’s allies muttering against you in the barracks rows and the Palatine envoy moving smoothly on to newer favourites, you found yourself commanding a legion that obeyed your voice only as long as the silver lasted in the pay-chest. Every night watch felt longer than the last, and no veteran lingered by your brazier.

When an imperial audit of old muster-rolls and granary tallies finally caught up with the headquarters tent, no scarred soldier stepped forward from the ranks to swear for your name. Stripped of your transverse horsehair crest and granted a quiet, bitter discharge without honours, you rode south alone along the rain-slicked road. Behind you, the Golden Eagle still gleamed above Viminacium—a bright symbol of an honour you had traded away one small compromise at a time.`,
    },
    {
      id: 'martyr-of-the-ford',
      title: 'The Standard’s Price',
      when: (s) => s.stats.Glory >= 65 && s.stats.Command < 55,
      text: `You never learned how to bow smoothly to a tribune or count copper coins in a quiet tent—only how to stand in the front rank where the iron flew thickest and the horns blew loudest. From the willow ford to the Field of Eagles, your scarred shield became a living legend among the raw recruits, a rallying point whenever the shield-wall began to buckle under Kostobokoi axes and Sarmatian lances.

Yet glory without cold calculation burns fast in a long war. Wounded twice in the final winter crossing and passed over by smoother, better-connected officers for the highest command, you lived out your years as an honoured evocatus, limping along the stone ramparts with a silver neck-torc gleaming on your chest. Young soldiers still pointed you out by the winter braziers as the man who had stared down a Kostobokoi king in the red snow and never taken a single backward step.`,
    },
    {
      id: 'frontier-ghost',
      title: 'Veteran of the Lost Cohort',
      when: () => true,
      text: `Twenty years on the Ister frontier leaves a man carved out of oiled leather, pale scar tissue, and stubborn, unyielding endurance. You neither conquered Rome nor fell in bitter disgrace; instead, you survived the mud, the frost, the midnight mutinies, and the long, aching silences between frontier campaigns. When your discharge papers were finally stamped in red wax, you folded your worn legionary cloak, shouldered your pack, and walked south at your own steady pace.

At roadside taverns from Singidunum to Aquileia, travelling merchants and wide-eyed young recruits still bought you sour wine to hear how the Thirteenth Vindex crossed the groaning river ice and broke King Zuras’s host. You raised your earthenware cup to the comrades who stayed behind beneath the turf mounds along the river, knowing that for a few hard, unforgettable years, you had carried the Golden Eagle high and never once let it touch the mud.`,
    },
  ],
};
