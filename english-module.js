(() => {
  const STORAGE_KEY = "raghav-learning-english-progress-v1";
  const PRACTICE_LENGTH = 8;
  const QUIZ_LENGTH = 10;

  function makeWords(pattern, entries) {
    return entries.map(([word, emoji, sentence]) => ({
      id: `${pattern}:${word}`,
      pattern,
      word,
      emoji,
      sentence
    }));
  }

  const soundGroups = [
    {
      id: "ai",
      topic: "vowels",
      title: "Long A",
      sound: "long a",
      color: "#725de8",
      words: makeWords("ai", [
        ["air", "🌬️", "Fresh air fills my lungs."],
        ["hair", "💇", "Mira brushes her hair."],
        ["pair", "👟", "I have a pair of shoes."],
        ["sail", "⛵", "We sail the blue boat."],
        ["nail", "🔨", "Dad taps the nail."],
        ["pail", "🪣", "Fill the pail with sand."],
        ["tail", "🐕", "The dog wags its tail."],
        ["rain", "🌧️", "We jump in the rain."],
        ["pain", "🤕", "The ice helps my pain."],
        ["paint", "🎨", "I paint a bright sun."],
        ["saint", "😇", "The kind saint helped everyone."],
        ["faint", "😵", "I felt faint after the race."]
      ])
    },
    {
      id: "ay",
      topic: "vowels",
      title: "Long A",
      sound: "long a",
      color: "#ee5675",
      words: makeWords("ay", [
        ["bay", "🏖️", "The boat rests in the bay."],
        ["pay", "💵", "We pay for the new book."],
        ["ray", "☀️", "A ray of sun came in."],
        ["way", "🛤️", "This is the way home."],
        ["hay", "🌾", "The horse eats dry hay."],
        ["lay", "🥚", "The hen will lay an egg."],
        ["say", "💬", "Please say your name."]
      ])
    },
    {
      id: "ie",
      topic: "vowels",
      title: "Long I",
      sound: "long i",
      color: "#d36b27",
      words: makeWords("ie", [
        ["lie", "🤥", "It is not kind to lie."],
        ["pie", "🥧", "The warm pie smells good."],
        ["tie", "👔", "Dad wears a blue tie."]
      ])
    },
    {
      id: "oa",
      topic: "vowels",
      title: "Long O",
      sound: "long o",
      color: "#138d79",
      words: makeWords("oa", [
        ["boat", "⛵", "The boat floats on the lake."],
        ["coat", "🧥", "Wear your coat outside."],
        ["goat", "🐐", "The goat eats green leaves."],
        ["road", "🛣️", "The long road is quiet."],
        ["toad", "🐸", "A toad sat by the pond."],
        ["load", "📦", "The truck carries a load."],
        ["goal", "🥅", "Raghav scored a goal."],
        ["coal", "⚫", "The coal is black."],
        ["oak", "🌳", "The oak is a tall tree."],
        ["oats", "🥣", "I eat oats for breakfast."],
        ["soak", "🛁", "Soak the shirt in water."],
        ["roam", "🗺️", "The sheep roam in the field."],
        ["foal", "🐴", "The little foal can run."],
        ["loaf", "🍞", "We bought a loaf of bread."],
        ["soap", "🧼", "Wash your hands with soap."]
      ])
    },
    {
      id: "ow",
      topic: "vowels",
      title: "Long O",
      sound: "long o",
      color: "#3b82c4",
      words: makeWords("ow", [
        ["bow", "🎀", "The red bow is pretty."],
        ["row", "🚣", "We row the little boat."],
        ["tow", "🛻", "The truck will tow the car."],
        ["low", "📉", "The kite is flying low."],
        ["mow", "🚜", "We mow the green grass."],
        ["sow", "🌱", "We sow seeds in the soil."],
        ["bowl", "🥣", "Keep the bowl on the table."]
      ])
    },
    {
      id: "ew",
      topic: "vowels",
      title: "Long U",
      sound: "long u",
      color: "#5662c7",
      words: makeWords("ew", [
        ["dew", "💧", "Morning dew shines on the grass."],
        ["few", "3️⃣", "A few birds sat nearby."],
        ["new", "✨", "I have a new pencil."]
      ])
    },
    {
      id: "ee",
      topic: "vowels",
      title: "Long E",
      sound: "long e",
      color: "#15966f",
      words: makeWords("ee", [
        ["bee", "🐝", "I can see a bee."],
        ["see", "👀", "I can see the moon."],
        ["fee", "🎟️", "We paid the entry fee."],
        ["meet", "🤝", "I will meet my friend."],
        ["feet", "🦶", "My feet are in the sand."],
        ["feed", "🥄", "Please feed the little bird."],
        ["seed", "🌱", "Plant the seed in soil."],
        ["need", "🙋", "I need a little help."],
        ["eel", "🐟", "The eel swims in the sea."],
        ["feel", "❤️", "I feel happy today."],
        ["heel", "🦶", "My heel is at the back of my foot."],
        ["peel", "🍌", "Peel the yellow banana."],
        ["beep", "🚌", "The bus horn goes beep."],
        ["jeep", "🚙", "The red jeep climbs the hill."],
        ["seek", "🔎", "We seek the hidden toy."]
      ])
    },
    {
      id: "ea",
      topic: "vowels",
      title: "Long E",
      sound: "long e",
      color: "#d7546d",
      words: makeWords("ea", [
        ["eat", "🍽️", "We eat fruit every day."],
        ["sea", "🌊", "The blue sea is calm."],
        ["pea", "🫛", "A green pea is in the pod."],
        ["tea", "🍵", "The tea is warm."],
        ["read", "📖", "I read a book every day."],
        ["beak", "🐦", "The bird has a small beak."],
        ["teak", "🪵", "The table is made of teak."],
        ["weak", "🪫", "The weak battery needs charging."],
        ["team", "⚽", "Our team plays together."],
        ["meal", "🍲", "It is time for our meal."],
        ["neat", "✨", "My desk is clean and neat."]
      ])
    },
    {
      id: "oo-short",
      pattern: "oo",
      topic: "digraphs",
      title: "Short OO",
      sound: "the short sound in book",
      pickerLabel: "Short sound",
      sample: "book",
      tip: "Keep the sound short, like the oo you hear in book and foot.",
      color: "#e05d72",
      words: makeWords("oo", [
        ["book", "📕", "I read a good book."],
        ["cook", "🧑‍🍳", "The cook makes hot food."],
        ["hook", "🪝", "Hang the bag on the hook."],
        ["look", "👀", "Look at the moon."],
        ["nook", "📚", "Minu reads in a quiet nook."],
        ["wood", "🪵", "The chair is made of wood."],
        ["good", "👍", "This food tastes good."],
        ["hood", "🧥", "My jacket has a hood."],
        ["foot", "🦶", "My left foot is wet."],
        ["wool", "🧶", "The warm cap is made of wool."]
      ])
    },
    {
      id: "oo-long",
      pattern: "oo",
      topic: "digraphs",
      title: "Long OO",
      sound: "the long sound in moon",
      pickerLabel: "Long sound",
      sample: "moon",
      tip: "Stretch the sound, like the oo you hear in moon and food.",
      color: "#6559d9",
      words: makeWords("oo", [
        ["cool", "😎", "The water feels cool."],
        ["loop", "➰", "Tie the ribbon in a loop."],
        ["hoop", "⭕", "She spins a hoop."],
        ["food", "🍲", "Tom ate hot food."],
        ["roof", "🏠", "The cat sits on the roof."],
        ["room", "🛏️", "My room is neat."],
        ["zoom", "🏎️", "The red car can zoom."],
        ["root", "🌱", "The root grows under the soil."],
        ["shoot", "🏀", "Shoot the ball into the hoop."]
      ])
    },
    {
      id: "oi",
      topic: "digraphs",
      title: "OI Digraph",
      sound: "oy as in coin",
      sample: "coin",
      tip: "We usually find oi inside a word, like coin and point.",
      color: "#158d76",
      words: makeWords("oi", [
        ["oil", "🛢️", "Oil floats on water."],
        ["boil", "♨️", "Boil the water in a pot."],
        ["coil", "🌀", "The rope is in a coil."],
        ["soil", "🪴", "The seed grows in the soil."],
        ["toil", "💪", "We toil together to finish the job."],
        ["oink", "🐷", "The pig says oink."],
        ["coin", "🪙", "The boy can toss a coin."],
        ["join", "🧩", "Come and join our game."],
        ["point", "👉", "Point to the red star."]
      ])
    },
    {
      id: "oy",
      topic: "digraphs",
      title: "OY Digraph",
      sound: "oy as in boy",
      sample: "boy",
      tip: "We usually find oy at the end of a word, like boy and toy.",
      color: "#d67a24",
      words: makeWords("oy", [
        ["boy", "👦", "The boy can toss a coin."],
        ["toy", "🧸", "This is my favourite toy."],
        ["joy", "😊", "The surprise filled us with joy."],
        ["enjoy", "🎉", "We enjoy playing together."],
        ["convoy", "🚚", "A convoy of trucks drove past."]
      ])
    },
    {
      id: "ou",
      topic: "digraphs",
      title: "OU Digraph",
      sound: "ow as in out",
      sample: "out",
      tip: "Open your mouth for the /ow/ sound in out, loud, and mouth.",
      color: "#3786c8",
      words: makeWords("ou", [
        ["out", "🚪", "Please come out to play."],
        ["loud", "📢", "The drum makes a loud sound."],
        ["mouth", "👄", "Open your mouth wide."],
        ["sound", "🔊", "I heard a funny sound."],
        ["round", "⭕", "The coin is round."],
        ["pouch", "👝", "The coin is in the pouch."]
      ])
    },
    {
      id: "ow-cow",
      pattern: "ow",
      topic: "digraphs",
      title: "OW as in Cow",
      sound: "ow as in cow",
      pickerLabel: "Like cow",
      sample: "cow",
      tip: "Here, ow sounds like ou in out. It is different from the long o sound in row.",
      color: "#d67a24",
      words: makeWords("ow", [
        ["cow", "🐄", "The cow eats green grass."],
        ["owl", "🦉", "The owl is awake at night."],
        ["fowl", "🐓", "A hen is a type of fowl."],
        ["howl", "🐺", "The wolf can howl at night."]
      ])
    },
    {
      id: "sh-start",
      pattern: "sh",
      topic: "sh-ph",
      title: "SH at the Start",
      sound: "sh as in ship",
      pickerLabel: "Beginning",
      sample: "ship",
      tip: "Put a finger near your lips and whisper shhh. Here, sh comes at the beginning of the word.",
      color: "#d95776",
      words: makeWords("sh", [
        ["shed", "🏚️", "The tools are in the shed."],
        ["ship", "🚢", "The ship sails on the sea."],
        ["shop", "🏪", "We walk to the toy shop."],
        ["shot", "🥅", "Raghav took a shot at the goal."],
        ["shut", "🚪", "Please shut the door."],
        ["shell", "🐚", "I found a shell on the beach."],
        ["shake", "🧃", "Shake the bottle gently."],
        ["shape", "🔺", "A star is a fun shape."],
        ["shade", "⛱️", "We sat in the shade."],
        ["shack", "🛖", "The small shack is near the field."],
        ["shore", "🏖️", "The boat came back to the shore."],
        ["short", "📏", "This pencil is short."],
        ["shock", "😲", "The loud bang gave me a shock."],
        ["shine", "✨", "The stars shine at night."]
      ])
    },
    {
      id: "sh-end",
      pattern: "sh",
      topic: "sh-ph",
      title: "SH at the End",
      sound: "sh as in fish",
      pickerLabel: "Ending",
      sample: "fish",
      tip: "Listen for shhh at the end. The letters s and h still work together to make one sound.",
      color: "#6559d9",
      words: makeWords("sh", [
        ["cash", "💵", "Dad paid with cash."],
        ["dash", "🏃", "I made a quick dash to the gate."],
        ["mash", "🥔", "Please mash the soft potato."],
        ["rash", "🩹", "The doctor checked the rash."],
        ["dish", "🍽️", "Put the fruit in the dish."],
        ["fish", "🐟", "The fish swims in the pond."],
        ["wish", "🌠", "Make a wish on your birthday."],
        ["rush", "⏰", "There is no need to rush."]
      ])
    },
    {
      id: "ph",
      topic: "sh-ph",
      title: "PH Digraph",
      sound: "f as in phone",
      pickerLabel: "Sounds like F",
      sample: "phone",
      tip: "The letters p and h team up to make the /f/ sound, just like the first sound in phone.",
      color: "#158d76",
      words: makeWords("ph", [
        ["phone", "📱", "The phone is on the table."],
        ["photo", "🖼️", "We took a family photo."],
        ["phonics", "🔤", "We learn phonics at school."],
        ["phase", "🌒", "The moon is in a new phase."],
        ["dolphin", "🐬", "The dolphin jumps over the waves."]
      ])
    },
    {
      id: "ch-start",
      pattern: "ch",
      topic: "ch-th-wh",
      title: "CH at the Start",
      sound: "ch as in chick",
      pickerLabel: "Beginning",
      sample: "chick",
      tip: "Say ch like the first sound in chick. The letters c and h work together at the beginning of these words.",
      color: "#d95776",
      words: makeWords("ch", [
        ["chap", "👦", "The friendly chap waves hello."],
        ["chat", "💬", "We chat with our friends."],
        ["chin", "🙂", "My chin is below my mouth."],
        ["chip", "🍟", "There is one chip on my plate."],
        ["chit", "📝", "A chit is a small paper note."],
        ["chill", "🥶", "I feel a chill in the cold air."],
        ["chant", "🎶", "We chant a rhyme together."],
        ["chick", "🐤", "The little chick follows the hen."],
        ["chimp", "🐒", "The chimp climbs a tree."]
      ])
    },
    {
      id: "ch-end",
      pattern: "ch",
      topic: "ch-th-wh",
      title: "CH at the End",
      sound: "ch as in bench",
      pickerLabel: "Ending",
      sample: "bench",
      tip: "Listen for ch at the end of much and bench. The same letter team can come at the beginning or end of a word.",
      color: "#6559d9",
      words: makeWords("ch", [
        ["much", "📚", "There is so much to read."],
        ["such", "🧸", "That is such a big teddy bear!"],
        ["bunch", "🍌", "A bunch of bananas is on the table."],
        ["lunch", "🍱", "We eat lunch at school."],
        ["munch", "😋", "I munch a crunchy carrot."],
        ["bench", "🪑", "We sit on the park bench."]
      ])
    },
    {
      id: "th",
      topic: "ch-th-wh",
      title: "TH as in Thin",
      sound: "th as in thin",
      pickerLabel: "Like thin",
      sample: "thin",
      tip: "Rest your tongue gently between your teeth and blow softly. Listen for th at the start of thin and at the end of moth.",
      color: "#158d76",
      words: makeWords("th", [
        ["thin", "📏", "This ribbon is thin."],
        ["thick", "📕", "This book is thick."],
        ["thud", "📦💥", "The box fell with a thud."],
        ["thank", "🙏", "I thank you for your help."],
        ["think", "🤔", "I think before I answer."],
        ["moth", "🦋", "A moth flies near the lamp."],
        ["math", "🧮", "We count and add in math."],
        ["bath", "🛁", "I have a warm bath."],
        ["path", "🚶🛤️", "We walk along the path."],
        ["tooth", "🦷", "I brush each tooth."],
        ["teeth", "🦷🦷", "I brush my teeth."],
        ["cloth", "🧽", "I wipe the table with a cloth."],
        ["both", "🧦🧦", "Both socks are blue."],
        ["thumb", "👍", "I lift my thumb."],
        ["three", "3️⃣", "I see three ducks."],
        ["throw", "🤾", "I throw a soft ball."],
        ["thorn", "🌹", "A rose has a sharp thorn."],
        ["thread", "🧵", "The thread is on the spool."],
        ["month", "📅", "A month has many days."]
      ])
    },
    {
      id: "th-voiced",
      pattern: "th",
      topic: "ch-th-wh",
      title: "TH as in This",
      sound: "the buzzing th in this",
      pickerLabel: "Like this",
      sample: "this",
      tip: "Keep your tongue gently between your front teeth and turn your voice on. Feel the gentle buzz when you say this and mother.",
      color: "#d67a24",
      questionTypes: ["sound", "pattern"],
      words: makeWords("th", [
        ["this", "👉☕", "This cup is near me."],
        ["that", "👉🪁", "That kite is far away."],
        ["these", "👉☕☕", "These two cups are near me."],
        ["those", "👉🪁🪁", "Those two kites are far away."],
        ["them", "👧👦📚", "I give them two books."],
        ["then", "🍽️➡️🛝", "We eat, then we play."],
        ["mother", "👩🤗", "My mother gives me a hug."],
        ["father", "👨📖", "My father reads a book."],
        ["brother", "👦🧸", "My brother plays with me."],
        ["other", "👟👟", "The other shoe is blue."]
      ])
    },
    {
      id: "wh",
      topic: "ch-th-wh",
      title: "WH Digraph",
      sound: "w as in wheel",
      pickerLabel: "Like wheel",
      sample: "wheel",
      tip: "In these words, wh sounds like w in wheel and whale. Keep the letters w and h together when you read.",
      color: "#3786c8",
      words: makeWords("wh", [
        ["whip", "🥣🥄", "We whip the cream in a bowl."],
        ["wheel", "🛞", "The wheel turns as we ride."],
        ["whale", "🐋", "The whale swims in the sea."],
        ["wheat", "🌾", "The wheat grows in the field."],
        ["while", "📖🎵", "I sing while I read."]
      ])
    },
    {
      id: "ack",
      topic: "ck",
      title: "CK Family",
      sound: "ack",
      color: "#7358d9",
      words: makeWords("ack", [
        ["back", "🔙", "Put the book back on the shelf."],
        ["pack", "🎒", "Pack your bag for school."],
        ["rack", "🗄️", "The shoes are on the rack."],
        ["sack", "🧸", "The sack is full of toys."]
      ])
    },
    {
      id: "eck",
      topic: "ck",
      title: "CK Family",
      sound: "eck",
      color: "#d95776",
      words: makeWords("eck", [
        ["deck", "🛳️", "The deck is wet."],
        ["neck", "🧣", "The scarf is around my neck."],
        ["peck", "🐦", "The hen will peck the grain."]
      ])
    },
    {
      id: "ick",
      topic: "ck",
      title: "CK Family",
      sound: "ick",
      color: "#267fb5",
      words: makeWords("ick", [
        ["kick", "⚽", "Kick the ball to me."],
        ["lick", "🍭", "Do not lick the spoon yet."],
        ["pick", "🏀", "Rick went to pick a ball."],
        ["sick", "🤒", "The sick child is resting."],
        ["tick", "✅", "Put a tick beside the answer."],
        ["wick", "🕯️", "The candle wick is short."]
      ])
    },
    {
      id: "ock",
      topic: "ck",
      title: "CK Family",
      sound: "ock",
      color: "#158d76",
      words: makeWords("ock", [
        ["cock", "🐓", "The cock crows at sunrise."],
        ["dock", "⚓", "The boat waits at the dock."],
        ["lock", "🔒", "She has to lock the door."],
        ["mock", "🎭", "It is unkind to mock a friend."],
        ["rock", "🪨", "The rock is beside the path."]
      ])
    },
    {
      id: "uck",
      topic: "ck",
      title: "CK Family",
      sound: "uck",
      color: "#c76826",
      words: makeWords("uck", [
        ["buck", "🦌", "A buck ran through the woods."],
        ["duck", "🦆", "I saw a duck in the pond."],
        ["luck", "🍀", "Good luck with your game."],
        ["suck", "🥤", "Use the straw to suck the juice."],
        ["tuck", "🛏️", "Tuck the blanket around me."]
      ])
    }
  ];

  // Original word cards for Magic e and LL/SS worksheet topics.
  soundGroups.push(...[
  {
    "id": "a-e",
    "pattern": "a-e",
    "topic": "magic-e",
    "title": "Magic e: Long A",
    "sound": "long a, as in cake",
    "sample": "cake",
    "tip": "The final e stays silent in these words. It helps a say its name. Compare cap with cape and tap with tape. This is a useful pattern, not a rule for every word ending in e.",
    "color": "#725de8",
    "questionTypes": [
      "sound",
      "pattern"
    ],
    "words": [
      {
        "id": "a-e:bake",
        "pattern": "a-e",
        "word": "bake",
        "emoji": "🧑‍🍳",
        "sentence": "We bake a cake."
      },
      {
        "id": "a-e:cake",
        "pattern": "a-e",
        "word": "cake",
        "emoji": "🎂",
        "sentence": "The cake is on a plate."
      },
      {
        "id": "a-e:fake",
        "pattern": "a-e",
        "word": "fake",
        "emoji": "🎭",
        "sentence": "The toy has a fake gem."
      },
      {
        "id": "a-e:make",
        "pattern": "a-e",
        "word": "make",
        "emoji": "🧱",
        "sentence": "We make a tall tower."
      },
      {
        "id": "a-e:rake",
        "pattern": "a-e",
        "word": "rake",
        "emoji": "🍂",
        "sentence": "Use a rake to gather leaves."
      },
      {
        "id": "a-e:take",
        "pattern": "a-e",
        "word": "take",
        "emoji": "🤲",
        "sentence": "Take a pencil from the box."
      },
      {
        "id": "a-e:wake",
        "pattern": "a-e",
        "word": "wake",
        "emoji": "🌅",
        "sentence": "I wake when the sun rises."
      },
      {
        "id": "a-e:game",
        "pattern": "a-e",
        "word": "game",
        "emoji": "🎲",
        "sentence": "We play a fun game."
      },
      {
        "id": "a-e:name",
        "pattern": "a-e",
        "word": "name",
        "emoji": "📛",
        "sentence": "Write your name on the card."
      },
      {
        "id": "a-e:same",
        "pattern": "a-e",
        "word": "same",
        "emoji": "👟👟",
        "sentence": "These shoes are the same size."
      },
      {
        "id": "a-e:tame",
        "pattern": "a-e",
        "word": "tame",
        "emoji": "🐇",
        "sentence": "The tame rabbit lets us pet it."
      },
      {
        "id": "a-e:cape",
        "pattern": "a-e",
        "word": "cape",
        "emoji": "🦸",
        "sentence": "The hero wears a cape."
      },
      {
        "id": "a-e:tape",
        "pattern": "a-e",
        "word": "tape",
        "emoji": "📦",
        "sentence": "Put tape on the box."
      },
      {
        "id": "a-e:cane",
        "pattern": "a-e",
        "word": "cane",
        "emoji": "🦯",
        "sentence": "A cane helps him walk."
      },
      {
        "id": "a-e:lane",
        "pattern": "a-e",
        "word": "lane",
        "emoji": "🛣️",
        "sentence": "Stay in your lane on the road."
      },
      {
        "id": "a-e:mane",
        "pattern": "a-e",
        "word": "mane",
        "emoji": "🦁",
        "sentence": "The lion has a thick mane."
      },
      {
        "id": "a-e:male",
        "pattern": "a-e",
        "word": "male",
        "emoji": "🦁",
        "sentence": "The male lion has a mane."
      },
      {
        "id": "a-e:pale",
        "pattern": "a-e",
        "word": "pale",
        "emoji": "🌕",
        "sentence": "The moon looks pale tonight."
      },
      {
        "id": "a-e:sale",
        "pattern": "a-e",
        "word": "sale",
        "emoji": "🏷️",
        "sentence": "The books are on sale."
      },
      {
        "id": "a-e:tale",
        "pattern": "a-e",
        "word": "tale",
        "emoji": "📖",
        "sentence": "Tell me a tale about a fox."
      }
    ],
    "contrastPairs": [
      [
        "cap",
        "cape"
      ],
      [
        "tap",
        "tape"
      ],
      [
        "can",
        "cane"
      ]
    ]
  },
  {
    "id": "i-e",
    "pattern": "i-e",
    "topic": "magic-e",
    "title": "Magic e: Long I",
    "sound": "long i, as in bike",
    "sample": "bike",
    "tip": "The final e stays silent in these words. It helps i say its name. Compare bit with bite and rip with ripe. Listen to how the vowel changes.",
    "color": "#ee5675",
    "questionTypes": [
      "sound",
      "pattern"
    ],
    "words": [
      {
        "id": "i-e:ride",
        "pattern": "i-e",
        "word": "ride",
        "emoji": "🚲",
        "sentence": "I ride my bike."
      },
      {
        "id": "i-e:side",
        "pattern": "i-e",
        "word": "side",
        "emoji": "↔️",
        "sentence": "Stand by my side."
      },
      {
        "id": "i-e:wide",
        "pattern": "i-e",
        "word": "wide",
        "emoji": "↔️",
        "sentence": "The gate is wide."
      },
      {
        "id": "i-e:life",
        "pattern": "i-e",
        "word": "life",
        "emoji": "🌱",
        "sentence": "A plant needs water for life."
      },
      {
        "id": "i-e:wife",
        "pattern": "i-e",
        "word": "wife",
        "emoji": "👩",
        "sentence": "The farmer and his wife grow rice."
      },
      {
        "id": "i-e:bike",
        "pattern": "i-e",
        "word": "bike",
        "emoji": "🚲",
        "sentence": "My bike has two wheels."
      },
      {
        "id": "i-e:hike",
        "pattern": "i-e",
        "word": "hike",
        "emoji": "🥾",
        "sentence": "We hike along the path."
      },
      {
        "id": "i-e:like",
        "pattern": "i-e",
        "word": "like",
        "emoji": "❤️",
        "sentence": "I like this book."
      },
      {
        "id": "i-e:mike",
        "pattern": "i-e",
        "word": "mike",
        "emoji": "🎤",
        "sentence": "I speak into a mike."
      },
      {
        "id": "i-e:dime",
        "pattern": "i-e",
        "word": "dime",
        "emoji": "🪙",
        "sentence": "A dime is a ten-cent coin."
      },
      {
        "id": "i-e:lime",
        "pattern": "i-e",
        "word": "lime",
        "emoji": "🍋‍🟩",
        "sentence": "The lime tastes sour."
      },
      {
        "id": "i-e:time",
        "pattern": "i-e",
        "word": "time",
        "emoji": "🕒",
        "sentence": "It is time to play."
      },
      {
        "id": "i-e:dine",
        "pattern": "i-e",
        "word": "dine",
        "emoji": "🍽️",
        "sentence": "We dine together at the table."
      },
      {
        "id": "i-e:pine",
        "pattern": "i-e",
        "word": "pine",
        "emoji": "🌲",
        "sentence": "The pine tree is tall."
      },
      {
        "id": "i-e:wine",
        "pattern": "i-e",
        "word": "wine",
        "emoji": "🍷",
        "sentence": "Wine is a drink for grown-ups."
      },
      {
        "id": "i-e:ripe",
        "pattern": "i-e",
        "word": "ripe",
        "emoji": "🥭",
        "sentence": "The ripe mango is sweet."
      },
      {
        "id": "i-e:pipe",
        "pattern": "i-e",
        "word": "pipe",
        "emoji": "🚰",
        "sentence": "Water flows through the pipe."
      },
      {
        "id": "i-e:wipe",
        "pattern": "i-e",
        "word": "wipe",
        "emoji": "🧽",
        "sentence": "Wipe the table with a cloth."
      },
      {
        "id": "i-e:bite",
        "pattern": "i-e",
        "word": "bite",
        "emoji": "🍎",
        "sentence": "Take a small bite of the apple."
      },
      {
        "id": "i-e:site",
        "pattern": "i-e",
        "word": "site",
        "emoji": "🏗️",
        "sentence": "This is the site for a new school."
      },
      {
        "id": "i-e:size",
        "pattern": "i-e",
        "word": "size",
        "emoji": "📏",
        "sentence": "What size is this box?"
      }
    ],
    "contrastPairs": [
      [
        "bit",
        "bite"
      ],
      [
        "rip",
        "ripe"
      ],
      [
        "pip",
        "pipe"
      ]
    ]
  },
  {
    "id": "ll-all",
    "pattern": "all",
    "topic": "double-letters",
    "title": "ALL words",
    "sound": "the ending in ball",
    "sample": "ball",
    "tip": "Two l letters usually make one /l/ sound. Listen to the vowel before ll. These words share the ending heard in ball.",
    "color": "#138d79",
    "questionTypes": [
      "sound",
      "pattern"
    ],
    "words": [
      {
        "id": "all:ball",
        "pattern": "all",
        "word": "ball",
        "emoji": "⚽",
        "sentence": "Kick the ball gently."
      },
      {
        "id": "all:call",
        "pattern": "all",
        "word": "call",
        "emoji": "📞",
        "sentence": "I call my friend."
      },
      {
        "id": "all:fall",
        "pattern": "all",
        "word": "fall",
        "emoji": "🍂",
        "sentence": "Leaves fall from the tree."
      },
      {
        "id": "all:hall",
        "pattern": "all",
        "word": "hall",
        "emoji": "🏫",
        "sentence": "We meet in the school hall."
      },
      {
        "id": "all:mall",
        "pattern": "all",
        "word": "mall",
        "emoji": "🛍️",
        "sentence": "The mall has many shops."
      },
      {
        "id": "all:tall",
        "pattern": "all",
        "word": "tall",
        "emoji": "🦒",
        "sentence": "The giraffe is tall."
      },
      {
        "id": "all:wall",
        "pattern": "all",
        "word": "wall",
        "emoji": "🧱",
        "sentence": "The picture hangs on the wall."
      }
    ]
  },
  {
    "id": "ll-ell",
    "pattern": "ell",
    "topic": "double-letters",
    "title": "ELL words",
    "sound": "the ending in bell",
    "sample": "bell",
    "tip": "Read e with one /l/ sound at the end. Bell and well share the same ending sound.",
    "color": "#138d79",
    "questionTypes": [
      "sound",
      "pattern"
    ],
    "words": [
      {
        "id": "ell:bell",
        "pattern": "ell",
        "word": "bell",
        "emoji": "🔔",
        "sentence": "The bell rings."
      },
      {
        "id": "ell:dell",
        "pattern": "ell",
        "word": "dell",
        "emoji": "🏞️",
        "sentence": "A dell is a small valley."
      },
      {
        "id": "ell:fell",
        "pattern": "ell",
        "word": "fell",
        "emoji": "🍂",
        "sentence": "A leaf fell to the ground."
      },
      {
        "id": "ell:hell",
        "pattern": "ell",
        "word": "hell",
        "emoji": "📖",
        "sentence": "The story calls an awful place hell."
      },
      {
        "id": "ell:sell",
        "pattern": "ell",
        "word": "sell",
        "emoji": "🛒",
        "sentence": "The shop will sell fruit."
      },
      {
        "id": "ell:well",
        "pattern": "ell",
        "word": "well",
        "emoji": "🪣",
        "sentence": "The well holds water."
      }
    ]
  },
  {
    "id": "ll-ill",
    "pattern": "ill",
    "topic": "double-letters",
    "title": "ILL words",
    "sound": "the ending in hill",
    "sample": "hill",
    "tip": "Read short i and one /l/ sound. Here gill means the part a fish uses to breathe, with g as in go.",
    "color": "#138d79",
    "questionTypes": [
      "sound",
      "pattern"
    ],
    "words": [
      {
        "id": "ill:bill",
        "pattern": "ill",
        "word": "bill",
        "emoji": "🧾",
        "sentence": "We pay the bill at the shop."
      },
      {
        "id": "ill:fill",
        "pattern": "ill",
        "word": "fill",
        "emoji": "🪣",
        "sentence": "Fill the bucket with water."
      },
      {
        "id": "ill:gill",
        "pattern": "ill",
        "word": "gill",
        "emoji": "🐟",
        "sentence": "A fish uses each gill to breathe."
      },
      {
        "id": "ill:hill",
        "pattern": "ill",
        "word": "hill",
        "emoji": "⛰️",
        "sentence": "We walk up the hill."
      },
      {
        "id": "ill:mill",
        "pattern": "ill",
        "word": "mill",
        "emoji": "🌾",
        "sentence": "The mill grinds grain into flour."
      },
      {
        "id": "ill:pill",
        "pattern": "ill",
        "word": "pill",
        "emoji": "💊",
        "sentence": "The doctor gave Mum a pill."
      },
      {
        "id": "ill:till",
        "pattern": "ill",
        "word": "till",
        "emoji": "🛒",
        "sentence": "We pay at the shop till."
      },
      {
        "id": "ill:will",
        "pattern": "ill",
        "word": "will",
        "emoji": "📅",
        "sentence": "We will play after lunch."
      }
    ]
  },
  {
    "id": "ll-oll",
    "pattern": "oll",
    "topic": "double-letters",
    "title": "OLL: Doll and Roll",
    "sound": "the different endings in doll and roll",
    "sample": "doll",
    "tip": "The same letters can sound different: doll has short o; poll, roll and toll have long o. Doll does not rhyme with roll. Listen before reading.",
    "color": "#138d79",
    "questionTypes": [
      "sound",
      "pattern"
    ],
    "words": [
      {
        "id": "oll:doll",
        "pattern": "oll",
        "word": "doll",
        "emoji": "🪆",
        "sentence": "The doll has a blue dress."
      },
      {
        "id": "oll:poll",
        "pattern": "oll",
        "word": "poll",
        "emoji": "🗳️",
        "sentence": "Our class poll asks which fruit we like."
      },
      {
        "id": "oll:roll",
        "pattern": "oll",
        "word": "roll",
        "emoji": "🛞",
        "sentence": "The ball can roll down the slope."
      },
      {
        "id": "oll:toll",
        "pattern": "oll",
        "word": "toll",
        "emoji": "🛣️",
        "sentence": "We pay a toll to use the bridge."
      }
    ],
    "contrastPairs": [
      [
        "doll",
        "roll"
      ]
    ]
  },
  {
    "id": "ll-ull-u",
    "pattern": "ull",
    "topic": "double-letters",
    "title": "ULL as in Dull",
    "sound": "the ending in dull",
    "sample": "dull",
    "tip": "Dull, hull and gull use the short vowel heard in cup. The double l still makes one /l/ sound. Compare dull with full.",
    "color": "#138d79",
    "questionTypes": [
      "sound",
      "pattern"
    ],
    "words": [
      {
        "id": "ull:dull",
        "pattern": "ull",
        "word": "dull",
        "emoji": "☁️",
        "sentence": "The sky is dull and grey."
      },
      {
        "id": "ull:hull",
        "pattern": "ull",
        "word": "hull",
        "emoji": "⛵",
        "sentence": "The hull is the body of a boat."
      },
      {
        "id": "ull:gull",
        "pattern": "ull",
        "word": "gull",
        "emoji": "🐦",
        "sentence": "A gull flies over the sea."
      }
    ],
    "pickerLabel": "As in dull",
    "contrastPairs": [
      [
        "dull",
        "full"
      ]
    ]
  },
  {
    "id": "ll-ull-book",
    "pattern": "ull",
    "topic": "double-letters",
    "title": "ULL as in Full",
    "sound": "the ending in full",
    "sample": "full",
    "tip": "Bull, full and pull use the vowel heard in book. They do not rhyme with dull, hull and gull, even though the final letters are the same.",
    "color": "#138d79",
    "questionTypes": [
      "sound",
      "pattern"
    ],
    "words": [
      {
        "id": "ull:bull",
        "pattern": "ull",
        "word": "bull",
        "emoji": "🐂",
        "sentence": "The bull stands in the field."
      },
      {
        "id": "ull:full",
        "pattern": "ull",
        "word": "full",
        "emoji": "🪣",
        "sentence": "The bucket is full of water."
      },
      {
        "id": "ull:pull",
        "pattern": "ull",
        "word": "pull",
        "emoji": "🚪",
        "sentence": "Pull the door to open it."
      }
    ],
    "pickerLabel": "As in full",
    "contrastPairs": [
      [
        "full",
        "dull"
      ]
    ]
  },
  {
    "id": "ss",
    "pattern": "ss",
    "topic": "double-letters",
    "title": "SS endings",
    "sound": "one /s/ sound",
    "sample": "hiss",
    "tip": "Two s letters at the end usually make one /s/ sound. Listen to the vowel too: mess rhymes with less; kiss rhymes with miss; boss rhymes with loss.",
    "color": "#138d79",
    "questionTypes": [
      "sound",
      "pattern"
    ],
    "words": [
      {
        "id": "ss:less",
        "pattern": "ss",
        "word": "less",
        "emoji": "➖",
        "sentence": "This cup holds less water."
      },
      {
        "id": "ss:mess",
        "pattern": "ss",
        "word": "mess",
        "emoji": "🧸",
        "sentence": "The toys made a mess."
      },
      {
        "id": "ss:hiss",
        "pattern": "ss",
        "word": "hiss",
        "emoji": "🐍",
        "sentence": "A snake can hiss."
      },
      {
        "id": "ss:kiss",
        "pattern": "ss",
        "word": "kiss",
        "emoji": "😘",
        "sentence": "Dad gives the baby a kiss."
      },
      {
        "id": "ss:miss",
        "pattern": "ss",
        "word": "miss",
        "emoji": "💛",
        "sentence": "I miss my friend."
      },
      {
        "id": "ss:boss",
        "pattern": "ss",
        "word": "boss",
        "emoji": "🧑‍💼",
        "sentence": "The boss helps the team at work."
      },
      {
        "id": "ss:loss",
        "pattern": "ss",
        "word": "loss",
        "emoji": "📉",
        "sentence": "We talked about the loss of the game."
      },
      {
        "id": "ss:moss",
        "pattern": "ss",
        "word": "moss",
        "emoji": "🌿",
        "sentence": "Green moss grows on the rock."
      },
      {
        "id": "ss:toss",
        "pattern": "ss",
        "word": "toss",
        "emoji": "🏀",
        "sentence": "Toss the ball to me."
      }
    ]
  }
]);

  const readingSentences = [
    { id: "vowels-1", category: "vowels", text: "Keep the bowl of seeds in the box.", targets: ["bowl", "seeds"], emoji: "🥣🌱" },
    { id: "vowels-2", category: "vowels", text: "I can see a bee.", targets: ["see", "bee"], emoji: "👀🐝" },
    { id: "vowels-3", category: "vowels", text: "The horn on the bus says ‘Beep, beep’.", targets: ["beep"], emoji: "🚌📣" },
    { id: "vowels-4", category: "vowels", text: "The peas are in a pod.", targets: ["peas"], emoji: "🫛" },
    { id: "vowels-5", category: "vowels", text: "It is time for our meal.", targets: ["meal"], emoji: "👨‍👩‍👦🍲" },
    { id: "digraphs-1", category: "digraphs", text: "Minu sat in a nook with a cook book.", targets: ["nook", "cook", "book"], emoji: "👧📚" },
    { id: "digraphs-2", category: "digraphs", text: "Sita went up to the roof to see the moon.", targets: ["roof", "moon"], emoji: "🏠🌙" },
    { id: "digraphs-3", category: "digraphs", text: "The boy can toss a coin.", targets: ["boy", "coin"], emoji: "👦🪙" },
    { id: "digraphs-4", category: "digraphs", text: "The book fell with a loud sound.", targets: ["book", "loud", "sound"], emoji: "📕💥" },
    { id: "digraphs-5", category: "digraphs", text: "Tom ate hot food in his room.", targets: ["food", "room"], emoji: "👦🍲" },
    { id: "digraphs-6", category: "digraphs", text: "A cow and a fowl live on the farm.", targets: ["cow", "fowl"], emoji: "🐄🐓" },
    { id: "digraphs-7", category: "digraphs", text: "The owl heard a wolf howl.", targets: ["owl", "howl"], emoji: "🦉🐺" },
    { id: "sh-ph-1", category: "sh-ph", text: "The ship sailed close to the shore.", targets: ["ship", "shore"], emoji: "🚢🏖️" },
    { id: "sh-ph-2", category: "sh-ph", text: "The shell has a bright shine.", targets: ["shell", "shine"], emoji: "🐚✨" },
    { id: "sh-ph-3", category: "sh-ph", text: "The fish is in the dish.", targets: ["fish", "dish"], emoji: "🐟🍽️" },
    { id: "sh-ph-4", category: "sh-ph", text: "The phone has a photo of a dolphin.", targets: ["phone", "photo", "dolphin"], emoji: "📱🐬" },
    { id: "sh-ph-5", category: "sh-ph", text: "We learn phonics one sound at a time.", targets: ["phonics"], emoji: "🔤👂" },
    { id: "sh-ph-6", category: "sh-ph", text: "The moon is in a new phase.", targets: ["phase"], emoji: "🌒🌙" },
    { id: "ch-th-wh-1", category: "ch-th-wh", text: "The chick sat on a bench.", targets: ["chick", "bench"], emoji: "🐤🪑" },
    { id: "ch-th-wh-2", category: "ch-th-wh", text: "The chimp ate lunch.", targets: ["chimp", "lunch"], emoji: "🐒🍱" },
    { id: "ch-th-wh-3", category: "ch-th-wh", text: "I think the moth has thin wings.", targets: ["think", "moth", "thin"], emoji: "🤔🦋" },
    { id: "ch-th-wh-4", category: "ch-th-wh", text: "Thank you for helping me with math.", targets: ["Thank", "math"], emoji: "🙏🧮" },
    { id: "ch-th-wh-5", category: "ch-th-wh", text: "The wheel turns while we ride.", targets: ["wheel", "while"], emoji: "🛞🚲" },
    { id: "ch-th-wh-6", category: "ch-th-wh", text: "The whale swims in the sea.", targets: ["whale"], emoji: "🐋🌊" },
    { id: "ch-th-wh-7", category: "ch-th-wh", text: "Three moths rest on the path.", targets: ["Three", "moths", "path"], emoji: "3️⃣🦋🛤️" },
    { id: "ch-th-wh-8", category: "ch-th-wh", text: "I brush my teeth after a bath.", targets: ["teeth", "bath"], emoji: "🪥🦷🛁" },
    { id: "ch-th-wh-9", category: "ch-th-wh", text: "This is my mother, and that is my father.", targets: ["This", "mother", "that", "father"], emoji: "👩👨" },
    { id: "ch-th-wh-10", category: "ch-th-wh", text: "My brother has these books and those toys.", targets: ["brother", "these", "those"], emoji: "👦📚🧸" },
    { id: "ch-th-wh-11", category: "ch-th-wh", text: "We help them, then we play.", targets: ["them", "then"], emoji: "🤝🛝" },
    { id: "ch-th-wh-12", category: "ch-th-wh", text: "The other shoe is blue.", targets: ["other"], emoji: "👟💙" },
    { id: "ck-1", category: "ck", text: "The sack is full of toys.", targets: ["sack"], emoji: "🧸🪀" },
    { id: "ck-2", category: "ck", text: "The deck is wet.", targets: ["deck"], emoji: "🛳️💧" },
    { id: "ck-3", category: "ck", text: "Rick went to pick a ball.", targets: ["Rick", "pick"], emoji: "🧒🏀" },
    { id: "ck-4", category: "ck", text: "She has to lock the door.", targets: ["lock"], emoji: "🚪🔒" },
    { id: "ck-5", category: "ck", text: "I saw a duck in the pond.", targets: ["duck"], emoji: "🦆🌿" }
  ];

  readingSentences.push(...[
  {
    "id": "magic-e-1",
    "category": "magic-e",
    "text": "We bake a cake for the game.",
    "targets": [
      "bake",
      "cake",
      "game"
    ],
    "emoji": "🧑‍🍳🎂🎲"
  },
  {
    "id": "magic-e-2",
    "category": "magic-e",
    "text": "The tame lion has a pale mane.",
    "targets": [
      "tame",
      "pale",
      "mane"
    ],
    "emoji": "🦁"
  },
  {
    "id": "magic-e-3",
    "category": "magic-e",
    "text": "I ride my bike by your side.",
    "targets": [
      "ride",
      "bike",
      "side"
    ],
    "emoji": "🚲"
  },
  {
    "id": "magic-e-4",
    "category": "magic-e",
    "text": "It is time to wipe the pipe.",
    "targets": [
      "time",
      "wipe",
      "pipe"
    ],
    "emoji": "🕒🧽"
  },
  {
    "id": "double-letters-1",
    "category": "double-letters",
    "text": "The tall wall is by the hall.",
    "targets": [
      "tall",
      "wall",
      "hall"
    ],
    "emoji": "🧱🏫"
  },
  {
    "id": "double-letters-2",
    "category": "double-letters",
    "text": "The bell fell by the well.",
    "targets": [
      "bell",
      "fell",
      "well"
    ],
    "emoji": "🔔🪣"
  },
  {
    "id": "double-letters-3",
    "category": "double-letters",
    "text": "The mill is on the hill.",
    "targets": [
      "mill",
      "hill"
    ],
    "emoji": "🌾⛰️"
  },
  {
    "id": "double-letters-4",
    "category": "double-letters",
    "text": "The doll sits still while the ball can roll.",
    "targets": [
      "doll",
      "roll"
    ],
    "emoji": "🪆⚽"
  },
  {
    "id": "double-letters-5",
    "category": "double-letters",
    "text": "The gull flies over the hull.",
    "targets": [
      "gull",
      "hull"
    ],
    "emoji": "🐦⛵"
  },
  {
    "id": "double-letters-6",
    "category": "double-letters",
    "text": "Pull the full bag by the bull.",
    "targets": [
      "Pull",
      "full",
      "bull"
    ],
    "emoji": "🧳🐂"
  },
  {
    "id": "double-letters-7",
    "category": "double-letters",
    "text": "Toss the ball past the moss.",
    "targets": [
      "Toss",
      "moss"
    ],
    "emoji": "🏀🌿"
  }
]);

  const articleWords = [
    { id: "article-kite", word: "kite", article: "A", emoji: "🪁" },
    { id: "article-elephant", word: "elephant", article: "An", emoji: "🐘" },
    { id: "article-cat", word: "cat", article: "A", emoji: "🐈" },
    { id: "article-apple", word: "apple", article: "An", emoji: "🍎" },
    { id: "article-dog", word: "dog", article: "A", emoji: "🐕" },
    { id: "article-ant", word: "ant", article: "An", emoji: "🐜" },
    { id: "article-ball", word: "ball", article: "A", emoji: "⚽" },
    { id: "article-egg", word: "egg", article: "An", emoji: "🥚" },
    { id: "article-book", word: "book", article: "A", emoji: "📘" },
    { id: "article-engine", word: "engine", article: "An", emoji: "🚂" },
    { id: "article-car", word: "car", article: "A", emoji: "🚗" },
    { id: "article-insect", word: "insect", article: "An", emoji: "🐞" },
    { id: "article-flower", word: "flower", article: "A", emoji: "🌻" },
    { id: "article-orange", word: "orange", article: "An", emoji: "🍊" },
    { id: "article-monkey", word: "monkey", article: "A", emoji: "🐒" },
    { id: "article-owl", word: "owl", article: "An", emoji: "🦉" },
    { id: "article-pencil", word: "pencil", article: "A", emoji: "✏️" },
    { id: "article-umbrella", word: "umbrella", article: "An", emoji: "☂️" },
    { id: "article-rabbit", word: "rabbit", article: "A", emoji: "🐇" },
    { id: "article-octopus", word: "octopus", article: "An", emoji: "🐙" }
  ];

  const topics = [
    { id: "vowels", label: "🌈 Long vowel sounds", readLabel: "🌈 Long vowels", description: "Two letters can team up to make one long vowel sound." },
    { id: "magic-e", label: "✨ Magic e", readLabel: "✨ Magic e", description: "A silent final e can help a or i say its name. Read the vowel and final e together, even though another letter sits between them." },
    { id: "double-letters", label: "🔠 LL & SS endings", readLabel: "🔠 LL & SS", description: "Read double l and double s endings. The two consonant letters usually make one sound; the vowel before them can change." },
    { id: "digraphs", label: "🧩 Vowel digraphs", readLabel: "🧩 Vowel digraphs", description: "Explore short and long oo, then practise oi, oy, ou, and ow as in cow." },
    { id: "sh-ph", label: "🐚 SH & PH digraphs", readLabel: "🐚 SH & PH", description: "Practise sh at the beginning and end of words, then learn how ph makes the /f/ sound." },
    { id: "ch-th-wh", label: "🐣 CH, TH & WH digraphs", readLabel: "🐣 CH, TH & WH", description: "Read ch at the beginning and end of words, try th as in thin and this, then wh as in wheel." },
    { id: "ck", label: "🚀 CK word families", readLabel: "🚀 CK families", description: "Read words that end with the strong /k/ sound." }
  ];

  const groupPattern = (group) => group.pattern || group.id;

  const allWords = soundGroups.flatMap((group) => group.words.map((item) => ({ ...item, group })));
  const groupById = new Map(soundGroups.map((group) => [group.id, group]));
  const validWordIds = new Set(allWords.map((item) => item.id));
  const validSentenceIds = new Set(readingSentences.map((item) => item.id));
  const validArticleIds = new Set(articleWords.map((item) => item.id));

  const elements = {
    stage: document.querySelector("#englishStage"),
    familyStage: document.querySelector("#wordFamiliesStage"),
    stageButtons: [...document.querySelectorAll("[data-english-stage]")],
    learnSections: document.querySelector("#englishLearnSections"),
    learnSectionButtons: [...document.querySelectorAll("[data-english-learn-section]")],
    totalStars: document.querySelector("#englishTotalStars"),
    progressFill: document.querySelector("#englishProgressFill"),
    learnedStat: document.querySelector("#englishLearnedStat"),
    practisedStat: document.querySelector("#englishPractisedStat"),
    readStat: document.querySelector("#englishReadStat"),
    articleStat: document.querySelector("#englishArticleStat"),
    quizStat: document.querySelector("#englishQuizStat"),
    topProgress: document.querySelector("#progressLabel")
  };

  const state = {
    stage: "learn",
    learnSection: "sounds",
    topic: "vowels",
    groupId: "ai",
    wordIndex: 0,
    practice: null,
    readingCategory: "vowels",
    readingIndex: 0,
    articleOrder: shuffle(articleWords),
    articleIndex: 0,
    quiz: null,
    revisionWords: shuffle(allWords),
    revisionIndex: 0,
    revealedPictures: new Set()
  };

  let progress = loadProgress();

  function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function createButton(className, text, onClick) {
    const button = createElement("button", className, text);
    button.type = "button";
    if (onClick) button.addEventListener("click", onClick);
    return button;
  }

  function shuffle(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
    }
    return copy;
  }

  function uniqueRandom(items, count, key = (item) => item) {
    const seen = new Set();
    const result = [];
    for (const item of shuffle(items)) {
      const value = key(item);
      if (seen.has(value)) continue;
      seen.add(value);
      result.push(item);
      if (result.length === count) break;
    }
    return result;
  }

  function loadProgress() {
    const empty = { learned: [], practised: [], read: [], articles: [], bestQuiz: 0 };
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
      if (!saved || typeof saved !== "object") return empty;
      return {
        learned: Array.isArray(saved.learned) ? saved.learned.filter((id) => validWordIds.has(id)) : [],
        practised: Array.isArray(saved.practised) ? saved.practised.filter((id) => validWordIds.has(id)) : [],
        read: Array.isArray(saved.read) ? saved.read.filter((id) => validSentenceIds.has(id)) : [],
        articles: Array.isArray(saved.articles) ? saved.articles.filter((id) => validArticleIds.has(id)) : [],
        bestQuiz: Number.isInteger(saved.bestQuiz) ? Math.min(Math.max(saved.bestQuiz, 0), QUIZ_LENGTH) : 0
      };
    } catch {
      return empty;
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // The activities still work when browser storage is unavailable.
    }
  }

  function addProgress(kind, id) {
    if (progress[kind].includes(id)) return false;
    progress[kind].push(id);
    saveProgress();
    updateProgress();
    celebrate();
    return true;
  }

  function totalStars() {
    return progress.learned.length + progress.practised.length + progress.read.length + progress.articles.length + progress.bestQuiz;
  }

  function updateProgress() {
    const stars = totalStars();
    const maximum = allWords.length * 2 + readingSentences.length + articleWords.length + QUIZ_LENGTH;
    elements.totalStars.textContent = `⭐ ${stars}`;
    elements.progressFill.style.width = `${Math.min((stars / maximum) * 100, 100)}%`;
    elements.learnedStat.textContent = `${progress.learned.length}/${allWords.length}`;
    elements.practisedStat.textContent = `${progress.practised.length}/${allWords.length}`;
    elements.readStat.textContent = `${progress.read.length}/${readingSentences.length}`;
    elements.articleStat.textContent = `${progress.articles.length}/${articleWords.length}`;
    elements.quizStat.textContent = `${progress.bestQuiz}/${QUIZ_LENGTH}`;
    elements.topProgress.textContent = `⭐ ${stars} ${stars === 1 ? "star" : "stars"}`;
  }

  function celebrate() {
    const layer = createElement("div", "english-celebration");
    for (let index = 0; index < 5; index += 1) layer.append(createElement("span", "", "⭐"));
    document.body.append(layer);
    window.setTimeout(() => layer.remove(), 950);
  }

  function speakText(text, rate = 0.76) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-GB";
    utterance.rate = rate;
    utterance.pitch = 1.06;
    window.speechSynthesis.speak(utterance);
  }

  function patternRanges(item) {
    const word = item.word.toLowerCase();
    const pattern = item.pattern.toLowerCase();
    if (/^[ai]-e$/.test(pattern)) {
      // These CVCe cards highlight the vowel and silent e separately.
      return new RegExp(`^[a-z]${pattern[0]}[a-z]e$`).test(word)
        ? [[1, 1], [3, 1]] : [];
    }
    const index = word.indexOf(pattern);
    return index < 0 ? [] : [[index, pattern.length]];
  }

  function appendHighlightedWord(container, item, className = "english-big-word") {
    const word = item.word;
    const ranges = patternRanges(item);
    const wrapper = createElement("p", className);
    wrapper.style.setProperty("--group-color", item.group?.color ?? soundGroups.find((group) => groupPattern(group) === item.pattern)?.color ?? "#ee5675");
    let position = 0;
    ranges.forEach(([start, length]) => {
      wrapper.append(document.createTextNode(word.slice(position, start)));
      wrapper.append(createElement("span", "english-highlight", word.slice(start, start + length)));
      position = start + length;
    });
    wrapper.append(document.createTextNode(word.slice(position)));
    container.append(wrapper);
    return wrapper;
  }

  function fitEnglishWord(wordElement) {
    wordElement.style.fontSize = "";
    const maximumSize = Number.parseFloat(getComputedStyle(wordElement).fontSize);
    if (wordElement.scrollWidth <= wordElement.clientWidth) return;

    let minimumSize = 72;
    let upperSize = maximumSize;
    while (upperSize - minimumSize > 1) {
      const candidateSize = (minimumSize + upperSize) / 2;
      wordElement.style.fontSize = `${candidateSize}px`;
      if (wordElement.scrollWidth <= wordElement.clientWidth) minimumSize = candidateSize;
      else upperSize = candidateSize;
    }
    wordElement.style.fontSize = `${Math.floor(minimumSize)}px`;
  }

  function appendHighlightedSentence(container, sentence) {
    const escapedTargets = [...sentence.targets]
      .sort((first, second) => second.length - first.length)
      .map((target) => target.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const matcher = new RegExp(`(${escapedTargets.join("|")})`, "gi");
    sentence.text.split(matcher).forEach((part) => {
      const isTarget = sentence.targets.some((target) => target.toLowerCase() === part.toLowerCase());
      container.append(isTarget ? createElement("span", "english-target-word", part) : document.createTextNode(part));
    });
  }

  function currentGroup() {
    return groupById.get(state.groupId) ?? soundGroups[0];
  }

  function createStageHeader(kicker, title, description, countText) {
    const header = createElement("header", "english-stage-header");
    const copy = createElement("div");
    copy.append(createElement("p", "english-stage-kicker", kicker));
    copy.append(createElement("h3", "", title));
    copy.append(createElement("p", "english-stage-description", description));
    header.append(copy);
    if (countText) header.append(createElement("strong", "english-stage-count", countText));
    return header;
  }

  function appendCurriculumPickers(container, onChange) {
    const topicPicker = createElement("div", "english-topic-picker");
    topics.forEach((topic) => {
      const button = createButton("english-topic-button", topic.label, () => {
        state.topic = topic.id;
        state.groupId = soundGroups.find((group) => group.topic === topic.id).id;
        state.wordIndex = 0;
        state.practice = null;
        onChange();
      });
      button.classList.toggle("is-active", state.topic === topic.id);
      button.setAttribute("aria-pressed", state.topic === topic.id ? "true" : "false");
      topicPicker.append(button);
    });
    container.append(topicPicker);

    const topic = topics.find((item) => item.id === state.topic);
    container.append(createElement("p", "english-stage-description", topic.description));

    const soundPicker = createElement("div", "english-sound-picker");
    soundGroups.filter((group) => group.topic === state.topic).forEach((group) => {
      const button = createButton("english-sound-button", "", () => {
        state.groupId = group.id;
        state.wordIndex = 0;
        state.practice = null;
        onChange();
      });
      button.style.setProperty("--group-color", group.color);
      button.classList.toggle("is-active", state.groupId === group.id);
      button.setAttribute("aria-pressed", state.groupId === group.id ? "true" : "false");
      button.append(createElement("strong", "", groupPattern(group)));
      button.append(createElement("small", "", group.pickerLabel ? `${group.pickerLabel} · ${group.words.length} words` : `${group.words.length} words`));
      soundPicker.append(button);
    });
    container.append(soundPicker);
  }

  function renderLearn() {
    const group = currentGroup();
    const item = group.words[state.wordIndex % group.words.length];
    const pictureRevealed = state.revealedPictures.has(item.id);
    const card = createElement("section", "english-stage-card");
    card.style.setProperty("--group-color", group.color);
    card.append(createStageHeader("Step 1 · Learn", `Meet ${group.title}: “${groupPattern(group)}”`, "Read the big word aloud first. Then reveal only this word’s picture.", `${state.wordIndex + 1} of ${group.words.length}`));
    appendCurriculumPickers(card, renderLearn);

    const layout = createElement("div", "english-learn-layout");
    const wordCard = createElement("article", `english-word-card ${pictureRevealed ? "is-picture-revealed" : "is-picture-hidden"}`);
    let picture;
    if (pictureRevealed) {
      picture = createButton("english-picture-button", "", () => speakText(item.word, 0.65));
      picture.style.setProperty("--group-color", group.color);
      picture.setAttribute("aria-label", `Picture for ${item.word}. Tap to hear the word.`);
      picture.append(createElement("span", "english-picture-emoji", item.emoji));
    }

    const copy = createElement("div", "english-word-copy");
    copy.append(createElement("p", "english-pattern-label", `${group.title} · “${groupPattern(group)}” says ${group.sound}`));
    const wordElement = appendHighlightedWord(copy, { ...item, group });
    copy.append(createElement("p", "english-example-sentence", item.sentence));

    if (group.tip) {
      const soundClue = createElement("aside", "english-sound-clue");
      soundClue.append(createElement("span", "english-sound-clue-icon", "👂"));
      const clueCopy = createElement("div");
      clueCopy.append(createElement("strong", "", "Sound clue"));
      clueCopy.append(createElement("p", "", group.tip));
      soundClue.append(clueCopy);
      soundClue.append(createButton("english-sound-clue-button", `Hear “${group.sample}”`, () => speakText(group.sample, 0.62)));
      copy.append(soundClue);
    }

    if (group.contrastPairs?.length) {
      const comparisons = createElement("aside", "english-sound-comparisons");
      comparisons.append(createElement("strong", "", "Compare the sounds"));
      const pairs = createElement("div", "english-comparison-pairs");
      group.contrastPairs.forEach(([first, second]) => {
        const button = createButton("english-sound-clue-button", `🔊 ${first} → ${second}`, () => speakText(`${first}. ${second}.`, 0.62));
        button.setAttribute("aria-label", `Hear ${first}, then ${second}`);
        pairs.append(button);
      });
      comparisons.append(pairs);
      copy.append(comparisons);
    }

    const actions = createElement("div", "english-card-actions");
    if (!pictureRevealed) {
      actions.append(createButton("english-secondary-button english-reveal-picture-button", "I read it — show picture", () => {
        state.revealedPictures.add(item.id);
        renderLearn();
      }));
    }
    actions.append(createButton("english-secondary-button", "🔊 Hear word", () => speakText(item.word, 0.65)));
    actions.append(createButton("english-secondary-button", "🗣️ Hear sentence", () => speakText(item.sentence, 0.78)));
    const learned = progress.learned.includes(item.id);
    const learnedButton = createButton(`english-primary-button${learned ? " is-complete" : ""}`, learned ? "⭐ Learned!" : "I know this! + ⭐", () => {
      addProgress("learned", item.id);
      renderLearn();
    });
    learnedButton.disabled = learned;
    actions.append(learnedButton);
    copy.append(actions);
    if (picture) wordCard.append(picture, copy);
    else wordCard.append(copy);

    const bank = createElement("aside", "english-word-bank");
    const wordBankLabel = group.pickerLabel
      ? `${group.pickerLabel.replace(/ sound$/i, "").toLowerCase()} “${groupPattern(group)}”`
      : `“${groupPattern(group)}”`;
    bank.append(createElement("h4", "", `More ${wordBankLabel} words`));
    bank.append(createElement("p", "", "Tap one to change the big word."));
    const wordGrid = createElement("div", "english-word-grid");
    group.words.forEach((wordItem, index) => {
      const button = createButton("english-word-chip", wordItem.word, () => {
        state.wordIndex = index;
        renderLearn();
      });
      button.style.setProperty("--group-color", group.color);
      button.classList.toggle("is-active", index === state.wordIndex);
      button.classList.toggle("is-learned", progress.learned.includes(wordItem.id));
      button.setAttribute("aria-current", index === state.wordIndex ? "true" : "false");
      wordGrid.append(button);
    });
    bank.append(wordGrid);
    layout.append(wordCard, bank);
    card.append(layout);

    const controls = createElement("div", "english-stage-controls");
    controls.append(createButton("english-secondary-button", "← Previous", () => {
      state.wordIndex = (state.wordIndex - 1 + group.words.length) % group.words.length;
      renderLearn();
    }));
    controls.append(createButton("english-primary-button", "Next word →", () => {
      state.wordIndex = (state.wordIndex + 1) % group.words.length;
      renderLearn();
    }));
    card.append(controls);
    elements.stage.replaceChildren(card);
    requestAnimationFrame(() => fitEnglishWord(wordElement));
    document.fonts?.ready.then(() => fitEnglishWord(wordElement));
  }

  function blankWord(item) {
    const letters = [...item.word];
    patternRanges(item).forEach(([start, length]) => {
      for (let index = start; index < start + length; index += 1) letters[index] = "_";
    });
    return letters.join("");
  }

  function blankSentence(item) {
    const matcher = new RegExp(`\\b${item.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
    return item.sentence.replace(matcher, "_____");
  }

  function createWordChoices(target) {
    // A listening question must not offer two spellings of the same sound.
    const homophones = [["sail", "sale"], ["tail", "tale"], ["pail", "pale"], ["see", "sea"]];
    const sameSound = homophones.find((words) => words.includes(target.word)) ?? [target.word];
    const sameGroup = target.group.words
      .filter((item) => !sameSound.includes(item.word))
      .map((item) => ({ ...item, group: target.group }));
    const otherWords = allWords.filter((item) => !sameSound.includes(item.word));
    const distractors = uniqueRandom([...sameGroup, ...shuffle(otherWords)], 3, (item) => item.word);
    return shuffle([target.word, ...distractors.map((item) => item.word)]);
  }

  function createPatternChoices(target) {
    const otherPatterns = [...new Set(soundGroups.map(groupPattern))].filter((pattern) => pattern !== target.pattern);
    return shuffle([target.pattern, ...uniqueRandom(otherPatterns, 3)]);
  }

  function buildEnglishQuestion(target, type) {
    // Some words have no unambiguous picture or sentence-completion clue.
    const allowedTypes = target.group.questionTypes;
    if (allowedTypes && !allowedTypes.includes(type)) type = allowedTypes[0];
    if (type === "picture") {
      return {
        target,
        kind: "Picture match",
        clue: target.emoji,
        clueType: "picture",
        prompt: "Which word matches this picture?",
        answer: target.word,
        choices: createWordChoices(target)
      };
    }
    if (type === "sound") {
      return {
        target,
        kind: "Listen carefully",
        clue: "🔊",
        clueType: "listen",
        prompt: "Tap the speaker, then choose the word you hear.",
        answer: target.word,
        choices: createWordChoices(target)
      };
    }
    if (type === "pattern") {
      return {
        target,
        kind: "Find the missing sound",
        clue: blankWord(target),
        clueType: "word",
        spokenClue: target.word,
        prompt: "Hear the word first. Which letters fill its gaps?",
        answer: target.pattern,
        choices: createPatternChoices(target)
      };
    }
    return {
      target,
      kind: "Finish the sentence",
      clue: blankSentence(target),
      clueType: "sentence",
      prompt: "Which word belongs in the blank?",
      answer: target.word,
      choices: createWordChoices(target)
    };
  }

  function createPracticeSession(group) {
    const pool = shuffle(group.words.map((item) => ({ ...item, group })));
    const types = ["picture", "pattern", "sound", "sentence"];
    const questions = Array.from({ length: PRACTICE_LENGTH }, (_, index) => {
      const target = pool[index % pool.length];
      return buildEnglishQuestion(target, types[index % types.length]);
    });
    return { groupId: group.id, questions, index: 0, firstTryCorrect: 0, hadWrongAnswer: false, finished: false };
  }

  function renderQuestionCard(session, mode, onNext) {
    const question = session.questions[session.index];
    const card = createElement("article", "english-question-card");
    card.style.setProperty("--group-color", question.target.group.color);

    const toolbar = createElement("div", "english-question-toolbar");
    const progressTrack = createElement("div", "english-question-progress");
    const progressBar = createElement("span");
    progressBar.style.width = `${((session.index + 1) / session.questions.length) * 100}%`;
    progressTrack.append(progressBar);
    toolbar.append(progressTrack, createElement("strong", "english-question-count", `${session.index + 1} of ${session.questions.length}`));
    card.append(toolbar);
    card.append(createElement("p", "english-question-kind", question.kind));

    const clue = createElement("div", `english-question-clue${question.clueType === "picture" ? " is-picture" : ""}${question.clueType === "sentence" ? " is-sentence" : ""}`);
    if (question.clueType === "listen") {
      const listenButton = createButton("english-listen-clue", "🔊", () => speakText(question.target.word, 0.64));
      listenButton.setAttribute("aria-label", "Hear the mystery word");
      clue.append(listenButton);
    } else {
      clue.textContent = question.clue;
    }
    card.append(clue, createElement("p", "english-question-prompt", question.prompt));
    if (question.spokenClue) {
      card.append(createButton("english-secondary-button english-pattern-listen", "🔊 Hear the mystery word", () => speakText(question.spokenClue, 0.64)));
    }
    if (question.spokenClue || question.clueType === "listen") {
      const parentCue = createElement("details", "english-parent-cue");
      parentCue.append(createElement("summary", "", "Parent help: word to read aloud"));
      parentCue.append(createElement("p", "", `Say “${question.target.word}”. ${question.target.sentence}`));
      card.append(parentCue);
    }

    const choices = createElement("div", "english-choice-grid");
    const feedback = createElement("p", "english-feedback");
    feedback.setAttribute("role", "status");
    const nextButton = createButton("english-next-button", session.index === session.questions.length - 1 ? "See my result →" : "Next challenge →", onNext);
    nextButton.hidden = true;

    question.choices.forEach((choice) => {
      const button = createButton("english-choice", choice, () => {
        if (button.disabled) return;
        if (choice === question.answer) {
          button.classList.add("is-correct");
          [...choices.children].forEach((choiceButton) => {
            choiceButton.disabled = true;
            if (choiceButton.textContent === question.answer) choiceButton.classList.add("is-correct");
          });
          feedback.className = "english-feedback is-good";
          feedback.textContent = mode === "practice" ? "Brilliant! You found it. ⭐" : "Correct! Great listening. ⭐";
          if (!session.hadWrongAnswer) session.firstTryCorrect += 1;
          if (mode === "practice") addProgress("practised", question.target.id);
          else celebrate();
          nextButton.hidden = false;
          if (mode === "quiz" && !session.hadWrongAnswer) session.score += 1;
        } else if (mode === "practice") {
          session.hadWrongAnswer = true;
          button.classList.add("is-wrong");
          button.disabled = true;
          feedback.className = "english-feedback is-try";
          feedback.textContent = "Good try. Look and try one more time!";
        } else {
          session.hadWrongAnswer = true;
          button.classList.add("is-wrong");
          [...choices.children].forEach((choiceButton) => {
            choiceButton.disabled = true;
            if (choiceButton.textContent === question.answer) choiceButton.classList.add("is-correct");
          });
          feedback.className = "english-feedback is-try";
          feedback.textContent = `The answer is “${question.answer}”. You can get the next one!`;
          nextButton.hidden = false;
        }
      });
      choices.append(button);
    });
    card.append(choices, feedback, nextButton);
    return card;
  }

  function renderPractice() {
    const group = currentGroup();
    if (!state.practice || state.practice.groupId !== group.id) state.practice = createPracticeSession(group);
    const session = state.practice;
    const card = createElement("section", "english-stage-card");
    card.append(createStageHeader("Step 2 · Practise", `Play with ${group.title}: “${groupPattern(group)}”`, "Pictures, missing sounds, listening, and sentences help the words stick.", session.finished ? "Finished!" : `${session.index + 1} of ${PRACTICE_LENGTH}`));
    appendCurriculumPickers(card, renderPractice);

    if (session.finished) {
      const summary = createElement("article", "english-summary-card");
      const copy = createElement("div");
      copy.append(createElement("p", "english-summary-emoji", session.firstTryCorrect >= 6 ? "🌟" : "💪"));
      copy.append(createElement("h4", "", "Practice complete!"));
      copy.append(createElement("p", "", `You solved all ${PRACTICE_LENGTH} challenges and got ${session.firstTryCorrect} right on your first try.`));
      const actions = createElement("div", "english-card-actions");
      actions.append(createButton("english-secondary-button", "Practise again", () => {
        state.practice = createPracticeSession(group);
        renderPractice();
      }));
      actions.append(createButton("english-primary-button", "Read sentences →", () => setStage("read", true)));
      copy.append(actions);
      summary.append(copy);
      card.append(summary);
    } else {
      card.append(renderQuestionCard(session, "practice", () => {
        session.index += 1;
        session.hadWrongAnswer = false;
        if (session.index >= session.questions.length) session.finished = true;
        renderPractice();
      }));
    }
    elements.stage.replaceChildren(card);
  }

  function renderRead() {
    const sentences = readingSentences.filter((sentence) => sentence.category === state.readingCategory);
    state.readingIndex %= sentences.length;
    const sentence = sentences[state.readingIndex];
    const card = createElement("section", "english-stage-card");
    card.append(createStageHeader("Step 3 · Read", "Read a whole sentence", "Point to each word, read slowly, then listen to check yourself.", `${state.readingIndex + 1} of ${sentences.length}`));

    const filters = createElement("div", "english-reading-filter");
    topics.forEach(({ id: category, readLabel: label }) => {
      const button = createButton("", label, () => {
        state.readingCategory = category;
        state.readingIndex = 0;
        renderRead();
      });
      button.classList.toggle("is-active", state.readingCategory === category);
      button.setAttribute("aria-pressed", state.readingCategory === category ? "true" : "false");
      filters.append(button);
    });
    card.append(filters);

    const readingCard = createElement("article", "english-reading-card");
    readingCard.append(createElement("div", "english-reading-picture", sentence.emoji));
    const copy = createElement("div", "english-reading-copy");
    copy.append(createElement("p", "english-reading-number", `Sentence ${state.readingIndex + 1}`));
    const sentenceElement = createElement("p", "english-reading-sentence");
    appendHighlightedSentence(sentenceElement, sentence);
    copy.append(sentenceElement);

    const actions = createElement("div", "english-reading-actions");
    actions.append(createButton("english-secondary-button", "🔊 Hear sentence", () => speakText(sentence.text, 0.72)));
    const hasRead = progress.read.includes(sentence.id);
    const readButton = createButton(`english-primary-button${hasRead ? " is-complete" : ""}`, hasRead ? "⭐ I read this!" : "I read it! + ⭐", () => {
      addProgress("read", sentence.id);
      renderRead();
    });
    readButton.disabled = hasRead;
    actions.append(readButton);
    copy.append(actions);
    readingCard.append(copy);
    card.append(readingCard);

    const dots = createElement("div", "english-reading-dots");
    sentences.forEach((item, index) => {
      const dot = createButton("english-reading-dot", "", () => {
        state.readingIndex = index;
        renderRead();
      });
      dot.classList.toggle("is-active", index === state.readingIndex);
      dot.classList.toggle("is-read", progress.read.includes(item.id) && index !== state.readingIndex);
      dot.setAttribute("aria-label", `Go to sentence ${index + 1}`);
      dots.append(dot);
    });
    card.append(dots);

    const controls = createElement("div", "english-stage-controls");
    controls.append(createButton("english-secondary-button", "← Previous", () => {
      state.readingIndex = (state.readingIndex - 1 + sentences.length) % sentences.length;
      renderRead();
    }));
    controls.append(createButton("english-primary-button", "Next sentence →", () => {
      state.readingIndex = (state.readingIndex + 1) % sentences.length;
      renderRead();
    }));
    card.append(controls);
    elements.stage.replaceChildren(card);
  }

  function renderArticles() {
    const item = state.articleOrder[state.articleIndex];
    const phraseText = `${item.article.toLowerCase()} ${item.word}`;
    const startsWithVowel = /^[aeiou]/i.test(item.word);
    const card = createElement("section", "english-stage-card");
    card.append(createStageHeader(
      "Step 4 · A or An",
      "What comes before the word?",
      "Look at the next word and listen to its first sound. Then choose A or An.",
      `${progress.articles.length}/${articleWords.length} mastered`
    ));

    const rules = createElement("section", "english-article-rules");
    rules.setAttribute("aria-label", "A and An rules");
    [
      ["A", "before a consonant sound", "a kite", "🪁"],
      ["An", "before a vowel sound", "an elephant", "🐘"]
    ].forEach(([article, rule, example, emoji]) => {
      const ruleCard = createElement("article", "english-article-rule");
      ruleCard.append(createElement("strong", "", article));
      const ruleCopy = createElement("div");
      ruleCopy.append(createElement("p", "", rule));
      ruleCopy.append(createElement("span", "", `${emoji} ${example}`));
      ruleCard.append(ruleCopy);
      rules.append(ruleCard);
    });
    card.append(rules);

    const activity = createElement("article", "english-article-card");
    activity.append(createElement("p", "english-article-round", `Word ${state.articleIndex + 1} of ${state.articleOrder.length}`));
    const emoji = createElement("div", "english-article-emoji", item.emoji);
    emoji.setAttribute("aria-hidden", "true");
    activity.append(emoji);

    const phrase = createElement("p", "english-article-phrase");
    phrase.setAttribute("aria-label", `Blank ${item.word}`);
    const blank = createElement("span", "english-article-blank", "___");
    const noun = createElement("span", "english-article-noun");
    noun.append(createElement("span", "english-article-first-letter", item.word[0]), document.createTextNode(item.word.slice(1)));
    phrase.append(blank, document.createTextNode(" "), noun);
    activity.append(phrase);
    activity.append(createElement("p", "english-article-prompt", "Choose the word for the blank."));
    activity.append(createButton("english-secondary-button english-article-listen", `🔊 Hear “${item.word}”`, () => speakText(item.word, 0.65)));

    const choices = createElement("div", "english-article-choices");
    const feedback = createElement("p", "english-article-feedback");
    feedback.setAttribute("role", "status");
    const nextButton = createButton(
      "english-next-button english-article-next",
      state.articleIndex === state.articleOrder.length - 1 ? "Mix and play again ↻" : "Next word →",
      showNextArticle
    );
    nextButton.hidden = true;
    let solved = false;

    ["A", "An"].forEach((choice) => {
      const button = createButton("english-article-choice", choice, () => {
        if (button.disabled || solved) return;
        if (choice === item.article) {
          solved = true;
          blank.textContent = choice;
          blank.classList.add("is-solved");
          phrase.setAttribute("aria-label", phraseText);
          [...choices.children].forEach((choiceButton) => {
            choiceButton.disabled = true;
            if (choiceButton.textContent === item.article) choiceButton.classList.add("is-correct");
          });
          feedback.className = "english-article-feedback is-good";
          feedback.textContent = `Yes! “${item.word}” starts with ${startsWithVowel ? "a vowel" : "a consonant"} sound, so we say “${phraseText}”. ⭐`;
          if (!addProgress("articles", item.id)) celebrate();
          speakText(phraseText, 0.68);
          nextButton.hidden = false;
        } else {
          button.classList.add("is-wrong");
          button.disabled = true;
          feedback.className = "english-article-feedback is-try";
          feedback.textContent = `Listen to the first sound in “${item.word}”. Try again.`;
          speakText(item.word, 0.65);
        }
      });
      choices.append(button);
    });

    activity.append(choices, feedback, nextButton);
    card.append(activity);
    elements.stage.replaceChildren(card);
  }

  function showNextArticle() {
    if (state.articleIndex < state.articleOrder.length - 1) {
      state.articleIndex += 1;
    } else {
      const currentId = state.articleOrder[state.articleIndex].id;
      const mixed = shuffle(articleWords);
      if (mixed.length > 1 && mixed[0].id === currentId) mixed.push(mixed.shift());
      state.articleOrder = mixed;
      state.articleIndex = 0;
    }
    renderArticles();
  }

  function createQuizSession() {
    const targets = uniqueRandom(allWords, QUIZ_LENGTH, (item) => item.id);
    const types = shuffle(["picture", "pattern", "sound", "sentence", "picture", "pattern", "sound", "sentence", "picture", "pattern"]);
    return {
      questions: targets.map((target, index) => buildEnglishQuestion(target, types[index])),
      index: 0,
      score: 0,
      firstTryCorrect: 0,
      hadWrongAnswer: false,
      finished: false
    };
  }

  function renderQuiz() {
    if (!state.quiz) state.quiz = createQuizSession();
    const session = state.quiz;
    const card = createElement("section", "english-stage-card");
    card.append(createStageHeader("Step 5 · Quiz", "The English Star Quiz", "Ten surprises from every sound. Do your best and win a trophy!", session.finished ? `${session.score}/${QUIZ_LENGTH}` : `${session.index + 1} of ${QUIZ_LENGTH}`));

    if (session.finished) {
      const previousBest = progress.bestQuiz;
      if (session.score > progress.bestQuiz) {
        progress.bestQuiz = session.score;
        saveProgress();
        updateProgress();
        if (session.score > previousBest) celebrate();
      }
      const summary = createElement("article", "english-summary-card");
      const copy = createElement("div");
      const badge = session.score === QUIZ_LENGTH ? "🏆" : session.score >= 7 ? "🌟" : "💪";
      const title = session.score === QUIZ_LENGTH ? "Perfect score!" : session.score >= 7 ? "Super work!" : "Great practice!";
      copy.append(createElement("p", "english-summary-emoji", badge));
      copy.append(createElement("h4", "", title));
      copy.append(createElement("p", "", `You answered ${session.score} of ${QUIZ_LENGTH} questions correctly. Your best score is ${Math.max(progress.bestQuiz, session.score)}.`));
      const actions = createElement("div", "english-card-actions");
      actions.append(createButton("english-secondary-button", "Review words", () => setStage("learn", true)));
      actions.append(createButton("english-primary-button", "Try another quiz", () => {
        state.quiz = createQuizSession();
        renderQuiz();
      }));
      copy.append(actions);
      summary.append(copy);
      card.append(summary);
    } else {
      card.append(renderQuestionCard(session, "quiz", () => {
        session.index += 1;
        session.hadWrongAnswer = false;
        if (session.index >= session.questions.length) session.finished = true;
        renderQuiz();
      }));
    }
    elements.stage.replaceChildren(card);
  }

  function renderRevision() {
    const item = state.revisionWords[state.revisionIndex];
    const card = createElement("section", "english-stage-card");
    card.style.setProperty("--group-color", item.group.color);
    card.append(createStageHeader(
      "Step 6 · Revise",
      "Mixed-up revision",
      "Read the big word aloud, listen if you need help, then move to the next surprise.",
      `${state.revisionIndex + 1} of ${state.revisionWords.length}`
    ));

    const focus = createElement("article", "english-revision-card");
    focus.style.setProperty("--group-color", item.group.color);
    focus.append(createElement("p", "english-revision-pattern", `${item.group.title} · “${groupPattern(item.group)}” says ${item.group.sound}`));
    const wordElement = appendHighlightedWord(focus, item, "english-revision-word");
    focus.append(createElement("p", "english-revision-sentence", item.sentence));

    const audioActions = createElement("div", "english-revision-audio");
    audioActions.append(createButton("english-secondary-button", "🔊 Hear word", () => speakText(item.word, 0.65)));
    audioActions.append(createButton("english-secondary-button", "🗣️ Hear sentence", () => speakText(item.sentence, 0.78)));
    focus.append(audioActions);
    card.append(focus);

    const controls = createElement("div", "english-revision-controls");
    controls.append(createButton("english-secondary-button", "← Previous", () => moveRevision(-1)));
    controls.append(createButton("english-revision-mix", "↻ Mix again", mixRevisionWords));
    controls.append(createButton("english-primary-button", "Next word →", () => moveRevision(1)));
    card.append(controls);
    elements.stage.replaceChildren(card);
    requestAnimationFrame(() => fitEnglishWord(wordElement));
    document.fonts?.ready.then(() => fitEnglishWord(wordElement));
  }

  function moveRevision(amount) {
    state.revisionIndex = (state.revisionIndex + amount + state.revisionWords.length) % state.revisionWords.length;
    renderRevision();
  }

  function mixRevisionWords() {
    const currentId = state.revisionWords[state.revisionIndex]?.id;
    const mixed = shuffle(allWords);
    if (mixed.length > 1 && mixed[0].id === currentId) mixed.push(mixed.shift());
    state.revisionWords = mixed;
    state.revisionIndex = 0;
    renderRevision();
  }

  function renderStage() {
    const learning = state.stage === "learn";
    const showingFamilies = learning && state.learnSection === "families";
    elements.learnSections.hidden = !learning;
    elements.learnSectionButtons.forEach((button) => {
      const active = button.dataset.englishLearnSection === state.learnSection;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    elements.stage.hidden = showingFamilies;
    elements.familyStage.hidden = !showingFamilies;
    if (showingFamilies) {
      window.wordFamiliesLearning?.activate();
      return;
    }
    updateProgress();
    if (state.stage === "learn") renderLearn();
    else if (state.stage === "practice") renderPractice();
    else if (state.stage === "read") renderRead();
    else if (state.stage === "articles") renderArticles();
    else if (state.stage === "quiz") renderQuiz();
    else renderRevision();
  }

  function setLearnSection(section, shouldScroll = false) {
    state.learnSection = section;
    renderStage();
    if (shouldScroll) {
      const target = section === "families" ? elements.familyStage : elements.stage;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function setStage(stage, shouldScroll = false) {
    state.stage = stage;
    elements.stageButtons.forEach((button) => {
      const active = button.dataset.englishStage === stage;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    renderStage();
    if (shouldScroll) {
      const target = stage === "learn" && state.learnSection === "families" ? elements.familyStage : elements.stage;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function runDataChecks() {
    const errors = [];
    const seenIds = new Set();
    const seenGroupIds = new Set();
    soundGroups.forEach((group) => {
      if (group.questionTypes && (!Array.isArray(group.questionTypes) || !group.questionTypes.length ||
        group.questionTypes.some((type) => !["picture", "pattern", "sound", "sentence"].includes(type)))) {
        errors.push(group.id + " has unsupported question types");
      }
      if (seenGroupIds.has(group.id)) errors.push(`Duplicate English sound group: ${group.id}`);
      if (!topics.some((topic) => topic.id === group.topic)) errors.push(`Unknown topic for ${group.id}`);
      if (group.words.length < 3) errors.push(`${group.id} needs at least three words`);
      group.words.forEach((item) => {
        if (seenIds.has(item.id)) errors.push(`Duplicate English word: ${item.id}`);
        if (item.pattern !== groupPattern(group)) errors.push(`${item.word} has the wrong pattern for ${group.id}`);
        if (!patternRanges(item).length) errors.push(`${item.word} does not match ${item.pattern}`);
        if (!item.sentence.toLowerCase().includes(item.word.toLowerCase())) errors.push(`Sentence does not include ${item.word}`);
        seenIds.add(item.id);
      });
      seenGroupIds.add(group.id);
    });
    readingSentences.forEach((sentence) => {
      if (!topics.some((topic) => topic.id === sentence.category)) errors.push(`Unknown reading category for ${sentence.id}`);
      sentence.targets.forEach((target) => {
        if (!sentence.text.toLowerCase().includes(target.toLowerCase())) errors.push(`Reading sentence ${sentence.id} is missing ${target}`);
      });
    });
    const seenArticleIds = new Set();
    articleWords.forEach((item) => {
      const expectedArticle = /^[aeiou]/i.test(item.word) ? "An" : "A";
      if (seenArticleIds.has(item.id)) errors.push(`Duplicate article word: ${item.id}`);
      if (item.article !== expectedArticle) errors.push(`${item.word} should use ${expectedArticle}`);
      seenArticleIds.add(item.id);
    });
    if (errors.length) throw new Error(`English content checks failed:\n${errors.join("\n")}`);
    return { groups: soundGroups.length, words: allWords.length, sentences: readingSentences.length, articles: articleWords.length };
  }

  elements.stageButtons.forEach((button) => {
    button.addEventListener("click", () => setStage(button.dataset.englishStage, true));
  });
  elements.learnSectionButtons.forEach((button) => {
    button.addEventListener("click", () => setLearnSection(button.dataset.englishLearnSection, true));
  });
  window.addEventListener("resize", () => {
    const wordElement = elements.stage.querySelector(".english-big-word, .english-revision-word");
    if (wordElement) fitEnglishWord(wordElement);
  });
  document.addEventListener("keydown", (event) => {
    if (state.stage !== "revision" || elements.stage.closest("[hidden]")) return;
    if (event.key === "ArrowLeft") moveRevision(-1);
    if (event.key === "ArrowRight") moveRevision(1);
    if (event.code === "Space" && event.target === document.body) {
      event.preventDefault();
      speakText(state.revisionWords[state.revisionIndex].word, 0.65);
    }
  });

  window.runEnglishDataChecks = runDataChecks;
  function activate() {
    if (state.stage === "learn" && state.learnSection === "families") window.wordFamiliesLearning?.activate();
    else updateProgress();
  }

  window.englishLearning = { activate, setStage };

  runDataChecks();
  updateProgress();
  renderStage();
})();
