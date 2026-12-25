const effect = (text, delta = {}, set = []) => ({ text, delta, set });
const choice = (label, win, extra = {}) => ({ label, win, ...extra });

const chapters = [
  {
    title: 'The Cold Keep',
    text: (s) => `Your father's iron signet is still warm from the brazier when Steward Bramwell lays it beside the cracked wax of the **Greywatch** rent-roll. Three nights ago, the old lord's heart gave out in the solar above the gatehouse, leaving you a draughty curtain wall, a thin-bellied garrison, and a border that has not known a quiet winter in twenty years.

Outside the narrow lancet window, sleet needles the slate roofs of the bailey and turns the stable-yard to grey porridge. Down in the yard, **${s.stats.Army} men**—spearmen in boiled leather, a handful of mounted men-at-arms, and farm-boys who scarcely know one end of an ash-shaft from the other—huddle round smoking peat fires, blowing on knuckles cracked by the wind.

Bramwell taps the oak strongbox with one knotted knuckle. "**${s.stats.Treasury} gold crowns** in coin," he says, his voice dry as parchment. "Two barrels of salt beef that have seen better autumns, and a cellar of sour red wine your father laid down for his own wake. The lesser barons of the march are already whispering in the ale-houses that a new lord means a soft hand—or a short purse. Before you eat your supper, my lord, they will want to know what kind of master sits in Greywatch."

At the end of the trestle table, old Ser Corwin is cleaning his nails with a dagger-point, watching you without blinking. Beyond the hall door, the mutter of twenty waiting retainers rises and falls like a tide against stone.`,
    choices: [
      choice(
        'Open the cellar casks and host a funeral feast for the bannermen and garrison',
        effect(
          'Roast mutton, barley loaves, and sour red wine thaw the great hall until midnight. Lord Halvar and the lesser knights drink your father’s health with louder voices than they brought through the gate, slapping their daggers on the oak in rough salute. Yet Bramwell winces every time another cask is broached, knowing the strongbox has grown lighter before the first frost has even settled.',
          { Treasury: -45, Vassals: 12, Renown: 6 },
          ['hostedFeast']
        )
      ),
      choice(
        'Lock the strongbox, audit the granaries, and put the garrison on half-rations',
        effect(
          'The coin stays behind iron hasps and the salt-beef barrels are tallied to the ounce by tallow-candle. Every clerk in the keep learns your eye for numbers before dawn. Yet the hall is cold and cheerless, and the men-at-arms mutter over watered broth that the new lord counts his pennies like a southern factor.',
          { Treasury: 20, Vassals: -8, Renown: -2 }
        )
      ),
      choice(
        'Ride the outer wall at dusk with your father’s standard and inspect every watch-post',
        effect(
          'You take the wind in your teeth from the North Tower to the river-gate, naming sentries by their fathers’ names and ordering dry firewood hauled to the barbican. No gold is spent, and the veteran sergeants nod once as you pass—a quiet sign that the blood of Greywatch has not gone soft.',
          { Vassals: 8, Renown: 8 }
        ),
        {
          check: ['Vassals', 30],
          lose: effect(
            'The sentries stand sullenly in the sleet, barely saluting as your cloak snaps past. In the guardroom, someone mutters that fine speeches do not warm a cold belly.',
            { Vassals: -4, Renown: 2 }
          ),
        }
      ),
    ],
  },
  {
    title: 'The Oath-Stone',
    text: (s) => `At dawn, the bannermen gather in the inner ward around the weathered granite **Oath-Stone**, their woollen cloaks stiff with rime. Most kneel briskly enough—old Lady Maren of Willowford with her silver-headed staff, young Ser Corwin in his dinted breastplate, and the reeves of three river villages who hold their ploughlands by Greywatch’s writ.

Then **Lord Halvar of Redbrook** steps forward and keeps his knee off the flagstones. He is broad-shouldered, grey-bearded, and commands forty spears of his own along the upper river. "Your father promised my house the timber-rights along the Frostwater," Halvar says, loud enough for every groom on the steps to hear. "Confirm the grant in writing, my lord, and Redbrook’s steel is yours. Deny it, and my men have fences of their own to mend before the snow."

${s.flags.hostedFeast ? 'Last night’s wine has softened the other barons, yet their eyes are sharp as hawks on your answer.' : 'The yard is dead silent; even the crows on the keep roof seem to wait for your first command.'} If Halvar rides out unchecked, half the valley will wonder whose writ runs north of the ford.`,
    choices: [
      choice(
        'Grant Halvar the Frostwater timber-rights and clasp his wrist before the hall',
        effect(
          'Halvar’s jaw slackens in surprise before he drops to one knee and presses his brow to your signet. You lose the Crown’s share of the felling-dues, yet forty Redbrook spears stay in your ward instead of riding home, and the lesser knights murmur that the new lord knows how to keep peace in his own house.',
          { Treasury: -25, Vassals: 14, Army: 25, Renown: -3 },
          ['halvarReconciled']
        )
      ),
      choice(
        'Refuse the grant and command him to kneel by right of blood',
        effect(
          'Halvar’s face darkens to the colour of plum-skin. He drops to one knee—barely brushing the stone—then rises and marches his retainers out of the east gate before noon. The lesser lords respect your nerve, though the yard looks thinner without Redbrook’s red-and-grey pennants.',
          { Vassals: -14, Army: -20, Renown: 10 },
          ['defiedHalvar']
        ),
        {
          check: ['Renown', 30],
          lose: effect(
            'Your voice cracks in the cold air, and Halvar laughs once before turning his horse toward Redbrook. Two lesser knights slip away behind him before the gate is shut.',
            { Vassals: -20, Army: -25, Renown: -6 },
            ['defiedHalvar']
          ),
        }
      ),
      choice(
        'Offer Halvar a shared toll on the Frostwater bridge instead of the timber',
        effect(
          'It is a trader’s bargain, not a warrior’s, and Halvar grunts as he weighs the silver against the oak. In the end he kneels, satisfied that Redbrook will not go hungry, while your own coffers keep the forest.',
          { Treasury: -10, Vassals: 8, Renown: 3 },
          ['halvarReconciled']
        )
      ),
    ],
  },
  {
    title: 'The Betrothal Writs',
    text: () => `Before the week is out, two sealed letters arrive on the same afternoon by different riders, their horses steaming in the frosty yard.

The first bears the white-hart wax of **Highwater**, from the King’s own chancellor: **Lady Clarisse**, the monarch’s second cousin, seeks a husband on the northern border. She brings a chest of southern gold and a seat at the King’s ear—yet the border lords whisper that a Highwater bride will turn Greywatch into a tax-farm for the court, with southern bailiffs counting every sheep in the valley.

The second carries the notched iron seal of **Stoneford**: **Lady Ingrid**, sister to three marcher knights whose towers guard the western ridge. Her dowry is modest, mostly hill-horses and winter oats, but her kin know every ford, beacon-hill, and sheep-track between the river and the pines. Bramwell lays both parchments side by side and waits for your seal.`,
    choices: [
      choice(
        'Accept the Highwater match and betroth yourself to Lady Clarisse',
        effect(
          'Clarisse’s factor arrives three days later with mule-packs of stamped crowns and velvet-wrapped letters of credit. Your strongbox groans with southern gold. In the ale-houses of Greywatch, however, old sergeants spit into the hearth and wonder how soon court clerks will measure their porridge.',
          { Treasury: 120, Vassals: -12, Renown: 10 },
          ['betrothedCrown']
        )
      ),
      choice(
        'Ride to Stoneford and pledge your hand to Lady Ingrid',
        effect(
          'The marcher lords roar approval when the betrothal cup is passed in Stoneford’s smoky hall. Ingrid’s brothers bring thirty tough hill-horsemen to your muster, laughing over horns of ale, though the dowry chest holds more iron and oats than gold.',
          { Treasury: 30, Vassals: 16, Army: 30, Renown: 6 },
          ['betrothedMarch']
        ),
        {
          check: ['Vassals', 35],
          lose: effect(
            'Stoneford’s brothers receive you coolly, citing your recent quarrels with the valley lords. They agree to the match for the sake of the ridge, yet send only half the horsemen you hoped for.',
            { Treasury: 15, Vassals: 8, Army: 15, Renown: 2 },
            ['betrothedMarch']
          ),
        }
      ),
      choice(
        'Decline both writs for now and keep your hand free for the campaign',
        effect(
          'You send polite excuses south and west under your father’s iron signet. Both houses cool toward Greywatch, yet no faction owns your hearth, and you owe neither courtier nor cousin a seat at your council table.',
          { Vassals: -4, Renown: 4 },
          ['unwed']
        )
      ),
    ],
  },
  {
    title: 'The Hearth-Tax',
    text: (s) => `Winter does not wait for politics. By the third week of your rule, the roof of the granary leaks onto the barley sacks, the smithy needs charcoal for spear-heads, and **${s.stats.Army} men** eat through salt pork faster than Bramwell can tally it.

With **${s.stats.Treasury} crowns** in the strongbox, the steward spreads three parchment assessments across the council table, weighting the corners with iron arrowheads. "We can levy a special hearth-tax on the market towns and baronies," he says carefully, "or raise a salt-road toll on merchants bound for the coast, or else melt down your father’s silver plate and pay out of your own house."

Outside, a blacksmith’s hammer rings steadily against cold iron—a reminder that every day without coin is a day without bows or horseshoe nails.`,
    choices: [
      choice(
        'Levy the hearth-tax across every manor and market in the march',
        effect(
          'The tax-collectors ride out with armed escorts and return with heavy leather bags of silver and copper. Yet the burghers shut their shutters as you pass, and two baronets send sharp letters reminding you that your father never taxed a winter.',
          { Treasury: 110, Vassals: -16, Renown: -5 }
        )
      ),
      choice(
        'Set a modest toll on the salt-road caravans and spare the baronies',
        effect(
          'Carters grumble at the turnpike and pay their groats with sour faces, yet the silver trickles in steadily without burning the goodwill of your bannermen. It will not make you rich, but it keeps the smithy fires lit.',
          { Treasury: 55, Vassals: -4, Renown: 2 }
        ),
        {
          check: ['Treasury', 180],
          lose: effect(
            'With the strongbox already thin, you cannot afford enough toll-guards to watch the back tracks; half the salt-wagons slip round the turnpike in the dark.',
            { Treasury: 25, Vassals: -6 }
          ),
        }
      ),
      choice(
        'Melt down your father’s silver plate and spare the marchers any new tax',
        effect(
          'When word spreads that the new lord drinks from pewter so the villages may keep their seed-coin, even grim-faced reeves bare their heads on the road. Your chest barely grows, yet loyalty deepens like frost in stone.',
          { Treasury: 15, Vassals: 14, Renown: 8 }
        )
      ),
    ],
  },
  {
    title: 'The King’s Rider',
    text: (s) => `A royal herald in a mud-spattered scarlet tabard rides through the gatehouse before noon, his horse lathered white from the southern steep. He does not dismount until Bramwell brings him a cup of warm ale and a dry cloak.

"By command of **King Aldred**," the herald proclaims, unrolling a vellum writ heavy with the great seal. "The northern clans have burned three river-mills beyond the Thorn-Pass. Every marcher lord is summoned to muster at the Red Ford by the new moon—or else send **scutage in gold** to hire southern crossbows in his stead."

${s.flags.betrothedCrown ? 'The herald adds in a lower voice that Lady Clarisse’s kin expect Greywatch to set an example of obedience before the privy council.' : 'Every captain in the ward watches to see whether you bow to Highwater at the first crack of the whip.'} You glance at Bramwell, who fingers the key to the strongbox.`,
    choices: [
      choice(
        'Swear to answer the summons in person and march your banners to the Red Ford',
        effect(
          'You seal the reply in red wax and send the herald back with a fresh horse. Your vassals brace for a winter march—some eager for plunder, others cursing the cold—while your name rises in the southern chanceries.',
          { Vassals: -4, Renown: 12 },
          ['answeredSummons']
        )
      ),
      choice(
        'Pay full scutage in gold and keep your men behind Greywatch’s walls',
        effect(
          'The herald weighs the coin-bags twice before stowing them in his saddle-pack. Your garrison stays warm and whole behind thick stone, yet the King’s clerks will remember that Greywatch bought its way out of the vanguard.',
          { Treasury: -110, Vassals: 6, Renown: -10 }
        ),
        {
          check: ['Treasury', 220],
          lose: effect(
            'When Bramwell opens the chest, there is not enough gold to satisfy the royal clerk’s full demand. The herald rides away empty-handed and furious, promising Highwater will hear of your empty coffers.',
            { Vassals: -8, Renown: -16 }
          ),
        }
      ),
      choice(
        'Send half your mounted scouts to the Red Ford and plead border raids for the rest',
        effect(
          'It is a cautious half-measure. The King’s marshal accepts the twenty riders with a sour look, while your own wall keeps most of its spears. Neither crown nor march is wholly pleased, yet neither breaks with you.',
          { Army: -15, Renown: 2 }
        )
      ),
    ],
  },
  {
    title: 'The Muster at Ashfield',
    text: (s) => `Three days later, the horn blows from the **Ashfield** mound, two leagues north of Greywatch. Mist hangs knee-deep over the stubble, and the banners snap like wet canvas in the wind.

${s.flags.halvarReconciled ? 'First through the mist rides **Lord Halvar of Redbrook** with forty spearmen and two supply carts, raising his axe in salute.' : 'Redbrook’s place on the right flank stands conspicuously empty; word says **Lord Halvar** is nursing a convenient fever behind his palisade.'}
${s.flags.betrothedMarch ? 'Behind you, **Ingrid’s brothers** from Stoneford bring thirty hardy hill-horsemen, laughing through their frostbitten beards.' : 'The western ridge sends only a token dozen bowmen, wrapped in ragged cloaks.'}

You count **${s.stats.Army} men** in the lines. Old Ser Corwin rides up beside you, squinting at the grey sky. "The men are cold, my lord, and half the levies brought wooden clubs instead of ash-spears. How do we shape this muster before the frost locks?"`,
    choices: [
      choice(
        'Distribute iron helmets and steel-tipped spears from the Greywatch armoury',
        effect(
          'The armoury stands nearly bare by dusk, and Bramwell’s ink runs dry tallying the cost, yet the murmur in the ranks turns to quiet pride. A man with a good helm stands twice as long in a shield-wall.',
          { Treasury: -55, Vassals: 8, Army: 25, Renown: 6 }
        )
      ),
      choice(
        'Promise double plunder-shares to every bannerman who brings ten more able men',
        effect(
          'Within two days, grooms, poachers, and younger sons tramp into camp with rusty bills and hunting bows. Your numbers swell, though the older knights warn that hungry men expect to be fed.',
          { Vassals: -5, Army: 45, Renown: -2 }
        ),
        {
          check: ['Vassals', 40],
          lose: effect(
            'The barons distrust your promises and send only a trickle of boys and old men to fill the ranks.',
            { Army: 15, Renown: -4 }
          ),
        }
      ),
      choice(
        'Drill the lines ruthlessly from dawn to dusk without spending a copper',
        effect(
          'By the third evening, backs ache and tempers fray, yet the peasant levies learn to lock shields without tangling their own spears. No gold leaves your purse, and the sergeants respect a lord who stands in the mud beside them.',
          { Vassals: 4, Renown: 8 }
        )
      ),
    ],
  },
  {
    title: 'The Mercenary Road',
    text: (s) => `On the road back from Ashfield, outriders bring a captain of free-lances under a flag of truce: **Vasco of the Tarn**, a scarred southerner leading **sixty crossbowmen** in weathered brigandines, their mule-train laden with windlass bolts.

"We’ve no taste for the King’s clerks," Vasco says, leaning on his saddle-pommel with easy insolence, "but winter is coming and your border smells of war. Seventy-five crowns down, and our bolts fly for Greywatch until the spring thaw."

Bramwell mutters beside your stirrup that **${s.stats.Treasury} crowns** will not stretch forever, while **${s.stats.Army} men** may yet look thin if the northern clans cross the pass in force. Vasco waits, whistling a southern tavern tune between his teeth.`,
    choices: [
      choice(
        'Hire Vasco’s sixty crossbowmen and billet them in the outer bailey',
        effect(
          'Gold changes hands on a drumhead. The southerners are loud, cynical, and expensive, yet when their steel prods click back on the parapet, even the gloomiest sentry sleeps easier.',
          { Treasury: -75, Vassals: -6, Army: 60, Renown: 4 },
          ['hiredMercs']
        ),
        {
          check: ['Treasury', 75],
          lose: effect(
            'Vasco counts your thin purse, laughs without malice, and wheels his company south toward richer paymasters.',
            { Renown: -5 }
          ),
        }
      ),
      choice(
        'Turn Vasco away and use half the sum to raise local yeoman bowmen instead',
        effect(
          'The barons prefer their own tenants to foreign sellswords. Fewer bowmen answer the call than Vasco offered, yet they know every ditch in the valley and will not desert when the snow flies.',
          { Treasury: -35, Vassals: 10, Army: 30 }
        )
      ),
      choice(
        'Refuse the hirelings and keep your gold for the coming winter',
        effect(
          'Vasco tips his kettle-hat and rides south. Your strongbox keeps its weight, though the curtain wall feels long when you ride past the empty merlons at dusk.',
          { Vassals: 3, Renown: -2 }
        )
      ),
    ],
  },
  {
    title: 'Smoke on the Thorn-Pass',
    text: (s) => `Two nights later, the beacon on **Thorn-Pass** flares orange against the low clouds. Before dawn, breathless shepherds stumble into the bailey: three hundred northern raiders have slipped through the pine-gorge, driving cattle and firing outlying steadings.

You muster **${s.stats.Army} men** in the freezing dark. ${s.flags.halvarReconciled ? 'Lord Halvar’s Redbrook spears are already saddled at the gate, eager to earn their timber.' : 'Without Halvar’s riders, your flank is light.'} ${s.flags.hiredMercs ? 'Vasco’s crossbowmen check their bowstrings in silence.' : 'Your bowmen blow on stiff fingers.'}

Ser Corwin points toward the gorge with his gauntlet. "We can catch them strung out at the **Willow Ford** before noon—or hold the stone bridge here and let them break against us."`,
    choices: [
      choice(
        'Force-march through the dark and ambush the raiders at Willow Ford',
        effect(
          'Your vanguard strikes out of the alder-thickets just as the raiders’ pack-horses founder in the icy shallows. Caught between steel and water, the clansmen scatter, leaving cattle, furs, and their chieftain’s silver torque in the mud.',
          { Treasury: 65, Vassals: 12, Army: -20, Renown: 14 },
          ['wonFord']
        ),
        {
          check: ['Army', 190],
          lose: effect(
            'The raiders spot your scouts on the ridge and turn at bay in the narrow ford. You drive them back across the stones, yet the victory costs dear in blood and broken shields.',
            { Treasury: 25, Vassals: 4, Army: -45, Renown: 6 },
            ['wonFord']
          ),
        }
      ),
      choice(
        'Hold the stone bridge at Greywatch and shield the valley villages behind the wall',
        effect(
          'The raiders burn two outlying barns, then wheel away when they see your banners thick along the parapet and bridge-tower. Few men are lost, though the shepherds weep for their lost herds.',
          { Vassals: -6, Army: -8, Renown: 2 }
        )
      ),
      choice(
        'Send mounted scouts to harass their flanks and cut off their baggage train',
        effect(
          'By dusk your riders return with twenty captured pack-mules and minimal casualties. It is no ballad-worthy triumph, yet the raiders hurry back into the pass empty-handed.',
          { Treasury: 40, Vassals: 6, Army: -12, Renown: 8 }
        )
      ),
    ],
  },
  {
    title: 'The Spoils of the Ford',
    text: (s) => `In the grey light after the raid, the bailey fills with lowing cattle, captured ironware, and a bound northern chieftain—**Torvald Red-Hand**—kneeling in the slush with a split lip and unbroken eyes.

"A clan-chief’s kin will pay forty crowns in silver for his bones," Bramwell whispers, already reaching for ink. Meanwhile, the bannermen crowd the stone steps, eyeing the recovered herds and stacked shields.

${s.flags.wonFord ? 'Having beaten the raiders at Willow Ford, every man in the yard expects his share of the glory and the silver.' : 'The garrison is restless after watching smoke rise from the valley, and wants proof that service pays.'}`,
    choices: [
      choice(
        'Divide the cattle and captured iron generously among your vassals and men',
        effect(
          'Cheers rattle the shutters of the great hall as beef and iron spears pass to every company. Your own strongbox sees scarcely a copper, yet the bannermen swear aloud that Greywatch remembers those who bleed for it.',
          { Treasury: 10, Vassals: 16, Renown: 8 },
          ['sharedPlunder']
        )
      ),
      choice(
        'Claim the lion’s share for the Greywatch war-chest and ransom Torvald to his clan',
        effect(
          'Forty silver-weight crowns clink into your chest when Torvald’s kinsmen meet your riders under truce. The vassals grumble into their beards that the lord eats the meat and leaves them the bones.',
          { Treasury: 95, Vassals: -14, Renown: 2 },
          ['sparedRaider']
        )
      ),
      choice(
        'Spare Torvald without ransom in exchange for a winter truce along the western ridge',
        effect(
          'Torvald stares at you in disbelief before cutting his own palm on your dagger and swearing by the frost-stone to leave Greywatch’s herds untouched until spring. Some barons call it weakness; older heads nod at a clever peace.',
          { Vassals: -4, Renown: 10 },
          ['sparedRaider']
        ),
        {
          check: ['Vassals', 45],
          lose: effect(
            'Your barons roar in anger at freeing a raider unpunished. Torvald rides off laughing, and two knights ride home in disgust.',
            { Vassals: -16, Renown: -6 },
            ['sparedRaider']
          ),
        }
      ),
    ],
  },
  {
    title: 'The First Snow',
    text: (s) => `November arrives not with rain, but with three days of blinding white silence that seals the high passes—and traps Greywatch between the mountains and the southern road.

Then, out of the blizzard, a frostbitten scout tumbles off his horse at the barbican. **Warlord Krag**, uncle to half the northern septs, has brought **four hundred warriors** and timber sledges down the frozen river-bed, aiming to take Greywatch before King Aldred’s columns can clear the drifts.

You stand on the battlements beside **${s.stats.Army} men**, with **${s.stats.Treasury} crowns** left in the vault. Every roof is white; every ditch is iron-hard. Below in the bailey, women and boys haul buckets of sand and pitch to the gatehouse.`,
    choices: [
      choice(
        'Bring every neighbouring village inside the walls and burn the outer hayricks',
        effect(
          'The sky glows dull red all night as the outer barns burn so Krag finds neither shelter nor fodder. Inside the bailey, three hundred villagers crowd the stables, blessing your name even as they shiver.',
          { Treasury: -30, Vassals: 10, Renown: 6 }
        )
      ),
      choice(
        'Send riders south to beg the King’s nearest garrison for winter relief',
        effect(
          'Two bold couriers spur into the snowdrifts before the pass closes entirely. Whether they reach Highwater alive is in God’s hands, yet the garrison takes heart knowing word has gone out.',
          { Treasury: -20, Renown: 6 }
        ),
        {
          check: ['Renown', 45],
          lose: effect(
            'Few volunteers step forward for a ride through blizzard-choked gorges; your messengers turn back half-frozen before nightfall.',
            { Treasury: -15, Renown: -4 }
          ),
        }
      ),
      choice(
        'Spend gold freely on pitch, bowstrings, and iron caltrops for the ditch',
        effect(
          'The smiths work double shifts until sparks light the snow. Every merlon bristles with arrows and cauldrons, though Bramwell’s ledger grows thin as ice.',
          { Treasury: -60, Army: 15, Renown: 5 }
        )
      ),
    ],
  },
  {
    title: 'The Siege of Greywatch',
    text: (s) => `On the fourth morning, the horns blow—deep, hollow blasts of ox-horn that rattle the shutters. **Krag’s host** rings the hill in black wool and wolf-pelts, dragging mantlets and scaling-ladders over the frozen ditch.

For six days, arrows hiss through the sleet and axes thunder against the east postern. ${s.flags.hiredMercs ? 'Vasco’s crossbowmen hold the gatehouse roof with cold, mechanical precision.' : 'Your yeoman archers bleed through frozen mittens, yet never leave the wall.'}

By the seventh dusk, Krag’s men have breached the outer palisade and are massing ladders beneath the **North Tower**. Your **${s.stats.Army} defenders** are hollow-eyed. Ser Corwin’s helm is dented half-shut. "One night more like this, my lord," he rasps, "and they’ll be in the bailey."`,
    choices: [
      choice(
        'Lead a dawn sally from the river-postern to smash Krag’s siege-ladders',
        effect(
          'At first grey light, you burst out of the fog with every mounted man and fresh spear. Caught half-asleep beside their cooking fires, Krag’s vanguard breaks in panic. You burn three mantlets and regain the gate before the horn recalls you.',
          { Vassals: 14, Army: -35, Renown: 18 },
          ['brokeSiege']
        ),
        {
          check: ['Army', 175],
          lose: effect(
            'Your sally runs straight into Krag’s waiting shield-wall in the snow. You hack your way back through the postern with bleeding flanks and half your horses gone.',
            { Vassals: -8, Army: -65, Renown: -4 }
          ),
        }
      ),
      choice(
        'Hold the inner curtain wall with boiling pitch, stones, and disciplined volleys',
        effect(
          'You refuse the gamble of the open field. When Krag’s ladders rise at midnight, cauldrons of pitch turn the snow to black mud and crossbow bolts pin the climbers to the rungs. By dawn, the enemy pulls back beyond bowshot.',
          { Treasury: -30, Vassals: 8, Army: -25, Renown: 10 },
          ['brokeSiege']
        )
      ),
      choice(
        'Meet Krag’s envoys under truce and offer gold and safe passage to lift the siege',
        effect(
          'Krag’s men are freezing too, and the sight of eighty-five stamped crowns on a silver platter cools his rage. The clansmen pack their sledges and march north before the snow deepens—leaving your walls whole, though your knights look at the ground when you pass.',
          { Treasury: -85, Vassals: -14, Renown: -12 }
        ),
        {
          check: ['Treasury', 85],
          lose: effect(
            'Your chest is too light to buy off a warlord. Krag’s envoys spit in the snow and storm the outer wall at dusk, costing you dear before they are beaten back.',
            { Treasury: -30, Vassals: -18, Army: -55, Renown: -14 }
          ),
        }
      ),
    ],
  },
  {
    title: 'The Relief Column',
    text: (s) => `Two weeks after the assault, the wind shifts south and a thaw begins to drip from the eaves. At noon, trumpets sound down the valley road—not ox-horns, but brass.

**Duke Reynard’s royal column** rides up the slushy causeway under the white-hart banner, three hundred lances bright even in the mist. Yet Reynard does not bring only praise; behind his knights ride two clerks of the King’s Exchequer with iron-bound trunks.

${s.flags.brokeSiege ? 'The sight of charred siege-ladders and clean parapets makes even the proud southern duke raise an eyebrow in respect.' : 'Reynard’s officers eye the scarred palisade and thin ranks with cool, calculating amusement.'}

"The King thanks you for holding the gate," Reynard says, dismounting in your yard. "Now he asks for three months’ arrears on the march-wardens’ fee—or else thirty of your best horses for the spring campaign."`,
    choices: [
      choice(
        'Pay the Exchequer’s arrears in gold and entertain Duke Reynard in the hall',
        effect(
          'The clerks count every crown twice before sealing your receipt. Reynard departs praising your loyalty to Highwater, though Bramwell stares at the nearly empty chest.',
          { Treasury: -70, Vassals: -4, Renown: 10 }
        ),
        {
          check: ['Treasury', 70],
          lose: effect(
            'There is not enough coin to satisfy the clerks. Reynard requisitions your best grain-wagons by royal warrant, leaving the garrison furious.',
            { Treasury: -30, Vassals: -12, Renown: -8 }
          ),
        }
      ),
      choice(
        'Refuse the fee on the grounds of winter siege-service and rally your barons behind you',
        effect(
          'Stoneford, Willowford, and twenty lesser knights close ranks behind your shoulder in the muddy yard. Reynard’s hand drops to his hilt, thinks better of it before your waiting spears, and rides south muttering that Highwater will hear of this.',
          { Vassals: 16, Renown: 6 },
          ['defiedCourt']
        ),
        {
          check: ['Vassals', 50],
          lose: effect(
            'Half your barons keep their eyes on their boots when Reynard glares around the yard. Alone, you are forced to hand over twenty horses to avoid a royal writ of treason.',
            { Vassals: -12, Army: -20, Renown: -10 },
            ['defiedCourt']
          ),
        }
      ),
      choice(
        'Give Reynard thirty cavalry mounts and ask him to speak for Greywatch at court',
        effect(
          'The duke’s squires lead away thirty of your finest horses, yet Reynard clasps your forearm warmly and promises the King shall know how Greywatch bled in the snow.',
          { Army: -30, Vassals: -2, Renown: 12 }
        )
      ),
    ],
  },
  {
    title: 'The Summons to Highwater',
    text: (s) => `By early spring, the mud on the King’s Road is firm enough for hooves, and a second royal messenger arrives—not with a plea for aid, but a **royal summons to Highwater** to answer before the privy council for the winter campaign, the border taxes, and the future of Greywatch.

${s.flags.defiedCourt ? 'Duke Reynard’s angry letters have clearly reached the throne; rumour says the chancellor wants your lordship trimmed or divided.' : 'Word from the capital is mixed: some praise your defence of the north, while others envy your hold on the pass.'}

You have **${s.stats.Army} men** on the roll, **${s.stats.Vassals}** standing with your bannermen, and **${s.stats.Treasury} crowns** in the chest. How do you ride south?`,
    choices: [
      choice(
        'Ride to Highwater at the head of a hundred armoured lances in full heraldry',
        effect(
          'The cost of fodder, polished mail, and new banners bites deep into your chest, yet when your column clatters through Highwater’s Lion Gate, merchants climb onto barrels to stare. No clerk mistakes you for a beggar.',
          { Treasury: -55, Vassals: 8, Renown: 14 },
          ['rodeInForce']
        ),
        {
          check: ['Army', 140],
          lose: effect(
            'You muster barely sixty riders in mismatched mail; the capital’s gate-guards smirk as your thin column trots down the avenue.',
            { Treasury: -35, Renown: -6 }
          ),
        }
      ),
      choice(
        'Ride light with a dozen trusted knights and Bramwell’s ledgers of winter service',
        effect(
          'You travel fast and cheaply, arriving at court mud-spattered in wool and steel while southern lords wear velvet. Some sneer at your plain cloak, yet the old marshal of the realm nods at a captain who did not waste his men on parade.',
          { Treasury: -15, Renown: 4 }
        )
      ),
      choice(
        'Send Ser Corwin as your proxy and keep every spear in Greywatch',
        effect(
          'You stay behind the northern walls where your word is law. In Highwater, your empty chair at the council table is noted in cold ink; at home, your vassals cheer a lord who will not kneel in a southern hall.',
          { Vassals: 10, Renown: -12 },
          ['stayedNorth']
        )
      ),
    ],
  },
  {
    title: 'The King’s Judgement',
    text: (s) => `In the vaulted **Hall of Stags** at Highwater, **King Aldred** sits beneath the antlers of the realm, flanked by the chancellor, Duke Reynard, and the great seals of the kingdom.

${s.flags.stayedNorth ? 'Ser Corwin stands alone before the dais to read your excuses while courtiers murmur behind gloved hands.' : 'You stand on the flagstones yourself, boots still stained with northern clay.'}

The chancellor reads the roll of charges and merits aloud: ${s.flags.answeredSummons ? 'that Greywatch answered the winter summons;' : 'that Greywatch held back from the Red Ford;'} ${s.flags.brokeSiege ? 'that the keep broke Krag’s siege in the snow;' : 'that the border suffered under raiding;'} ${s.flags.betrothedCrown ? 'and that Lady Clarisse’s house stands beside you.' : s.flags.betrothedMarch ? 'and that the Stoneford marchers are bound to your house by blood.' : 'and that no southern house speaks for you.'}

King Aldred leans forward. "Speak once, Lord of Greywatch. What do you ask of the Crown?"`,
    choices: [
      choice(
        'Ask for the royal charter of Warden of the North and pledge your sword to the Crown',
        effect(
          'Your voice carries clearly to the high gallery. The old knights along the wall strike their scabbards once in approval; even the chancellor lowers his quill.',
          { Vassals: 4, Renown: 14 },
          ['soughtCharter']
        ),
        {
          check: ['Renown', 55],
          lose: effect(
            'The King’s brow furrows as Reynard whispers in his ear. "A warden must command more than a cold hill," Aldred says coolly, leaving your petition unsigned.',
            { Vassals: -6, Renown: -12 }
          ),
        }
      ),
      choice(
        'Demand confirmation of Greywatch’s ancient liberties—tax-free and self-governed',
        effect(
          'A hush falls over the Hall of Stags. The chancellor objects at once, yet the King—eyeing the northern border and the strength of your bannermen—signs the parchment rather than risk a marcher revolt.',
          { Treasury: 40, Vassals: 14, Renown: 8 },
          ['wonLiberties']
        ),
        {
          check: ['Vassals', 60],
          lose: effect(
            'Without unified bannermen behind you, the demand sounds hollow. The chancellor tears the draft in half and doubles your spring tax.',
            { Treasury: -50, Vassals: -12, Renown: -8 }
          ),
        }
      ),
      choice(
        'Offer a modest tribute of silver and ask only to be left to guard the pass in peace',
        effect(
          'The court prefers quiet vassals to loud heroes. The clerks accept your silver, confirm your father’s old boundaries, and turn to the next petition before the wax is cold.',
          { Treasury: -45, Vassals: 4, Renown: -2 }
        )
      ),
    ],
  },
  {
    title: 'The March of Kings',
    text: (s) => `Spring wind sweeps down from the Thorn-Pass as you return to **Greywatch**—or what remains of it. The snow has melted into roaring brown rivers; the willow buds are breaking green along the ford.

In the great hall, Steward Bramwell opens the ironbound rent-roll one last time. Beside it lie your father’s iron signet, **${s.stats.Treasury} gold crowns**, **${s.stats.Army} men** on the muster, and the measure of your name—**${s.stats.Renown} renown** across the realm, **${s.stats.Vassals} standing** with the marcher lords.

Beyond the gatehouse, horns blow in the valley—not for war today, but for the spring riding of the bounds. Every bannerman, reeve, and sergeant waits to see what the rule of Greywatch has become.`,
    choices: [
      choice(
        'Raise the banners of Greywatch over the great tower and ride out to inspect the march',
        effect(
          'The great iron gate swings wide, and your horse’s hooves strike sparks on the cobbles as the whole valley turns to watch your standard climb into the clear spring sky.',
          { Renown: 4 }
        ),
        {
          check: ['Renown', 45],
          lose: effect(
            'The gate groans open, and only a handful of riders fall in behind your banner along the muddy road.',
            { Renown: -2 }
          ),
        }
      ),
      choice(
        'Summon the bannermen to the Oath-Stone one final time to seal the peace of the valley',
        effect(
          'Around the granite stone where your rule began, hands clasp steel and oaths are renewed—not out of fear, but out of what you weathered together.',
          { Vassals: 4 }
        )
      ),
    ],
  },
];

const endings = [
  {
    title: 'Warden of the True March',
    when: (s) =>
      s.stats.Renown >= 60 &&
      s.stats.Vassals >= 45 &&
      s.stats.Army >= 150 &&
      !s.flags.stayedNorth &&
      (s.flags.soughtCharter || s.flags.answeredSummons || s.flags.betrothedCrown),
    text: (s) => `When the spring thaw clears the Thorn-Pass, the King’s own scarlet wax hangs from the oak beam of Greywatch’s great hall: **Warden of the True March**.

You held the cold wall through the blizzard, answered Highwater without breaking your own bannermen, and turned a bankrupt border tower into the shield of the realm. Steward Bramwell balances **${s.stats.Treasury} gold crowns** in the vault, **${s.stats.Army} seasoned men** stand on the muster roll, and your name carries **${s.stats.Renown} renown** from the northern pines to the Hall of Stags.

On clear mornings, riders from Redbrook, Stoneford, and Willowford come up the causeway not to bargain, but to serve.`,
  },
  {
    title: 'A Power in Your Own Right',
    when: (s) =>
      s.stats.Vassals >= 55 &&
      s.stats.Army >= 180 &&
      s.stats.Treasury >= 120,
    text: (s) => `Highwater may keep its velvet cushions and its clerks; north of the Red Ford, **Greywatch** answers to no man’s whim.

With **${s.stats.Vassals} standing** among the marcher lords, **${s.stats.Army} spears and lances** at your call, and **${s.stats.Treasury} crowns** in your own vault, the northern valley has become a principality in all but name. When royal heralds ride up the causeway now, they ask rather than command.

Around the Oath-Stone in the inner ward, your father’s iron signet no longer marks a frontier outpost—it marks the seat of a house that kings must court.`,
  },
  {
    title: 'A Broken Lordship',
    when: (s) => s.stats.Army >= 80 && (s.stats.Vassals < 45 || s.stats.Treasury < 100),
    text: (s) => `The stones of Greywatch still stand above the river, yet the lordship within them is hollow as a winter barn.

With only **${s.stats.Treasury} crowns** in the strongbox and **${s.stats.Vassals} standing** among your bannermen, half the outlying towers no longer answer your horn. Lord Halvar’s gates stay barred, the royal tax-gatherers ride your roads as if they owned them, and **${s.stats.Army} weary men** guard a wall that stretches further than your purse can pay.

You keep your title and your roof—but every spring brings another creditor, and every autumn another rumour of revolt.`,
  },
  {
    title: 'Ashes in the Frost',
    when: () => true,
    text: (s) => `By the time the snow melts off the Thorn-Pass, there is no lord left in Greywatch worth the name.

Between empty coffers (**${s.stats.Treasury} crowns**), shattered ranks (**${s.stats.Army} stragglers**), and bannermen who rode home rather than bleed for a failing house, the great gate stands unguarded. Whether carried off by northern steel, royal confiscation, or quiet desertion in the dark, your father’s march has dissolved into the mud.

Steward Bramwell locks the last rent-roll in a saddlebag and rides south alone, leaving the wind to whistle through the cold keep.`,
  },
];

const march = {
  id: 'march',
  title: 'The March of Kings',
  initial: {
    Treasury: 220,
    Vassals: 35,
    Army: 180,
    Renown: 25,
  },
  statBounds: {
    Treasury: [0, 3000],
    Vassals: [0, 100],
    Army: [0, 1500],
    Renown: [0, 100],
  },
  chapters,
  endings,
};

export default march;
