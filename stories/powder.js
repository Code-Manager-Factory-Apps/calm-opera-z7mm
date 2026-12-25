const effect = (text, delta, set = []) => ({ text, delta, set });
const choice = (label, win, lose, stat, min, when) => ({
  label,
  ...(when ? { when } : {}),
  check: [stat, min],
  win,
  lose,
});

const chapters = [
  {
    title: 'The new commission',
    text: (s) => `The commission arrives on a wet morning, folded twice and sealed with the **imperial sun**. The clerk who hands it over does not congratulate you. He has six more names to copy before noon, and the ink freezes at the edges of his nib. You are twenty-seven, a captain by signature, and the owner of a coat whose cuffs have been mended with thread of the wrong blue. Outside the provincial arsenal, wagons stand axle-deep in thawing mud. A neighbouring kingdom has crossed the western marches. Everyone in the yard has heard the news; nobody agrees what it means.

Your new company is the Third Foot, a regiment with a proud roll and a thin pantry. Its veterans have seen two campaigns and have been paid for one. The younger soldiers look at your epaulettes, then at your boots, and make their private arithmetic. Major Venn, the regimental commander, gives you the morning to inspect the men and the evening to explain why you deserve them. He is not cruel. He is old enough to have watched good intentions spend lives as quickly as bad orders.

At drill, the line buckles whenever the wind pushes smoke from the practice pans across the yard. A corporal named Hales corrects the fault before you can speak. Near the powder shed, a narrow book lies open on a barrel. Names, advances, meal charges, boot leather: the company owes money to its own quartermaster. At the gate, a girl waits with a parcel wrapped in a flour sack. She says her brother is in the ranks and will not come out to see her. The sergeant tells her to go home. No one asks whether she has eaten.

You have one morning to make yourself understood. A captain can demand obedience by rank; a captain can earn it by work; and a captain can spend it before the first shot. The line waits. Venn watches from the steps, hands behind his back. You notice how many muskets have been polished and how few have been repaired. You notice the ledger's red column. You notice the girl still standing in the rain. When the drum calls the company to order, your first command is already a choice about what kind of debt you mean to leave behind.`,
    choices: [
      choice("Take the drill yourself and make the line repeat every movement until it holds.",
        effect("You remove your gloves, demonstrate the loading sequence, then make the company do it again. The veterans correct the young ones without being asked. By noon the line is steady, though your voice is raw and the men know exactly where you stumbled on the first attempt.", { Command: 7, Tactics: 4, Health: -3, Reputation: 2 }, ['drill']),
        effect("You call the exercise too soon. The company moves, but the second rank loses its spacing and a musket pan spits sparks into a sleeve. No one is badly burned. The men see that you will not ask them to do what you cannot do, but they also see the gap between your confidence and your practice.", { Command: -3, Health: -2, Reputation: -4 }, ['drill']), 'Command', 25),
      choice("Open the company ledger in front of the men and demand a proper accounting.",
        effect("The quartermaster produces receipts, then produces excuses. You separate legitimate advances from charges nobody can explain and promise to carry the disputed balance to Venn. The company has not been made rich, but its soldiers have seen an officer put his name beside theirs in a book that usually records only what they owe.", { Loyalty: 7, Reputation: 3, Command: 2 }, ['ledger', 'stoodForMen']),
        effect("You find an error, but your questions turn into an accusation before the evidence is ready. The quartermaster closes the book and calls the balance a matter for the colonel. The soldiers hear that you noticed their burden; they also hear the clerkly patience with which you let the answer end the matter.", { Loyalty: -3, Reputation: -2, Command: -2 }, ['ledger']), 'Tactics', 29),
      choice("Let the girl pass the gate and see her brother before the column leaves.",
        effect("You give the pair a quarter hour beside the rain barrel and post a sentry to keep the yard clear. The brother returns to his place with a heel of bread in his pocket and his shoulders less tightly set. The gate sergeant expects a reprimand. Instead, you ask him to make sure the parcel reaches the right man.", { Loyalty: 6, Reputation: 2, Valour: 2 }, ['openGate', 'kindness']),
        effect("You keep the gate closed. The girl leaves the parcel with the sentry and goes back into the rain without looking up. The company obeys the posted rule, and the yard stays orderly. At evening roll, the brother is present and silent; your first day has cost no time, but the men have learned which need you consider inconvenient.", { Command: 2, Loyalty: -6, Reputation: -2 }, ['closedGate']), 'Command', 30),
      {
        label: 'Ask Venn for a map exercise before the company marches.',
        check: ['Tactics', 30],
        win: effect("Venn spreads a campaign map on the mess table and watches you read the ground rather than the printed road. You identify two folds where a column could disappear from view and a bridge too weak for the ammunition wagons. He says nothing kind. He does move your company to the forward screen.", { Tactics: 6, Command: 2, Reputation: 2 }, ['mapLesson']),
        lose: effect("You mark the obvious road and miss the low crossing hidden in the contour lines. Venn corrects you with the bluntness of a man who knows that ignorance is survivable only before the guns open. He gives the lesson to you, not the company, but several soldiers notice the map returned to the table upside down.", { Tactics: -2, Reputation: -3, Health: 1 }, ['mapLesson']),
      },
    ],
  },
  {
    title: 'The frost at Alderford',
    text: (s) => `Two days out from the arsenal, sleet turns the ruts to iron and Major Venn halts the column at **Alderford**, a stone village crouched behind a millrace. The orders call for one night of winter quartering before the march resumes. In practice, three regiments are already competing for twelve dry barns, and the village mayor has locked the granary door with a chain thick enough to moor a barge.

Your company arrives last, boots stiff and coats grey with road-salt. Hales finds the bakehouse cold and the well-bucket split. ${s.flags.stoodForMen ? 'The men still speak of your stand over the ledger, and they wait by the carts without breaking rank.' : 'The men mutter that an officer who cannot find dry straw before dark will lose half his file to frostbite.'}

Inside the tavern, a cavalry quartermaster from the cuirassiers is chalking his regiment's mark on the only warm stable. Outside, the mayor stands on his porch with a brass-headed cane, swearing the village gave its last oats to a courier two days ago—though smoke rises from a hidden kiln behind his orchard.`,
    choices: [
      choice("Billeted by file: pay the mayor in regimental scrip for the hidden kiln and share the dry loft with the sick.",
        effect("The mayor unlocks the kiln once he sees your signature and Venn's counter-seal. Warm oats and dry straw keep the cough out of the ranks, though your own shoulders ache from sleeping on the stone threshold.", { Loyalty: 5, Health: 2, Command: 2, Reputation: 2 }, ['winterBillet']),
        effect("The mayor takes the scrip with two fingers and gives you only the dampest shed behind the tannery. By dawn, three men have fever and Hales is rubbing grease into cracked boots.", { Loyalty: -3, Health: -6, Reputation: -2 }), 'Reputation', 33),
      choice("Dispute the cuirassier quartermaster's chalk marks and claim half the warm stable for the Third Foot.",
        effect("You cite the march order by date and hour, and the cavalryman backs down rather than wake his colonel over a roof-beam. The men dry their powder horns by a real hearth.", { Command: 5, Valour: 3, Reputation: 2 }, ['winterBillet']),
        effect("The cavalryman laughs at a foot-captain's paper and posts two troopers at the door. You avoid a brawl in the mud, yet the company sees who yields the dry floor.", { Command: -3, Valour: -2, Loyalty: -3 }), 'Command', 31),
      choice("Set the company to dig windbreaks and drainage trenches around the churchyard rather than beg a roof.",
        effect("Hales lays out the line by lantern-light. Canvas, pine boughs, and a banked ditch keep the wind off the muskets; the veterans respect an officer who builds shelter instead of arguing for it.", { Tactics: 5, Command: 3, Health: -2 }),
        effect("The frozen turf breaks two spades and leaves the ditch ankle-deep in slush. Nobody freezes, yet the men spend the night shivering in wet wool.", { Tactics: -2, Health: -5, Loyalty: -2 }), 'Tactics', 31),
      choice("Quietly buy bread and tallow from the cottagers out of your own purse before the sutlers arrive.",
        effect("Twelve loaves and six candles change hands without a drum or a receipt. Daro shares a crust with his brother; the company wakes ready to march.", { Loyalty: 6, Health: 3, Reputation: 2 }, ['kindness']),
        effect("Your silver runs out halfway down the lane, leaving the second platoon to watch the first eat. Good intentions divide a hungry company faster than bad weather.", { Loyalty: -4, Reputation: -2, Health: -1 }), 'Loyalty', 31),
    ],
  },
  {
    title: 'The powder road',
    text: (s) => `By the third day, the regiment has become a long, damp argument with the road. ${s.flags.mapLesson ? 'Venn’s map is already soft at the folds.' : 'Hales has borrowed a road map from the wagon master.'} Wagons sink to their hubs. Straps cut shoulders. Every village has a different story about the enemy, and every story places the enemy just beyond the next ridge. Your company is assigned to guard the powder train: six carts of black grain wrapped in oilskin, two spare wheels, and a driver who swears that one of the axles was cracked before the army took it from him.

The road climbs through beech woods and narrows at a stone bridge. Below it, a stream runs brown with winter rain. Your scouts report fresh hoof marks on the western bank, but no one can tell whether they belong to the kingdom's light cavalry or to frightened farmers fleeing the fighting. Major Venn has orders to reach the ridge before nightfall. The powder is worth more than the carts, and the carts are worth more than the schedule. The men know this. They also know that every delay will be charged against their company in the next ration return.

Hales brings you a torn harness and asks for permission to take two teams from the rear. A private called Daro has been limping since morning; he says his boot is full of blood but refuses to fall out because his brother is in the next file. Behind the supply train, an artillery lieutenant is shouting at a driver whose mule has gone down. Ahead, the bridge stones are slick enough to shine. You can see three ways to lose the powder without a single enemy firing: hurry the carts until they break, let the column crowd itself at the crossing, or treat the people and animals as expendable equipment.

The map gives you a choice of route. The high lane adds an hour and offers a clean view of the valley. The lower track is shorter but threads the woods where the hoof marks vanish. Your orders say “make all speed.” They do not say what to do if speed and safety become different things. You look at the men, at the teams, and at the black cargo under its wet covers. In the distance, a gun answers another gun, too far away to tell who fired first.`,
    choices: [
      choice("Put the train on the high lane and use scouts to watch the valley.",
        effect("You trade an hour for sightlines. The powder carts take the longer ascent, and the scouts signal twice when riders appear on a far slope. They never come close enough to be named as enemies. The teams arrive tired but intact, and Venn's staff can see the same country you have crossed instead of hearing a story after dark.", { Tactics: 6, Command: 2, Health: -2, Reputation: 2 }, ['highRoad']),
        effect("You send the scouts wide and lose their flags against the wooded folds. The high lane costs more time than the map promised; one mule slips, and the rear cart has to be unloaded by hand. You keep the powder dry and arrive late, with a company that has learned that caution still has a price.", { Tactics: -2, Health: -4, Reputation: -2 }, ['highRoad']), 'Tactics', 34),
      choice("Take the short track and keep the wagons moving at a disciplined pace.",
        effect("You space the carts, set a pace the teams can hold, and post men at each blind bend. A rider watches you from the tree line and turns away before anyone can challenge him. The road saves most of the hour without giving the train a single crowded target. Daro's limp worsens, but the powder reaches the ridge dry.", { Command: 4, Valour: 2, Tactics: 3, Health: -3 }, ['shortRoad']),
        effect("The track is narrower than the survey suggested. A wheel catches a root and a cart slews sideways; the file behind it jams in the mud. You free the wagon before the animals panic, but not before two powder barrels split their outer wrapping. The grain is still usable. The column arrives with every man counting how close it came.", { Tactics: -3, Health: -5, Reputation: -2 }, ['shortRoad']), 'Command', 35),
      choice("Give Daro a place on the ammunition cart and make room for his brother beside it.",
        effect("You move Daro out of the file, bind his foot, and set his brother to mind the cart brake. The detail slows, though only by minutes. The two men share their canteen without speaking. At the next halt the company has taken in the fact that your orders can make room for a weakness without pretending it is not there.", { Loyalty: 6, Reputation: 3, Health: 2, Command: -1 }, ['protectedDaro']),
        effect("You tell Daro to walk until the next halt. He does, jaw clenched, and leaves a faint dark mark at each rest. The column holds its pace. The medical orderly later says the foot could have been saved a day earlier; you cannot tell whether the man is blaming you or himself, and he does not volunteer to clarify.", { Command: 3, Loyalty: -4, Health: -3 }, ['leftDaro']), 'Loyalty', 31),
      {
        label: 'Ask Daro’s brother to scout the bridge approaches.',
        when: (s) => s.flags.openGate || s.flags.mapLesson,
        check: ['Valour', 32],
        win: effect("The brother knows how to move without turning every twig into a warning. He finds a marker stone freshly shifted and a place where a rider could watch the bridge from cover. You change the crossing order. He comes back wet to the waist and grinning as if this were the first useful thing anyone has asked him to do.", { Tactics: 4, Loyalty: 3, Reputation: 2 }, ['familyScout']),
        lose: effect("The brother is willing but new to scouting. He returns with one useful observation and two guesses, and you cannot safely distinguish them before the column moves. You thank him, keep the company in its ordinary order, and make a note to use willing men only when you can give them a clear task.", { Loyalty: 1, Tactics: -2, Health: -1 }, ['familyScout']),
      },
    ],
  },
  {
    title: 'The wet magazine',
    text: (s) => `Beyond the stone bridge, the regiment reaches the forward depot at **Sable Mill**, where an old stone warehouse holds the army's reserve powder for the coming battle. A divisional inspector is due at noon. When you open the heavy oak doors with Hales, the air smells sharply of saltpetre and wet lime. Water has seeped under the sill during the thaw, and half the lower tier of barrels has caked hard as river-clay.

If you report the damage honestly, the advance may be delayed and the depot commander—a cousin of the Minister of War—will look for a junior officer to blame. If you hide the ruined kegs behind the dry ones, a battalion will go into the line with dead pans and misfires.

Outside in the yard, gunners are already backing empty caissons toward the loading ramp. Venn is three miles back with the rearguard. You have one hour before the inspector's carriage clears the trees.`,
    choices: [
      choice("Roll every damaged barrel into the yard, break the heads, and spread the salvageable grain on canvas to sun-dry.",
        effect("Hales and six steady corporals sieve the dry core from the crust. You lose a third of the weight, yet every pound that goes into the caissons will burn clean when the flints strike.", { Tactics: 5, Command: 3, Reputation: 3 }, ['dryPowder']),
        effect("A sudden gust scatters half a canvas across the wet cobbles before the barrels can be re-headed. The depot clerk notes the waste in red ink.", { Tactics: -3, Reputation: -4, Command: -2 }), 'Tactics', 32),
      choice("Draft a signed condemnation list and hand it straight to the divisional inspector on the steps.",
        effect("The inspector reads your tally, tests a pinch of crust between his thumbs, and curses the depot commander instead of you. Fresh dry kegs are ordered up from the reserve train.", { Reputation: 5, Loyalty: 2, Command: 3 }, ['dryPowder', 'auditOrdered']),
        effect("The inspector dislikes junior officers who bring him problems without solutions. He signs the receipt, yet hints that a captain should keep his own house quiet.", { Reputation: -4, Command: -2, Loyalty: 2 }), 'Reputation', 31),
      choice("Requisition dry charcoal and copper pans from the mill smithy to re-bake the dampest batch.",
        effect("It is delicate,nerve-racking work beside a banked hearth, yet by noon twelve barrels are restored to crisp black grain. Even the gunners touch their hats as they haul them out.", { Valour: 4, Tactics: 4, Health: -2 }, ['dryPowder']),
        effect("A spark pops from the smithy bellows and scorches a sleeve before you smother the pan in sand. No barrel blows, though your hands shake for an hour.", { Valour: -2, Health: -5, Command: -2 }), 'Valour', 31),
      choice("Sort the best dry powder strictly for the Third Foot and the forward skirmishers first.",
        effect("Your own company marches out with full, dry horns while the rear battalions wait for the next convoy. Venn raises an eyebrow, yet says nothing against looking after your own.", { Loyalty: 5, Command: 2, Reputation: -2 }),
        effect("A staff lieutenant catches your corporals swapping barrels at the ramp and reverses the order in front of both companies.", { Loyalty: -2, Reputation: -4, Command: -3 }), 'Command', 33),
    ],
  },
  {
    title: 'The red field',
    text: (s) => `The charge begins in a fog that has no business being called morning. At first the sound is only a vibration in the damp ground. Then the cavalry appears: the empire's own cuirassiers, gathered behind the ridge in a dark, impatient mass. Their commander has found a gap in the enemy line and means to cross it before the neighbouring kingdom can close the gap with guns. Your company is ordered forward to hold the lane between the orchard and a low wall while the horsemen form.

There is a difference between the clean diagram of a charge and the thing itself. On a diagram, a cavalry regiment is an arrow. On the field, each rider is a frightened animal, a frightened person, and a blade of steel moving faster than a foot soldier can run. Your task is not to lead the charge. It is to make the enemy look the other way long enough for it to arrive. The ground is soft from rain. A ditch runs across the lane, concealed by cut grass. Beyond it, the enemy's gun crews are dragging their pieces into position.

Venn's messenger finds you with an order written in pencil: hold the orchard, do not fire on the horsemen, and keep the road open. A second messenger arrives from the cavalry, insisting that your company advance at once and draw the enemy's first volley. Neither carries a map. Hales says the orchard wall will stop a rush but will also trap the men if the far gate is barred. The private file has no officer at its left end. ${s.flags.leftDaro ? 'Daro’s brother stands in his place while the surgeon tends the injured foot.' : 'Daro watches the horses with a pale, fixed expression.'}

Then the fog thins. You see the enemy guns and, beside them, a line of infantry turning their bayonets toward the orchard. The cavalry commander raises his sword. The horses stamp, the men settle low in their saddles, and the whole world seems to pause around the space between his hand and the sky. You have seconds to make a plan that strangers will carry out at a gallop. No one can promise that the plan will survive contact with the ground.`,
    choices: [
      choice("Order a controlled volley at the gun crews, then fall behind the orchard wall.",
        effect("You wait until the crews are committed to their wheels. The volley lands among men and harness, not in a heroic line but in a hard, dirty scattering. Your company withdraws by files and leaves the lane open. The cuirassiers cross the gap under less fire than they would have faced. When the smoke clears, the wall has marks at shoulder height where the return shot found it.", { Tactics: 7, Command: 3, Reputation: 3, Health: -2 }, ['heldOrchard']),
        effect("The first rank fires too early and the second rank fires into the smoke. The guns answer. Your men make it to the wall, though not in order, and the cavalry turns aside to avoid the broken ground. A handful of riders are lost to the guns. The company survives the mistake, but the field will remember who gave the timing.", { Tactics: -3, Health: -7, Reputation: -5 }, ['heldOrchard']), 'Tactics', 38),
      choice("Lead a rush to seize the enemy gun line before the cavalry commits.",
        effect("You cross the ditch at a run and keep the men moving through the ugly middle ground where courage has no time to become performance. The nearest gun crew abandons its piece. The enemy infantry turns toward you, just as the cavalry strikes its flank. For a few minutes the attack looks like one design instead of two desperate acts. You come back with powder burns on your sleeve and a company that has seen you at its head.", { Valour: 7, Reputation: 4, Loyalty: 3, Health: -6 }, ['ledRush']),
        effect("The ditch is deeper than the fog made it appear. Men bunch at the lip, then scatter under fire. You get two files across and have to call them back before they are cut off. The order costs lives in the confusion, though fewer than an abandoned assault would have cost. The cavalry still charges, but your company reaches the wall in fragments.", { Valour: -2, Health: -9, Reputation: -4 }, ['ledRush']), 'Valour', 32),
      choice("Send a small file to draw the guns while the rest of the company secures the lane.",
        effect("You assign the dangerous work to men who can withdraw by the ditch, and you make the lane the company’s real objective. The gun crews turn toward the skirmishers. The horsemen have room to build speed and meet less organized resistance beyond the orchard. Your file returns with two wounded and the knowledge that a diversion is still paid for in people.", { Tactics: 5, Loyalty: 2, Command: 2, Health: -4 }, ['laneSecured']),
        effect("The file is pinned before it can draw the guns away. You send a second signal and then bring them back under cover one by one. The lane stays open, but the cavalry loses its clean run and some riders strike the enemy line piecemeal. You have saved the company from a larger trap and watched the opportunity close anyway.", { Tactics: -2, Health: -6, Reputation: -2 }, ['laneSecured']), 'Command', 39),
      {
        label: 'Trust Hales to carry the withdrawal signal.',
        when: (s) => s.flags.drill,
        check: ['Command', 40],
        win: effect("Hales reads the wind, carries the signal to the far file, and brings it back without losing a man to the open lane. The company folds behind the wall in the order you practiced at the depot. The cavalry has its passage. For a moment, discipline feels like something built by human hands rather than a word printed on an order.", { Command: 5, Loyalty: 3, Tactics: 2 }, ['trustedHales']),
        lose: effect("Hales carries the signal, but one section mistakes the raised scarf for the advance. The error is corrected before the enemy can exploit it. He takes the blame in front of the men and tells you privately that the signal was unclear. He is right; the company will remember both the mistake and that you listened.", { Command: -2, Loyalty: 2, Health: -2 }, ['trustedHales']),
      },
    ],
  },
  {
    title: 'The surgeon’s tent',
    text: (s) => `Night after the red field brings a cold drizzle and the lantern-glow of the **flying hospital** behind the orchard. Straw has been laid across the floor of a tithe barn; thirty men of the Third Foot lie along the wall with linen wrapped around their ribs and thighs. The regimental surgeon has two assistants, dull saws, and a dwindling jar of laudanum.

Daro sits by the door with a torn shoulder, refusing to lie down until he hears his brother's name called at the roll. Worse, a lieutenant from the cuirassiers has walked into the barn claiming your company pulled back from the wall five minutes too early—and he is saying it loud enough for the wounded to hear.

Major Venn is asleep on an ammunition box outside, exhausted. The men on the straw are watching your face to see whether you care more for a cavalryman's pride or their bandages.`,
    choices: [
      choice("Order the cuirassier out of the barn and stand beside the surgeon while the roll is called.",
        effect("Your voice drops low enough that only the lieutenant hears the steel in it. He leaves; you stay until every wounded man's name is written cleanly beside his wound.", { Loyalty: 6, Command: 3, Health: -2 }, ['feverWard']),
        effect("The lieutenant refuses to lower his voice until two corporals step between you. The argument wakes the ward and leaves bitterness on both sides.", { Loyalty: 2, Reputation: -4, Command: -2 }), 'Command', 34),
      choice("Organize a boiling-kettle detail to wash linen and keep clean water moving through the barn.",
        effect("Hales sets two cauldrons over an orchard fire. Within three days, fewer men in the Third Foot take the camp fever than in any other company in the brigade.", { Tactics: 4, Health: 4, Loyalty: 4 }, ['feverWard']),
        effect("The well runs muddy after midnight, and the extra work leaves you dizzy with fatigue when morning orders arrive.", { Health: -5, Tactics: -2, Loyalty: 1 }), 'Tactics', 33),
      choice("Challenge the cavalry lieutenant to repeat his charge in front of Venn at dawn.",
        effect("In the cold light by the orchard wall, the lieutenant softens his story when Venn produces the timing watch. Your men hear that you did not let their dead be slandered.", { Valour: 5, Reputation: 4 }, ['feverWard']),
        effect("Venn cuts both of you short before breakfast and fines you a week's forage-allowance for quarrelling in camp.", { Valour: 1, Reputation: -4, Command: -2 }), 'Valour', 34),
      choice("Draft the wounded men's arrears and letters home by candlelight before the clerks close the bag.",
        effect("You write twelve letters in plain, steady ink and witness three wills. Daro's brother survives the night, and the company remembers who sat by the straw.", { Loyalty: 7, Reputation: 2, Health: -3 }, ['kindness', 'feverWard']),
        effect("Your candle gutters out halfway through the list, and the courier rides off at dawn with half the letters unsealed.", { Loyalty: -3, Reputation: -2, Health: -2 }), 'Loyalty', 34),
    ],
  },
  {
    title: 'A place at court',
    text: (s) => `The capital receives the cavalry report before it receives the wounded. ${s.flags.ledRush ? 'At the barracks gate a boy asks how many guns you took.' : 'A printer is selling broadsheets of the charge outside the barracks.'} By the time your company reaches the outer barracks, the charge has become a story about a single brilliant commander and an enemy that broke at the first sight of imperial steel. The story is printed on broadside sheets and read aloud in the coffee rooms. Your name appears once, in a list of officers who “supported the movement.” The missing names are not printed at all.

Major Venn takes you to the War Office, where the parquet smells of wax and wet wool. A secretary says the ministry is considering a reorganization of the western regiments. A court patron named Lady Senet has arranged the meeting; she has lost a nephew in the charge and wants to know whether the official account can be trusted. The cavalry commander, meanwhile, is telling anyone who will listen that the infantry failed to hold its ground. If you describe the company’s work plainly, you may damage a useful man. If you flatter him, you may be promoted over officers who have done more and spoken less.

Venn's own position is uncertain. He has served the empire longer than its current ministers have been alive, but his regiment carries old debts and old enemies. He asks you for a written account before the hearing. The quartermaster wants you to certify a balance that still includes the soldiers' disputed charges. A junior clerk offers to place your name on a list for a staff appointment if you will phrase the cavalry's success in a way that leaves no room for questions. In the anteroom, you see the brother from the gate carrying a bundle of letters. He is waiting to learn whether his company will be sent back west.

The hearing is not a battlefield. Nobody raises a sword. That does not make the stakes harmless. A sentence can keep a regiment in the line, take its commander away, or turn the loss of a dozen men into an inconvenient number. Lady Senet has asked for facts; the ministry has asked for a result; Venn has asked what you will sign. Your commission has been official for less than a month. The room has already begun to treat your future as something it can purchase.`,
    choices: [
      choice("Give Lady Senet a precise account, including what the company did and what it could not do.",
        effect("You name the gun crews, the lane, the failed signal and the men who did not return. You credit the cavalry for using the opening and refuse to claim that it was made by one officer alone. Lady Senet asks three hard questions and writes down all three answers. Your account is less convenient than the broadside, and far more difficult to dismiss.", { Reputation: 7, Loyalty: 4, Command: 2, Valour: 1 }, ['truthAtCourt']),
        effect("You keep the account narrow and leave the disputed details to the official report. Lady Senet hears the caution as evasion. She does not accuse you of lying, but she stops asking questions. The ministry's version survives intact; so does your name on a list of officers considered easy to work with.", { Command: 3, Reputation: -3, Loyalty: -2 }, ['truthAtCourt']), 'Reputation', 33),
      choice("Support Venn’s petition to clear the company ledger before judging its performance.",
        effect("You lay out the charges and receipts in a sequence that even the minister’s secretary can follow. The colonel must acknowledge that some of the company’s arrears were manufactured by bookkeeping, not appetite. No treasury opens on the spot, but Venn receives authority to correct the worst entries. The soldiers will not hear about the hearing for days; when they do, your name will travel with the news.", { Loyalty: 6, Command: 4, Reputation: 2 }, ['clearedLedger']),
        effect("The papers are incomplete and the minister asks for a full audit. You defend the men, but cannot prove which sums were false before the hearing turns elsewhere. Venn is not punished. The balance remains, and the delay gives the quartermaster another month to call it an obligation.", { Loyalty: 2, Command: -2, Reputation: -2 }, ['clearedLedger']), 'Command', 40),
      choice("Accept the staff clerk’s invitation and repeat the approved account of the charge.",
        effect("You use the ministry’s language: decisive, coordinated, exemplary. The clerk puts a staff appointment in writing and says the promotion will follow if the western command remains stable. You have exchanged uncertainty for a door with a brass handle. Venn congratulates you in public. In private he asks whether you believe the report you signed.", { Reputation: 7, Command: 3, Loyalty: -4 }, ['courtPatron']),
        effect("You cannot keep the account straight while looking at the names you left out. The clerk notices and lets the offer lapse without making a scene. You leave the office with no appointment and the uncomfortable possibility that the truth has cost you a prize you might have used well.", { Reputation: 2, Loyalty: 2, Command: -3 }, ['courtPatron']), 'Reputation', 35),
      {
        label: 'Ask the minister to order an independent audit.',
        when: (s) => s.flags.ledger,
        check: ['Command', 32],
        win: effect("You make the request in the language of readiness: unpaid men will desert, disputed stores will not arrive, and a regiment cannot be ordered to trust numbers nobody can inspect. The minister authorizes an audit. It is a small victory with a long paper trail, and Venn says the army may need that kind of courage more often than the other kind.", { Loyalty: 4, Command: 4, Reputation: 2 }, ['auditOrdered']),
        lose: effect("The minister says the army cannot suspend its accounts during a campaign. You ask that the refusal be entered in the minutes. The request makes the room colder but leaves a record that the question was asked. Venn later tells you that the record may matter when the next supply train fails.", { Reputation: 1, Command: -2, Loyalty: 1 }, ['auditOrdered']),
      },
    ],
  },
  {
    title: 'The board of inquiry',
    text: (s) => `Before your boots are even resoled for the siege, a courier summons you to a **board of inquiry** convened in the bishop's old chapter house. Three colonels in clean cuffs sit behind a green-baize table. Between them lie the powder receipts from Sable Mill, the bridge-crossing log, and a complaint filed by the depot commander's cousin.

${s.flags.clearedLedger ? 'Your own clean ledger sits near the inkstand, its margins neat and undeniable.' : 'Several unsigned slips of paper sit beside the inkstand, each blaming the Third Foot for missing kegs.'}

Major Venn sits in the back row, arms folded, saying nothing. If the board finds you negligent, your temporary promotion evaporates before Bellac. If you answer with precision, you can turn the inquiry onto the men who starved the line of dry powder.`,
    choices: [
      choice("Walk the colonels line by line through the powder tallies, dates, and wagon weights.",
        effect("Numbers have no politics when read cleanly. The senior colonel taps his quill twice and strikes the depot complaint from the record.", { Tactics: 5, Reputation: 5, Command: 3 }, ['inquiryCleared']),
        effect("You miss one counter-signature on the third receipt, and the clerk circles it in red. The board adjourns without clearing your name.", { Tactics: -2, Reputation: -5, Command: -2 }), 'Tactics', 37),
      choice("Call Hales and the wagon master as witnesses to what the depot actually delivered.",
        effect("Hales stands straight as a ramrod and names every rotten hoop and wet stave. The colonels look at each other and dismiss the charge before noon.", { Loyalty: 5, Command: 4, Reputation: 3 }, ['inquiryCleared']),
        effect("The colonels dislike hearing enlisted men contradict a gentleman's cousin. Hales is excused curtly, and the suspicion lingers.", { Loyalty: 2, Reputation: -4, Command: -3 }), 'Loyalty', 36),
      choice("Stand on your honour as a field officer and demand the board inspect the muskets themselves.",
        effect("Your bluntness cuts through three days of clerkly fog. One colonel—an old campaigner—grunts approval and signs your clearance.", { Valour: 5, Command: 3, Reputation: 2 }, ['inquiryCleared']),
        effect("The board takes your heat as evasion. You are reprimanded for tone and sent back to the regiment under a cloud.", { Valour: -2, Reputation: -5, Command: -2 }), 'Valour', 35),
      choice("Accept a quiet administrative fine to close the file and get back to the Third Foot before Bellac.",
        effect("You pay twenty crowns out of your pocket and walk out with your command intact, though the clerk's smile tells you the compromise will be remembered.", { Command: 2, Reputation: -3, Loyalty: 3 }),
        effect("The fine is entered as an admission of fault; Venn shakes his head when he sees the paper on your belt.", { Reputation: -5, Command: -3, Loyalty: -2 }), 'Reputation', 35),
    ],
  },
  {
    title: 'The broken bastion',
    text: (s) => `Promotion arrives as a new map and a larger responsibility. ${s.flags.courtPatron ? 'The staff clerk has enclosed a copy of the approved account.' : 'There is no mention of your testimony.'} You are given temporary command of the Third Foot and ordered to join the siege of Bellac, a walled town whose river gate controls the western road. The neighbouring kingdom has occupied its citadel. The imperial army has enough guns to break stone and not enough powder to use them carelessly. The trenches are already crowded with men who have been told that the town will fall by Sunday.

It does not. A rainstorm turns the approach into clay. The first battery loses two gun beds. The second fires against the outer wall and strikes the church roof, where civilians have taken shelter. The commander in charge calls the damage regrettable and asks for another volley. Your company is assigned to the covered way, close enough to hear the defenders singing in the dark. Your orders are to secure a breach at dawn, but the breach is not wide enough for a formed company. The sappers say it can be widened overnight if they receive powder. The artillery officer says that powder is needed for the guns. The town's cisterns lie just beyond the wall.

At dusk, a local miller comes through the lines under a white cloth. He says the defenders are rationing water and that the church is full of families. He also says the citadel's north stair has no guard after midnight. A scout confirms the stair exists, though not whether the miller is telling the truth. Hales wants to move the company into the breach before the defenders can repair it. The engineers want time. Your men want dry socks and a supper that is more than hard bread softened in rainwater.

There is no choice that leaves the town untouched. A direct assault will shorten the siege if it works and make a graveyard if it fails. A patient plan may preserve lives and give the enemy time to reinforce. A diversion could draw defenders away from the families but place your own company under fire. You look across the dark roofs. One chimney still sends up smoke. Somewhere behind the wall, a bell rings once, then again. The dawn clock has begun whether or not you have settled what it should mean.`,
    choices: [
      choice("Spend powder on the sappers and widen the breach for a measured assault.",
        effect("You give the engineers the powder and order the company to enter by sections, not as one crowd. The widening takes longer than the estimate. At dawn, the breach admits a file at a time; the defenders have prepared for it, but your men are not fed into a narrow throat all at once. The town loses its outer wall. Your company loses blood and keeps its shape.", { Tactics: 6, Command: 3, Health: -6, Reputation: 2 }, ['measuredBreach']),
        effect("A buried stone shifts and the sapper team loses its safe line. You pull the men back before the next charge, but the powder is gone and the breach remains narrow. The assault is delayed until the guns can make another opening. Two engineers are injured; the company has avoided a trap by recognizing it a moment too late.", { Tactics: -2, Health: -4, Reputation: -2 }, ['measuredBreach']), 'Tactics', 44),
      choice("Use the miller’s north stair for a night approach, with a small volunteer party.",
        effect("The stair is real, and the missing guard is real too. You take a compact party up the stone steps and open the postern from within. No trumpet sounds. The garrison falls back toward the citadel, leaving the cistern district in imperial hands. At sunrise, the company finds frightened families, not a clean victory. Your volunteers are exhausted, but the town has not been put to the torch.", { Valour: 5, Tactics: 4, Reputation: 4, Health: -5 }, ['northStair', 'sparedQuarter']),
        effect("The miller’s information is partly true. A guard is absent, but another waits in a recess above the landing. The party retreats with one wounded man and no open postern. You have not exposed the company to a full assault, though the defenders now know that you tried the stair. The next approach will be harder and the miller will not meet your eye.", { Valour: -1, Health: -7, Reputation: -2 }, ['northStair']), 'Valour', 36),
      choice("Arrange a water truce and ask the defenders to evacuate civilians before the guns resume.",
        effect("You send the request under a white cloth and promise a fixed hour of quiet. The defenders accept for the civilians, not for themselves. Water carriers pass between the lines while both armies pretend not to study the other's positions. The guns lose a morning. The children leave the town with what they can carry, and the soldiers on both sides have to live with having watched them go.", { Loyalty: 5, Reputation: 5, Command: -2 }, ['waterTruce', 'sparedQuarter']),
        effect("The truce is rejected as a trick. A shot cracks over the white cloth and the carriers turn back. You have spent a morning and shown the enemy what you hoped to spare. Venn says the offer was right to make, though he cannot promise the defenders will believe another one.", { Loyalty: 2, Reputation: 1, Tactics: -2 }, ['waterTruce']), 'Loyalty', 42),
      {
        label: 'Order Hales to hold the covered way by sections.',
        when: (s) => s.flags.drill,
        check: ['Command', 46],
        win: effect("Hales places the sections where they can see one another and keeps a reserve behind the traverse. When the defenders test the line, each file moves only when the one beside it moves. The covered way holds. The men remember the morning in the yard, and the yard suddenly seems less like a place you left behind.", { Command: 5, Loyalty: 3, Health: -2 }, ['coveredWay']),
        lose: effect("The covered way is too narrow for the spacing you practiced. A section presses forward and leaves a gap behind it. Hales catches the mistake before the defenders can widen it, but the correction costs two wounded and a store of ammunition. The company holds, though the lesson is that drill must fit the ground it meets.", { Command: -2, Tactics: 2, Health: -3 }, ['coveredWay']),
      },
    ],
  },
  {
    title: 'The sapper’s trench',
    text: (s) => `Two nights after the bastion assault, Bellac's inner citadel still holds out behind a flooded ditch. The engineers have driven a **timbered sap** forty yards toward the corner tower, where six barrels of powder wait in a wet gallery. Someone must crawl down with a fresh portfire, check the tamping, and listen at the clay face for enemy counter-miners.

The volunteer sappers are exhausted; two collapsed from bad air at dusk. Your company holds the nearest parallel. Above the parapet, Bellac's sharpshooters fire at every spark or moving hat. Hales offers to go in your place, his face grey with chalk-dust.`,
    choices: [
      choice("Crawl the gallery yourself with a hooded lantern to inspect the tamping and fuses.",
        effect("In the tight dark, you hear the faint scrape of enemy picks off to the left and shift the charge six feet closer to the footing. When it blows at dawn, the tower splits cleanly.", { Valour: 6, Tactics: 4, Health: -4 }, ['sapperLine']),
        effect("Choke-damp makes your lantern gutter; you light the fuse early and scramble out bruised as the gallery collapses half-tamped.", { Valour: 1, Health: -7, Tactics: -3 }), 'Valour', 37),
      choice("Direct the sappers by compass and pace-count from the forward trench, relieving them in short shifts.",
        effect("By rotating pairs every twenty minutes, nobody faints in the gallery and the charge seats squarely under the tower angle.", { Tactics: 6, Command: 4, Loyalty: 2 }, ['sapperLine']),
        effect("A relief pair loses the compass line in the mud, and the mine blows short of the wall, showering your own trench with rubble.", { Tactics: -3, Health: -5, Command: -2 }), 'Tactics', 40),
      choice("Hold the parapet with steady volley-fire to pin the citadel's sharpshooters while the sappers work.",
        effect("Your platoons fire by word of command all night, keeping every enemy loop-hole dark until the gallery is sealed.", { Command: 5, Loyalty: 4, Health: -2 }, ['sapperLine']),
        effect("A volley draws counter-battery grape from the citadel wall; two men fall in the trench before you pull the line back.", { Command: -2, Health: -6, Loyalty: -3 }), 'Command', 40),
      choice("Send word to the citadel governor under truce that the mine is laid and ready to fire.",
        effect("The governor sends an engineer to peer down the ditch, sees the fresh spoil-heap, and agrees to parley rather than bury his garrison.", { Reputation: 6, Tactics: 3, Loyalty: 2 }, ['sparedQuarter']),
        effect("The governor calls your bluff and orders a sortie into the sap-head before the fuses are ready.", { Reputation: -4, Health: -5, Valour: -2 }), 'Reputation', 36),
    ],
  },
  {
    title: 'The relief road',
    text: (s) => `Bellac falls after four days, and the army leaves before the town can decide what the new flag means. ${s.flags.sparedQuarter ? 'Families from the surviving quarter gather at the head of the column.' : 'Smoke still hangs over the roofs.'} The relief column is sent east to the villages that supplied the enemy garrison. The orders say to restore the road, collect grain, and prevent reprisals. The phrasing makes all three tasks sound compatible. In the first village, a granary has been burned. In the second, imperial soldiers have taken horses without receipts. In the third, a local schoolteacher waits beside a well with a list of names and a rifle he does not know how to use.

The regiment's supply train is thin again. The quartermaster wants each village to pay for its own “protection.” The men have gone two days on reduced rations, and some of them remember being charged for boots before the siege. The villagers remember the cavalry charge as the day the imperial army broke their road. None of these memories is false. They are simply arranged to make the other side responsible.

The schoolteacher, Mara Veli, says a company of the neighbouring kingdom is expected to return by the river. She can show you a ford and a store of grain hidden in the old mill. She wants a written guarantee that the army will not take either without paying. The quartermaster calls her a collaborator. Hales says she has spent the morning finding water for your wounded. If you accept her help, the soldiers may call you soft. If you refuse it, you may send them into an ambush without the best local knowledge available. If you take the grain by force, you may feed the company today and make the next village close its doors.

The east road bends through orchards and low walls. You can see a church tower ahead, a smoke column near the river, and the ragged line of your own wagons. You have enough men to guard one place well or several places badly. The relief order offers no instructions for the moment when the people in need are also the people your army has been fighting. You will have to choose whose account of the day becomes official, and whose names are missing from it.`,
    choices: [
      choice("Accept Mara’s map and issue written receipts for grain and horses.",
        effect("You make the quartermaster write every quantity down before a sack is moved. The villagers guide your scouts to the ford, and the grain reaches the company at a fair price. The regiment advances more slowly, but the schoolteacher is willing to name the next village where the enemy has left a cache. Receipts are not trust. They are a place for trust to begin.", { Loyalty: 5, Reputation: 4, Tactics: 3, Command: 1 }, ['paidRelief', 'maraTrusted']),
        effect("The quartermaster refuses to sign while the convoy is exposed. You take a smaller store under guard and leave a receipt in your own hand, which Mara says the village may not accept. Her map still gets your scouts across the ford. The company eats; the villagers watch the wagons depart and decide that your promise has a narrow definition.", { Loyalty: 1, Reputation: -3, Health: 2 }, ['paidRelief']), 'Command', 46),
      choice("Seize the mill grain for the company and push the relief column before nightfall.",
        effect("You order the sacks loaded and post two soldiers to prevent a fight at the mill. The company moves before dark and reaches the river while the opposing patrol is still on the far bank. Your men eat. The villagers lose what they set aside for winter, and the schoolteacher folds her list and puts it away. The route is secure for now; the bill has simply changed hands.", { Command: 4, Valour: 2, Loyalty: -6, Reputation: -4 }, ['seizedGrain']),
        effect("The mill door is barred and the villagers refuse to open it. Your men lose time forcing a side entrance, and the grain inside has been soaked in a spill from the broken roof. You take what can be dried and continue with less than you expected. The column is hungry and angry, and you have spent political credit without getting the full store.", { Command: -2, Health: -3, Loyalty: -3 }, ['seizedGrain']), 'Valour', 38),
      choice("Divide the company between the villages, protecting the road and the people who live on it.",
        effect("You leave small posts at the wells and send the rest of the company to patrol the river. It stretches your command thin, but each village can see a uniform nearby when the evening rumors begin. A skirmish at the orchard ends with both sides withdrawing. No one calls the day glorious. The road remains open, and the schoolteacher gives your wounded a room in the school.", { Loyalty: 4, Tactics: 4, Health: -2, Reputation: 2 }, ['guardVillages']),
        effect("The company spreads too far to support itself. A patrol is isolated at the orchard and has to break back through a hedge under fire. You bring them home, but leave one cart and two horses behind. The villages have seen you try to protect them; they have also seen how little protection a thin line can offer.", { Tactics: -3, Health: -6, Loyalty: 1 }, ['guardVillages']), 'Tactics', 47),
      {
        label: 'Ask families displaced from Bellac to guide the relief column.',
        when: (s) => s.flags.sparedQuarter,
        check: ['Loyalty', 47],
        win: effect("The families recognize your seal and agree to guide the wagons along the old orchard track. They ask for no uniformed escort, only that no soldier enter a house without leave. You grant it in writing. Their route avoids the river patrol and reaches the villages before the grain store is emptied by rumor.", { Loyalty: 4, Tactics: 3, Reputation: 2 }, ['familiesGuide']),
        lose: effect("The families will not risk their remaining trust on a promise made during a siege. One old man gives you the orchard track but will not come with you. The route is useful, though you have to verify each turn with scouts. You can understand the refusal; understanding does not make the march safer.", { Loyalty: -1, Tactics: 1, Health: -2 }, ['familiesGuide']),
      },
    ],
  },
  {
    title: 'The river tollhouse',
    text: (s) => `Three miles short of the border, autumn rain swells the river until only the **stone tollhouse** and its causeway stand above the brown water. Your company is ordered to hold the tollhouse for six hours while the last ambulance wagons and village carts grind up the far bank.

Enemy dragoons appear on the ridge at noon—two squadrons, dismounting with carbines to take the causeway on foot. Daro is on the upper landing with a bandaged shoulder, loading spare muskets for the men at the shutters. Half the company's flints are worn flat, and the cellar is filling with black water.`,
    choices: [
      choice("Barricade the ground-floor arch with wagon-axles and rotate fresh shooters to the shutters every ten minutes.",
        effect("The tollhouse holds like a rock in a millrace. Every dragoon rush breaks against timed volleys until the last ambulance clears the hill.", { Command: 6, Tactics: 4, Health: -3 }, ['tollHeld']),
        effect("A carbine ball shatters the shutter-bar, and the dragoons force the porch before you drive them back with bayonets.", { Command: -2, Health: -8, Valour: 2 }), 'Command', 42),
      choice("Send Hales with twelve skirmishers into the willow-bed to enfilade the causeway from the flank.",
        effect("The dragoons think a whole battalion lies in the reeds and pull back to the ridge, buying you two clean hours without a casualty.", { Tactics: 6, Loyalty: 3, Reputation: 2 }, ['tollHeld']),
        effect("The rising water cuts off the willow-bed; Hales has to swim his squad back under fire, losing three muskets in the current.", { Tactics: -3, Health: -5, Loyalty: -3 }), 'Tactics', 43),
      choice("Lead a sharp bayonet sortie out the archway the moment the dragoons crowd the bridge.",
        effect("Nobody expects exhausted infantry to charge uphill in the rain. You scatter their front rank and capture two riderless horses.", { Valour: 7, Reputation: 3, Health: -4 }, ['tollHeld']),
        effect("The wet cobbles betray your boots; a dragoon pistol grazes your ribs before the sergeants haul you back inside.", { Valour: 1, Health: -9, Command: -2 }), 'Valour', 39),
      choice("Stay at the shutters yourself, passing out dry flints and keeping the wounded calm until recall.",
        effect("Your steadiness keeps the young soldiers from firing wild. When the horn sounds recall, the whole company marches out in file.", { Loyalty: 6, Health: -3, Reputation: 3 }, ['tollHeld']),
        effect("You spend too long binding a recruit's hand and miss the dragoon flankers creeping up the ditch.", { Loyalty: 1, Health: -6, Tactics: -2 }), 'Loyalty', 42),
    ],
  },
  {
    title: 'The armistice tent',
    text: (s) => `Before the final crossing, a grey canvas **armistice tent** is pitched on neutral turf between the pickets. An envoy from the neighbouring kingdom sits across a folding table with a list of captured wounded, a box of regimental colours, and a draft treaty that leaves three border villages on the wrong side of the line.

Major Venn has been wounded at the tollhouse and sends you as the regiment's witness. ${s.flags.inquiryCleared ? 'The staff clerks treat your signature with sudden deference.' : 'The staff clerks remind you twice that you are here only to take notes.'}

If you sign the envoy's prisoner exchange as written, forty imperial wounded come home tonight—yet six local guides who helped your relief column will be handed back to the enemy provost.`,
    choices: [
      choice("Refuse to sign until the six local guides are entered on the exchange roll by name.",
        effect("The envoy argues for two hours, then dips his pen. The guides cross the bridge with the wounded, and even the enemy captain salutes your stubbornness.", { Loyalty: 6, Reputation: 5, Command: 2 }, ['armisticeSigned', 'stoodForMen']),
        effect("The envoy snaps his portfolio shut and delays the prisoner carts until tomorrow; the staff colonel blames your scruples.", { Loyalty: 2, Reputation: -4, Command: -3 }), 'Reputation', 36),
      choice("Trace the ceasefire boundary line carefully to keep the high road and the village well inside imperial lines.",
        effect("Your familiarity with the contour lines catches a deliberate curve in the envoy's ink. You win the well without firing a shot.", { Tactics: 6, Command: 3, Reputation: 3 }, ['armisticeSigned']),
        effect("You miss a secondary ford on the northern sheet, leaving an outpost exposed if the truce breaks.", { Tactics: -3, Command: -2, Reputation: -2 }), 'Tactics', 45),
      choice("Sign the immediate wounded exchange and quietly slip the guides out through your own picket line at dusk.",
        effect("Both lists are satisfied on paper, and Hales guides the six locals past the sentries in borrowed greatcoats.", { Valour: 4, Loyalty: 5, Tactics: 2 }, ['armisticeSigned']),
        effect("A patrol catches the guides near the orchard; the envoy accuses you of breaking truce faith.", { Valour: -2, Reputation: -5, Loyalty: -2 }), 'Loyalty', 43),
      choice("Demand that Major Venn's arrears and the Third Foot's regimental roll be ratified in the same protocol.",
        effect("The staff colonel grumbles at your nerve, yet puts his seal on the pay-schedule so the envoy won't see a divided camp.", { Command: 5, Loyalty: 4, Reputation: 2 }, ['armisticeSigned']),
        effect("The colonel strikes your rider from the page and tells you to keep camp business out of diplomatic ink.", { Command: -3, Reputation: -3, Loyalty: 1 }), 'Command', 44),
    ],
  },
  {
    title: 'The last account',
    text: (s) => `The campaign's final engagement is fought at **a bridge** nobody intended to defend. ${s.flags.paidRelief ? 'A copy of your receipt lies against your ribs.' : 'You unfold the last dispatch with numb fingers.'} The enemy column is retreating toward its own border, and the imperial army is trying to keep the road open for the wounded and the supply wagons. The bridge has been damaged by floodwater. A company of the neighbouring kingdom holds the far bank. Their commander has raised a white cloth, but the guns behind him remain loaded. Your company is ordered to secure the crossing until the relief column reaches the village beyond it.

This is not the decisive battle the ministry wanted. It is a dangerous hour at the end of a long season. Powder is low. Men are tired enough to miss a hand signal. The river hides loose stone under its surface, and the bridge boards shift whenever a wagon crosses. You have learned how to read a line, how to make a record, and how little either skill can promise when frightened people are close enough to hear one another breathe.

Mara arrives with the schoolteacher's list and says the enemy has left wounded soldiers in the mill. The quartermaster wants the company to cross before the bridge is repaired, so the wagons can be seized before the retreat. Hales says the far-bank commander may accept a truce if the guns are moved out of sight. A courier brings a sealed order: pursue any enemy force that withdraws and do not permit it to regroup. The order has the emperor's mark. The wounded at the mill have no mark at all.

You can spend your last powder to break the far-bank position, attempt a parley while your own men hold the bridge, or send a small party through the water to seize the gun crews. The company will follow the decision. Afterward, the ministry will ask for an account that fits on one page. Your soldiers will ask whether the campaign has made anything better. Somewhere behind you, a wagon wheel strikes a stone and stops. Someone calls for a carpenter. Across the river, a drummer begins a slow count, not a march. You have time for one more command before the day decides for you.`,
    choices: [
      choice("Negotiate a crossing for the wounded and secure the bridge with a disciplined rear guard.",
        effect("You ask the far-bank commander to move his guns and let the wounded cross under guard. He agrees after a long pause and a shorter exchange of names. Your rear guard keeps its weapons ready without pointing them at the stretcher-bearers. The bridge holds until the last cart clears. Neither side calls it a victory, and the wounded make it to the village alive.", { Loyalty: 5, Reputation: 5, Command: 3, Health: -2 }, ['bridgeTruce']),
        effect("The commander refuses to move the guns. You keep the parley open long enough for the wounded to leave by the mill track, but the bridge remains contested. A shot breaks the pause and your rear guard takes cover. The crossing is secured by dusk, at a cost that might have been smaller if either army had trusted a white cloth.", { Loyalty: 2, Health: -5, Reputation: -1 }, ['bridgeTruce']), 'Loyalty', 49),
      choice("Spend the remaining powder on a short, controlled barrage to clear the bridgehead.",
        effect("You fire only after the far-bank guns are sighted and the last wounded party is clear of the bridge. The barrage breaks the enemy position and leaves the boards standing. Your company crosses in order, taking prisoners and a damaged field piece. The road is open. The report will call it decisive, though you know how close a little more powder came to being too little.", { Valour: 4, Tactics: 5, Reputation: 3, Health: -4 }, ['bridgeTaken']),
        effect("The wet powder burns unevenly. One gun fires; the other coughs and throws its crew to the ground. The far bank answers. You bring the company back behind the bridge abutment and hold until night, when the enemy withdraws on its own. The position is yours by morning, but no one will confuse the result with a clean victory.", { Tactics: -2, Health: -7, Reputation: -3 }, ['bridgeTaken']), 'Tactics', 50),
      choice("Lead a crossing party through the shallows to take the enemy guns from their flank.",
        effect("You enter the river first and keep the party below the bank lip until the current shallows. The flank is open. The gun crews surrender after one short exchange, and the bridge is secured without firing on the mill. Your coat is soaked, your hands are numb, and the soldiers who come back with you have a story they will tell without needing a broadside to teach it.", { Valour: 6, Command: 2, Loyalty: 2, Health: -5 }, ['riverCrossing']),
        effect("The current is stronger than it looked. The party reaches the far bank scattered, and the enemy guns turn before you can form. You call the withdrawal and haul one man out of a snag with the help of two soldiers. The attack fails, but the company sees that you did not leave the party to make its own way back.", { Valour: 1, Loyalty: 2, Health: -8, Reputation: -2 }, ['riverCrossing']), 'Valour', 40),
      {
        label: 'Put the schoolteacher’s names in the final report.',
        when: (s) => s.flags.paidRelief,
        check: ['Reputation', 35],
        win: effect("You attach the names and the receipts to your report, including the names of people who helped the army and the names of soldiers accused of taking horses. The clerk says the page is too crowded. You tell him to use another page. The record will not repair the road, but it will make it harder to claim that nobody knew who paid for the campaign.", { Reputation: 5, Loyalty: 3, Command: 2 }, ['namesRecorded']),
        lose: effect("The clerk returns the list for verification. You keep it with your own papers and summarize the claims in the report, where the ministry can ignore them without pretending they were never made. It is not the full record Mara wanted. It is a record that can be found again.", { Reputation: 1, Loyalty: 2, Command: -1 }, ['namesRecorded']),
      },
    ],
  },
];

const endings = [
  {
    title: 'A command earned',
    when: (s) => s.stats.Command >= 41 && s.stats.Reputation >= 35 && (s.flags.drill || s.flags.clearedLedger || s.flags.auditOrdered),
    text: (s) => `The ministry offers you a permanent command before the regiment's boots have dried. The appointment is written in plain ink rather than announced with a band. You accept it after asking that the Third Foot's arrears be attached to the order. The clerk says that is not how promotions are recorded. You reply that it is how this one will be remembered.

The company gathers outside the barracks. Some men salute. Some do not. Hales hands you the old drill book, its cover split at the spine and its pages marked with mud. Venn tells you that a command is an obligation that keeps finding new names. You have learned that rank can open a gate, but it cannot make the people behind it trust the road you choose.

Your next regiment will inherit the same arguments: powder against food, speed against care, obedience against judgment. You will have more authority and no more certainty. The campaign has not made you a hero. It has made you answerable, in public, for the lives that move when you speak. You take the book, and the company takes its place behind you.`,
  },
  {
    title: 'The inspector’s warrant',
    when: (s) => s.stats.Tactics >= 48 && s.stats.Loyalty >= 44 && (s.flags.dryPowder || s.flags.inquiryCleared || s.flags.sapperLine),
    text: (s) => `Two weeks after the border crossing, a sealed warrant arrives from the Ordnance Board—not a frontier regiment, but an appointment as **Provincial Inspector of Powder and Stores**. Someone on the inquiry board remembered the dry barrels at Sable Mill and the receipts that survived the rain.

Major Venn walks with you to the coach step. He says the army will miss a steady line officer, then adds that a bad powder keg kills more men than a bad colonel. Hales sends a clean pair of brass scales wrapped in oilcloth as a parting gift from the Third Foot.

You spend the next five winters riding between stone magazines, breaking caked barrels in the yard, and checking every quartermaster's column against the bread on the men's plates. It is quieter work than the bastion, yet every dry pan at the front carries your mark.`,
  },
  {
    title: 'The road home',
    when: (s) => s.stats.Reputation >= 29 || s.stats.Loyalty >= 42,
    text: (s) => `You leave the western army alive, though the campaign has taken its fee in scars, hearing loss, or the long ache that arrives whenever rain gathers. Your orders send you home with a small escort and a packet of reports. The empire is already printing its victory. The villages are already counting what it cost them. Between those accounts are the people you remember: a brother at the gate, a tired horse, a schoolteacher beside a well, a private whose name almost vanished into a ledger.

You carry no grand answer back. You carry habits. You read the list twice before signing. You make a plan that includes a way out. You ask who will have to pay for the order after the officer who gave it has moved on. Some days these habits save lives. Some days they only let you see clearly what cannot be saved.

At the capital, a clerk asks whether you would serve again. You say yes, after a pause long enough to make the answer honest. There will be another march, another shortage, another order written by someone who does not have to stand in the mud. You have not become untouched by the work. You have become a person who knows the weight of saying yes.`,
  },
  {
    title: 'A name under erasure',
    when: () => true,
    text: (s) => `The final report uses the phrase “temporary excess of zeal.” It does not say whose zeal, or whose excess. Your commission is suspended while a board reviews the bridge, the siege, and the entries in the company ledger. By the time the review ends, the army has another campaign to organize and no patience for an officer whose account takes more than one page.

You are not sent to prison. You are not publicly disgraced. You are simply left out of the next order. The distinction matters to the people who still have a uniform; it does not matter to the men who were made to carry a debt they never chose. Some of them write to you. Some never do. You keep the letters that arrive and the reports that did not.

Years later, a young clerk asks why you left service. You tell him the truth in the least dramatic words you can find: you made decisions, some worked, and the people with power preferred a cleaner story. Then you put your name on the back of the old drill book. The ink takes slowly. For once, nobody asks you to hurry.`,
  },
];

const powder = {
  id: 'powder',
  title: 'The Powder Officer',
  initial: { Valour: 30, Command: 30, Tactics: 30, Loyalty: 30, Reputation: 30, Health: 90 },
  chapters,
  endings,
};

export default powder;
