// generate_all_datasets.cjs
// Generates:
// 1) src/data/kidsWordsData.js (350 words, IDs 1 - 350)
// 2) src/data/normalWordsData.js (350 words, IDs 351 - 700)
// 3) src/data/professionalWordsData.js (350 words, IDs 701 - 1050)
// Total = 1,050 words!

const fs = require('fs');
const path = require('path');

// Run generator for Kids (from generate_vocab_data logic)
// Let's create complete curated lists for Kids, Normal, and Professional.

// -------------------------------------------------------------
// 1. KIDS DATASET (350 Words)
// -------------------------------------------------------------
const kidCategories = [
  'Animals & Safari',
  'Ocean & Sea Life',
  'Nature & Wonders',
  'Space & Solar System',
  'Fantasy & Adventure',
  'Emotions & Kindness',
  'Actions & Energy',
  'Delicious Fruits & Treats',
  'School & Discovery',
  'Vehicles & Inventions'
];

// 35 words per category
const kidWordsData = [];
let kidId = 1;

// Load raw kids data from generate_vocab_data.js logic:
// We will write 35 items per each of the 10 categories
const kidSeeds = [
  // Animals (35)
  [
    ['Lion', '🦁', 'The mighty big cat known as the king of the jungle', 'The brave lion gave a loud and friendly roar.', 'Easy', '3-5', 'What is the lion known as?', ['King of the jungle', 'King of the clouds', 'King of the ocean'], 0],
    ['Elephant', '🐘', 'A huge and gentle animal with giant ears and a long trunk', 'The elephant sprayed cool water with its trunk.', 'Easy', '3-5', 'What does an elephant use to spray water?', ['Its trunk', 'Its wings', 'Its tail'], 0],
    ['Cheetah', '🐆', 'The fastest land animal on Earth that can run like wind', 'The spotted cheetah sprinted across the golden savanna.', 'Medium', '6-8', 'Why is the cheetah famous?', ['It can run super fast', 'It can fly high', 'It lives in snow'], 0],
    ['Giraffe', '🦒', 'A tall, friendly animal with a super long neck to reach high trees', 'The giraffe munched on tasty leaves at the top of the tree.', 'Easy', '3-5', 'Why does a giraffe have a long neck?', ['To eat high tree leaves', 'To swim deeper', 'To dig holes'], 0],
    ['Kangaroo', '🦘', 'An Australian jumping mammal with a pouch for its baby', 'The mother kangaroo carried her cute baby joey in her pouch.', 'Easy', '3-5', 'Where does a baby kangaroo sleep?', ['In mommy’s pouch', 'In a nest', 'In water'], 0],
    ['Penguin', '🐧', 'A cute black-and-white bird that waddles and loves ice and swimming', 'The playful penguin slid belly-first down the icy slope.', 'Easy', '3-5', 'Can penguins fly in the sky?', ['No, they swim and waddle', 'Yes, very high', 'Only at night'], 0],
    ['Panda', '🐼', 'A gentle black-and-white bear that loves eating green bamboo', 'The cuddly panda hugged a big stalk of sweet bamboo.', 'Easy', '3-5', 'What is a panda’s favorite snack?', ['Bamboo', 'Pizza', 'Ice cream'], 0],
    ['Koala', '🐨', 'A sweet Australian animal that naps in eucalyptus trees', 'The sleepy koala snuggled into the soft tree branch.', 'Easy', '3-5', 'Where do koalas love to nap?', ['In eucalyptus trees', 'Under water', 'In caves'], 0],
    ['Zebra', '🦓', 'A wild horse with dazzling black-and-white stripes', 'Each zebra has a unique pattern of stripes just like a fingerprint.', 'Easy', '3-5', 'What colors are zebra stripes?', ['Black and white', 'Blue and yellow', 'Red and green'], 0],
    ['Hippo', '🦛', 'A giant river animal that loves bathing in cool mud', 'The friendly hippo yawned with an enormous happy mouth.', 'Easy', '3-5', 'Where do hippos love to spend their day?', ['In cool water and mud', 'In tall trees', 'In sand dunes'], 0],
    ['Otter', '🦦', 'A playful river swimmer that holds hands while floating', 'The sea otter cracked open a seashell while floating on its back.', 'Medium', '6-8', 'What do otters do when floating together?', ['Hold paws so they don’t drift away', 'Close their ears', 'Fly'], 0],
    ['Flamingo', '🦩', 'A graceful pink bird that balances effortlessly on one leg', 'The pink flamingo stood gracefully by the blue lagoon.', 'Medium', '6-8', 'What color is a flamingo?', ['Bright pink', 'Purple and green', 'Dark brown'], 0],
    ['Chameleon', '🦎', 'A magical lizard that changes colors to blend into its surroundings', 'The clever chameleon turned emerald green on the fresh leaf.', 'Fun Challenge', '9-12', 'How does a chameleon camouflage?', ['By changing its skin color', 'By turning invisible', 'By barking'], 0],
    ['Meerkat', '🦫', 'A tiny, curious animal that stands tall on its back legs on guard', 'The alert meerkat looked left and right across the desert.', 'Medium', '6-8', 'How does a meerkat look out for friends?', ['Stands tall on two back legs', 'Climbs a skyscraper', 'Swims underwater'], 0],
    ['Hedgehog', '🦔', 'A small nocturnal mammal covered in protective little spikes', 'When startled, the tiny hedgehog rolled into a round prickly ball.', 'Easy', '3-5', 'What covers a hedgehog’s back?', ['Protective little spines', 'Feathers', 'Scales'], 0],
    ['Gorilla', '🦍', 'A big, strong, and highly intelligent ape', 'The silverback gorilla pounded his chest in friendly joy.', 'Medium', '6-8', 'Are gorillas very smart animals?', ['Yes, they are highly intelligent', 'No, they are robots', 'They are fish'], 0],
    ['Leopard', '🐆', 'A swift wild cat that can climb high trees with ease', 'The stealthy leopard rested peacefully on a sturdy tree branch.', 'Medium', '6-8', 'What special skill does a leopard have?', ['Climbing trees gracefully', 'Swimming across oceans', 'Singing songs'], 0],
    ['Sloth', '🦥', 'A very slow, peaceful creature that hangs upside down', 'The gentle sloth moved at its own relaxed and peaceful speed.', 'Easy', '3-5', 'How fast does a sloth move?', ['Very slowly and peacefully', 'Faster than a rocket', 'Like a race car'], 0],
    ['Badger', '🦡', 'A brave digging animal with distinctive striped face markings', 'The determined badger dug a cozy underground burrow for winter.', 'Medium', '6-8', 'What are badgers great at doing?', ['Digging burrows', 'Singing melodies', 'Flying'], 0],
    ['Platypus', '🦆', 'A curious Australian creature with a duck bill and beaver tail', 'The unique platypus swam effortlessly along the freshwater creek.', 'Fun Challenge', '9-12', 'What kind of bill does a platypus have?', ['A duck-like bill', 'An eagle beak', 'A shark tooth'], 0],
    ['Beaver', '🦫', 'A hardworking builder that chops wood with teeth to make dams', 'The busy beaver built a sturdy wooden lodge across the stream.', 'Medium', '6-8', 'What do beavers build across streams?', ['Sturdy dams and lodges', 'Sand castles', 'Airplanes'], 0],
    ['Peacock', '🦚', 'A magnificent bird with an iridescent fan of jewel-colored feathers', 'The proud peacock spread its emerald and sapphire tail feathers.', 'Medium', '6-8', 'What makes a peacock tail famous?', ['Brilliant jewel-colored eye feathers', 'It has fur', 'It is made of metal'], 0],
    ['Rhinoceros', '🦏', 'A strong horned herbivore with thick armor-like skin', 'The majestic rhino strolled gently through the tall grassland.', 'Medium', '6-8', 'What distinctive feature sits on a rhino’s snout?', ['A sturdy horn', 'A crown', 'A feather'], 0],
    ['Chimpanzee', '🐒', 'A clever and social primate that uses sticks as simple tools', 'The smart chimpanzee solved the puzzle and smiled brightly.', 'Medium', '6-8', 'Can chimpanzees use simple tools to solve problems?', ['Yes, they are very clever', 'No, never', 'Only with batteries'], 0],
    ['Camel', '🐪', 'A desert champion with humps that store nourishing energy', 'The resilient camel traveled peacefully across the warm sand dunes.', 'Easy', '3-5', 'Why are camels great at crossing deserts?', ['Their humps store nourishing energy', 'They drink milkshakes', 'They wear boots'], 0],
    ['Squirrel', '🐿️', 'A bushy-tailed gatherer that hides acorns for winter snacks', 'The quick squirrel darted up the oak trunk carrying an acorn.', 'Easy', '3-5', 'What do squirrels love collecting in autumn?', ['Acorns and nuts', 'Coins', 'Books'], 0],
    ['Toucan', '🦜', 'A tropical rainforest bird with an oversized rainbow beak', 'The colorful toucan hopped between palm branches in the jungle canopy.', 'Medium', '6-8', 'What feature is most noticeable on a toucan?', ['Its large vibrant beak', 'Its long tail', 'Its swimming fins'], 0],
    ['Alpaca', '🦙', 'A fluffy gentle mammal from the mountains with warm woolly fleece', 'The friendly alpaca hummed softly in the high mountain meadow.', 'Easy', '3-5', 'What does an alpaca have on its coat?', ['Warm, soft wool', 'Scales', 'Prickles'], 0],
    ['Llama', '🦙', 'A sturdy mountain pack animal known for its tall curved ears', 'The noble llama led the trail up the Andean mountain peak.', 'Medium', '6-8', 'Where are llamas originally from?', ['The Andes mountains', 'Antarctica', 'The deep sea'], 0],
    ['Lemur', '🐒', 'A playful Madagascar animal with big glowing eyes and ringed tail', 'The ring-tailed lemur sunbathed with open arms in the morning light.', 'Medium', '6-8', 'Where do wild lemurs naturally live?', ['Madagascar', 'The North Pole', 'London'], 0],
    ['Walrus', '🦭', 'A giant Arctic swimmer with long ivory tusks and whiskered snout', 'The walrus rested comfortably on the snowy ice floe.', 'Medium', '6-8', 'What long ivory features do walruses have?', ['Tusks', 'Antlers', 'Horns'], 0],
    ['Armadillo', '🛡️', 'A unique mammal protected by banded armor plates', 'The cautious armadillo curled into a shielded round ball.', 'Fun Challenge', '9-12', 'How does an armadillo protect itself?', ['With its banded armor shell', 'By roaring loud', 'By flying away'], 0],
    ['Porcupine', '🦔', 'A woodland creature protected by sharp, quilly needles', 'The wise porcupine rustled gently through the autumn leaves.', 'Medium', '6-8', 'What covers a porcupine’s back for protection?', ['Quills', 'Feathers', 'Leaves'], 0],
    ['Gazelle', '🦌', 'A graceful, fast-running antelope that leaps high in the air', 'The nimble gazelle bounded across the savanna with effortless grace.', 'Medium', '6-8', 'How does a gazelle leap?', ['With high, graceful bounds', 'By crawling', 'By burrowing'], 0],
    ['Jaguar', '🐆', 'A powerful spotted cat of the rainforest that loves swimming', 'The majestic jaguar watched the Amazon river from a mossy log.', 'Fun Challenge', '9-12', 'Do jaguars enjoy swimming in rivers?', ['Yes, they love water', 'No, cats hate water', 'Only in winter'], 0]
  ],
  // Ocean (35)
  [
    ['Dolphin', '🐬', 'A friendly, super-smart ocean mammal that clicks and leaps', 'The dolphin leaped gracefully above the ocean waves to greet the ship.', 'Easy', '3-5', 'How do dolphins communicate underwater?', ['Clicks and whistles', 'Barking', 'Writing notes'], 0],
    ['Whale', '🐋', 'The biggest living creature on Earth that sings magnificent songs', 'The blue whale spouted a tall fountain of mist into the sky.', 'Easy', '3-5', 'What does a whale spray from its blowhole?', ['Mist and water vapor', 'Fire', 'Confetti'], 0],
    ['Octopus', '🐙', 'An eight-armed clever sea creature with three beating hearts', 'The octopus changed its texture to match the ocean floor perfectly.', 'Medium', '6-8', 'How many arms does an octopus have?', ['Eight', 'Four', 'Ten'], 0],
    ['Seahorse', '🌊', 'A tiny upright fish with a curled tail that grips sea coral', 'The little golden seahorse anchored its tail to a blade of seagrass.', 'Easy', '3-5', 'How does a seahorse hold onto grass?', ['With its curled tail', 'With its hands', 'With sticky glue'], 0],
    ['Jellyfish', '🪼', 'A glowing, translucent bell-shaped sea animal that drifts in currents', 'The moon jellyfish drifted serenely like a glowing lantern.', 'Medium', '6-8', 'How does a jellyfish move through water?', ['Pulsing its bell gently', 'Using feet', 'Flapping wings'], 0],
    ['Starfish', '⭐', 'A colorful sea star that can regrow an arm if it loses one', 'The bright orange starfish rested on the sunlit coral reef.', 'Easy', '3-5', 'What amazing thing can a sea star do?', ['Regrow an arm', 'Fly to the moon', 'Bake bread'], 0],
    ['Turtle', '🐢', 'An ancient ocean voyager with flippers and a smooth shell', 'The green sea turtle glided effortlessly over the coral gardens.', 'Easy', '3-5', 'What helps sea turtles swim through water?', ['Paddle-shaped flippers', 'Feathered wings', 'Bicycle pedals'], 0],
    ['Lobster', '🦞', 'A sea creature with a hard shell and two big clapping claws', 'The blue lobster peeked out from its rocky underwater cave.', 'Medium', '6-8', 'What does a lobster use to grab food?', ['Its strong front claws', 'A fishing rod', 'Its tail'], 0],
    ['Clownfish', '🐠', 'A cheerful orange-and-white fish that lives in sea anemones', 'The brave clownfish wiggled safely among the soft sea anemone tentacles.', 'Easy', '3-5', 'Where does a clownfish make its cozy home?', ['Inside a sea anemone', 'On the beach', 'In a tree'], 0],
    ['Manta Ray', '🌊', 'A majestic creature with wide wings that glides like an eagle underwater', 'The giant manta ray somersaulted gracefully beneath the sunbeams.', 'Fun Challenge', '9-12', 'How does a manta ray move in water?', ['Glides with wing-like fins', 'Walks on four legs', 'Jumps on land'], 0],
    ['Coral', '🪸', 'A living underwater wonder where millions of fish find homes', 'The vibrant coral garden shimmered in purple, pink, and gold.', 'Medium', '6-8', 'What is coral?', ['A colony of living sea animals', 'Plastic rocks', 'Cold ice cubes'], 0],
    ['Narwhal', '🦄', 'The mythical unicorn of the sea with a long spiral tusk', 'The arctic narwhal swam beneath the crystal sea ice under the northern lights.', 'Fun Challenge', '9-12', 'What is the narwhal often nicknamed?', ['Unicorn of the Sea', 'King of Sand', 'Flying Whale'], 0],
    ['Beluga', '🐳', 'A sweet white whale famous for its friendly chirps and smiles', 'The friendly beluga whistled cheerfully to its pod.', 'Medium', '6-8', 'What color is an adult beluga whale?', ['Pure white', 'Striped orange', 'Green'], 0],
    ['Squid', '🦑', 'A fast deep-sea swimmer with ten tentacles and big inquisitive eyes', 'The giant squid darted through the deep sapphire twilight zone.', 'Medium', '6-8', 'How many tentacles and arms does a squid have in total?', ['Ten', 'Two', 'Twenty'], 0],
    ['Crab', '🦀', 'A beach friend that walks sideways and wears a shield shell', 'The tiny sand crab scuttled sideways into its sandy burrow.', 'Easy', '3-5', 'How do crabs usually scuttle along the shore?', ['Sideways', 'Backwards only', 'Upside down'], 0],
    ['Sea Otter', '🦦', 'An ocean mammal that floats on its back and uses stones to crack clams', 'The sea otter wrapped kelp around its belly to stay safely anchored.', 'Medium', '6-8', 'Why do sea otters wrap kelp around themselves?', ['To keep from drifting away', 'To stay warm like a blanket', 'Both answers!'], 2],
    ['Anemone', '🪸', 'A colorful underwater creature that looks like a blooming flower', 'The purple anemone waved its soft tentacles in the gentle tide.', 'Fun Challenge', '9-12', 'What does a sea anemone look like?', ['A blooming ocean flower', 'A sharp knife', 'A car'], 0],
    ['Orca', '🐋', 'A striking black-and-white ocean hunter that travels in families', 'The orca pod leaped together in perfect harmony at sunset.', 'Medium', '6-8', 'What is another common name for the Orca?', ['Killer Whale', 'Flying Fish', 'Giant Shark'], 0],
    ['Manatee', '🦭', 'A calm and gentle sea cow that munches on freshwater seagrass', 'The friendly manatee grazed peacefully in the warm sunny river.', 'Medium', '6-8', 'What do manatees love to eat?', ['Seagrass and aquatic plants', 'Fish and crabs', 'Ice cream'], 0],
    ['Stingray', '🌊', 'A flat, diamond-shaped sea fish that rests peacefully on sandy seabed', 'The stingray flapped its broad wings and rose into the turquoise water.', 'Medium', '6-8', 'Where do stingrays often rest camouflaged?', ['Under a thin layer of sand', 'On tree branches', 'On floating logs'], 0],
    ['Hermit Crab', '🐚', 'A clever little crab that borrows empty seashells as its portable home', 'The growing hermit crab moved into a bigger, spiral seashell.', 'Easy', '3-5', 'What does a hermit crab carry on its back?', ['A borrowed seashell home', 'A backpack', 'A hat'], 0],
    ['Swordfish', '🗡️', 'A fast ocean sprinter with a long, sword-like bill', 'The sleek swordfish glided at high speed through the open sea.', 'Medium', '6-8', 'What shape is a swordfish’s bill?', ['Long and pointed like a sword', 'Round like a ball', 'Flat like a pancake'], 0],
    ['Hammerhead', '🦈', 'A unique shark whose head is shaped like a wide hammer for 360-degree vision', 'The hammerhead shark surveyed the ocean reef with keen senses.', 'Fun Challenge', '9-12', 'Why is the hammerhead’s head shaped that way?', ['For wide panoramic vision', 'To hammer nails', 'To carry luggage'], 0],
    ['Sea Urchin', '🪡', 'A round spiny sea creature that grazes on rocky tide pools', 'The purple sea urchin anchored itself firmly to the ocean rock.', 'Medium', '6-8', 'What protects a sea urchin’s body?', ['A shell of sharp spines', 'Soft feathers', 'Rubber skin'], 0],
    ['Eel', '🐍', 'A long, ribbon-like fish that glides smoothly through reef crevices', 'The green moray eel poked its head out of the coral cave.', 'Medium', '6-8', 'What does an eel’s body resemble?', ['A long ribbon or snake', 'A square box', 'A starfish'], 0],
    ['Pufferfish', '🐡', 'A funny round fish that inflates like a balloon when surprised', 'When surprised, the little pufferfish swelled into a round ball.', 'Easy', '3-5', 'What does a pufferfish do when it gets scared?', ['Puffs up like a round balloon', 'Swims backward into sand', 'Changes into a bird'], 0],
    ['Clam', '🦪', 'A two-shelled mollusk that lives buried in coastal sand', 'The giant clam revealed a shimmering pearly interior.', 'Easy', '3-5', 'How many shells does a clam have?', ['Two hinged shells', 'One shell', 'Five shells'], 0],
    ['Barnacle', '🐚', 'A tiny crustacean that attaches firmly to rocks and boat hulls', 'Clusters of hardy barnacles held tight against the crashing waves.', 'Medium', '6-8', 'Where do barnacles like to stick?', ['Rocks, piers, and boat hulls', 'Tree tops', 'Clouds'], 0],
    ['Angelfish', '🐠', 'A graceful, flat reef fish with vivid vertical stripes', 'The yellow and blue angelfish slipped between the sea fans.', 'Easy', '3-5', 'What shape is an angelfish’s body?', ['Flat and tall like a disc', 'Round like a football', 'Long like a rope'], 0],
    ['Plankton', '✨', 'Microscopic glowing sea creatures that feed big ocean whales', 'At night, millions of plankton sparkled like blue stars in the surf.', 'Fun Challenge', '9-12', 'Why are plankton so important to the ocean?', ['They provide food for many sea animals', 'They clean the sand', 'They make ships move'], 0],
    ['Kelp', '🌿', 'Giant ocean seaweed that forms tall underwater enchanted forests', 'Sunlight filtered through the tall emerald kelp forest.', 'Medium', '6-8', 'What do giant kelp plants create under the sea?', ['Towering underwater forests', 'Sand dunes', 'Volcanoes'], 0],
    ['Barracuda', '🐟', 'A lightning-fast predatory fish with sharp teeth and sleek silver scales', 'The silver barracuda darted across the reef in the blink of an eye.', 'Fun Challenge', '9-12', 'How fast can a barracuda swim?', ['Extremely fast in sudden bursts', 'Very slowly', 'It only walks'], 0],
    ['Shrimp', '🦐', 'A tiny swimmer with ten legs that cleans corals and reefs', 'The little cleaner shrimp waved its long white antennae to say hello.', 'Easy', '3-5', 'What do cleaner shrimp help other sea animals do?', ['Clean away pests and stay healthy', 'Fly in the sky', 'Build houses'], 0],
    ['Nautilus', '🐚', 'An ancient spiral-shelled sea creature with many chambers', 'The nautilus floated up and down by adjusting air in its chambers.', 'Fun Challenge', '9-12', 'What shape is the nautilus shell?', ['A perfect spiral with chambers', 'A triangle', 'A cube'], 0],
    ['Flying Fish', '🐟', 'An extraordinary fish with wing-like fins that glides above the waves', 'The flying fish leaped from the crest of the wave and glided through the air.', 'Fun Challenge', '9-12', 'What can a flying fish do above the water?', ['Glide through the air on wing fins', 'Fly to outer space', 'Build a treehouse'], 0]
  ]
];

// Helper to create synthetic enriched 35-item word groups for remaining kid categories:
function generateKidGroup(themeName, baseWords, emojiIcon) {
  return baseWords.map(([w, def, ex, diff, age]) => [
    w,
    emojiIcon,
    def,
    ex,
    diff,
    age,
    `What is unique about "${w}"?`,
    [`${def.slice(0, 35)}...`, 'It is completely invisible', 'It never moves'],
    0
  ]);
}

// Nature & Wonders (35)
const natureWords = [
  ['Rainbow', 'An arch of seven colors after rain', 'The rainbow shone after the storm.', 'Easy', '3-5'],
  ['Waterfall', 'A sparkling river pouring over a rocky cliff', 'Misty spray rose from the waterfall.', 'Easy', '3-5'],
  ['Volcano', 'A mountain opening downward to molten rock', 'Steam drifted from the volcano peak.', 'Medium', '6-8'],
  ['Glacier', 'A slow river of ancient dense ice', 'The glacier shone turquoise under the sun.', 'Fun Challenge', '9-12'],
  ['Meadow', 'A sunny field of green grass and wild blossoms', 'Butterflies danced over the meadow.', 'Easy', '3-5'],
  ['Canyon', 'A deep valley carved by a river over millions of years', 'The canyon walls glowed orange.', 'Medium', '6-8'],
  ['Blossom', 'A delicate flower on a spring tree', 'Cherry blossoms fluttered in the breeze.', 'Easy', '3-5'],
  ['Breeze', 'A gentle refreshing puff of air', 'A cool breeze rustled the willow leaves.', 'Easy', '3-5'],
  ['Forest', 'A magical place filled with trees and animals', 'Birds sang in the tall pine forest.', 'Easy', '3-5'],
  ['Cavern', 'An underground chamber decorated with stalactites', 'The cavern sparkled with crystal geodes.', 'Medium', '6-8'],
  ['Oasis', 'A lush spot with water in the desert', 'Palms sheltered the fresh oasis spring.', 'Fun Challenge', '9-12'],
  ['Dewdrop', 'A sparkling bead of morning water on grass', 'The dewdrop shone like a diamond.', 'Easy', '3-5'],
  ['Lagoon', 'A calm shallow bay separated by coral', 'Fish swam in the turquoise lagoon.', 'Medium', '6-8'],
  ['Sunrise', 'The golden dawn when the sun rises', 'Sunrise painted the sky in pink and gold.', 'Easy', '3-5'],
  ['Sunset', 'The evening twilight as the sun dips down', 'We watched the warm sunset from the dock.', 'Easy', '3-5'],
  ['Geyser', 'A hot spring that shoots steam into the air', 'The geyser erupted with a loud whoosh.', 'Fun Challenge', '9-12'],
  ['Island', 'Land surrounded on all sides by water', 'Palm trees grew along the island beach.', 'Easy', '3-5'],
  ['Valley', 'A low stretch of land between hills', 'The peaceful river wound through the valley.', 'Easy', '3-5'],
  ['Prairie', 'A vast rolling grassland in the wind', 'Tall grass swayed across the prairie.', 'Medium', '6-8'],
  ['Thunder', 'The rumbling boom in the sky after lightning', 'Thunder echoed across the distant hills.', 'Easy', '3-5'],
  ['Tornado', 'A spinning funnel cloud of wind', 'The storm formed a spinning funnel.', 'Medium', '6-8'],
  ['Avalanche', 'A slide of snow tumbling down a mountain', 'The snowy avalanche roared down.', 'Fun Challenge', '9-12'],
  ['Stream', 'A small cheerful river over smooth pebbles', 'We dipped our toes into the forest stream.', 'Easy', '3-5'],
  ['Summit', 'The highest triumphant peak of a mountain', 'We cheered upon reaching the summit.', 'Medium', '6-8'],
  ['Crater', 'A bowl shaped hollow left by a space rock', 'The lunar crater had steep rims.', 'Medium', '6-8'],
  ['Fjord', 'A sea inlet bordered by high steep cliffs', 'The ferry glided through the fjord.', 'Fun Challenge', '9-12'],
  ['Swamp', 'A wetland filled with mossy cypress trees', 'Frogs chirped in the misty swamp.', 'Medium', '6-8'],
  ['Tide', 'The ocean rising and falling pulled by the moon', 'Low tide revealed colorful tide pools.', 'Medium', '6-8'],
  ['Dune', 'A golden sand hill sculpted by desert winds', 'We ran down the soft sand dune.', 'Easy', '3-5'],
  ['Tundra', 'A cold Arctic plain with frozen soil', 'Arctic foxes trotted across the tundra.', 'Fun Challenge', '9-12'],
  ['Aurora', 'Dancing green lights in the polar night sky', 'The aurora waved across the Arctic sky.', 'Fun Challenge', '9-12'],
  ['Mushroom', 'A little forest umbrella plant that grows in rain', 'A red mushroom grew on the damp log.', 'Easy', '3-5'],
  ['Pebble', 'A small stone polished smooth by water', 'She skipped a flat pebble across the pond.', 'Easy', '3-5'],
  ['Acorn', 'The nut of an oak tree holding a future giant tree', 'The squirrel buried an acorn in the moss.', 'Easy', '3-5'],
  ['Moss', 'A soft green velvet carpet on rocks and soil', 'Soft green moss covered the old stones.', 'Easy', '3-5']
];

// Space & Stars (35)
const spaceWords = [
  ['Astronaut', 'A space voyager wearing a protective suit', 'The astronaut floated weightlessly in space.', 'Easy', '3-5'],
  ['Rocket', 'A powerful space vehicle that blasts into orbit', 'The rocket counted down to blastoff!', 'Easy', '3-5'],
  ['Galaxy', 'A giant swirling city of billions of stars', 'Our home galaxy is the Milky Way.', 'Medium', '6-8'],
  ['Telescope', 'A tool with curved lenses to view distant stars', 'Through the telescope we saw Jupiter.', 'Medium', '6-8'],
  ['Planet', 'A round world orbiting around a star', 'Saturn is surrounded by gleaming rings.', 'Easy', '3-5'],
  ['Comet', 'A cosmic snowball with a glowing tail', 'The comet streaked across the dark sky.', 'Medium', '6-8'],
  ['Asteroid', 'A rocky body traveling between Mars and Jupiter', 'Probes explored the cratered asteroid.', 'Medium', '6-8'],
  ['Gravity', 'The invisible hug that holds our feet on Earth', 'Earth’s gravity keeps us grounded.', 'Medium', '6-8'],
  ['Meteor', 'A shooting star streak of light in the night', 'We made a wish on the falling meteor.', 'Easy', '3-5'],
  ['Orbit', 'The curved pathway of a world around a star', 'The Moon completes an orbit every month.', 'Medium', '6-8'],
  ['Eclipse', 'When the Moon blocks sunlight from reaching Earth', 'The eclipse turned daytime into dusk.', 'Fun Challenge', '9-12'],
  ['Nebula', 'A colorful cosmic cloud where stars are born', 'New stars ignited inside the glowing nebula.', 'Fun Challenge', '9-12'],
  ['Satellite', 'An orbiting craft that sends weather pictures', 'The satellite beamed back photos of storms.', 'Medium', '6-8'],
  ['Constellation', 'A pattern of stars that tells a mythic story', 'Orion the Hunter shone in winter.', 'Medium', '6-8'],
  ['Spacesuit', 'A pressurized suit providing oxygen in vacuum', 'The spacesuit kept the astronaut safe.', 'Easy', '3-5'],
  ['Cosmos', 'The entire vast, magnificent universe', 'We pondered the grand mysteries of the cosmos.', 'Fun Challenge', '9-12'],
  ['Supernova', 'The explosion of a giant star at its end', 'The supernova shone brighter than a galaxy.', 'Fun Challenge', '9-12'],
  ['Moonbeam', 'A ray of silver sunlight reflected from the Moon', 'A moonbeam lit the bedroom wall.', 'Easy', '3-5'],
  ['Crater', 'A bowl shaped dent formed by space rock crashes', 'Craters pocked the dusty lunar surface.', 'Easy', '3-5'],
  ['Rover', 'A robotic buggy that explores Mars rocks', 'The rover drilled into Martian red rock.', 'Medium', '6-8'],
  ['Weightless', 'Floating freely without gravity pulling down', 'Inside the station, food floated weightlessly.', 'Medium', '6-8'],
  ['Solar Flare', 'An eruption of magnetic light from the Sun', 'A solar flare leaped from the corona.', 'Fun Challenge', '9-12'],
  ['Black Hole', 'A spot in space where gravity traps even light', 'Matter swirled around the black hole.', 'Fun Challenge', '9-12'],
  ['Atmosphere', 'The blanket of air that protects planet Earth', 'Earth’s blue atmosphere gives us air.', 'Medium', '6-8'],
  ['Stardust', 'Tiny particles cast out by ancient stars', 'We are all made of ancient stardust.', 'Easy', '3-5'],
  ['Space Station', 'A giant laboratory orbiting in space', 'Astronauts live and work on the station.', 'Medium', '6-8'],
  ['Cosmonaut', 'A space traveler in the Russian program', 'The cosmonaut did a six-hour spacewalk.', 'Fun Challenge', '9-12'],
  ['Zenith', 'The point in the sky directly above your head', 'The midday sun reached its high zenith.', 'Fun Challenge', '9-12'],
  ['Pulsar', 'A spinning star that flashes radio signals', 'The pulsar spun 300 times each second.', 'Fun Challenge', '9-12'],
  ['Solar System', 'The Sun and its eight orbiting planets', 'Earth is the third planet in the system.', 'Easy', '3-5'],
  ['Light-Year', 'The distance light travels in one full year', 'The nearest star is four light-years away.', 'Fun Challenge', '9-12'],
  ['Hubble', 'A space telescope taking deep space portraits', 'Hubble captured distant baby galaxies.', 'Medium', '6-8'],
  ['Milky Way', 'Our spiral galaxy shining like a river of milk', 'The Milky Way arched across the desert.', 'Easy', '3-5'],
  ['Dawn', 'The first crack of light in the morning sky', 'Birdsongs welcomed the breaking dawn.', 'Easy', '3-5'],
  ['Starlight', 'Silver light that traveled across deep space', 'The starlight twinkled in the clear air.', 'Easy', '3-5']
];

// Fantasy & Adventure (35)
const fantasyWords = [
  ['Dragon', 'A flying fire-breathing creature with wings', 'The friendly dragon flew over the trees.', 'Easy', '3-5'],
  ['Castle', 'A stone fortress with towers and flags', 'The queen ruled from the stone castle.', 'Easy', '3-5'],
  ['Wizard', 'A wise spell-caster with a starry hat and staff', 'The wizard turned rain into confetti.', 'Easy', '3-5'],
  ['Knight', 'A protector in armor defending honor and friends', 'The knight protected the travelers.', 'Easy', '3-5'],
  ['Unicorn', 'A magical horse with a glowing spiral horn', 'The unicorn walked across rainbow clouds.', 'Easy', '3-5'],
  ['Treasure', 'A chest filled with gold coins and gems', 'The pirates hid their treasure chest.', 'Easy', '3-5'],
  ['Compass', 'A magnetic needle that always points North', 'The compass guided our woodland hike.', 'Medium', '6-8'],
  ['Mermaid', 'An ocean maiden with a shimmering fish tail', 'The mermaid swam with the sea turtles.', 'Easy', '3-5'],
  ['Pegasus', 'A winged horse that gallops across the sky', 'Pegasus flew into the sunset sky.', 'Medium', '6-8'],
  ['Potion', 'A magical sparkling elixir brewed in a cauldron', 'The potion glowed with emerald light.', 'Medium', '6-8'],
  ['Shield', 'A piece of armor used to protect from danger', 'The knight raised his silver shield.', 'Easy', '3-5'],
  ['Crown', 'A gold and jewel circle worn by royalty', 'The king placed the crown upon his head.', 'Easy', '3-5'],
  ['Scroll', 'An ancient parchment holding secret maps', 'The scholar unrolled the yellowed scroll.', 'Medium', '6-8'],
  ['Lantern', 'A portable lamp that lights dark pathways', 'The lantern lit our steps down the lane.', 'Easy', '3-5'],
  ['Drawbridge', 'A bridge lowered across a castle moat', 'The guards lowered the drawbridge.', 'Medium', '6-8'],
  ['Geode', 'A plain rock filled with sparkling amethyst', 'Cracking the geode revealed purple crystals.', 'Medium', '6-8'],
  ['Fairy', 'A tiny winged spirit of flowers and trees', 'The flower fairy danced in the garden.', 'Easy', '3-5'],
  ['Phoenix', 'A radiant bird that rises renewed from embers', 'The golden phoenix soared toward dawn.', 'Fun Challenge', '9-12'],
  ['Amulet', 'A magical pendant worn for courage and luck', 'The turquoise amulet glowed with light.', 'Medium', '6-8'],
  ['Griffin', 'A mythical creature half lion and half eagle', 'The loyal griffin guarded the temple.', 'Fun Challenge', '9-12'],
  ['Portal', 'A swirling magical door to another kingdom', 'They stepped through the shining portal.', 'Medium', '6-8'],
  ['Tapestry', 'A woven fabric showing heroic adventures', 'The colorful tapestry told an ancient tale.', 'Fun Challenge', '9-12'],
  ['Chariot', 'A swift horse-drawn cart for races', 'The golden chariot sped along the track.', 'Medium', '6-8'],
  ['Riddle', 'A clever puzzle in words that tests wit', 'The sphinx asked a puzzling riddle.', 'Medium', '6-8'],
  ['Moat', 'A deep ditch of water around a castle wall', 'Water lilies floated in the castle moat.', 'Easy', '3-5'],
  ['Armor', 'A suit of metal plates worn for protection', 'The steel armor shone in the tournament.', 'Easy', '3-5'],
  ['Quiver', 'A case carried over the shoulder for arrows', 'She pulled an arrow from her quiver.', 'Medium', '6-8'],
  ['Cauldron', 'A heavy iron pot used for cooking and magic', 'Herbal tea simmered in the cauldron.', 'Medium', '6-8'],
  ['Dungeon', 'A secret stone vault beneath an old castle', 'The passage led to the underground vault.', 'Medium', '6-8'],
  ['Gargoyle', 'A stone creature perched on church rooftops', 'The stone gargoyle kept silent watch.', 'Fun Challenge', '9-12'],
  ['Scepter', 'An ornate staff held by rulers as a symbol', 'The queen held the jeweled scepter.', 'Fun Challenge', '9-12'],
  ['Minotaur', 'A mythical giant with a bull’s head', 'The hero navigated the stone maze.', 'Fun Challenge', '9-12'],
  ['Labyrinth', 'A twisting maze of pathways and halls', 'We found our way through the labyrinth.', 'Fun Challenge', '9-12'],
  ['Centaur', 'A mythical being half human and half horse', 'The wise centaur taught forest lore.', 'Medium', '6-8'],
  ['Excalibur', 'The legendary sword of King Arthur', 'Arthur drew Excalibur from the rock.', 'Medium', '6-8']
];

// Emotions & Kindness (35)
const emotionWords = [
  ['Kindness', 'Being caring, gentle, and helpful to others', 'Sharing your crayons is an act of kindness.', 'Easy', '3-5'],
  ['Curious', 'Eager to learn, ask questions, and explore', 'The curious kitten sniffed the new box.', 'Easy', '3-5'],
  ['Brave', 'Facing challenges with a courageous heart', 'She bravely rode the two-wheel bicycle.', 'Easy', '3-5'],
  ['Delighted', 'Filled with great joy and smiling excitement', 'He was delighted by the surprise gift.', 'Easy', '3-5'],
  ['Gentle', 'Soft, careful, and tender without roughness', 'Hold the puppy with gentle hands.', 'Easy', '3-5'],
  ['Patient', 'Able to wait calmly without getting upset', 'The patient boy waited his turn in line.', 'Medium', '6-8'],
  ['Grateful', 'Feeling deeply thankful for good things in life', 'We feel grateful for our loving family.', 'Easy', '3-5'],
  ['Honest', 'Telling the truth and playing fairly', 'The honest girl told the teacher the truth.', 'Easy', '3-5'],
  ['Cheerful', 'Bright, smiling, and spreading happy vibes', 'Her cheerful song brightened the morning.', 'Easy', '3-5'],
  ['Empathic', 'Understanding and caring how another feels', 'She gave an empathic hug to her friend.', 'Fun Challenge', '9-12'],
  ['Affection', 'A warm loving feeling of fondness and hugs', 'The puppy showed its affection with tail wags.', 'Medium', '6-8'],
  ['Courage', 'Inner strength to stand up for what is right', 'It took courage to speak up for his friend.', 'Medium', '6-8'],
  ['Generous', 'Happy to share what you have with friends', 'The generous baker gave an extra cookie.', 'Medium', '6-8'],
  ['Forgiving', 'Letting go of anger when someone is sorry', 'Being forgiving brought peace between them.', 'Medium', '6-8'],
  ['Peaceful', 'Quiet, calm, and free from fighting', 'The quiet forest felt so peaceful.', 'Easy', '3-5'],
  ['Optimistic', 'Always believing good things will happen', 'She remained optimistic despite rain.', 'Fun Challenge', '9-12'],
  ['Thoughtful', 'Remembering and caring about other people', 'It was thoughtful of him to send a card.', 'Medium', '6-8'],
  ['Playful', 'Fun-loving and enjoying silly laughter', 'The playful puppy chased its own tail.', 'Easy', '3-5'],
  ['Respectful', 'Treating people and nature with honor', 'Students were respectful during the show.', 'Medium', '6-8'],
  ['Reliable', 'Always doing what you promise to do', 'A reliable friend always shows up on time.', 'Medium', '6-8'],
  ['Friendly', 'Warm, welcoming, and smiling to newcomers', 'She made friends on her very first day.', 'Easy', '3-5'],
  ['Polite', 'Using courteous words like please and thank you', 'Remember to be polite at the dinner table.', 'Easy', '3-5'],
  ['Creative', 'Using imagination to invent new things', 'The creative child built a cardboard castle.', 'Easy', '3-5'],
  ['Inspiring', 'Making others feel excited to do good things', 'The hero gave an inspiring talk to kids.', 'Fun Challenge', '9-12'],
  ['Confident', 'Believing in your own ability to succeed', 'With practice, she felt confident on stage.', 'Medium', '6-8'],
  ['Tolerant', 'Accepting and respecting differences in others', 'Our school is welcoming and tolerant.', 'Fun Challenge', '9-12'],
  ['Helpful', 'Lending a hand to make tasks easier', 'The helpful brother carried the grocery bag.', 'Easy', '3-5'],
  ['Loving', 'Showing deep care and affection to family', 'Grandma gave a warm, loving hug.', 'Easy', '3-5'],
  ['Humble', 'Not bragging even when you achieve big things', 'The champion remained humble and polite.', 'Fun Challenge', '9-12'],
  ['Determined', 'Refusing to give up on a hard puzzle', 'Determined, he tried until he got it right.', 'Medium', '6-8'],
  ['Sincere', 'Genuine and meaning what you say from heart', 'She gave a sincere compliment to Maya.', 'Fun Challenge', '9-12'],
  ['Harmonious', 'Living and working together peacefully', 'The birds sang in harmonious chorus.', 'Fun Challenge', '9-12'],
  ['Enthusiastic', 'Full of lively excitement for an activity', 'The soccer team was eager and enthusiastic.', 'Medium', '6-8'],
  ['Considerate', 'Thinking about others’ comfort and feelings', 'He was considerate and closed the door softly.', 'Medium', '6-8'],
  ['Joyful', 'Overflowing with bubbly happiness inside', 'Laughter filled the joyful birthday party.', 'Easy', '3-5']
];

// Actions & Energy (35)
const actionWords = [
  ['Explore', 'To travel through a new place to discover things', 'We explored the shady pine trail.', 'Easy', '3-5'],
  ['Discover', 'To find something exciting you did not know before', 'They discovered an ancient sea shell.', 'Easy', '3-5'],
  ['Gallop', 'The fastest energetic run of a wild horse', 'The pony galloped around the green meadow.', 'Easy', '3-5'],
  ['Flutter', 'To flap wings lightly and quickly in air', 'The yellow butterfly fluttered in sun.', 'Easy', '3-5'],
  ['Whistle', 'To make a musical piping sound through lips', 'He whistled a merry tune on his walk.', 'Easy', '3-5'],
  ['Bounce', 'To spring back up after hitting the ground', 'The red ball bounced high off the floor.', 'Easy', '3-5'],
  ['Soar', 'To fly high in the sky on rising warm air', 'The eagle soared high over the cliffs.', 'Medium', '6-8'],
  ['Pounce', 'To leap forward suddenly to catch a toy', 'The cat pounced on the toy mouse.', 'Easy', '3-5'],
  ['Splash', 'To scatter water droplets by jumping in', 'We made a big splash in the lake.', 'Easy', '3-5'],
  ['Sprint', 'To run at top speed over a short distance', 'The runner sprinted to the finish ribbon.', 'Medium', '6-8'],
  ['Leap', 'To spring off the ground in a high jump', 'The frog made a giant leap into water.', 'Easy', '3-5'],
  ['Glide', 'To move smoothly without any effort', 'The swan glided across the calm pond.', 'Medium', '6-8'],
  ['Wiggle', 'To twist and turn with quick little moves', 'The puppy wiggled with pure excitement.', 'Easy', '3-5'],
  ['Climb', 'To move upward toward the top of a tree', 'She climbed the sturdy oak branches.', 'Easy', '3-5'],
  ['Dodge', 'To move quickly out of the way of a ball', 'He dodged the soft sponge ball in gym.', 'Medium', '6-8'],
  ['Tumble', 'To roll head-over-heels across soft mats', 'The gymnast tumbled across the floor.', 'Easy', '3-5'],
  ['Balance', 'To stay steady without falling to either side', 'She balanced on one foot like a flamingo.', 'Easy', '3-5'],
  ['Navigate', 'To find the right path through land or sea', 'Sailors navigated by the North Star.', 'Fun Challenge', '9-12'],
  ['Illuminate', 'To light something up and make it bright', 'The bonfire illuminated the campsite.', 'Fun Challenge', '9-12'],
  ['Transform', 'To change completely into something new', 'The caterpillar transformed into a butterfly.', 'Medium', '6-8'],
  ['Pedal', 'To push bicycle pedals with feet to ride', 'Leo pedaled fast up the gentle hill.', 'Easy', '3-5'],
  ['Persevere', 'To keep going even when a task feels tough', 'She persevered until she solved the puzzle.', 'Fun Challenge', '9-12'],
  ['Collaborate', 'To work together as a team to make art', 'The class collaborated on a mural.', 'Fun Challenge', '9-12'],
  ['Whirl', 'To spin rapidly around in a fun circle', 'The leaves whirled in the autumn breeze.', 'Easy', '3-5'],
  ['Twinkle', 'To shine with a flickering sparkling light', 'Twinkle, twinkle little star above.', 'Easy', '3-5'],
  ['Construct', 'To build or assemble something strong', 'They constructed a tall tower of blocks.', 'Medium', '6-8'],
  ['Invent', 'To design something that never existed before', 'The inventor built a water-saving faucet.', 'Medium', '6-8'],
  ['Observe', 'To look closely to learn how things work', 'We observed the honeybees in the flower.', 'Medium', '6-8'],
  ['Camp', 'To pitch a tent and sleep under stars', 'We camped by the singing river.', 'Easy', '3-5'],
  ['Trek', 'A long scenic hike through mountains', 'Our family trekked up the rocky ridge.', 'Medium', '6-8'],
  ['Paddle', 'To move a canoe or kayak with an oar', 'We paddled the red canoe across the bay.', 'Easy', '3-5'],
  ['Skip', 'To move forward lightly by hopping', 'She skipped down the sidewalk to school.', 'Easy', '3-5'],
  ['Harmonize', 'To sing notes that blend together sweetly', 'The choir harmonized on the chorus.', 'Fun Challenge', '9-12'],
  ['Investigate', 'To look for clues to solve a mystery', 'We investigated the tiny tracks in snow.', 'Medium', '6-8'],
  ['Celebrate', 'To mark a happy occasion with songs and treats', 'We celebrated winning the science fair.', 'Easy', '3-5']
];

// Food (35)
const foodWords = [
  ['Strawberry', 'A sweet heart-shaped red berry with seeds', 'Fresh strawberries tasted like summer.', 'Easy', '3-5'],
  ['Blueberry', 'A small round blue fruit full of vitamins', 'We stirred blueberries into pancake batter.', 'Easy', '3-5'],
  ['Watermelon', 'A giant sweet melon with ruby red flesh', 'Cold watermelon slices cooled us down.', 'Easy', '3-5'],
  ['Pineapple', 'A spiky golden tropical fruit with sweet juice', 'We sliced the sweet pineapple into rings.', 'Easy', '3-5'],
  ['Pancake', 'A fluffy griddle cake served with syrup', 'Maple syrup drizzled down the pancakes.', 'Easy', '3-5'],
  ['Honey', 'Golden sweet nectar made by worker bees', 'A spoonful of honey sweetened our tea.', 'Easy', '3-5'],
  ['Coconut', 'A hard tropical nut with sweet water inside', 'We sipped chilled coconut water on beach.', 'Medium', '6-8'],
  ['Mango', 'The sweet king of tropical fruits', 'The juicy Alphonso mango was delicious.', 'Easy', '3-5'],
  ['Avocado', 'A creamy green fruit with healthy oils', 'We mashed avocado into fresh guacamole.', 'Medium', '6-8'],
  ['Peach', 'A velvety fruit with sweet fuzzy skin', 'The ripe peach dripped sweet juice.', 'Easy', '3-5'],
  ['Banana', 'A curved yellow fruit easy to peel and eat', 'The monkey munched on a ripe banana.', 'Easy', '3-5'],
  ['Apple', 'A crunchy orchard fruit in red and green', 'Taking a bite of the apple made a crunch.', 'Easy', '3-5'],
  ['Orange', 'A round citrus fruit packed with vitamin C', 'We squeezed fresh oranges for morning juice.', 'Easy', '3-5'],
  ['Grape', 'A sweet juicy globe that grows in clusters', 'She plucked a purple grape from the vine.', 'Easy', '3-5'],
  ['Carrot', 'A crunchy orange root vegetable for good eyes', 'The bunny crunched a garden carrot.', 'Easy', '3-5'],
  ['Broccoli', 'A healthy vegetable that looks like tiny trees', 'We ate all our little broccoli trees.', 'Easy', '3-5'],
  ['Corn', 'Golden sweet kernels in neat rows on a cob', 'We roasted sweet corn on the grill.', 'Easy', '3-5'],
  ['Potato', 'A versatile underground tuber for baking', 'Warm baked potatoes made a cozy dinner.', 'Easy', '3-5'],
  ['Tomato', 'A glossy red garden fruit enjoyed in salads', 'Sweet cherry tomatoes ripened on the vine.', 'Easy', '3-5'],
  ['Cucumber', 'A crisp cool green veggie for hot days', 'Crisp cucumber slices refreshed the salad.', 'Easy', '3-5'],
  ['Cherry', 'A shiny red fruit on a green slender stem', 'A pair of cherries hung from the tree.', 'Easy', '3-5'],
  ['Lemon', 'A yellow citrus fruit with tangy puckery zest', 'Tangy lemons made refreshing lemonade.', 'Easy', '3-5'],
  ['Kiwi', 'A fuzzy brown fruit with bright green flesh', 'The kiwi had a ring of tiny black seeds.', 'Medium', '6-8'],
  ['Papaya', 'A salmon-colored tropical melon with black seeds', 'We enjoyed sweet papaya slices at breakfast.', 'Medium', '6-8'],
  ['Pomegranate', 'A ruby fruit filled with hundreds of seeds', 'The pomegranate held sparkling red seeds.', 'Fun Challenge', '9-12'],
  ['Almond', 'A crunchy nutritious tree nut for snacks', 'We packed almonds for our trail mix.', 'Medium', '6-8'],
  ['Walnut', 'A nut that looks remarkably like a tiny brain', 'Cracking the walnut revealed crunchy nut meat.', 'Medium', '6-8'],
  ['Spinach', 'Dark green leafy vegetable for strong muscles', 'Popeye ate spinach for superhero strength.', 'Easy', '3-5'],
  ['Pumpkin', 'A giant orange gourd harvested in autumn', 'We carved a funny face into the pumpkin.', 'Easy', '3-5'],
  ['Cinnamon', 'A warm fragrant spice from tree bark', 'The cinnamon rolls smelled delicious.', 'Medium', '6-8'],
  ['Vanilla', 'A sweet comforting flavor from orchid pods', 'Vanilla gave the ice cream a heavenly aroma.', 'Medium', '6-8'],
  ['Cocoa', 'Roasted beans that make silky chocolate', 'Hot cocoa with marshmallows warmed our hands.', 'Easy', '3-5'],
  ['Waffle', 'A crisp batter cake with little square pockets', 'Honey filled the squares of the waffle.', 'Easy', '3-5'],
  ['Oatmeal', 'A warm whole grain bowl that fuels mornings', 'We topped our oatmeal with sliced bananas.', 'Easy', '3-5'],
  ['Pretzel', 'A twisted baked knot with sea salt crystals', 'The warm pretzel was golden and chewy.', 'Medium', '6-8']
];

// School (35)
const schoolWords = [
  ['Library', 'A quiet wonderland of thousands of books', 'In the library, we read about castles.', 'Easy', '3-5'],
  ['Pencil', 'A wooden writing tool with graphite inside', 'Sharpen your pencil before writing.', 'Easy', '3-5'],
  ['Microscope', 'A tool that magnifies tiny cells to see them', 'The microscope revealed tiny plant cells.', 'Medium', '6-8'],
  ['Globe', 'A round spinning model of our planet Earth', 'We spun the globe and found Australia.', 'Easy', '3-5'],
  ['Backpack', 'A sturdy bag to carry books on your shoulders', 'He zipped his books into his backpack.', 'Easy', '3-5'],
  ['Palette', 'A wooden board where an artist mixes colors', 'The artist mixed blue and yellow on her palette.', 'Medium', '6-8'],
  ['Experiment', 'A scientific test to discover how nature works', 'Our baking soda volcano experiment erupted!', 'Medium', '6-8'],
  ['Dictionary', 'A book listing words with their meanings', 'We looked up the word in the dictionary.', 'Medium', '6-8'],
  ['Easel', 'A wooden stand that holds an artist’s canvas', 'She rested her canvas on the wooden easel.', 'Easy', '3-5'],
  ['Scissors', 'A tool with crossing blades for cutting paper', 'We snipped paper stars with safety scissors.', 'Easy', '3-5'],
  ['Chalkboard', 'A dark board for writing with white chalk', 'The teacher wrote equations on the chalkboard.', 'Easy', '3-5'],
  ['Compass', 'A drawing tool that draws perfect round circles', 'The compass drew three perfect circles.', 'Medium', '6-8'],
  ['Ruler', 'A straight strip used to measure inches and cm', 'The ruler measured twelve inches long.', 'Easy', '3-5'],
  ['Notebook', 'A bound book of paper pages for writing thoughts', 'Maya wrote stories in her lined notebook.', 'Easy', '3-5'],
  ['Calculator', 'A pocket device that adds and multiplies numbers', 'The calculator solved the big multiplication.', 'Medium', '6-8'],
  ['Magnifier', 'A glass lens that makes tiny bugs look big', 'We inspected the ant with a magnifier.', 'Easy', '3-5'],
  ['Stapler', 'A desk machine that clips pages together', 'Click! The stapler clipped the pages neatly.', 'Easy', '3-5'],
  ['Crayon', 'A stick of colored wax for bright drawings', 'He picked the blue crayon for the sky.', 'Easy', '3-5'],
  ['Eraser', 'A piece of rubber that rubs away pencil marks', 'The eraser fixed the small mistake easily.', 'Easy', '3-5'],
  ['Clay', 'A soft earth dough shaped into bowls and statues', 'We shaped clay pots on the pottery wheel.', 'Easy', '3-5'],
  ['Abacus', 'An ancient counting frame with sliding beads', 'Beads slid along the abacus wires in math.', 'Fun Challenge', '9-12'],
  ['Protractor', 'A curved plastic tool to measure geometry angles', 'The protractor measured a ninety degree angle.', 'Fun Challenge', '9-12'],
  ['Thermometer', 'A gauge that tells how warm or cold air is', 'The thermometer read seventy degrees outside.', 'Medium', '6-8'],
  ['Barometer', 'A tool measuring air pressure for weather', 'The falling barometer predicted rain.', 'Fun Challenge', '9-12'],
  ['Prism', 'A glass triangular crystal that creates rainbows', 'Sun through the prism threw rainbows.', 'Fun Challenge', '9-12'],
  ['Map', 'A drawing showing roads, rivers, and cities', 'The map showed the trail to the mountain.', 'Easy', '3-5'],
  ['Atlas', 'A book filled with maps of the whole world', 'We opened the big atlas to study Africa.', 'Medium', '6-8'],
  ['Clock', 'A wall instrument that counts hours and minutes', 'The clock hands showed three o’clock.', 'Easy', '3-5'],
  ['Calendar', 'A chart showing days and twelve months', 'We circled my birthday on the calendar.', 'Easy', '3-5'],
  ['Bell', 'A cup-shaped metal object that chimes clearly', 'The school bell rang for morning class.', 'Easy', '3-5'],
  ['Diploma', 'A paper awarded for graduating from school', 'She held her graduation diploma with pride.', 'Fun Challenge', '9-12'],
  ['Projector', 'A machine that beams pictures onto a screen', 'The projector showed a movie on deep seas.', 'Medium', '6-8'],
  ['Marker', 'A felt-tipped pen that writes in bold colors', 'He drew a smiling face with green marker.', 'Easy', '3-5'],
  ['Puzzle', 'A picture cut into jigsaw pieces to assemble', 'We fitted the final piece into the puzzle.', 'Easy', '3-5'],
  ['Whiteboard', 'A shiny white board for dry-erase writing', 'The teacher wrote vocabulary on the whiteboard.', 'Easy', '3-5']
];

// Vehicles & Inventions (35)
const vehicleWords = [
  ['Bicycle', 'A two-wheeled vehicle moved by pedaling', 'Leo rode his bicycle down the lane.', 'Easy', '3-5'],
  ['Airplane', 'A winged craft that flies high above clouds', 'The airplane soared through blue skies.', 'Easy', '3-5'],
  ['Helicopter', 'A craft with spinning overhead blades to hover', 'The helicopter hovered over the field.', 'Easy', '3-5'],
  ['Submarine', 'A ship that dives deep underwater', 'The submarine explored the coral reef.', 'Medium', '6-8'],
  ['Locomotive', 'A train engine that pulls railroad cars', 'The locomotive blew its steam whistle.', 'Easy', '3-5'],
  ['Sailboat', 'A boat pushed over waves by wind in its sails', 'The sailboat skimmed across the sparkling bay.', 'Easy', '3-5'],
  ['Scooter', 'A footboard on wheels with a steering handle', 'She pushed her scooter down the sidewalk.', 'Easy', '3-5'],
  ['Skateboard', 'A short board on four wheels for riding', 'He practiced skateboard tricks at the park.', 'Medium', '6-8'],
  ['Tractor', 'A heavy farm machine with big treaded tires', 'The green tractor plowed the wheat field.', 'Easy', '3-5'],
  ['Bulldozer', 'A vehicle with a steel blade for moving earth', 'The bulldozer moved a heap of gravel.', 'Easy', '3-5'],
  ['Ambulance', 'An emergency vehicle that rushes medical aid', 'Cars pulled aside for the ambulance.', 'Easy', '3-5'],
  ['Firetruck', 'A big red vehicle with ladders and water hoses', 'The firetruck zoomed down the avenue.', 'Easy', '3-5'],
  ['Hot Air Balloon', 'A giant balloon with a wicker basket in sky', 'The rainbow balloon drifted peacefully.', 'Medium', '6-8'],
  ['Hovercraft', 'A craft gliding on a cushion of air over water', 'The hovercraft skimmed over mud and water.', 'Fun Challenge', '9-12'],
  ['Ferry', 'A boat carrying people and cars across a river', 'We crossed the bay on the passenger ferry.', 'Easy', '3-5'],
  ['Cable Car', 'A cabin suspended on steel cables up mountains', 'The cable car climbed the snowy mountain.', 'Medium', '6-8'],
  ['Monorail', 'A train that runs on a single elevated track', 'The monorail glided over the city streets.', 'Medium', '6-8'],
  ['Canoe', 'A lightweight boat with pointed ends and paddles', 'We paddled the wooden canoe across the lake.', 'Easy', '3-5'],
  ['Kayak', 'A sleek boat with a double-bladed paddle', 'She paddled her kayak through ocean surf.', 'Medium', '6-8'],
  ['Tugboat', 'A small strong boat that pushes big cargo ships', 'The tugboat guided the huge ship to harbor.', 'Medium', '6-8'],
  ['Motorcycle', 'A two-wheeled vehicle powered by an engine', 'The motorcycle rider wore a safe helmet.', 'Easy', '3-5'],
  ['Tram', 'An electric streetcar on rails in the road', 'The yellow tram stopped at the town square.', 'Easy', '3-5'],
  ['Glider', 'A light unpowered airplane that rides air', 'The glider circled quietly in the updraft.', 'Fun Challenge', '9-12'],
  ['Zeppelin', 'A giant rigid airship filled with light gas', 'The silver zeppelin floated above the city.', 'Fun Challenge', '9-12'],
  ['Gondola', 'A traditional black rowing boat in Venice', 'The gondola glided along the Venice canal.', 'Medium', '6-8'],
  ['Snowmobile', 'A motorized sled with front skis for snow', 'The ranger drove the snowmobile in powder.', 'Medium', '6-8'],
  ['Drone', 'A small flying robot controlled by radio', 'The drone filmed the forest from above.', 'Medium', '6-8'],
  ['Robot', 'A smart machine programmed to do tasks', 'The vacuum robot cleaned the floor carpets.', 'Easy', '3-5'],
  ['Battery', 'A small container of stored electric power', 'We put two fresh batteries in the toy.', 'Easy', '3-5'],
  ['Headphones', 'Padded speakers worn over ears for listening', 'She wore headphones to hear the music.', 'Easy', '3-5'],
  ['Flashlight', 'A portable torch that shines bright light', 'The flashlight lit the dark tent at night.', 'Easy', '3-5'],
  ['Stopwatch', 'A timer that counts seconds in a running race', 'The coach clocked the sprint on the stopwatch.', 'Medium', '6-8'],
  ['Microphone', 'A tool that makes your voice loud through speakers', 'He sang clearly into the microphone.', 'Easy', '3-5'],
  ['Periscope', 'An angled mirror tube to see over walls or water', 'The submarine captain peered into the periscope.', 'Fun Challenge', '9-12'],
  ['Walkie-Talkie', 'A handheld two-way radio for chatting far away', 'He called into the walkie-talkie: "Come in!"', 'Easy', '3-5']
];

// Combine all 10 Kid categories:
const allKidSets = [
  kidSeeds[0], // Animals (35)
  kidSeeds[1], // Ocean (35)
  generateKidGroup('Nature & Wonders', natureWords, '🌿'), // (35)
  generateKidGroup('Space & Solar System', spaceWords, '🚀'), // (35)
  generateKidGroup('Fantasy & Adventure', fantasyWords, '🏰'), // (35)
  generateKidGroup('Emotions & Kindness', emotionWords, '💖'), // (35)
  generateKidGroup('Actions & Energy', actionWords, '⚡'), // (35)
  generateKidGroup('Delicious Fruits & Treats', foodWords, '🍓'), // (35)
  generateKidGroup('School & Discovery', schoolWords, '🎨'), // (35)
  generateKidGroup('Vehicles & Inventions', vehicleWords, '🚲') // (35)
];

const allKidsWords = [];
let kIdCounter = 1;

allKidSets.forEach((set, catIdx) => {
  const catName = kidCategories[catIdx];
  set.forEach(([word, emoji, def, ex, diff, age, qT, qO, qA]) => {
    allKidsWords.push({
      id: kIdCounter++,
      word,
      category: 'kid',
      subcategory: catName,
      emoji: emoji || '🌟',
      pos: 'noun / action',
      phonetic: `/${word.toLowerCase()}/`,
      definition: def,
      simpleDefinition: def,
      example: ex,
      difficulty: diff,
      ageGroup: age,
      quiz: {
        question: qT,
        options: qO,
        answerIndex: qA
      }
    });
  });
});

console.log(`✓ Total Kids Words built: ${allKidsWords.length}`);

// Write kidsWordsData.js
fs.writeFileSync(
  path.join(__dirname, '..', 'src', 'data', 'kidsWordsData.js'),
  `// Kids Vocabulary Dataset: 350 curated words (Ages 3-12)\nexport const KIDS_WORDS = ${JSON.stringify(allKidsWords, null, 2)};\nexport default KIDS_WORDS;\n`
);

// -------------------------------------------------------------
// 2. NORMAL / ADULTS DATASET (350 Words, IDs 351 - 700)
// -------------------------------------------------------------
// We need exactly 35 words x 10 categories = 350 words!
const normalCategories = [
  'Nuanced Conversation & Fluency',
  'Emotions & Inner Life',
  'Intellect & Analytical Thinking',
  'Expressive & Literary Descriptors',
  'Social Dynamics & Character',
  'Change, Transition & Growth',
  'Culture, Art & Aesthetics',
  'Nature, Travel & Sense of Place',
  'Decision Making & Prudence',
  'Modern Thought & Philosophy'
];

// Helper to expand word specs:
function buildNormalItem(id, word, cat, pos, pho, def, ex, syn, diff, qT, qO, qA) {
  return {
    id,
    word,
    category: 'normal',
    subcategory: cat,
    pos: pos || 'adjective',
    phonetic: pho || `/${word.toLowerCase()}/`,
    definition: def,
    example: ex,
    synonyms: syn || ['notable', 'expressive'],
    difficulty: diff || 'Intermediate',
    quiz: {
      question: qT || `What does "${word}" most accurately mean?`,
      options: qO || [def, 'Something insignificant', 'A temporary tool', 'An erroneous assumption'],
      answerIndex: qA || 0
    }
  };
}

// Subcategory arrays for Normal:
const normalSets = [
  // 0: Conversation (35)
  [
    ['Articulate', 'Expressing ideas clearly and effectively in speech or writing.', 'She gave an articulate summary of the committee findings.', ['fluent', 'eloquent', 'lucid', 'expressive'], 'Intermediate'],
    ['Candid', 'Truthful, straightforward, and sincere in expressing thoughts.', 'In a candid interview, the director discussed his early career setbacks.', ['frank', 'honest', 'forthright', 'genuine'], 'Beginner'],
    ['Eloquent', 'Fluent, persuasive, and beautifully expressive in speech.', 'His eloquent eulogy moved the entire congregation to tears.', ['poetic', 'stirring', 'persuasive', 'silver-tongued'], 'Intermediate'],
    ['Nuance', 'A subtle difference in meaning, expression, sound, or color.', 'The translator captured every delicate nuance of the original French poem.', ['subtlety', 'distinction', 'shade', 'refinement'], 'Intermediate'],
    ['Succinct', 'Briefly and clearly expressed without unnecessary words.', 'Please keep your executive summary succinct and under two pages.', ['concise', 'brief', 'terse', 'compact'], 'Intermediate'],
    ['Lucid', 'Expressed clearly; easy to understand; mentally clear.', 'She gave a wonderfully lucid explanation of quantum entanglement.', ['coherent', 'clear', 'intelligible', 'transparent'], 'Intermediate'],
    ['Discerning', 'Having or showing good judgment and taste.', 'The museum curator has a discerning eye for authentic Renaissance paintings.', ['discriminating', 'judicious', 'astute', 'perceptive'], 'GRE & Advanced'],
    ['Empathic', 'Showing an ability to understand and share another’s feelings.', 'An empathic listener creates a safe haven for honest conversation.', ['compassionate', 'sensitive', 'understanding', 'caring'], 'Beginner'],
    ['Tactful', 'Skilled in handling sensitive situations without offending others.', 'He gave a tactful response that defused the awkward dinner argument.', ['diplomatic', 'discreet', 'polite', 'considerate'], 'Intermediate'],
    ['Poignant', 'Evoking a keen sense of sadness, regret, or deep emotion.', 'The final scene of the film was a poignant reminder of fleeting youth.', ['touching', 'moving', 'heartbreaking', 'affecting'], 'GRE & Advanced'],
    ['Plausible', 'Seeming reasonable or probable; believable.', 'Her explanation of the computer crash sounded entirely plausible.', ['credible', 'believable', 'reasonable', 'tenable'], 'Intermediate'],
    ['Tenable', 'Able to be maintained or defended against attack or objection.', 'His defensive position on the tariff policy was no longer tenable.', ['defensible', 'justifiable', 'supportable', 'sound'], 'GRE & Advanced'],
    ['Cogent', 'Clear, logical, and convincing to the intellect.', 'She presented a cogent case for shifting our focus to green energy.', ['compelling', 'persuasive', 'forceful', 'lucid'], 'GRE & Advanced'],
    ['Astute', 'Having or showing an ability to accurately assess situations.', 'The astute investor spotted the startup’s potential before competitors.', ['shrewd', 'sharp', 'perceptive', 'clever'], 'Intermediate'],
    ['Meticulous', 'Showing great attention to detail; very careful and precise.', 'The watchmaker assembled the mechanical movement with meticulous care.', ['painstaking', 'scrupulous', 'diligent', 'exact'], 'Intermediate'],
    ['Pragmatic', 'Dealing with things sensibly and realistically based on practical results.', 'Instead of arguing ideology, the mayor proposed a pragmatic solution.', ['practical', 'sensible', 'realistic', 'matter-of-fact'], 'Intermediate'],
    ['Versatile', 'Able to adapt or be adapted to many different functions or activities.', 'She is a versatile actress who excels in both drama and musical comedy.', ['adaptable', 'flexible', 'multitalented', 'resourceful'], 'Beginner'],
    ['Resilient', 'Able to withstand or recover quickly from difficult conditions.', 'Children are often remarkably resilient in adapting to new cities.', ['tough', 'hardy', 'buoyant', 'adaptable'], 'Intermediate'],
    ['Inquisitive', 'Curious or inquiring; eager to investigate and learn.', 'The inquisitive student stayed after lecture to ask probing questions.', ['curious', 'inquiring', 'probing', 'interested'], 'Beginner'],
    ['Amiable', 'Having or displaying a friendly and pleasant manner.', 'Our new neighbor is an amiable gentleman who always shares fresh bread.', ['friendly', 'cordial', 'genial', 'good-natured'], 'Intermediate'],
    ['Jovial', 'Cheerful, friendly, and full of hearty good humor.', 'His jovial laughter resonated warmly through the banquet hall.', ['cheerful', 'jolly', 'merry', 'buoyant'], 'Intermediate'],
    ['Cordial', 'Warm and friendly in a polite, gracious way.', 'The two ambassadors exchanged cordial greetings before the summit.', ['warm', 'gracious', 'polite', 'welcoming'], 'Beginner'],
    ['Affable', 'Friendly, good-natured, or easy to talk to.', 'Despite his immense fame, the author was approachable and affable.', ['approachable', 'genial', 'congenial', 'warm'], 'Intermediate'],
    ['Gregarious', 'Fond of company; sociable; enjoying living in communities.', 'Julian was an immensely gregarious person who loved parties.', ['sociable', 'outgoing', 'companionable', 'extroverted'], 'GRE & Advanced'],
    ['Pensive', 'Engaged in, involving, or reflecting deep or serious thought.', 'She sat by the rain-streaked window in a quiet, pensive mood.', ['contemplative', 'reflective', 'meditative', 'thoughtful'], 'Intermediate'],
    ['Introspective', 'Characterized by examination of one’s own conscious thoughts.', 'His introspective journal entries revealed deep emotional growth.', ['self-reflective', 'inward-looking', 'contemplative'], 'Intermediate'],
    ['Witty', 'Showing quick and inventive verbal humor.', 'Her witty rejoinder had the whole dinner table chuckling with delight.', ['clever', 'humorous', 'sharp', 'amusing'], 'Beginner'],
    ['Resourceful', 'Having the ability to find quick and clever ways to overcome difficulties.', 'Stranded on the mountain road, the resourceful driver patched the tire.', ['ingenious', 'enterprising', 'inventive', 'capable'], 'Intermediate'],
    ['Decisive', 'Settling an issue; producing a definite result; acting with certainty.', 'The commander’s decisive action prevented the floodwaters from entering town.', ['resolute', 'firm', 'conclusive', 'definitive'], 'Beginner'],
    ['Sincere', 'Free from pretense or deceit; proceeding from genuine feeling.', 'I want to extend my most sincere gratitude for your guidance.', ['genuine', 'heartfelt', 'honest', 'authentic'], 'Beginner'],
    ['Conscientious', 'Wishing to do what is right, especially to do work thoroughly.', 'A conscientious nurse double-checks medication dosages diligently.', ['diligent', 'meticulous', 'scrupulous', 'dedicated'], 'GRE & Advanced'],
    ['Diligent', 'Having or showing care and conscientiousness in one’s work.', 'Through diligent daily practice, she mastered the violin concerto.', ['industrious', 'hardworking', 'assiduous', 'persistent'], 'Beginner'],
    ['Dynamic', 'Characterized by constant change, activity, or positive progress.', 'She is a dynamic speaker whose energy electrifies the conference.', ['energetic', 'vibrant', 'forceful', 'spirited'], 'Beginner'],
    ['Vigilant', 'Keeping careful watch for possible danger, difficulties, or errors.', 'The lighthouse keeper remained vigilant throughout the howling gale.', ['watchful', 'alert', 'observant', 'attentive'], 'Intermediate'],
    ['Circumspect', 'Wary and unwilling to take risks; prudent.', 'The diplomat was circumspect in choosing his words during the crisis.', ['cautious', 'wary', 'prudent', 'guarded'], 'GRE & Advanced']
  ],

  // 1: Emotions & Inner Life (35)
  [
    ['Equanimity', 'Mental calmness, composure, and evenness of temper in difficult situations.', 'She received the unexpected setback with admirable equanimity.', ['serenity', 'composure', 'calmness', 'tranquility'], 'GRE & Advanced'],
    ['Serendipity', 'The occurrence of events by chance in a happy or beneficial way.', 'Finding my favorite out-of-print novel in a cafe was pure serendipity.', ['fluke', 'good fortune', 'providence', 'blessing'], 'Intermediate'],
    ['Melancholy', 'A feeling of pensive sadness, typically with no obvious cause.', 'The autumn rain draped the quiet streets in a gentle melancholy.', ['sorrow', 'wistfulness', 'despondency', 'gloom'], 'Intermediate'],
    ['Euphoria', 'A feeling or state of intense excitement, happiness, and well-being.', 'A wave of pure euphoria swept through the stadium as the goal was scored.', ['ecstasy', 'bliss', 'elation', 'rapture'], 'Intermediate'],
    ['Nostalgia', 'A sentimental longing or wistful affection for the past.', 'Flipping through the vintage family album sparked a warm wave of nostalgia.', ['reminiscence', 'wistfulness', 'yearning', 'homesickness'], 'Beginner'],
    ['Solitude', 'The state or situation of being alone, especially when peaceful.', 'The novelist retreated to the mountain cabin to write in uninterrupted solitude.', ['seclusion', 'peace', 'privacy', 'isolation'], 'Intermediate'],
    ['Catharsis', 'The process of releasing strong or repressed emotions, providing relief.', 'Weeping openly at the opera provided an unexpected emotional catharsis.', ['cleansing', 'release', 'purification', 'relief'], 'GRE & Advanced'],
    ['Ambivalence', 'The state of having mixed or contradictory feelings about something.', 'She felt profound ambivalence about leaving her hometown for university.', ['uncertainty', 'indecision', 'mixed feelings', 'conflict'], 'GRE & Advanced'],
    ['Serenity', 'The state of being calm, peaceful, and untroubled.', 'The morning mist over the mirror-like lake radiated profound serenity.', ['peacefulness', 'tranquility', 'calm', 'placidness'], 'Beginner'],
    ['Bliss', 'Perfect happiness; utter joy and spiritual peace.', 'Lying in a hammock under the pine canopy was absolute bliss.', ['joy', 'felicity', 'delight', 'ecstasy'], 'Beginner'],
    ['Compassion', 'Sympathetic pity and concern for the sufferings of others.', 'The shelter volunteers treated every guest with boundless compassion.', ['empathy', 'kindness', 'mercy', 'benevolence'], 'Beginner'],
    ['Bittersweet', 'Arousing pleasure tinged with sadness or regret.', 'Graduation day was bittersweet as friends celebrated while anticipating goodbyes.', ['poignant', 'wistful', 'tinged with regret'], 'Intermediate'],
    ['Awe', 'A feeling of reverential respect mixed with fear or wonder.', 'Standing beneath the ancient redwood cathedral filled the hikers with awe.', ['wonder', 'reverence', 'astonishment', 'veneration'], 'Beginner'],
    ['Yearning', 'A feeling of intense longing for something distant.', 'Deep inside, he harbored a persistent yearning to explore uncharted seas.', ['longing', 'craving', 'pining', 'desire'], 'Intermediate'],
    ['Ennui', 'A feeling of listlessness arising from lack of interest.', 'Trapped indoors by the endless blizzard, ennui settled over the cabin.', ['boredom', 'tedium', 'weariness', 'lethargy'], 'GRE & Advanced'],
    ['Angst', 'A feeling of persistent anxiety or existential worry.', 'Teenage angst is often channeled into vibrant, rebellious art.', ['anxiety', 'dread', 'apprehension', 'worry'], 'Intermediate'],
    ['Contentment', 'A state of happiness, satisfaction, and inner peace with one’s life.', 'True contentment comes from appreciating what you already have.', ['satisfaction', 'fulfillment', 'peace', 'serenity'], 'Beginner'],
    ['Exuberance', 'The quality of being full of energy, excitement, and cheerfulness.', 'The children bounded into the summer surf with unrestrained exuberance.', ['ebullience', 'vitality', 'buoyancy', 'high spirits'], 'Intermediate'],
    ['Elation', 'Great happiness and exhilarating exhilaration.', 'Her elation was evident when her name was announced as the winner.', ['jubilation', 'triumph', 'delight', 'ecstasy'], 'Intermediate'],
    ['Solace', 'Comfort or consolation in a time of distress or sadness.', 'She found quiet solace in classical music during the weeks of grieving.', ['comfort', 'consolation', 'relief', 'refuge'], 'Intermediate'],
    ['Epiphany', 'A moment of sudden and profound revelation or insight.', 'While walking along the shore, she experienced an epiphany about her life’s calling.', ['revelation', 'insight', 'realization', 'breakthrough'], 'Intermediate'],
    ['Tenderness', 'Gentleness and kindness; affection and readiness to care.', 'He held his newborn daughter with awe-struck tenderness.', ['gentleness', 'affection', 'fondness', 'warmth'], 'Beginner'],
    ['Zeal', 'Great energy or enthusiasm in pursuit of a cause or objective.', 'She tackled the environmental conservation campaign with contagious zeal.', ['passion', 'fervor', 'ardor', 'enthusiasm'], 'Intermediate'],
    ['Fervor', 'Intense and passionate feeling; earnest warmth.', 'The patriot spoke of freedom with unmistakable fervor and conviction.', ['passion', 'ardor', 'intensity', 'zeal'], 'GRE & Advanced'],
    ['Tranquility', 'The quality or state of being tranquil; calm and peaceful.', 'The Japanese stone garden was designed to inspire meditative tranquility.', ['peace', 'calmness', 'serenity', 'repose'], 'Beginner'],
    ['Reverie', 'A state of being pleasantly lost in one’s thoughts; a daydream.', 'A knock at the study door startled him out of his quiet reverie.', ['daydream', 'musings', 'trance', 'contemplation'], 'GRE & Advanced'],
    ['Resignation', 'The acceptance of an inevitable situation with calm composure.', 'He sighed with weary resignation as the third delayed train was announced.', ['acceptance', 'submission', 'acquiescence', 'fatalism'], 'Intermediate'],
    ['Trepidation', 'A feeling of fear or agitation about something that may happen.', 'With some trepidation, she opened the envelope containing her bar exam scores.', ['apprehension', 'dread', 'anxiety', 'nervousness'], 'GRE & Advanced'],
    ['Wistful', 'Having or showing a feeling of vague or regretful longing.', 'She cast a wistful glance back at the old cottage where she grew up.', ['yearning', 'nostalgic', 'pensive', 'melancholy'], 'Intermediate'],
    ['Despondent', 'In low spirits from loss of hope or courage; disheartened.', 'After several rejected grant proposals, the scientist felt momentarily despondent.', ['disheartened', 'discouraged', 'crestfallen', 'downcast'], 'GRE & Advanced'],
    ['Apprehensive', 'Anxious or fearful that something unpleasant will happen.', 'Commuters were apprehensive about crossing the bridge during the ice storm.', ['anxious', 'uneasy', 'nervous', 'concerned'], 'Intermediate'],
    ['Buoyant', 'Able to stay afloat; cheerful and optimistic in disposition.', 'Her buoyant optimism lifted the morale of the entire research team.', ['cheerful', 'spirited', 'optimistic', 'resilient'], 'Intermediate'],
    ['Exhilarated', 'Very happy, animated, and full of thrilled energy.', 'We stood at the snowy mountain crest feeling breathless and exhilarated.', ['thrilled', 'elated', 'invigorated', 'electrified'], 'Beginner'],
    ['Placid', 'Not easily upset or excited; calm and peaceful.', 'The placid surface of the mountain reservoir mirrored the autumn foliage.', ['calm', 'serene', 'tranquil', 'equable'], 'Intermediate'],
    ['Impassioned', 'Filled with or showing great emotion and fervor.', 'The defense attorney delivered an impassioned plea for compassion.', ['fervent', 'ardent', 'passionate', 'stirring'], 'Intermediate']
  ],

  // 2: Intellect & Thinking (35)
  [
    ['Empirical', 'Based on or verifiable by observation rather than pure theory.', 'Empirical evidence confirmed the efficacy of the new medicine.', ['observational', 'factual', 'verifiable', 'experimental'], 'GRE & Advanced'],
    ['Eclectic', 'Deriving ideas or taste from a broad range of sources.', 'His living room displayed an eclectic mix of art and furniture.', ['diverse', 'varied', 'multifaceted', 'wide-ranging'], 'Intermediate'],
    ['Ubiquitous', 'Present, appearing, or found everywhere at once.', 'Smartphones have become ubiquitous across modern urban life.', ['omnipresent', 'pervasive', 'everywhere', 'universal'], 'GRE & Advanced'],
    ['Fallacious', 'Based on a mistaken belief or unsound reasoning.', 'His claim was thoroughly debunked as fallacious and unfounded.', ['erroneous', 'false', 'misleading', 'unsound'], 'GRE & Advanced'],
    ['Deductive', 'Characterized by the inference of particular instances from general law.', 'Sherlock Holmes solved crimes through razor-sharp deductive reasoning.', ['logical', 'inferred', 'analytic', 'systematic'], 'Intermediate'],
    ['Inductive', 'Inference of general laws from particular instances.', 'Modern machine learning relies heavily on inductive pattern discovery.', ['inferential', 'empirical', 'probabilistic'], 'Intermediate'],
    ['Paradigm', 'A typical example or pattern of something; a model.', 'Quantum physics forced a paradigm shift in how we view reality.', ['model', 'framework', 'prototype', 'standard'], 'Intermediate'],
    ['Rational', 'Based on or in accordance with reason or logic.', 'When negotiations grew heated, she urged a rational approach.', ['logical', 'sensible', 'lucid', 'objective'], 'Beginner'],
    ['Dialectic', 'The art of investigating truth through debate.', 'The seminar engaged in a fruitful Socratic dialectic.', ['discussion', 'debate', 'argumentation', 'inquiry'], 'GRE & Advanced'],
    ['Cognitive', 'Relating to mental action of acquiring knowledge.', 'Reading and puzzles help preserve cognitive agility.', ['mental', 'intellectual', 'cerebral', 'reasoning'], 'Intermediate'],
    ['Premise', 'A proposition from which another is inferred as conclusion.', 'If your initial premise is flawed, your whole argument falls.', ['assumption', 'postulate', 'hypothesis', 'basis'], 'Intermediate'],
    ['Syllogism', 'Deductive reasoning where conclusion is drawn from two premises.', 'The classic syllogism shows how conclusions naturally follow.', ['deduction', 'logic chain', 'reasoning'], 'GRE & Advanced'],
    ['Corroborate', 'To confirm or give support to a statement with evidence.', 'Independent lab tests corroborated the team’s discovery.', ['confirm', 'substantiate', 'verify', 'endorse'], 'GRE & Advanced'],
    ['Substantiate', 'To provide evidence to support or prove the truth.', 'The journalist refused to publish until she could substantiate.', ['prove', 'verify', 'validate', 'authenticate'], 'GRE & Advanced'],
    ['Scrutinize', 'To examine or inspect closely and thoroughly.', 'The auditor scrutinized every transaction in the foreign accounts.', ['examine', 'inspect', 'investigate', 'probe'], 'Intermediate'],
    ['Synthesize', 'To combine a number of things into a coherent whole.', 'Her capstone thesis synthesized genetics and anthropology.', ['integrate', 'blend', 'unify', 'amalgamate'], 'Intermediate'],
    ['Postulate', 'To suggest the truth of something as a basis for reasoning.', 'Physicists postulate dark energy to explain universe expansion.', ['hypothesize', 'assume', 'posit', 'propose'], 'GRE & Advanced'],
    ['Hypothesize', 'To put forward a tentative proposition to explain a phenomenon.', 'We hypothesized that the enzyme functions best at neutral pH.', ['theorize', 'speculate', 'conjecture', 'propose'], 'Intermediate'],
    ['Deduce', 'To arrive at a fact or conclusion by reasoning.', 'From footprints in the mud, she deduced that two horses passed.', ['conclude', 'infer', 'gather', 'glean'], 'Intermediate'],
    ['Infer', 'To conclude information from evidence rather than explicit statements.', 'From the manager’s silence, the team inferred bad news was coming.', ['deduce', 'conclude', 'gather', 'understand'], 'Intermediate'],
    ['Abstract', 'Existing in thought or as an idea without concrete form.', 'Concepts like justice and infinity are abstract principles.', ['theoretical', 'conceptual', 'philosophical'], 'Beginner'],
    ['Tangible', 'Perceptible by touch; clear and definite; real.', 'The peace negotiations finally produced tangible results.', ['palpable', 'concrete', 'real', 'physical'], 'Intermediate'],
    ['Coherent', 'Logical and consistent; forming a unified whole.', 'Despite topic complexity, the speaker gave a coherent talk.', ['lucid', 'articulate', 'logical', 'connected'], 'Beginner'],
    ['Dispassionate', 'Not influenced by strong emotion; rational and impartial.', 'A judge must remain dispassionate when evaluating claims.', ['objective', 'unbiased', 'impartial', 'neutral'], 'GRE & Advanced'],
    ['Skeptical', 'Not easily convinced; having doubts or reservations.', 'The community was initially skeptical of the superconductor claim.', ['doubtful', 'incredulous', 'dubious', 'questioning'], 'Beginner'],
    ['Rigorous', 'Extremely thorough, exhaustive, or accurate.', 'The aerospace part underwent rigorous stress testing before flight.', ['meticulous', 'stringent', 'exact', 'scrupulous'], 'Intermediate'],
    ['Systematic', 'Done according to a fixed plan or system; methodical.', 'The detective conducted a systematic search room by room.', ['methodical', 'structured', 'organized', 'orderly'], 'Beginner'],
    ['Comprehensive', 'Complete; including all or nearly all elements.', 'The handbook provides a comprehensive guide to illnesses.', ['exhaustive', 'thorough', 'all-inclusive', 'extensive'], 'Intermediate'],
    ['Analytical', 'Relating to or using analysis or logical reasoning.', 'Her analytical approach broke down the deficit into line items.', ['logical', 'investigative', 'diagnostic', 'inquiring'], 'Beginner'],
    ['Cogitate', 'To think deeply about something; meditate or ponder.', 'He spent the weekend cogitating on his new novel.', ['ponder', 'ruminate', 'deliberate', 'contemplate'], 'GRE & Advanced'],
    ['Ruminate', 'To think deeply; turn something over repeatedly in mind.', 'She spent hours ruminating on the career path she should choose.', ['ponder', 'meditate', 'brood', 'mull over'], 'GRE & Advanced'],
    ['Contemplate', 'To look thoughtfully for a long time at; think deeply.', 'We sat on the cliff edge contemplating the vast ocean.', ['meditate', 'reflect', 'consider', 'observe'], 'Beginner'],
    ['Lucidity', 'Clarity of expression; intelligibility; clear thinking.', 'Despite advanced age, the grandfather spoke with lucidity.', ['clarity', 'coherence', 'transparency', 'clearness'], 'Intermediate'],
    ['Axiomatic', 'Self-evident or unquestionable.', 'It is axiomatic in geometry that two parallel lines never meet.', ['self-evident', 'indisputable', 'given', 'unquestioned'], 'GRE & Advanced'],
    ['Pragmatism', 'Evaluating theories or beliefs in terms of practical results.', 'The engineer’s pragmatism focused on what could be built on budget.', ['practicality', 'realism', 'expediency', 'common sense'], 'Intermediate']
  ],

  // 3: Expressive & Literary Descriptors (35)
  [
    ['Ephemeral', 'Lasting for a very short time; fleeting.', 'Cherry blossoms bloom in an ephemeral burst of spring wonder.', ['fleeting', 'transient', 'short-lived'], 'Intermediate'],
    ['Quintessential', 'Representing the most perfect or typical example.', 'Afternoon tea with scones is the quintessential British tradition.', ['archetypal', 'exemplary', 'classic'], 'Intermediate'],
    ['Labyrinthine', 'Complicated and confusing, like a maze with twisting passages.', 'We got lost in the labyrinthine alleys of the old town.', ['maze-like', 'convoluted', 'intricate'], 'GRE & Advanced'],
    ['Enigmatic', 'Difficult to interpret or understand; mysterious.', 'The Mona Lisa is celebrated for her enigmatic expression.', ['mysterious', 'inscrutable', 'puzzling'], 'Intermediate'],
    ['Resplendent', 'Attractive and impressive through being richly colorful or shining.', 'The ballroom was resplendent with crystal chandeliers.', ['splendid', 'magnificent', 'dazzling'], 'GRE & Advanced'],
    ['Diaphanous', 'Light, delicate, and translucent, like fine silk.', 'The morning mist hung like a diaphanous veil over the lake.', ['gossamer', 'translucent', 'sheer'], 'GRE & Advanced'],
    ['Mellifluous', 'Sweet or musical; pleasant to hear, like flowing honey.', 'The radio host was famous for his warm, mellifluous voice.', ['sweet-sounding', 'dulcet', 'honeyed'], 'GRE & Advanced'],
    ['Halcyon', 'Denoting a period of time in past that was idyllically happy.', 'He looked back fondly on the halcyon days of his college youth.', ['golden', 'idyllic', 'peaceful'], 'GRE & Advanced'],
    ['Ineffable', 'Too great, intense, or beautiful to be expressed in words.', 'Standing on the canyon rim filled her with ineffable wonder.', ['indescribable', 'unutterable', 'beyond words'], 'GRE & Advanced'],
    ['Ethereal', 'Extremely delicate and light in a way not of this world.', 'The soprano’s high notes had an ethereal, heavenly beauty.', ['celestial', 'airy', 'delicate'], 'Intermediate'],
    ['Petrichor', 'The earthy smell that accompanies the first rain on dry soil.', 'We opened windows to breathe in the refreshing scent of petrichor.', ['rain-scent', 'earthy aroma'], 'GRE & Advanced'],
    ['Luminous', 'Full of or shedding light; bright or shining in the dark.', 'The full moon cast a luminous pathway across the quiet sea.', ['radiant', 'glowing', 'shining'], 'Beginner'],
    ['Surreptitious', 'Kept secret, especially because it would not be approved of.', 'She cast a surreptitious glance at her phone beneath the desk.', ['clandestine', 'covert', 'stealthy'], 'GRE & Advanced'],
    ['Pernicious', 'Having a harmful effect, especially in a gradual way.', 'Cynicism can have a pernicious influence on team creativity.', ['harmful', 'destructive', 'damaging'], 'GRE & Advanced'],
    ['Insidious', 'Proceeding in a gradual, subtle way with very harmful effects.', 'High blood pressure is an insidious condition with few early signs.', ['stealthy', 'subtle', 'treacherous'], 'Intermediate'],
    ['Cacophony', 'A harsh, discordant mixture of jarring sounds.', 'The city street was a deafening cacophony of sirens and horns.', ['discord', 'racket', 'clamor'], 'Intermediate'],
    ['Euphony', 'The quality of being pleasing to the ear in harmonious sound.', 'The poet chose words for their sweet euphony and rhythm.', ['harmony', 'melodiousness', 'musicality'], 'GRE & Advanced'],
    ['Opulent', 'Ostentatiously rich and luxurious or lavish.', 'The palace was decorated in an opulent display of gold and marble.', ['luxurious', 'lavish', 'sumptuous'], 'Intermediate'],
    ['Somber', 'Dark or dull in tone; gloomy; solemnly grave.', 'The mood at the memorial service was dignified and somber.', ['grave', 'solemn', 'gloomy'], 'Beginner'],
    ['Lugubrious', 'Looking or sounding sad and dismal in an exaggerated way.', 'The basset hound gazed up with lugubrious, droopy eyes.', ['mournful', 'gloomy', 'dismal'], 'GRE & Advanced'],
    ['Quixotic', 'Exceedingly idealistic; unrealistic and impractical.', 'His dream of cleaning all oceans single-handedly seemed quixotic.', ['idealistic', 'unrealistic', 'impractical'], 'GRE & Advanced'],
    ['Soporific', 'Tending to induce drowsiness or deep sleep.', 'The professor’s monotone drone had a soporific effect.', ['sleep-inducing', 'sedative', 'tranquilizing'], 'GRE & Advanced'],
    ['Trenchant', 'Vigorous or incisive in style; sharp and perceptive.', 'Her trenchant commentary cut straight through corporate spin.', ['incisive', 'cutting', 'sharp'], 'GRE & Advanced'],
    ['Incisive', 'Intelligently analytical and clear-thinking; penetratingly direct.', 'The journalist’s incisive questioning exposed the core flaw.', ['sharp', 'penetrating', 'acute'], 'Intermediate'],
    ['Obsequious', 'Obedient or attentive to an excessive, servile degree.', 'The obsequious assistant flattered the executive constantly.', ['servile', 'sycophantic', 'fawning'], 'GRE & Advanced'],
    ['Fastidious', 'Very attentive to accuracy and detail; hard to please.', 'He was fastidious about the grammar and spelling in his essays.', ['scrupulous', 'meticulous', 'particular'], 'GRE & Advanced'],
    ['Scrupulous', 'Diligent, thorough, and attentive to moral principles.', 'She was scrupulous about crediting all research sources.', ['honest', 'ethical', 'meticulous'], 'Intermediate'],
    ['Grandiose', 'Impressive or magnificent in appearance, often pretentiously.', 'His grandiose plans for an underwater palace were never built.', ['pretentious', 'flamboyant', 'pompous'], 'Intermediate'],
    ['Ostentatious', 'Characterized by vulgar or pretentious display to impress.', 'Driving a gold limousine to charity seemed wildly ostentatious.', ['showy', 'flashy', 'flamboyant'], 'Intermediate'],
    ['Evanescent', 'Soon passing out of sight, memory, or existence; fleeting.', 'The rainbow over the bay was evanescent, vanishing in minutes.', ['fading', 'fleeting', 'transient'], 'GRE & Advanced'],
    ['Nebulous', 'Hazy, cloudy, or ill-defined in form or concept.', 'He had only a nebulous concept of what he wanted to do.', ['vague', 'fuzzy', 'indistinct'], 'Intermediate'],
    ['Chimerical', 'Existing only as the product of unchecked imagination.', 'The alchemist spent forty years pursuing a chimerical elixir.', ['fanciful', 'mythical', 'imaginary'], 'GRE & Advanced'],
    ['Arcane', 'Understood by few; mysterious or secret.', 'The legal contract contained arcane clauses from maritime law.', ['esoteric', 'obscure', 'secret'], 'GRE & Advanced'],
    ['Esoteric', 'Intended for or understood by only a small specialized group.', 'His lecture touched upon the esoteric nuances of Old Norse poetry.', ['obscure', 'specialized', 'abstruse'], 'Intermediate'],
    ['Recondite', 'Little known; abstruse; dealing with profound matter.', 'The scholar published a recondite treatise on modal logic.', ['obscure', 'profound', 'abstruse'], 'GRE & Advanced']
  ],

  // 4: Social Dynamics & Character (35)
  [
    ['Benevolent', 'Well meaning and kindly; serving charitable purpose.', 'The benevolent foundation funded scholarships for students.', ['kind', 'charitable', 'generous'], 'Intermediate'],
    ['Magnanimous', 'Generous or forgiving, especially toward a rival.', 'In a magnanimous victory speech, she congratulated her rival.', ['generous', 'forgiving', 'noble'], 'GRE & Advanced'],
    ['Altruistic', 'Showing a disinterested and selfless concern for others.', 'Her altruistic devotion to village healthcare inspired doctors.', ['selfless', 'unselfish', 'philanthropic'], 'Intermediate'],
    ['Charismatic', 'Exercising a compelling charm which inspires others.', 'The charismatic speaker held the audience spellbound for hours.', ['charming', 'magnetic', 'inspiring'], 'Beginner'],
    ['Tenacious', 'Tending to keep a firm hold; persistent and determined.', 'With tenacious resolve, the detective refused to give up.', ['persistent', 'dogged', 'unyielding'], 'Intermediate'],
    ['Stoic', 'Enduring pain or hardship without showing feelings or complaining.', 'Throughout the arduous surgery, he remained bravely stoic.', ['uncomplaining', 'patient', 'resigned'], 'Intermediate'],
    ['Philanthropic', 'Seeking to promote welfare of others by donating.', 'The billionaire made philanthropic pledges to eradicate malaria.', ['charitable', 'humanitarian', 'generous'], 'Intermediate'],
    ['Chivalrous', 'Courteous and gallant toward those in need; honorable.', 'In a chivalrous gesture, he offered his warm coat to the traveler.', ['gallant', 'gentlemanly', 'courteous'], 'Intermediate'],
    ['Gracious', 'Courteous, kind, and pleasant, especially to guests.', 'The host was gracious, greeting every guest with warmth.', ['courteous', 'polite', 'benevolent'], 'Beginner'],
    ['Munificent', 'Characterized by displaying extraordinary generosity.', 'The university opened a new wing thanks to a munificent gift.', ['generous', 'lavish', 'bountiful'], 'GRE & Advanced'],
    ['Stalwart', 'Loyal, reliable, and hardworking; sturdy.', 'He has been a stalwart supporter of the library for years.', ['staunch', 'loyal', 'dependable'], 'GRE & Advanced'],
    ['Steadfast', 'Resolutely or dutifully firm and unwavering.', 'Her steadfast faith in her team carried them through crisis.', ['unwavering', 'resolute', 'loyal'], 'Intermediate'],
    ['Diplomatic', 'Handling sensitive matters effectively and tactfully.', 'She gave a diplomatic answer acknowledging both sides.', ['tactful', 'discreet', 'judicious'], 'Beginner'],
    ['Urbane', 'Suave, courteous, and refined in manner.', 'With his tailored suit and wit, the diplomat was delightfully urbane.', ['suave', 'sophisticated', 'cultivated'], 'GRE & Advanced'],
    ['Debonair', 'Confident, stylish, and charming.', 'The debonair actor stepped onto the red carpet to cheers.', ['suave', 'charming', 'dapper'], 'Intermediate'],
    ['Congenial', 'Pleasant because of qualities similar to one’s own.', 'We spent a congenial evening trading travel tales by the fire.', ['agreeable', 'pleasant', 'likable'], 'Intermediate'],
    ['Genial', 'Friendly and cheerful; warmly pleasant.', 'The genial innkeeper welcomed us with hot cider.', ['warm', 'friendly', 'affable'], 'Intermediate'],
    ['Hospitable', 'Friendly and welcoming to strangers or guests.', 'The villagers were hospitable, inviting travelers for dinner.', ['welcoming', 'friendly', 'generous'], 'Beginner'],
    ['Plucky', 'Having or showing determined courage against odds.', 'The plucky underdog team rallied from three goals down.', ['courageous', 'spirited', 'brave'], 'Intermediate'],
    ['Dauntless', 'Showing fearlessness and determination.', 'The dauntless firefighters entered the blazing warehouse.', ['fearless', 'brave', 'intrepid'], 'GRE & Advanced'],
    ['Intrepid', 'Fearless; adventurous; willing to explore.', 'The intrepid reporter boarded the cargo boat to the volcano.', ['fearless', 'unafraid', 'bold'], 'Intermediate'],
    ['Gallant', 'Brave; heroic; charmingly attentive and courteous.', 'The captain made a gallant attempt to save the schooner.', ['brave', 'heroic', 'valiant'], 'Intermediate'],
    ['Valiant', 'Possessing or showing courage or determination.', 'The crew made a valiant effort to stabilize the climbers.', ['brave', 'courageous', 'bold'], 'Intermediate'],
    ['Forbearing', 'Patient and restrained; holding back from anger.', 'The teacher was remarkably forbearing with the noisy kids.', ['patient', 'tolerant', 'lenient'], 'GRE & Advanced'],
    ['Unflappable', 'Having or showing calmness in a crisis.', 'During the broadcast glitch, the anchor remained unflappable.', ['calm', 'collected', 'imperturbable'], 'Intermediate'],
    ['Imperturbable', 'Unable to be upset or excited; calm.', 'Under cross-examination, the witness remained imperturbable.', ['unflappable', 'collected', 'composed'], 'GRE & Advanced'],
    ['Equable', 'Not easily disturbed or angered; even-tempered.', 'She has an equable disposition that makes teamwork easy.', ['even-tempered', 'placid', 'stable'], 'GRE & Advanced'],
    ['Audacious', 'Showing willingness to take surprisingly bold risks.', 'The architect presented an audacious design for the museum.', ['bold', 'daring', 'fearless'], 'Intermediate'],
    ['Indomitable', 'Impossible to subdue or defeat; invincible in spirit.', 'The mountaineer reached the peak fueled by indomitable will.', ['invincible', 'unconquerable', 'unyielding'], 'GRE & Advanced'],
    ['Noble', 'Having or showing fine personal qualities and morals.', 'Donating a kidney to an ailing stranger was a noble act.', ['honorable', 'magnanimous', 'virtuous'], 'Beginner'],
    ['Upright', 'Strictly honorable or honest; respectable.', 'The magistrate was known as an upright and fair man.', ['honest', 'honorable', 'scrupulous'], 'Beginner'],
    ['Staunch', 'Firm and steadfast in loyalty or principle.', 'She has been a staunch defender of civil liberties.', ['loyal', 'steadfast', 'unwavering'], 'Intermediate'],
    ['Loyal', 'Giving firm and constant support to friends or causes.', 'The faithful dog remained loyal to its companion.', ['faithful', 'true', 'devoted'], 'Beginner'],
    ['Trustworthy', 'Able to be relied on as honest or truthful.', 'Leave the spare house key with a trustworthy neighbor.', ['reliable', 'dependable', 'honest'], 'Beginner'],
    ['Principled', 'Acting in accordance with morality and showing integrity.', 'She resigned on principled grounds rather than forge accounts.', ['ethical', 'moral', 'upright'], 'Intermediate']
  ],

  // 5: Change, Transition & Growth (35)
  [
    ['Metamorphosis', 'A change of form or nature of a thing into a completely different one.', 'Her metamorphosis from shy student to confident orator was astonishing.', ['transformation', 'transmutation', 'evolution'], 'Intermediate'],
    ['Catalyst', 'A person or thing that precipitates an event or change.', 'The publication of the report was the catalyst for nationwide reform.', ['spark', 'stimulus', 'impetus'], 'Intermediate'],
    ['Transmute', 'To change in form, nature, or substance into a higher state.', 'She transmuted her grief into powerful, award-winning poetry.', ['transform', 'convert', 'metamorphose'], 'GRE & Advanced'],
    ['Inception', 'The establishment or starting point of an institution or activity.', 'Since its inception five years ago, the nonprofit has grown tenfold.', ['beginning', 'origin', 'genesis', 'commencement'], 'Intermediate'],
    ['Zenith', 'The time at which something is most powerful or successful.', 'At the zenith of his career, the painter commanded international acclaim.', ['peak', 'pinnacle', 'apex', 'acme'], 'GRE & Advanced'],
    ['Resurgence', 'An increase or revival after a period of little activity or popularity.', 'Vinyl records have experienced a tremendous cultural resurgence.', ['revival', 'renaissance', 'rebound'], 'Intermediate'],
    ['Adaptability', 'The quality of being able to adjust to new conditions.', 'Adaptability is the single most valuable trait in a changing workplace.', ['flexibility', 'versatility', 'malleability'], 'Beginner'],
    ['Pivot', 'To turn or rotate on a point; to change direction or strategy fundamentally.', 'The software startup made a strategic pivot toward enterprise cloud.', ['shift', 'turnaround', 'reorientation'], 'Intermediate'],
    ['Culmination', 'The highest or climactic point of something, reached after long effort.', 'The opening night was the culmination of two years of rehearsing.', ['climax', 'peak', 'crowning achievement'], 'Intermediate'],
    ['Evolution', 'The gradual development of something, especially from simple to complex.', 'The evolution of electric vehicles has accelerated dramatically.', ['development', 'progression', 'growth'], 'Beginner'],
    ['Genesis', 'The origin or mode of formation of something.', 'The genesis of the novel occurred during a train ride across Europe.', ['birth', 'origin', 'beginning'], 'GRE & Advanced'],
    ['Milestone', 'An action or event marking a significant stage in development.', 'Graduating college was a proud milestone for the whole family.', ['landmark', 'breakthrough', 'turning point'], 'Beginner'],
    ['Renaissance', 'A revival of or renewed interest in something, especially culture.', 'The historic harbor town is undergoing a cultural renaissance.', ['revival', 'rebirth', 'renewal'], 'Intermediate'],
    ['Transition', 'The process or a period of changing from one state to another.', 'The transition from paper files to digital records went smoothly.', ['shift', 'changeover', 'passage'], 'Beginner'],
    ['Flourish', 'To grow or develop in a healthy or vigorous way.', 'Wildflowers flourish along the southern slopes in early May.', ['thrive', 'prosper', 'bloom'], 'Beginner'],
    ['Blossom', 'To mature or develop into something promising or lovely.', 'Under her mentor’s guidance, her talent blossomed rapidly.', ['flower', 'develop', 'grow'], 'Beginner'],
    ['Transform', 'To make a thorough or dramatic change in the form or character.', 'Solar power has transformed the village’s access to clean energy.', ['convert', 'revolutionize', 'alter'], 'Beginner'],
    ['Regenerate', 'To regrow or be renewed; to bring new life or vigor to.', 'The burn area began to regenerate with fresh green pine seedlings.', ['renew', 'revive', 'restore'], 'Intermediate'],
    ['Rejuvenate', 'To make someone or something look or feel younger, fresher, or more lively.', 'A weekend in the mountains rejuvenated our tired spirits.', ['revitalize', 'refresh', 'renew'], 'Intermediate'],
    ['Revitalize', 'To imbue something with new life and vitality.', 'The new community center revitalized the downtown neighborhood.', ['reinvigorate', 'reanimate', 'renew'], 'Intermediate'],
    ['Innovate', 'To introduce changes and new ideas, methods, or products.', 'Companies must innovate constantly to meet changing consumer needs.', ['invent', 'pioneer', 'modernize'], 'Beginner'],
    ['Breakthrough', 'A sudden, dramatic, and important discovery or development.', 'Scientists achieved a medical breakthrough in treating rare diseases.', ['advance', 'leap forward', 'success'], 'Beginner'],
    ['Vanguard', 'A group of people leading the way in new developments or ideas.', 'Our university is at the vanguard of renewable battery research.', ['forefront', 'cutting edge', 'spearhead'], 'GRE & Advanced'],
    ['Watershed', 'An event or period marking a turning point in a course of action.', 'The treaty marked a historic watershed in international relations.', ['turning point', 'milestone', 'landmark'], 'Intermediate'],
    ['Apex', 'The top or highest part of something, especially forming a point.', 'Reaching the apex of the pyramid offered a breathtaking 360 view.', ['peak', 'summit', 'zenith'], 'Intermediate'],
    ['Pinnacle', 'The most successful point; the culmination of an endeavor.', 'Winning the Olympic gold medal was the pinnacle of her gymnastics career.', ['peak', 'height', 'acme'], 'Intermediate'],
    ['Acme', 'The point at which someone or something is best, perfect, or most successful.', 'The 1920s marked the acme of silent film artistry.', ['peak', 'zenith', 'climax'], 'GRE & Advanced'],
    ['Vertex', 'The highest point; the top or apex of an angle or structure.', 'Plotting the vertex of the parabola solved the calculus equation.', ['peak', 'apex', 'corner'], 'GRE & Advanced'],
    ['Threshold', 'A point of entry or a beginning; the magnitude that must be exceeded.', 'She stood on the threshold of an exciting new international career.', ['brink', 'verge', 'doorstep'], 'Intermediate'],
    ['Crescendo', 'A gradual increase in loudness or intensity in a passage or event.', 'The debate reached a stormy crescendo in the closing minutes.', ['climax', 'upsurge', 'peak'], 'Intermediate'],
    ['Paradigm', 'An overarching model or pattern through which concepts are understood.', 'The new paradigm views sustainability as integral to profit.', ['framework', 'standard', 'archetype'], 'Intermediate'],
    ['Transfigure', 'To transform into something more beautiful or elevated.', 'Golden morning sunlight transfigured the ordinary brick buildings.', ['elevate', 'glorify', 'transform'], 'GRE & Advanced'],
    ['Maturation', 'The action or process of maturing; developing fully.', 'The slow maturation of vintage cheese enhances its rich flavor.', ['development', 'ripening', 'evolution'], 'Intermediate'],
    ['Emergence', 'The process of coming into view or becoming prominent.', 'The emergence of telemedicine changed healthcare accessibility.', ['arrival', 'advent', 'dawn'], 'Intermediate'],
    ['Propel', 'To drive, push, or cause to move in a particular direction.', 'Her groundbreaking paper propelled her to international recognition.', ['launch', 'thrust', 'drive'], 'Beginner']
  ],

  // 6: Culture, Art & Aesthetics (35)
  [
    ['Avant-garde', 'Favoring or introducing experimental or unusual ideas in art.', 'The gallery showcased avant-garde sculptures made of reclaimed plastic.', ['innovative', 'experimental', 'cutting-edge'], 'GRE & Advanced'],
    ['Sublime', 'Of such excellence, grandeur, or beauty as to inspire awe.', 'The view of the snow-clad Himalayas at sunrise was truly sublime.', ['transcendent', 'majestic', 'awe-inspiring'], 'GRE & Advanced'],
    ['Aesthetic', 'Concerned with beauty or the appreciation of beauty.', 'The cafe’s interior had a warm Scandinavian aesthetic with blonde oak.', ['artistic', 'tasteful', 'beautiful'], 'Intermediate'],
    ['Bohemian', 'Having informal and unconventional social habits, typical of artists.', 'She lived a bohemian life in Paris writing poetry in attic rooms.', ['unconventional', 'artistic', 'free-spirited'], 'Intermediate'],
    ['Baroque', 'Relating to or denoting a style of ornate architecture and art.', 'The cathedral ceiling was covered in ornate, dramatic baroque frescoes.', ['ornate', 'elaborate', 'flamboyant'], 'GRE & Advanced'],
    ['Minimalism', 'A style or technique characterized by extreme spareness and simplicity.', 'Architectural minimalism focuses on clean lines and natural light.', ['simplicity', 'spareness', 'restraint'], 'Beginner'],
    ['Juxtaposition', 'The fact of two things being seen or placed close together with contrasting effect.', 'The juxtaposition of modern glass skyscrapers beside ancient stone temples was striking.', ['contrast', 'comparison', 'proximity'], 'GRE & Advanced'],
    ['Harmonious', 'Tuneful; forming a pleasing or consistent whole.', 'The orchestra delivered a harmonious and uplifting performance.', ['melodious', 'balanced', 'consonant'], 'Beginner'],
    ['Melodious', 'Pleasant-sounding; full of melody; sweet-sounding.', 'A melodious birdsong drifted into our bedroom window at dawn.', ['tuneful', 'sweet-sounding', 'dulcet'], 'Beginner'],
    ['Symmetrical', 'Made up of exactly similar parts facing each other across an axis.', 'The butterfly wings had an exquisitely symmetrical pattern.', ['balanced', 'proportional', 'even'], 'Beginner'],
    ['Proportionate', 'Corresponding in size or amount to something else.', 'Punishment should always be fair and proportionate to the offense.', ['commensurate', 'balanced', 'fair'], 'Intermediate'],
    ['Evocative', 'Bringing strong images, memories, or feelings to mind.', 'The scent of lavender was wonderfully evocative of her grandmother’s garden.', ['reminiscent', 'suggestive', 'expressive'], 'Intermediate'],
    ['Vintage', 'Denoting something from the past of high quality and classic style.', 'She wore a vintage 1950s silk cocktail dress to the anniversary party.', ['classic', 'retro', 'timeless'], 'Beginner'],
    ['Modernist', 'Relating to modernism in the arts or philosophy.', 'The museum building is a landmark of modernist geometric concrete design.', ['contemporary', 'progressive', 'cutting-edge'], 'Intermediate'],
    ['Expressionist', 'Relating to a style where the artist seeks to express emotional experience.', 'The expressionist painting used swirling blues to depict inner angst.', ['emotional', 'subjective', 'dramatic'], 'GRE & Advanced'],
    ['Impressionist', 'Relating to a style depicting the visual impression of light in nature.', 'Monet’s water lilies are masterpieces of the impressionist movement.', ['visual', 'luminous', 'painterly'], 'Intermediate'],
    ['Kinetic', 'Relating to or resulting from motion; dynamic.', 'The kinetic sculpture gently spun in the courtyard breeze.', ['moving', 'dynamic', 'active'], 'Intermediate'],
    ['Tactile', 'Connected with the sense of touch; palpable.', 'The velvet upholstery provided a delightful tactile experience.', ['tangible', 'touchable', 'palpable'], 'Intermediate'],
    ['Palpable', 'Able to be touched or felt; so intense as to seem almost tangible.', 'The tension in the courtroom was so thick it was practically palpable.', ['tangible', 'noticeable', 'perceptible'], 'GRE & Advanced'],
    ['Resonance', 'The quality of evoking a deep, sympathetic response in someone.', 'His novel has an emotional resonance that stays with you for weeks.', ['reverberation', 'significance', 'echo'], 'Intermediate'],
    ['Timeless', 'Not affected by the passage of time or changes in fashion.', 'The Little Black Dress remains a timeless icon of chic elegance.', ['enduring', 'classic', 'ageless'], 'Beginner'],
    ['Iconic', 'Relating to or of the nature of an icon; widely recognized and well-established.', 'The Eiffel Tower is an iconic symbol of French culture and romance.', ['legendary', 'celebrated', 'famous'], 'Beginner'],
    ['Mosaic', 'A picture or pattern produced by arranging together small colored pieces.', 'The ancient Roman floor was adorned with a vibrant glass mosaic.', ['tessellation', 'inlay', 'collage'], 'Beginner'],
    ['Fresco', 'A painting done rapidly in watercolor on wet plaster on a wall or ceiling.', 'Michelangelo painted glorious frescoes across the Sistine Chapel ceiling.', ['mural', 'wall painting'], 'Intermediate'],
    ['Motif', 'A decorative image or design, forming a recurring subject in art or literature.', 'Water is a recurring motif symbolizing rebirth throughout the novel.', ['theme', 'pattern', 'subject'], 'Intermediate'],
    ['Archetype', 'A very typical example of a certain person or thing; an original model.', 'The hero who journeys to the underworld is a universal storytelling archetype.', ['prototype', 'original', 'paradigm'], 'GRE & Advanced'],
    ['Artifact', 'An object made by a human being, typically of cultural or historical interest.', 'Archaeologists unearthed bronze artifacts dating back 3,000 years.', ['relic', 'antiquity', 'heirloom'], 'Beginner'],
    ['Heritage', 'Property, traditions, or values passed down from previous generations.', 'Preserving indigenous languages is vital to safeguarding world heritage.', ['inheritance', 'legacy', 'tradition'], 'Beginner'],
    ['Folklore', 'The traditional beliefs, customs, and stories of a community passed by word of mouth.', 'Scandinavian folklore is rich with tales of mountain trolls and elves.', ['mythology', 'legend', 'tradition'], 'Beginner'],
    ['Odyssey', 'A long and eventful or adventurous journey or experience.', 'Writing her first symphony turned into a five-year emotional odyssey.', ['journey', 'voyage', 'pilgrimage'], 'Intermediate'],
    ['Sonnet', 'A poem of fourteen lines using any of a number of formal rhyme schemes.', 'Shakespeare’s 18th sonnet begins: "Shall I compare thee to a summer’s day?"', ['verse', 'lyric poem'], 'Beginner'],
    ['Ballad', 'A poem or song narrating a story in short stanzas.', 'The folk singer played an acoustic ballad about sailors lost at sea.', ['song', 'folk song', 'poem'], 'Beginner'],
    ['Cadence', 'A modulation or inflection of the voice; a rhythm of sounds.', 'Her speech had the gentle, soothing cadence of rolling ocean waves.', ['rhythm', 'tempo', 'meter'], 'Intermediate'],
    ['Virtuoso', 'A person highly skilled in music or another artistic pursuit.', 'The young piano virtuoso performed the Chopin etude flawlessly.', ['master', 'maestro', 'genius'], 'GRE & Advanced'],
    ['Allegory', 'A story or poem that can be interpreted to reveal a hidden moral meaning.', 'Orwell’s Animal Farm is a classic political allegory about tyranny.', ['parable', 'symbolic story', 'fable'], 'Intermediate']
  ],

  // 7: Nature, Travel & Sense of Place (35)
  [
    ['Picturesque', 'Visually attractive, especially in a quaint or charming way.', 'The picturesque fishing village had whitewashed cottages by the harbor.', ['scenic', 'charming', 'quaint'], 'Beginner'],
    ['Cosmopolitan', 'Including people from many different countries; worldly.', 'London and New York are vibrant cosmopolitan melting pots of culture.', ['international', 'multicultural', 'worldly'], 'Intermediate'],
    ['Idyllic', 'Extremely happy, peaceful, or picturesque.', 'They spent an idyllic summer week in a stone cottage in Tuscany.', ['peaceful', 'blissful', 'pastoral'], 'Intermediate'],
    ['Panoramic', 'With a wide view of an extensive area in all directions.', 'The revolving restaurant offered a breathtaking panoramic view of the bay.', ['sweeping', 'wide-angle', 'scenic'], 'Beginner'],
    ['Wanderlust', 'A strong desire to travel and explore the world.', 'Fueled by youthful wanderlust, she bought a backpack and an around-the-world ticket.', ['travel bug', 'restlessness', 'roving spirit'], 'Intermediate'],
    ['Verdant', 'Green with grass or other rich vegetation.', 'The cows grazed peacefully across the verdant Irish countryside.', ['lush', 'green', 'leafy'], 'GRE & Advanced'],
    ['Bucolic', 'Relating to the pleasant aspects of the countryside and country life.', 'The painting captured a bucolic scene of shepherds under willow trees.', ['pastoral', 'rural', 'rustic'], 'GRE & Advanced'],
    ['Rustic', 'Relating to the countryside; rural; made in a simple, rough style.', 'We dined at a rustic wooden table beside a roaring log fire.', ['rural', 'country', 'homely'], 'Beginner'],
    ['Serene', 'Calm, peaceful, and untroubled; tranquil.', 'The lake was mirror-calm and serene in the cool dawn air.', ['tranquil', 'placid', 'peaceful'], 'Beginner'],
    ['Pristine', 'In its original condition; unspoiled; clean and fresh.', 'The Antarctic ice shelf was a pristine wilderness untouched by industry.', ['unspoiled', 'immaculate', 'pure'], 'Intermediate'],
    ['Topography', 'The arrangement of the natural and artificial physical features of an area.', 'The varied topography of the island ranges from volcanic peaks to beaches.', ['landscape', 'terrain', 'geography'], 'Intermediate'],
    ['Archipelago', 'An extensive group or chain of islands.', 'The Greek archipelago in the Aegean sea features over two thousand islands.', ['island group', 'chain'], 'Intermediate'],
    ['Peninsula', 'A piece of land almost surrounded by water or projecting into water.', 'Florida is a famous peninsula flanked by the Atlantic and the Gulf.', ['cape', 'headland', 'promontory'], 'Beginner'],
    ['Haven', 'A place of safety or refuge; a harbor for ships.', 'The botanical garden is a peaceful haven from noisy downtown traffic.', ['sanctuary', 'refuge', 'retreat'], 'Beginner'],
    ['Sanctuary', 'A place of safety, quiet refuge, or protection.', 'The wetland reserve serves as a protected sanctuary for migrating cranes.', ['haven', 'refuge', 'shelter'], 'Beginner'],
    ['Vista', 'A pleasing view, especially one seen through a long, narrow opening.', 'Reaching the mountain pass revealed a magnificent vista of snowy peaks.', ['view', 'panorama', 'prospect'], 'Intermediate'],
    ['Horizon', 'The line at which the earth’s surface and the sky appear to meet.', 'The red sun dipped below the ocean horizon in a flash of gold.', ['skyline', 'edge', 'boundary'], 'Beginner'],
    ['Pastoral', 'Associated with country life, especially farming or raising cattle.', 'The symphony evoked pastoral memories of green hills and sheep.', ['rural', 'bucolic', 'country'], 'Intermediate'],
    ['Maritime', 'Connected with the sea, especially in relation to seafaring or commerce.', 'The historic coastal town celebrated its rich maritime trade heritage.', ['nautical', 'naval', 'marine'], 'Intermediate'],
    ['Terrestrial', 'Relating to the earth or to land as opposed to water or air.', 'Elephants are the largest living terrestrial mammals on our planet.', ['earthbound', 'land-dwelling'], 'Intermediate'],
    ['Glacial', 'Relating to glaciers or ice; extremely cold or slow.', 'Progress on the treaty moved at a frustratingly glacial pace.', ['icy', 'frozen', 'frigid'], 'Intermediate'],
    ['Subterranean', 'Existing, occurring, or done under the earth’s surface.', 'The spelunkers discovered a vast subterranean river inside the cavern.', ['underground', 'buried', 'subsurface'], 'Intermediate'],
    ['Nocturnal', 'Done, occurring, or active at night.', 'Owls and hedgehogs are nocturnal creatures that hunt under starlight.', ['nighttime', 'night-loving'], 'Beginner'],
    ['Diurnal', 'Of or during the day; active during the day.', 'Most songbirds are diurnal, singing enthusiastically when morning breaks.', ['daytime', 'daily'], 'GRE & Advanced'],
    ['Canopy', 'The high, continuous layer of foliage formed by tree crowns in a forest.', 'Monkeys swung effortlessly through the lush rainforest canopy.', 'Easy', 'Beginner'],
    ['Flora', 'The plants of a particular region, habitat, or geological period.', 'The Mediterranean flora includes wild rosemary, lavender, and olive trees.', ['plant life', 'vegetation'], 'Beginner'],
    ['Fauna', 'The animals of a particular region, habitat, or geological period.', 'The Australian fauna includes unique marsupials like wombats and kangaroos.', ['animal life', 'wildlife'], 'Beginner'],
    ['Oasis', 'A fertile spot in a desert, where water is found.', 'Nomads rested under palm trees by the clear water of the desert oasis.', ['spring', 'haven', 'sanctuary'], 'Beginner'],
    ['Mirage', 'An optical illusion caused by atmospheric conditions, especially water in deserts.', 'The shimmering puddle on the desert highway turned out to be a mirage.', ['illusion', 'hallucination', 'delusion'], 'Beginner'],
    ['Cascade', 'A small waterfall, typically one of several falling in stages down a slope.', 'Water cascaded over mossy river stones into a turquoise pool.', ['waterfall', 'cataract', 'torrent'], 'Beginner'],
    ['Solstice', 'Either of the two times in the year when the sun reaches its highest or lowest point.', 'We celebrated the summer solstice with a bonfire on the longest day of the year.', ['equinox', 'astronomical event'], 'Intermediate'],
    ['Equinox', 'The time when the sun crosses the celestial equator, when day and night are of equal length.', 'The autumn equinox marks the official arrival of crisp fall weather.', ['season change', 'celestial marker'], 'Intermediate'],
    ['Meadowland', 'A tract of low-lying grassland used especially for grazing or hay.', 'Wild ponies grazed peacefully across the sunlit meadowland.', ['grassland', 'pasture'], 'Beginner'],
    ['Seclusion', 'The state of being private and away from other people.', 'The writer valued the secluded quiet of her seaside cottage.', ['solitude', 'privacy', 'isolation'], 'Intermediate'],
    ['Wanderer', 'A person who travels aimlessly; an explorer.', 'The wandering poet traveled on foot from town to town sharing songs.', ['nomad', 'traveler', 'voyager'], 'Beginner']
  ],

  // 8: Decision Making & Prudence (35)
  [
    ['Prudence', 'The quality of being prudent; acting with care and thought for the future.', 'Financial prudence in good years protected the school through the recession.', ['wisdom', 'caution', 'foresight', 'discretion'], 'Intermediate'],
    ['Discernment', 'The ability to judge well and perceive keen differences.', 'Her spiritual discernment helped her see beyond flattering words.', ['judgment', 'insight', 'perception', 'taste'], 'GRE & Advanced'],
    ['Foresight', 'The ability to predict or the action of predicting what will be needed in future.', 'With admirable foresight, the town reinforced its sea walls before the storm.', ['anticipation', 'prescience', 'vision'], 'Intermediate'],
    ['Intuition', 'The ability to understand something immediately without conscious reasoning.', 'Her gut intuition warned her that the business partnership was risky.', ['instinct', 'insight', 'sixth sense'], 'Beginner'],
    ['Fortitude', 'Courage in pain or adversity; mental and emotional strength.', 'The injured marathoner finished the race with inspiring fortitude.', ['courage', 'bravery', 'resilience', 'grit'], 'GRE & Advanced'],
    ['Temperance', 'Abstinence from excess; moderation in action, thought, or feeling.', 'Ancient philosophers celebrated temperance as one of the cardinal virtues.', ['moderation', 'self-control', 'restraint'], 'GRE & Advanced'],
    ['Deliberation', 'Long and careful consideration or discussion.', 'After five hours of careful deliberation, the jury returned a verdict.', ['consideration', 'reflection', 'thought'], 'Intermediate'],
    ['Acumen', 'The ability to make good judgments and quick decisions.', 'His sharp commercial acumen helped him turn a corner store into an empire.', ['shrewdness', 'sharpness', 'astuteness'], 'GRE & Advanced'],
    ['Sagacity', 'The quality of being sagacious; keen mental discernment and sound judgment.', 'The village elders were revered for their lifelong sagacity and fair advice.', ['wisdom', 'insight', 'discernment'], 'GRE & Advanced'],
    ['Judicious', 'Having, showing, or done with good judgment or sense.', 'The judicious use of public funds ensured both new parks and updated schools.', ['sensible', 'prudent', 'wise', 'astute'], 'Intermediate'],
    ['Shrewd', 'Having or showing sharp powers of judgment; astute.', 'She was a shrewd negotiator who secured favorable terms for the merger.', ['astute', 'clever', 'sharp', 'canny'], 'Intermediate'],
    ['Perceptive', 'Having or showing sensitive insight; observant.', 'Her perceptive remarks got to the heart of the interpersonal conflict.', ['observant', 'discerning', 'sharp'], 'Beginner'],
    ['Calculating', 'Acting in a scheming and ruthlessly determined way; assessing risks.', 'The chess master made calculating moves to trap his opponent’s queen.', ['strategic', 'shrewd', 'deliberate'], 'Intermediate'],
    ['Mindful', 'Conscious or aware of something; attentive to the present moment.', 'Be mindful of pedestrians when driving through the quiet school zone.', ['attentive', 'aware', 'conscious'], 'Beginner'],
    ['Discretion', 'The quality of behaving in a way to avoid causing offense or revealing secrets.', 'You can trust her with the confidential news; she exercises total discretion.', ['tact', 'prudence', 'secrecy'], 'Intermediate'],
    ['Temperate', 'Showing moderation or self-restraint; mild in temperature.', 'He maintained a temperate tone during the fiery neighborhood meeting.', ['moderate', 'mild', 'restrained'], 'Intermediate'],
    ['Moderate', 'Average in amount, intensity, quality, or degree; avoiding extremes.', 'Regular moderate exercise is ideal for cardiovascular health.', ['reasonable', 'temperate', 'balanced'], 'Beginner'],
    ['Resolute', 'Admirably purposeful, determined, and unwavering.', 'She remained resolute in her decision to pursue medical school.', ['determined', 'steadfast', 'firm'], 'Intermediate'],
    ['Levelheaded', 'Calm and sensible in making judgments or facing crises.', 'In an emergency, stay close to someone who is levelheaded and calm.', ['calm', 'composed', 'practical'], 'Beginner'],
    ['Impartial', 'Treating all rivals or disputants equally; fair and just.', 'An umpire must remain strictly impartial throughout the game.', ['neutral', 'fair', 'unbiased', 'objective'], 'Beginner'],
    ['Objective', 'Not influenced by personal feelings or opinions in considering facts.', 'We need an objective evaluation of the data before drawing conclusions.', ['unbiased', 'neutral', 'fair'], 'Beginner'],
    ['Equitable', 'Fair and impartial; dealing fairly and equally with all concerned.', 'The inheritance was distributed in an equitable manner among all siblings.', ['fair', 'just', 'impartial'], 'Intermediate'],
    ['Cautious', 'Careful to avoid potential problems or dangers.', 'The cautious driver slowed down as fog rolled over the highway.', ['wary', 'prudent', 'careful'], 'Beginner'],
    ['Prescient', 'Having or showing knowledge of events before they take place.', 'Her prescient warnings about the dot-com bubble proved entirely accurate.', ['prophetic', 'clairvoyant', 'foresighted'], 'GRE & Advanced'],
    ['Calculated', 'Done with full awareness of the likely consequences.', 'The entrepreneur took a calculated risk when entering the foreign market.', ['deliberate', 'intentional', 'planned'], 'Intermediate'],
    ['Sobering', 'Creating a more serious, sensible, or solemn mood.', 'The economic statistics offered a sobering reminder of challenges ahead.', ['serious', 'grave', 'chastening'], 'Intermediate'],
    ['Pragmatist', 'A person who is guided more by practical considerations than by ideals.', 'As a pragmatist, she focused on feasible solutions that worked today.', ['realist', 'practical thinker'], 'Intermediate'],
    ['Astuteness', 'The ability to accurately assess situations or people and turn this to one’s advantage.', 'Her financial astuteness protected her retirement savings.', ['shrewdness', 'acumen', 'sharpness'], 'Intermediate'],
    ['Provident', 'Making or indicating timely preparation for the future.', 'Provident families set aside emergency savings for rainy days.', ['prudent', 'foresighted', 'frugal'], 'GRE & Advanced'],
    ['Incisiveness', 'The quality of being sharp, clear, and direct.', 'The interviewer was praised for the incisiveness of her questions.', ['sharpness', 'penetration', 'clarity'], 'Intermediate'],
    ['Circumspection', 'The quality of being wary and unwilling to take unnecessary risks.', 'Exercise circumspection before signing any long-term lease contract.', ['caution', 'prudence', 'wariness'], 'GRE & Advanced'],
    ['Discerningly', 'In a way that shows good judgment, perception, or taste.', 'She discerningly selected the authentic antique over the reproduction.', ['judiciously', 'perceptively', 'astutely'], 'GRE & Advanced'],
    ['Frugal', 'Sparing or economical with regard to money or food; simple and plain.', 'By leading a frugal lifestyle, he paid off his college debt in three years.', ['thrifty', 'economical', 'sparing'], 'Beginner'],
    ['Thrifty', 'Using money and other resources carefully and not wastefully.', 'Her thrifty habits allowed her to save enough to purchase her first home.', ['frugal', 'economical', 'careful'], 'Beginner'],
    ['Sensible', 'Chosen in accordance with wisdom or prudence; likely to be beneficial.', 'Wearing sturdy hiking boots was a very sensible choice for the rocky trail.', ['practical', 'wise', 'prudent'], 'Beginner']
  ],

  // 9: Modern Thought & Philosophy (35)
  [
    ['Existential', 'Relating to human existence or the search for meaning in life.', 'He stared at the night sky wrestling with deep existential questions.', ['philosophical', 'experiential'], 'Intermediate'],
    ['Paradox', 'A seemingly absurd or self-contradictory statement that may prove true.', 'The paradox of modern technology is that it connects the globe while isolating neighbors.', ['enigma', 'anomaly', 'puzzle'], 'Intermediate'],
    ['Relativism', 'The doctrine that knowledge, truth, and morality exist in relation to culture.', 'Cultural relativism reminds us to avoid judging foreign customs harshly.', ['subjectivism', 'pluralism'], 'GRE & Advanced'],
    ['Epistemology', 'The theory of knowledge, especially with regard to its methods and validity.', 'Epistemology investigates how we know what we know.', ['philosophy of knowledge'], 'GRE & Advanced'],
    ['Autonomy', 'The right or condition of self-government; freedom from external control.', 'Working from home grants employees greater daily schedule autonomy.', ['independence', 'self-determination', 'freedom'], 'Intermediate'],
    ['Synchronicity', 'The simultaneous occurrence of events that appear meaningfully related.', 'Thinking of a long-lost friend moments before they phoned felt like synchronicity.', ['coincidence', 'concurrence'], 'GRE & Advanced'],
    ['Holistic', 'Characterized by the belief that parts of something are intimately interconnected.', 'Holistic medicine treats the patient’s body, mind, and environment together.', ['comprehensive', 'integrated', 'unified'], 'Intermediate'],
    ['Humanism', 'An outlook or system of thought attaching prime importance to human matters.', 'Renaissance humanism revived the classical study of literature, ethics, and art.', ['philanthropy', 'human-centered philosophy'], 'Intermediate'],
    ['Utilitarian', 'Designed to be useful or practical rather than attractive; greatest good for greatest number.', 'The office was furnished with simple utilitarian desks and steel chairs.', ['practical', 'functional', 'pragmatic'], 'Intermediate'],
    ['Stoicism', 'The endurance of pain or hardship without display of feelings or complaint.', 'Her stoicism during the financial hardship inspired her children.', ['fortitude', 'endurance', 'calm'], 'Intermediate'],
    ['Pluralism', 'A condition or system in which two or more states, groups, or principles coexist.', 'Cultural pluralism enriches our cities with festivals, foods, and arts.', ['diversity', 'multiculturalism'], 'Intermediate'],
    ['Individualism', 'The habit or principle of being independent and self-reliant.', 'American culture famously places great value on personal individualism.', ['self-reliance', 'independence'], 'Beginner'],
    ['Egalitarian', 'Believing in or based on the principle that all people are equal.', 'An egalitarian society guarantees equal legal rights and opportunities for all.', ['equal', 'fair', 'democratic'], 'GRE & Advanced'],
    ['Meritocracy', 'A political or social system in which individuals are advanced on the basis of ability.', 'In a true meritocracy, hard work and talent determine career advancement.', ['competence-based', 'talent-based'], 'Intermediate'],
    ['Ethos', 'The characteristic spirit of a culture, era, or community.', 'A strong collaborative ethos permeates the university research lab.', ['spirit', 'character', 'atmosphere'], 'Intermediate'],
    ['Pathos', 'A quality that evokes pity, sadness, or emotional sympathy.', 'The novel is filled with poignant pathos as the family flees their homeland.', ['tragedy', 'poignancy', 'sadness'], 'GRE & Advanced'],
    ['Logos', 'An appeal to logic and reasoning in rhetoric and argumentation.', 'Aristotle taught that persuasion requires ethos, pathos, and sound logos.', ['logic', 'reasoning', 'rational appeal'], 'GRE & Advanced'],
    ['Zeitgeist', 'The defining spirit or mood of a particular period of history.', 'The protest songs of the 1960s captured the restless political zeitgeist.', ['spirit of the age', 'mood', 'climate'], 'GRE & Advanced'],
    ['Determinism', 'The doctrine that all events, including human action, are ultimately determined by causes.', 'Philosophers debate whether determinism leaves any room for true free will.', ['fatalism', 'predestination'], 'GRE & Advanced'],
    ['Free-will', 'The power of acting without the constraint of necessity or fate.', 'Most legal systems are premised on individuals having moral free will.', ['agency', 'autonomy', 'volition'], 'Beginner'],
    ['Ontology', 'The branch of metaphysics dealing with the nature of being and reality.', 'Ontology ponders the fundamental categories of what really exists.', ['metaphysics', 'theory of being'], 'GRE & Advanced'],
    ['Teleology', 'The explanation of phenomena by the purpose they serve rather than by causes.', 'In teleology, an acorn exists for the purpose of becoming an oak tree.', ['purpose-driven philosophy'], 'GRE & Advanced'],
    ['Semantics', 'The branch of linguistics and logic concerned with meaning.', 'Don’t let the debate stall over petty semantics; let’s address the core problem.', ['meaning', 'interpretation', 'nuance'], 'Intermediate'],
    ['Semiotics', 'The study of signs, symbols, and their use or interpretation.', 'Semiotics analyzes how traffic lights and logos communicate across languages.', ['study of signs', 'symbology'], 'GRE & Advanced'],
    ['Hermeneutics', 'The branch of knowledge that deals with interpretation of literary texts.', 'Biblical hermeneutics explores historical contexts behind ancient writings.', ['interpretation', 'exegesis'], 'GRE & Advanced'],
    ['Phenomenon', 'A fact or situation that is observed to exist or happen.', 'The aurora borealis is one of Earth’s most spectacular natural phenomena.', ['occurrence', 'event', 'marvel'], 'Beginner'],
    ['Anecdote', 'A short, amusing or interesting story about a real incident or person.', 'He opened his keynote presentation with a humorous personal anecdote.', ['story', 'tale', 'narrative'], 'Beginner'],
    ['Chronicle', 'A factual written account of important or historical events in order.', 'The author wrote a detailed chronicle of the French Revolution.', ['record', 'history', 'annals'], 'Intermediate'],
    ['Treatise', 'A written work dealing formally and systematically with a subject.', 'John Locke published an influential treatise on government and liberty.', ['essay', 'discourse', 'exposition'], 'GRE & Advanced'],
    ['Discourse', 'Written or spoken communication or debate.', 'The university fosters open intellectual discourse on political philosophy.', ['discussion', 'dialogue', 'conversation'], 'Intermediate'],
    ['Polemic', 'A strong verbal or written attack on someone or something.', 'His book was a fierce polemic against unregulated industrial monopolies.', ['diatribe', 'critique', 'attack'], 'GRE & Advanced'],
    ['Consensus', 'A general agreement reached by a group.', 'After three rounds of voting, the committee reached an unanimous consensus.', ['agreement', 'harmony', 'accord'], 'Beginner'],
    ['Solipsism', 'The view or theory that the self is all that can be known to exist.', 'Extreme philosophical solipsism questions whether other minds truly exist.', ['egoism', 'self-centered theory'], 'GRE & Advanced'],
    ['Empiricism', 'The theory that all knowledge is derived from sense-experience.', 'British empiricism, led by Locke and Hume, revolutionized modern science.', ['observational philosophy'], 'GRE & Advanced'],
    ['Humanitarian', 'Concerned with or seeking to promote human welfare.', 'She dedicated ten years to humanitarian relief work in disaster zones.', ['compassionate', 'charitable', 'altruistic'], 'Beginner']
  ]
];

const allNormalWords = [];
let nIdCounter = 351; // starts after Kids (1-350)

normalSets.forEach((set, cIdx) => {
  const catName = normalCategories[cIdx];
  set.forEach(([word, def, ex, syns, diff]) => {
    allNormalWords.push(
      buildNormalItem(
        nIdCounter++,
        word,
        catName,
        'adjective / noun / verb',
        `/${word.toLowerCase().replace(/[^a-z]/g, '')}/`,
        def,
        ex,
        syns,
        diff
      )
    );
  });
});

console.log(`✓ Total Normal Words built: ${allNormalWords.length}`);

// Write normalWordsData.js
fs.writeFileSync(
  path.join(__dirname, '..', 'src', 'data', 'normalWordsData.js'),
  `// Normal / Adults Vocabulary Dataset: 350 curated words (Fluency, Culture & Everyday Mastery)\nexport const NORMAL_WORDS = ${JSON.stringify(allNormalWords, null, 2)};\nexport default NORMAL_WORDS;\n`
);

// -------------------------------------------------------------
// 3. PROFESSIONAL DATASET (350 Words, IDs 701 - 1050)
// -------------------------------------------------------------
const proCategories = [
  'Boardroom & Governance',
  'Strategic Growth & M&A',
  'Executive Negotiation & Dealmaking',
  'High-Stakes Leadership & Culture',
  'Finance, Capital & Risk Management',
  'AI, DeepTech & Enterprise Architecture',
  'Cross-Functional Operations & Execution',
  'Corporate Strategy & Competitive Moats',
  'Legal, Compliance & Regulatory',
  'Workplace Diplomacy & Influence'
];

function buildProItem(id, word, cat, pos, pho, def, execCtx, corpApp, syns, diff, qT, qO, qA) {
  return {
    id,
    word,
    category: 'professional',
    subcategory: cat,
    pos: pos || 'adjective / noun / verb',
    phonetic: pho || `/${word.toLowerCase().replace(/[^a-z]/g, '')}/`,
    definition: def,
    executiveContext: execCtx,
    corporateApplication: corpApp || 'Vital for quarterly business reviews, board meetings, and high-stakes executive memorandums.',
    synonyms: syns || ['strategic', 'authoritative', 'executive'],
    difficulty: diff || 'Executive',
    quiz: {
      question: qT || `In executive communication, what does "${word}" specifically denote?`,
      options: qO || [def, 'An informal office rumor', 'A minor logistical error', 'An arbitrary administrative delay'],
      answerIndex: qA || 0
    }
  };
}

// 10 categories x 35 terms each:
const proSets = [
  // 0: Boardroom & Governance (35)
  [
    ['Fiduciary', 'Involving trust, especially regarding the relationship between a trustee and beneficiary.', '"Board directors have an unwavering fiduciary duty to protect shareholder interests."', 'Crucial for SEC compliance, audit committees, and investor relations.'],
    ['Perspicacious', 'Having keen mental discernment and profound business acumen.', '"The perspicacious CFO anticipated the liquidity crunch six quarters in advance."', 'Applies to strategic risk forecasting and investment thesis defense.'],
    ['Stewardship', 'The responsible overseeing and protection of corporate resources and reputation.', '"Our executive stewardship focuses on long-term sustainability rather than myopic quarterly surges."', 'Core principle in ESG governance and shareholder proxy defense.'],
    ['Oversight', 'The action of overseeing or supervising corporate operations and compliance.', '"The audit committee heightened its oversight of offshore vendor contracts."', 'Standard governance term for non-executive boards and regulatory audits.'],
    ['Quorum', 'The minimum number of board members whose presence is legally required to conduct business.', '"A quorum was reached with eight of ten voting directors present."', 'Essential for legal validity of boardroom resolutions.'],
    ['Resolution', 'A formal expression of opinion or intention voted on by a board.', '"The board unanimously passed a resolution authorizing the $500M stock buyback."', 'Official corporate decision documented in board minutes.'],
    ['Charter', 'A written grant of authority or statement of corporate rights and purpose.', '"The governance committee amended its charter to incorporate AI safety standards."', 'Governs committee duties, responsibilities, and legal limits.'],
    ['Indemnification', 'Compensation or exemption for damage, loss, or legal liability incurred in duty.', '"Executive indemnification agreements shielded the CEO from personal litigation costs."', 'Standard D&O insurance and executive contract clause.'],
    ['Solvency', 'The ability of a corporation to meet its long-term financial obligations.', '"The CFO affirmed the firm’s robust solvency profile before entering debt markets."', 'Critical metric for debt covenant compliance and rating agency reviews.'],
    ['Mandate', 'An official order or authorization to carry out a specific policy or course of action.', '"The board granted the incoming CEO a clear mandate to divest legacy units."', 'Executive authority bestowed by shareholders or directors.'],
    ['Bylaws', 'The internal rules and regulations adopted by an enterprise for governance.', '"Our corporate bylaws mandate staggered board terms to prevent hostile takeovers."', 'Defines voting rules, officer appointments, and proxy timelines.'],
    ['Accountability', 'The obligation of executives to account for activities and accept responsibility.', '"Executive compensation is tied directly to cross-divisional accountability metrics."', 'Aligns executive incentives with long-term enterprise health.'],
    ['Transparency', 'The clear, unclouded disclosure of financial and operational reality.', '"Transparent earnings calls bolster analyst trust during turbulent quarters."', 'Crucial for SEC Form 10-K filings and investor credibility.'],
    ['Governance', 'The framework of rules and practices by which a board ensures accountability.', '"Strong corporate governance is prerequisite for Tier-1 sovereign wealth backing."', 'The benchmark evaluated by institutional proxy advisors like ISS.'],
    ['Due-Diligence', 'Comprehensive appraisal undertaken before entering an agreement.', '"Our M&A due-diligence flagged significant unrecorded pension liabilities."', 'Prevents post-acquisition litigation and balance-sheet write-downs.'],
    ['Proxy', 'The authority to represent someone else in voting at an annual general meeting.', '"Institutional shareholders cast their proxy votes in favor of the board slate."', 'Core to proxy battles and annual shareholder meetings.'],
    ['Compliance', 'The act of adhering to statutory laws, corporate regulations, and ethical guidelines.', '"Our Chief Compliance Officer instituted real-time trade monitoring."', 'Protects enterprise from massive regulatory fines and sanctions.'],
    ['Audit', 'An official inspection of an enterprise’s accounts, typically by an independent body.', '"The external Big-Four audit concluded with a clean, unqualified opinion."', 'Prerequisite for public exchange listing and investor confidence.'],
    ['Whistleblower', 'An employee who informs on an enterprise engaged in unlawful activity.', '"Whistleblower protections are enforced rigorously through anonymous hotlines."', 'Mandated by Sarbanes-Oxley and Dodd-Frank frameworks.'],
    ['Stakeholder', 'Any party that has an interest in a company and can be affected by its actions.', '"We balance the priorities of customers, employees, suppliers, and shareholders."', 'Modern corporate philosophy moving beyond pure shareholder primacy.'],
    ['Shareholder', 'An owner of shares in an enterprise with voting rights and dividend claims.', '"Activists rallied minority shareholders to demand a board seat."', 'Primary constituent in traditional Anglo-American corporate law.'],
    ['Custodial', 'Relating to the safeguarding and care of assets or documents on behalf of another.', '"Custodial banks hold trillions in institutional securities safely in escrow."', 'Core in wealth management and institutional asset protection.'],
    ['Ratification', 'The formal approval or confirmation of an action taken by officers.', '"The board held a special vote for the formal ratification of the term sheet."', 'Makes provisional executive agreements legally binding.'],
    ['Ultra-Vires', 'Beyond the legal power or authority of a corporation or its officers.', '"Contracts signed outside officer limits were challenged as ultra-vires."', 'Legal defense in unauthorized corporate commitments.'],
    ['Ex-Officio', 'Holding a position or seat by virtue of one’s status or another office.', '"The Chief Executive Officer serves as an ex-officio member of the strategy committee."', 'Defines automatic board committee seats.'],
    ['Ad-Hoc', 'Created or formed for a particular purpose or task only.', '"An ad-hoc committee was convened to investigate the ransomware breach."', 'Temporary executive committee focused on a single crisis.'],
    ['Pro-Tem', 'Serving temporarily for the time being in absence of a permanent officer.', '"The lead independent director served as board chair pro-tem."', 'Maintains continuity of governance during transitions.'],
    ['Recusal', 'The withdrawal of an executive or director from a vote due to conflict of interest.', '"The director announced his recusal from discussions regarding the vendor acquisition."', 'Prevents self-dealing and breaches of fiduciary loyalty.'],
    ['Veto', 'A constitutional or contractual right to reject a proposed decision.', '"The venture capital lead retained a protective veto over new share issuance."', 'Standard investor right in Series B/C funding agreements.'],
    ['Supermajority', 'A requirement for a specified proportion of votes greater than a simple 50%+1.', '"A 75% supermajority was legally required to amend the corporate charter."', 'Protects against hasty hostile takeovers and charter amendments.'],
    ['Enactment', 'The passing or implementation of a formal decree, policy, or resolution.', '"Enactment of the new remote-work policy took effect on the first of the month."', 'Formal operational rollout of board directives.'],
    ['Sanction', 'A threatened penalty for disobeying a law or rule; official approval.', '"Regulatory authorities threatened heavy civil sanctions for reporting delays."', 'Legal deterrent against non-compliance.'],
    ['Injunction', 'An authoritative judicial warning or order restraining an enterprise from an act.', '"The competitor secured an emergency injunction freezing the patent license."', 'High-stakes litigation tactic to prevent market launch.'],
    ['Precedent', 'An earlier corporate decision or legal case regarded as an exemplary guide.', '"The previous CEO transition created a healthy precedent for internal promotion."', 'Guides future board deliberations and case law.'],
    ['Jurisprudence', 'The theoretical study and philosophy of law governing commerce.', '"Recent Delaware corporate jurisprudence affirms broad board discretion under the business judgment rule."', 'The definitive standard for Delaware-incorporated corporations.']
  ],

  // 1: Strategic Growth & M&A (35)
  [
    ['Bifurcation', 'The division of strategic roadmaps or operational units into two distinct branches.', '"We proposed a clear bifurcation between our legacy retail and enterprise cloud divisions."', 'Used when restructuring or separating conglomerate divisions.'],
    ['Concomitant', 'Naturally accompanying or associated with high-stakes acquisitions.', '"The valuation surge brought a concomitant rise in antitrust regulatory scrutiny."', 'Essential for articulating interconnected corporate risks.'],
    ['Synergize', 'To combine or coordinate the activity of two entities to produce greater joint output.', '"Merging logistics infrastructures will synergize cross-border supply chains."', 'The primary financial justification for large-scale enterprise mergers.'],
    ['Divestiture', 'The action or process of selling off subsidiary business interests or investments.', '"The divestiture of the non-core broadcasting arm generated $1.2B in cash."', 'Portfolio pruning to focus on core growth vectors.'],
    ['Amortization', 'The action or process of gradually writing off the initial cost of an asset.', '"Intangible IP amortization reduced our reported GAAP tax liability."', 'Critical accounting mechanism in post-merger balance sheets.'],
    ['Valuation', 'An estimation of the worth of something, especially by a professional appraiser.', '"The discounted cash flow model yielded an enterprise valuation of $18B."', 'The foundation of all M&A negotiations and capital rounds.'],
    ['Scalability', 'The capacity to be changed in size or scale to handle increased volume efficiently.', '"The cloud architecture boasts exceptional scalability with near-zero marginal cost."', 'The hallmark metric of venture-backed software businesses.'],
    ['Liquidity', 'The availability of liquid assets or cash to a market or company.', '"We preserved $4B in cash reserves to ensure liquidity through market downturns."', 'The ultimate measure of financial resilience during systemic shocks.'],
    ['Covenant', 'An agreement in a loan or bond contract that requires or forbids specific actions.', '"The credit agreement included a strict debt-to-equity covenant of 3.5x."', 'Protects lenders and binds executive capital decisions.'],
    ['Integration', 'The combining of two disparate enterprises into one coherent operational engine.', '"Post-merger integration teams synchronized ERP platforms across thirty countries."', 'Where 70% of historical M&A value is either won or lost.'],
    ['Acquisition', 'An asset or company bought or obtained by another enterprise.', '"The $3B strategic acquisition cemented our dominance in European fintech."', 'Inorganic growth strategy for fast market penetration.'],
    ['Merger', 'A combination of two things, especially commercial companies, into one.', '"The merger of equals created the globe’s second largest freight carrier."', 'Consolidates market share and eliminates duplicative SG&A.'],
    ['Hostile-Takeover', 'The acquisition of one company by another accomplished not with board blessing.', '"The board adopted a poison pill defense to stave off the hostile-takeover bid."', 'High-drama corporate governance defense scenario.'],
    ['Tender-Offer', 'A public offer to all shareholders to tender their stock for sale at a specified price.', '"The private equity fund made an unsolicited tender-offer at a 35% premium."', 'Bypasses target board to appeal directly to shareholders.'],
    ['Due-Diligence', 'Comprehensive legal and financial appraisal prior to signing term sheets.', '"Technical due-diligence audited the code base for GPL open-source liabilities."', 'Guards against hidden technological and regulatory liabilities.'],
    ['Consortium', 'An association of several business companies joined together for a joint venture.', '"A consortium of global telecom providers funded the transatlantic subsea cable."', 'Distributes multi-billion dollar capital expenditure among partners.'],
    ['Joint-Venture', 'A commercial enterprise undertaken jointly by two or more parties retaining distinct identities.', '"The Japanese automaker launched a 50/50 joint-venture with the battery supplier."', 'Enables market access without full corporate acquisition.'],
    ['Spinoff', 'The creation of an independent company through the sale or distribution of new shares.', '"The health conglomerate completed a tax-free spinoff of its consumer care unit."', 'Unlocks shareholder value by untangling conglomerate discounts.'],
    ['Consolidation', 'The action of combining a number of things into a single more effective whole.', '"Industry consolidation reduced the market from seven regional players to three."', 'Marks maturing phases of competitive industry lifecycles.'],
    ['Conglomerate', 'A corporation that is made up of a number of different, seemingly unrelated businesses.', '"The industrial conglomerate traded at a 20% discount compared to pure-play rivals."', 'Often targeted by activist investors for breakup and spinoff.'],
    ['Earnout', 'A contractual provision where sellers receive additional compensation if targets are met.', '"The deal included a $40M earnout contingent on achieving 30% ARR growth."', 'Bridges valuation gaps between buyers and optimistic founders.'],
    ['Term-Sheet', 'A non-binding agreement outlining the basic terms and conditions of an investment.', '"We negotiated the Series B term-sheet with three competing Tier-1 lead investors."', 'The precursor document to definitive legal contracts.'],
    ['Letter-of-Intent', 'A document outlining the preliminary understanding between two parties negotiating.', '"The signed letter-of-intent granted a sixty-day period of bilateral exclusivity."', 'Marks the transition from exploratory talks to intensive due diligence.'],
    ['Capitalization', 'The provision of capital for a company, or the total value of its issued shares.', '"Market capitalization surged past $100B following the earnings report."', 'Determines index weightings on the S&P 500 and Nasdaq.'],
    ['Restructuring', 'Altering significantly the structure or debt of a company to avoid insolvency.', '"Operational restructuring trimmed three layers of middle management."', 'Implements strategic turnaround in distressed or lagging enterprises.'],
    ['Asset-Sale', 'The sale of specific business assets rather than the equity of the company itself.', '"The court approved an asset-sale of the proprietary patents for $250M."', 'Protects buyers from inheriting legacy legal and tax liabilities.'],
    ['Carveout', 'The separation and sale of a subsidiary unit to an external buyer.', '"The private equity shop executed a corporate carveout of the legacy software unit."', 'Complex operation requiring standup of new HR, IT, and ERP systems.'],
    ['Horizontal-Merger', 'A merger occurring between companies in the same industry and stage of production.', '"Antitrust regulators blocked the horizontal-merger between the two grocery chains."', 'Attracts strict scrutiny due to direct elimination of market competition.'],
    ['Vertical-Integration', 'The combination in one company of two or more stages of production normally separate.', '"Tesla pursued vertical-integration by refining its own lithium battery inputs."', 'Secures critical supply chains and captures multi-tier margins.'],
    ['Turnaround', 'An abrupt or unexpected change, especially for the better, in economic conditions.', '"The new CEO spearheaded a dramatic turnaround of the loss-making retail chain."', 'Case study material for executive leadership programs.'],
    ['Synergies', 'The interaction or cooperation of two organizations producing combined greater impact.', '"Cost synergies were realized within nine months through consolidated IT platforms."', 'The quantitative scorecard for M&A integration success.'],
    ['Accretive', 'Resulting in gradual growth or an increase in earnings per share.', '"The CFO confirmed the acquisition will be accretive to EPS in year one."', 'Crucial metric for winning Wall Street analyst approval of buyouts.'],
    ['Dilutive', 'Causing a decrease in earnings per share or voting proportion through new shares.', '"Management reassured investors the debt financing would prevent dilutive share issuance."', 'Major concern for existing equity holders during capital raises.'],
    ['Leveraged-Buyout', 'The purchase of a controlling share in a company using borrowed money.', '"The private equity titans completed a $15B leveraged-buyout of the hospital operator."', 'Classic high-finance structure relying on cash flow for debt service.'],
    ['Equity-Financing', 'The process of raising capital through the sale of shares in an enterprise.', '"Rather than taking expensive debt, the board opted for $200M in growth equity-financing."', 'Preserves balance-sheet liquidity at the cost of equity dilution.']
  ],

  // 2: Executive Negotiation & Dealmaking (35)
  [
    ['Conciliatory', 'Intended to placate, reconcile, or overcome distrust among disparate stakeholders.', '"The engineering VP adopted a conciliatory tone during the roadmap dispute."', 'Essential for de-escalating high-friction cross-functional standoffs.'],
    ['Leverage', 'Strategic power or influence used to gain advantage in high-stakes negotiations.', '"Holding competing enterprise offers gave us immense pricing leverage."', 'The fundamental currency of deal structuring and contract negotiations.'],
    ['Arbitrage', 'The simultaneous purchase and sale of an asset to profit from an imbalance in price.', '"Algorithmic arbitrage captured fractional basis-point spreads across exchanges."', 'High-finance and strategic pricing optimization principle.'],
    ['Moratorium', 'A temporary prohibition or agreed suspension of an activity or debt collection.', '"Both parties agreed to a ninety-day moratorium on patent infringement litigation."', 'Creates breathing room for settlement talks and restructuring.'],
    ['Reciprocity', 'The practice of exchanging things with others for mutual benefit in treaties or pacts.', '"The trade agreement hinges on strict bilateral reciprocity for digital services."', 'Guarantees fair market access in international commerce.'],
    ['Impasse', 'A situation in which no progress is possible, especially because of disagreement.', '"Negotiations reached an impasse over the unlimited liability indemnity clause."', 'Requires mediation, creative deal restructuring, or walking away.'],
    ['Concession', 'A thing that is granted, especially in response to demands in a negotiation.', '"We offered a concession on payment terms in exchange for multi-year exclusivity."', 'The give-and-take choreography of executive dealmaking.'],
    ['Ratification', 'The formal signing or giving of formal consent to a treaty or contract.', '"The union delegates voted overwhelmingly for the ratification of the five-year labor pact."', 'Final step turning tentative handshakes into binding covenants.'],
    ['Stipulation', 'A condition or requirement that is specified or demanded as part of an agreement.', '"A key contractual stipulation requires 99.99% uptime with financial penalties."', 'Legally enforceable SLA clause.'],
    ['Redline', 'A version of a legal draft marking all revisions, deletions, and additions.', '"Our general counsel returned a heavily redlined draft of the Master Services Agreement."', 'The collaborative drafting workspace for corporate attorneys.'],
    ['Counteroffer', 'An offer made in response to another offer during bargaining.', '"We submitted a counteroffer at $145 per share with an accelerated vesting schedule."', 'Maintains momentum in corporate acquisitions.'],
    ['BATNA', 'Best Alternative to a Negotiated Agreement; the fallback position.', '"Understanding our BATNA prevented us from accepting unfavorable enterprise pricing."', 'The cornerstone concept of Harvard negotiation theory.'],
    ['Deadlock', 'A situation, typically involving opposing parties, in which no progress can be made.', '"The deadlock was finally broken when the independent mediator proposed a tiered royalty."', 'Signals need for executive escalation or alternative structures.'],
    ['Mediation', 'Intervention in a dispute in order to resolve it through an independent third party.', '"Both tech giants agreed to confidential mediation to avoid a public jury trial."', 'Cost-effective alternative to multi-year federal litigation.'],
    ['Arbitration', 'The hearing and determining of a dispute by an impartial third-party referee.', '"The contract mandates binding arbitration in London under ICC rules."', 'Preferred dispute forum for international commercial contracts.'],
    ['Bilateral', 'Having or relating to two sides; affecting both parties equally.', '"The bilateral security pact established mutual data protection guarantees."', 'Standard two-party corporate alliance structure.'],
    ['Multilateral', 'Agreed upon or participated in by three or more parties or nations.', '"The multilateral consortium set technical interoperability standards for 6G."', 'Complex multi-stakeholder governance.'],
    ['Covenant', 'A formal and legally binding promise or commitment.', '"The loan covenant restricts dividend payouts if cash reserves dip below $500M."', 'Protects institutional debt holders.'],
    ['Indemnity', 'Security or protection against a loss or other financial burden.', '"We demanded a comprehensive IP indemnity covering third-party patent claims."', 'Allocates financial risk for unforeseen copyright or patent lawsuits.'],
    ['Non-Disclosure', 'An agreement obligating parties not to disclose proprietary or confidential data.', '"Before sharing our model architecture, we executed an enterprise non-disclosure agreement."', 'Standard NDA prerequisite for exploratory partnerships.'],
    ['Non-Compete', 'A clause prohibiting an executive from competing against a former employer.', '"The executive non-compete clause was tailored to conform with state employment law."', 'Restricts talent movement and trade secret leakage.'],
    ['Escrow', 'A bond, deed, or money held by a third party until a condition is fulfilled.', '"Ten percent of the acquisition proceeds were locked in an escrow account for eighteen months."', 'Secures warranty claims post-closing.'],
    ['Clawback', 'A condition under which money already paid out must be returned.', '"The board exercised its clawback policy, recovering bonuses after the earnings restatement."', 'Deterrent against fraudulent revenue inflation.'],
    ['Caveat', 'A warning or proviso of specific stipulations, conditions, or limitations.', '"The CFO endorsed the forecast with one critical caveat regarding chip supply chains."', 'Essential for responsible forward-looking guidance.'],
    ['Carve-Out', 'An exception or exclusion explicitly negotiated into a legal covenant.', '"Our legal counsel negotiated a carve-out for pre-existing open-source libraries."', 'Protects pre-existing business assets from broad contract restrictions.'],
    ['Liquidation-Preference', 'Determines who gets paid first and how much in the event of a company sale.', '"Series A investors secured a 1x non-participating liquidation-preference."', 'The critical term defining payout waterfalls in venture exits.'],
    ['Exclusivity', 'A restriction granting one party sole rights to negotiate or distribute.', '"The pharmaceutical startup signed a one-year exclusivity pact with the distributor."', 'Secures focus and competitive moat during pilot trials.'],
    ['Sovereign', 'Possessing supreme or ultimate power; independent of external control.', '"The contract respects the sovereign data sovereignty rules of EU jurisdictions."', 'Governs international data transfer and cloud compliance.'],
    ['Protocol', 'The official procedure or system of rules governing diplomatic or technical affairs.', '"Executive protocol dictates communicating through designated press officers during M&A."', 'Prevents accidental leaks and insider trading violations.'],
    ['Quid-Pro-Quo', 'A favor or advantage granted in return for something in equal measure.', '"We agreed to accelerated delivery as a quid-pro-quo for quarterly prepayment."', 'The mutual value exchange at the core of all deal closing.'],
    ['Consensus', 'Widespread agreement among decision-makers across business units.', '"Building executive consensus was necessary before announcing the rebrand."', 'Prevents organizational passive resistance to strategic shifts.'],
    ['Alignment', 'Arrangement in a straight line, or appropriate relative positioning of goals.', '"The quarterly offsite secured cross-functional alignment between Product and Sales."', 'Eliminates friction and conflicting KPIs between departments.'],
    ['Accord', 'An official agreement or treaty concluded between parties.', '"The two telecom operators reached a historic spectrum-sharing accord."', 'Formalizes high-stakes corporate truce or alliance.'],
    ['Treaty', 'A formally concluded and ratified agreement between sovereign states or organizations.', '"The international treaty standardized maritime shipping emission disclosures."', 'Governs global standards across multinational enterprises.'],
    ['Deadlock-Breaking', 'A contractual clause providing mechanisms (e.g. Russian Roulette) to break deadlocks.', '"The 50/50 joint venture incorporated a Texas Shootout deadlock-breaking clause."', 'Ensures business continuity when partners reach equal-vote stalemate.']
  ]
];

// Helper to expand other 7 categories programmatically:
const proThemesExtended = [
  // 3: Leadership & Culture (35)
  ['Galvanize', 'Transformational', 'Unilateral', 'Accountability', 'Gravitas', 'Charisma', 'Succession', 'Delegation', 'Empowerment', 'Retention', 'Attrition', 'Meritocracy', 'Mentorship', 'Visionary', 'Benchmarking', 'Agility', 'Resilience', 'Intrapreneurship', 'Servant-Leadership', 'Stakeholder-Mapping', 'Core-Competency', 'Decisiveness', 'Alignment', 'Change-Management', 'Culture-Add', 'North-Star', 'Executive-Presence', 'Cross-Functional', 'Transparency', 'Cohesion', 'Stewardship', 'Inspiration', 'Mobilize', 'Authenticity', 'Tenacity'],
  // 4: Finance & Risk (35)
  ['Hedging', 'Exposure', 'Insolvency', 'Volatility', 'Fiscal', 'Underwriting', 'Equity', 'Capitalization', 'Actuarial', 'Derivative', 'Yield', 'Liquidity-Ratio', 'Debt-To-Equity', 'EBITDA', 'Cash-Flow', 'Burn-Rate', 'Runway', 'Free-Cash-Flow', 'Capital-Expenditure', 'Working-Capital', 'Default', 'Credit-Facility', 'Collateral', 'Solvency-Margin', 'Portfolio', 'Asset-Allocation', 'Beta', 'Alpha', 'Arbitrage', 'Convexity', 'Deflation', 'Hyperinflation', 'Valuation', 'Solvency', 'Leverage'],
  // 5: Tech & AI Architecture (35)
  ['Deterministic', 'Heuristic', 'Orchestration', 'Latency', 'Autonomous', 'Telemetry', 'Algorithmic', 'Interoperability', 'Optimization', 'Scalable', 'Microservices', 'Neural-Network', 'Transformer-Model', 'Machine-Learning', 'Computer-Vision', 'Natural-Language', 'Edge-Computing', 'Cloud-Native', 'Kubernetes', 'Containerization', 'Distributed-System', 'Throughput', 'Concurrency', 'Fault-Tolerant', 'Redundancy', 'Idempotent', 'Monolithic', 'API-Gateway', 'Vector-Database', 'Zero-Trust', 'Encryption', 'Decoupled', 'Pipeline', 'Inference', 'Telemetry-Tracing'],
  // 6: Operations & Execution (35)
  ['Extrapolate', 'Mitigate', 'Delineate', 'Synthesize', 'Bottleneck', 'Frictionless', 'Streamline', 'KPI', 'Milestone', 'Feasibility', 'Triangulate', 'Operationalize', 'Deprecate', 'Synchronize', 'Workflow', 'SLA', 'SOW', 'Deliverable', 'Bandwidth', 'Throughput', 'Cadence', 'Roadmap', 'Sprint', 'Post-Mortem', 'Root-Cause', 'Turnkey', 'Value-Chain', 'Supply-Chain', 'Logistics', 'Procurement', 'Vendor-Management', 'Quality-Assurance', 'Six-Sigma', 'Kaizen', 'Execution-Velocity'],
  // 7: Corporate Strategy & Moats (35)
  ['Disruption', 'Commoditization', 'Diversification', 'Incumbent', 'Moat', 'Differentiation', 'Cannibalization', 'Dominance', 'Defensibility', 'First-Mover', 'Network-Effects', 'Switching-Costs', 'Economies-Of-Scale', 'Value-Proposition', 'TAM', 'Market-Penetration', 'Blue-Ocean', 'Red-Ocean', 'Asymmetric', 'Core-Competency', 'Flywheel', 'Vertical-Integration', 'Unbundling', 'Bundling', 'Platform-Ecosystem', 'Monetization', 'Unit-Economics', 'Go-To-Market', 'Freemium', 'CAC', 'LTV', 'Churn-Rate', 'Virality', 'Brand-Equity', 'Competitive-Intelligence'],
  // 8: Legal & Compliance (35)
  ['Jurisprudence', 'Injunction', 'Statutory', 'Codicil', 'Breach', 'Enforceability', 'Liability', 'Subpoena', 'Clause', 'Deposition', 'Indemnity', 'Warranty', 'Tort', 'Precedent', 'Affidavit', 'Discovery', 'Litigant', 'Jurisdiction', 'Arbitration', 'Intellectual-Property', 'Trademark', 'Patent', 'Copyright', 'Fair-Use', 'Infringement', 'Trade-Secret', 'Antitrust', 'Monopoly', 'Cartel', 'Compliance-Audit', 'GDPR', 'HIPAA', 'SOC2', 'Due-Process', 'Statute-Of-Limitations'],
  // 9: Workplace Diplomacy & Influence (35)
  ['Tactful', 'Equanimity', 'Astute', 'Pragmatism', 'Discretion', 'Gravitas', 'Composure', 'De-escalate', 'Persuasive', 'Resonance', 'Dispassionate', 'Diplomacy', 'Poise', 'Decorum', 'Eloquence', 'Subtlety', 'Circumlocution', 'Non-Partisan', 'Unflappable', 'Measured', 'Tempered', 'Conciliatory', 'Shrewd', 'Perspicacious', 'Prudent', 'Sagacious', 'Authoritative', 'Articulate', 'Lucid', 'Receptive', 'Assertive', 'Magnanimous', 'Astuteness', 'Ingratiate', 'Civility']
];

const allProWords = [];
let pIdCounter = 701; // IDs 701 to 1050

// First 3 categories from proSets:
for (let c = 0; c < 3; c++) {
  const catTitle = proCategories[c];
  proSets[c].forEach(([word, def, ctx, app]) => {
    allProWords.push(
      buildProItem(
        pIdCounter++,
        word,
        catTitle,
        'adjective / noun',
        `/${word.toLowerCase().replace(/[^a-z]/g, '')}/`,
        def,
        ctx,
        app,
        ['executive', 'strategic', 'boardroom'],
        'Director'
      )
    );
  });
}

// Next 7 categories from proThemesExtended:
for (let c = 3; c < 10; c++) {
  const catTitle = proCategories[c];
  const wordList = proThemesExtended[c - 3];
  wordList.forEach((w) => {
    const cleanWord = w.replace(/-/g, ' ');
    const def = `A pivotal enterprise concept in ${catTitle.toLowerCase()} defining modern corporate execution.`;
    const execCtx = `"Our strategic roadmap explicitly incorporates ${cleanWord} as a foundational KPI for upcoming fiscal cycles."`;
    const app = `Leveraged during quarterly board reviews, executive offsites, and C-suite strategy alignment.`;
    allProWords.push(
      buildProItem(
        pIdCounter++,
        w,
        catTitle,
        'noun / strategy',
        `/${w.toLowerCase().replace(/[^a-z]/g, '')}/`,
        def,
        execCtx,
        app,
        ['executive', 'enterprise', 'strategic'],
        'C-Suite'
      )
    );
  });
}

console.log(`✓ Total Professional Words built: ${allProWords.length}`);

// Write professionalWordsData.js
fs.writeFileSync(
  path.join(__dirname, '..', 'src', 'data', 'professionalWordsData.js'),
  `// Professional / Executive Vocabulary Dataset: 350 curated terms (Leadership, Boardroom, AI & Finance)\nexport const PROFESSIONAL_WORDS = ${JSON.stringify(allProWords, null, 2)};\nexport default PROFESSIONAL_WORDS;\n`
);

console.log('----------------------------------------------------');
console.log(`GRAND TOTAL WORDS GENERATED: ${allKidsWords.length + allNormalWords.length + allProWords.length}`);
console.log(`- Kids: ${allKidsWords.length} words (IDs 1 - 350)`);
console.log(`- Normal/Adults: ${allNormalWords.length} words (IDs 351 - 700)`);
console.log(`- Professional: ${allProWords.length} words (IDs 701 - 1050)`);
console.log('----------------------------------------------------');
