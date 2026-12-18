/*
  Velour article library.
  Every card on the site points at one entry here by `id`, and every entry has a
  `category`, so a search or category page can read this same list later.
  To add a new category, just use the new name in `category` on any entry.
*/
window.VELOUR_ARTICLES = [

  /* ── The Latest ─────────────────────────────────────────── */
  {
    id: "new-language-of-luxury",
    category: "Fashion",
    title: "The New Language of Luxury: Less, But Better",
    date: "December 2026", read: "8 min",
    author: "Isabelle Fontaine",
    image: "assets/img/luxury.jpg",
    body: [
      "For years, luxury announced itself. Logos grew larger, silhouettes louder, and the point of a beautiful thing was that everyone could see what it cost. This season the conversation has turned inward. The most coveted pieces are the ones that whisper: a coat with no visible branding, a knit so fine it feels like air, a bag whose only signature is the way it ages.",
      "Designers are answering with smaller collections and longer timelines. Instead of forty looks, a house might show twelve, each one built to stay in a wardrobe for a decade. The fabrics are heavier, the seams are finished by hand, and the colours lean toward stone, ink and undyed wool.",
      "Less, but better is not a trend so much as a correction. It asks us to buy with intention, to repair before we replace, and to measure value by how often we reach for something rather than how quickly it is recognised."
    ]
  },
  {
    id: "effortless-beauty",
    category: "Beauty",
    title: "The Art of Effortless Beauty",
    date: "November 2026", read: "5 min",
    author: "Amara Quinn",
    image: "assets/img/beauty.jpg",
    body: [
      "Effortless beauty is, of course, never quite effortless. It is the result of a few good habits repeated so often that they disappear: skin that is cared for daily rather than rescued weekly, brows brushed rather than drawn, a lip colour chosen because it looks like you on a good day.",
      "Makeup artists backstage this season kept returning to the same idea. Start with hydration, use your fingertips instead of brushes, and stop one step earlier than you think you should. The goal is a face that looks rested, not finished.",
      "The quiet luxury here is time. A routine that takes six minutes leaves the rest of the morning for coffee, light and the walk to work, and that ease shows on the face more clearly than any highlighter."
    ]
  },
  {
    id: "beyond-the-runway",
    category: "Spotlight",
    title: "Beyond the Runway: Where Fashion Becomes Art",
    date: "November 2026", read: "10 min",
    author: "Lucien Hart",
    image: "assets/img/runway.jpg",
    body: [
      "A runway show lasts about twelve minutes. The garments in it can take six months to make, and the best of them deserve to be looked at far longer than the walk from one end of the room to the other. That is why more museums than ever are collecting fashion, and why more designers are building collections with the gallery in mind.",
      "In these pieces, a sleeve becomes sculpture and a hem becomes a line drawing in motion. Pleats are folded like paper, embroidery is layered like paint, and the body underneath becomes a plinth rather than a hanger.",
      "Not every look is meant to be worn on a Tuesday, and that is the point. Fashion as art reminds us that clothing is one of the oldest ways we tell stories about who we are, and that the story is sometimes worth more than the season."
    ]
  },

  /* ── Living in Style ────────────────────────────────────── */
  {
    id: "a-life-well-curated",
    category: "Living in Style",
    title: "A Life Well Curated: The Beauty of Thoughtful Living",
    date: "December 2026", read: "5 min",
    author: "Margaux Ellery",
    image: "assets/img/well-curated.jpg",
    body: [
      "A curated home is not a showroom. It is a room where every object has earned its place, whether it was inherited, found on a trip or saved for over a year. The result feels calm not because it is empty, but because nothing in it is there by accident.",
      "Start by removing one thing from every surface. Live with the space for a week and notice what you miss. What remains tends to be the pieces you love most: a well-thumbed book, a ceramic bowl, a plant that has survived three moves.",
      "Thoughtful living extends beyond the shelves. It is choosing fewer plans and enjoying them fully, buying flowers for no occasion, and setting the table properly on an ordinary night."
    ]
  },
  {
    id: "the-morning-ritual",
    category: "Living in Style",
    title: "The Morning Ritual: Finding Luxury in Everyday Moments",
    date: "November 2026", read: "5 min",
    author: "Julien Asher",
    image: "assets/img/morning-ritual.jpg",
    body: [
      "The first hour of the day sets the tone for the rest of it. Before the phone, before the inbox, there is a small window that belongs only to you, and how you spend it can feel either rushed or quietly indulgent.",
      "A morning ritual needs very little: a favourite cup, coffee or tea made slowly, a window with some light, ten minutes without a screen. Some people add a short walk or a page of writing. What matters is repetition, so the ritual becomes a place you return to.",
      "Luxury, in this sense, is not something you buy. It is the feeling of having time, and a well-kept morning gives you a little of it every single day."
    ]
  },
  {
    id: "the-art-of-escaping",
    category: "Living in Style",
    title: "The Art of Escaping: Destinations That Inspire the Soul",
    date: "November 2026", read: "10 min",
    author: "Sienna Vale",
    image: "assets/img/escaping.jpg",
    body: [
      "The best escapes are rarely the busiest. They are the places where the water is clear, the days are unscheduled, and the loudest sound is the wind moving through the trees. Travellers this year are choosing fewer trips and staying longer at each.",
      "Think of a cliffside hotel where breakfast is served on the terrace until noon, a village where the only plan is to swim before lunch, or a desert retreat where the evening sky does all the entertaining. These are places designed for slowing down.",
      "Escaping well is a skill. Leave the itinerary loose, pack less than you think, and give yourself at least one day with nothing planned at all. That empty day is often the one you remember."
    ]
  },
  {
    id: "where-design-meets-emotion",
    category: "Living in Style",
    title: "Where Design Meets Emotion: Creating Spaces That Feel Like Home",
    date: "September 2026", read: "5 min",
    author: "Theo Laurent",
    image: "assets/img/design-emotion.jpg",
    body: [
      "A room can be perfectly styled and still feel cold. The spaces that feel like home tend to share a few things: warm light from more than one source, materials you want to touch, and a few objects with a story behind them.",
      "Interior designers talk about layering. Start with soft neutrals, add texture through linen, wool and wood, then finish with something personal, such as a print bought on holiday or a chair that belonged to a grandparent.",
      "Above all, design for how you live, not how a room looks in a photograph. A sofa you can fall asleep on will always feel better than one that only looks good."
    ]
  },

  /* ── Fashion ────────────────────────────────────────────── */
  {
    id: "details-that-define-an-outfit",
    category: "Fashion",
    title: "The Details That Define an Outfit",
    date: "December 2026", read: "9 min",
    author: "Noémie Laurent",
    image: "assets/img/edit-details.jpg",
    body: [
      "Two people can wear the same white shirt and look entirely different. The difference lives in the details: a cuff turned back once, a collar left open by one button, a belt that sits exactly at the waist.",
      "Stylists call these finishing touches, and they cost almost nothing. Tuck the front of a sweater, push up your sleeves, choose a sock that picks up a colour from your scarf. Small choices like these tell people you got dressed on purpose.",
      "Pay attention to fit before anything else. A simple outfit tailored to your shape will always look more expensive than a complicated one that almost fits."
    ]
  },
  {
    id: "the-runway-reimagined",
    category: "Fashion",
    title: "The Runway Reimagined: Fashion’s Changing Perspective",
    date: "September 2026", read: "10 min",
    author: "Rafael Duarte",
    image: "assets/img/edit-runway.jpg",
    body: [
      "The traditional runway, with its long white catwalk and rows of front-row guests, is being rethought. Designers are staging shows in train stations, gardens and empty swimming pools, and inviting the public in alongside the press.",
      "The models are changing too. Casting now includes a wider range of ages, sizes and backgrounds, and the clothes are shown the way people actually wear them: layered, mixed and in motion.",
      "What has not changed is the thrill of the moment the lights go down. The runway is still where fashion makes its argument, only now more of us are invited to hear it."
    ]
  },
  {
    id: "the-art-of-accessorizing",
    category: "Fashion",
    title: "The Art of Accessorizing: Pieces That Speak Volumes",
    date: "October 2026", read: "7 min",
    author: "Elodie Marchand",
    image: "assets/img/edit-accessorizing.jpg",
    body: [
      "Accessories are where personality slips into an outfit. A plain black dress can be romantic with pearls, sharp with a leather belt, or playful with a bright bag, and the dress never has to change.",
      "The rule most stylists follow is one statement at a time. If the earrings are bold, keep the necklace quiet. If the shoes are the point, let the bag step back.",
      "Invest in a few pieces that you will wear for years: a good watch, a well-made bag, a pair of earrings you never take off. Over time they stop being accessories and become part of your signature."
    ]
  },
  {
    id: "the-capsule-wardrobe",
    category: "Fashion",
    title: "The Capsule Wardrobe: Building a Timeless Collection",
    date: "October 2026", read: "5 min",
    author: "Victoria Hale",
    image: "assets/img/edit-capsule.jpg",
    body: [
      "A capsule wardrobe is a small collection of clothes that all work together. With around thirty pieces, chosen carefully, you can dress for almost any day without standing in front of a full closet feeling you have nothing to wear.",
      "Begin with a palette of two or three neutrals and one accent colour. Add the foundations: a tailored coat, straight trousers, a crisp shirt, a fine knit and a dress you could wear to dinner or the office.",
      "The capsule is not about owning less for its own sake. It is about knowing your clothes so well that getting dressed becomes the easiest decision of the day."
    ]
  },

  /* ── The Velour Essay ───────────────────────────────────── */
  {
    id: "quiet-power",
    category: "Fashion",
    title: "Quiet Power",
    date: "December 2026", read: "6 min",
    author: "Céleste Moreau",
    image: "assets/img/quiet-power.jpg",
    body: [
      "The most memorable presence in the room is rarely the loudest. A wide brim, a bare shoulder, a single shade of black: true elegance lives in what is held back.",
      "Restraint has always been the language of confidence. It trusts the silhouette to speak, lets shadow do the work of colour, and leaves space for the person wearing the clothes to be seen.",
      "This season, we celebrate stillness as the ultimate luxury: fewer pieces, deeper tones and the quiet certainty of someone who no longer needs to prove anything."
    ]
  },

  /* ── Men's ──────────────────────────────────────────────── */
  {
    id: "modern-masculinity",
    category: "Men's",
    title: "Modern Masculinity: A New Approach to Tailoring",
    date: "December 2026", read: "8 min",
    author: "Marco Bellini",
    image: "assets/img/men-masculinity.jpg",
    body: [
      "The suit is no longer a uniform. Today’s tailoring is softer, with unstructured shoulders, relaxed trousers and jackets that move with the body instead of holding it in place.",
      "Men are wearing tailoring with knitwear, open collars and even sneakers, treating the jacket as a layer rather than a rule. Colours have widened too, with chocolate, olive and dusty blue joining the classic navy and grey.",
      "What defines modern masculinity in clothing is ease. The best-dressed men look comfortable in what they wear, and that comfort reads as confidence."
    ]
  },
  {
    id: "beyond-basics",
    category: "Men's",
    title: "Beyond Basics: The Essential Men’s Wardrobe",
    date: "November 2026", read: "10 min",
    author: "Adrian Cole",
    image: "assets/img/men-basics.jpg",
    body: [
      "Every good wardrobe starts with pieces that never go out of style: a navy blazer, a white oxford shirt, dark jeans, grey trousers, a crew-neck sweater and a pair of leather shoes that can be resoled.",
      "Going beyond basics means choosing better versions of those essentials. Look for natural fabrics, clean seams and a fit adjusted by a tailor. A modest garment altered well will always look better than an expensive one off the rack.",
      "Once the foundation is in place, add character slowly with a textured jacket, a patterned scarf or a watch with a story. Personality is easier to wear when it rests on something solid."
    ]
  },
  {
    id: "the-streetwear-revolution",
    category: "Men's",
    title: "The Streetwear Revolution: Where Luxury Meets Urban Culture",
    date: "October 2026", read: "7 min",
    author: "Kai Okafor",
    image: "assets/img/men-streetwear.jpg",
    body: [
      "Streetwear began on skateboards and basketball courts, and it now sits in the front row of every major fashion week. Hoodies are cut from cashmere, sneakers are made in Italian factories, and graphic tees carry the names of artists.",
      "The shift has changed luxury as much as the street. Houses that once dressed only for formal occasions now design for comfort, movement and everyday life.",
      "The key to wearing it well is balance. Pair an oversized hoodie with tailored trousers, or a sharp coat with clean sneakers, and let one relaxed piece meet one refined one."
    ]
  },
  {
    id: "the-modern-gentleman",
    category: "Men's",
    title: "Redefining the Modern Gentleman",
    date: "October 2026", read: "5 min",
    author: "Daniel Reyes",
    image: "assets/img/men-gentleman.jpg",
    body: [
      "Being a gentleman was once a set of rules about hats, doors and the correct width of a tie. Today it is less about etiquette and more about character: kindness, curiosity and showing up for the people around you.",
      "Style still matters, but the emphasis has shifted. A modern gentleman dresses with care because it shows respect for the occasion and the company, not to impress.",
      "He listens more than he speaks, remembers names, and knows that good manners and a well-pressed shirt both take only a few extra minutes."
    ]
  },

  /* ── Celebrity ──────────────────────────────────────────── */
  {
    id: "faces-of-influence",
    category: "Celebrity",
    title: "The Faces of Influence: Icons Shaping a Generation",
    date: "December 2026", read: "8 min",
    author: "Jordan Ellis",
    image: "assets/img/celeb-influence.jpg",
    body: [
      "Every generation has its icons, the people whose style is copied, whose words are quoted and whose choices ripple outward into culture. Today those faces come from music, film, sport and social media, often all at once.",
      "What sets this generation of icons apart is ownership. Many build their own labels, direct their own campaigns and speak directly to their audiences without a magazine or studio in between.",
      "Influence, in the end, is about trust. The figures who last are the ones whose style feels like an honest extension of who they are."
    ]
  },
  {
    id: "life-beyond-fame",
    category: "Celebrity",
    title: "Life Beyond Fame: The Untold Stories Behind the Spotlight",
    date: "October 2026", read: "10 min",
    author: "Mara Castellano",
    image: "assets/img/celeb-fame.jpg",
    body: [
      "From the outside, fame looks like flashbulbs and red carpets. Behind the cameras, it is often early call times, long flights and very little privacy. Many public figures say the hardest part is not the work but the constant attention.",
      "A growing number are choosing to step back, taking breaks between projects, keeping their families out of the public eye, and speaking openly about rest and mental health.",
      "Their stories remind us that the people behind the headlines are still people: tired, hopeful and figuring things out like the rest of us."
    ]
  },
  {
    id: "icons-in-motion",
    category: "Celebrity",
    title: "Icons in Motion: The Evolution of Celebrity Style",
    date: "August 2026", read: "7 min",
    author: "Sofia Laine",
    image: "assets/img/celeb-motion.jpg",
    body: [
      "Celebrity style used to be decided by a single stylist and seen once, on the red carpet. Now it is photographed on the way to the gym, the airport and the coffee shop, and every outfit becomes part of a public story.",
      "That visibility has made personal style more important than ever. The stars who stand out are the ones who repeat favourite pieces, mix vintage with new, and choose clothes that fit their life rather than a single moment.",
      "Watching that style evolve over years, rather than one appearance at a time, is where the real inspiration lies."
    ]
  },
  {
    id: "the-art-of-reinvention",
    category: "Celebrity",
    title: "The Art of Reinvention: Redefining Fame Through Change",
    date: "July 2026", read: "5 min",
    author: "Lena Arden",
    image: "assets/img/celeb-reinvention.jpg",
    body: [
      "Some of the most enduring careers are built on change. A new hair colour, a new sound, a new kind of role: reinvention keeps an artist curious and keeps an audience watching.",
      "The best reinventions are not costumes. They grow out of real shifts in taste, age or ambition, and they feel earned rather than staged.",
      "There is a lesson in it for the rest of us. Changing direction is not starting over; it is carrying everything you have learned into something new."
    ]
  },

  /* ── Wellness ───────────────────────────────────────────── */
  {
    id: "why-small-habits-stick",
    category: "Wellness",
    title: "Why Most Habits Fail Early",
    date: "November 2026", read: "6 min",
    author: "Naomi Sterling",
    image: "assets/img/small-habits.jpg",
    body: [
      "Most new habits do not fail in month six. They fail in the first two weeks, when the effort is high and the reward is still far away. A habit that asks for thirty minutes a day competes with every other demand on the same evening.",
      "The answer is not more willpower. It is a smaller first step that is hard to skip. Two minutes of stretching, one page of reading, a single glass of water before coffee: tiny enough that even a bad day cannot talk you out of it.",
      "Once the habit is automatic, it can grow. Small habits stick because they survive the days when motivation does not show up, and those are the days that decide everything."
    ]
  },
  /* ── Beauty ── */
  {
    id: "beyond-the-glow",
    category: "Beauty",
    title: "Beyond the Glow: The New Era of Skincare",
    date: "December 2026", read: "8 min",
    author: "Camille Duret",
    image: "assets/img/beauty-glow.jpg",
    body: [
      "For years, skincare promised a glow that came from more: more steps, more serums, more acids layered on top of each other. The new era is quieter. Dermatologists and devoted users alike are trading ten-step routines for a handful of products that actually suit their skin.",
      "Face oils, once feared, are back in the conversation because they do one thing well: they help the skin keep its own moisture. A few drops pressed in at night can do more than a shelf of half-used bottles.",
      "The real change is in attitude. Skin is no longer a problem to be fixed but a living surface to be cared for, and a healthy glow is simply what that care looks like over time."
    ]
  },
  {
    id: "the-soft-glam-renaissance",
    category: "Beauty",
    title: "The Soft Glam Renaissance: Beauty Without Excess",
    date: "October 2026", read: "10 min",
    author: "Amara Okafor",
    image: "assets/img/beauty-softglam.jpg",
    body: [
      "Soft glam sits between bare skin and full evening make-up. Bronzed lids, brushed-up brows and a lip one shade deeper than your own: polished, but never heavy.",
      "Its return says something about how we want to be seen. After years of sharp contour and dramatic lashes, the appeal now is a face that looks like the best version of itself rather than a mask placed over it.",
      "The technique is in restraint. Warm tones blended until there are no edges, highlight only where light would naturally fall, and skin left to show through. Beauty without excess is still beauty; it just trusts the face underneath."
    ]
  },
  {
    id: "the-scent-of-identity",
    category: "Beauty",
    title: "The Scent of Identity: Finding a Fragrance That Feels Like You",
    date: "August 2026", read: "7 min",
    author: "Henri Valois",
    image: "assets/img/beauty-scent.jpg",
    body: [
      "A fragrance is the one part of your style no one can see, yet people remember it longest. The right scent becomes a signature, the quiet trace you leave in a room after you have gone.",
      "Finding it takes patience. Perfumers advise testing on skin rather than paper, wearing a scent for a full day before deciding, and paying attention to how it feels in the late hours, when only the base notes remain.",
      "The best choice rarely follows a trend. It is the bottle you reach for without thinking, the one that feels less like something you put on and more like something you already were."
    ]
  },
  {
    id: "beauty-as-art",
    category: "Beauty",
    title: "Beauty as Art: Breaking the Rules of Self-Expression",
    date: "July 2026", read: "5 min",
    author: "Luna Reyes",
    image: "assets/img/beauty-art.jpg",
    body: [
      "Neon pinks swept up to the brow, cobalt liner along the lower lash, a jewel placed where no rule says it should go. For a new generation, make-up is less about correction and more about creation.",
      "This movement borrows from painting and performance. The face becomes a canvas, and colour is chosen for feeling rather than for flattery. Nothing has to match, and nothing has to be subtle.",
      "Breaking the rules is not about shock. It is about permission: to play, to change your look from day to day, and to treat beauty as a form of self-expression rather than a standard to meet."
    ]
  },

  /* ── Culture ── */
  {
    id: "the-art-of-seeing",
    category: "Culture",
    title: "The Art of Seeing: Rediscovering Creativity in the Modern World",
    date: "December 2026", read: "8 min",
    author: "Elena Marques",
    image: "assets/img/culture-seeing.jpg",
    body: [
      "Walk through the old streets of Porto and whole church walls are covered in blue and white tiles, centuries-old scenes painted one square at a time. Most people pass them on the way to somewhere else.",
      "Creativity often starts not with making but with noticing. Artists have always trained their eyes before their hands, learning to see colour, rhythm and story in what others treat as background.",
      "In a world built for scrolling, the art of seeing is a quiet rebellion. Slow down, look twice, and the ordinary city around you becomes a gallery you never knew you were living in."
    ]
  },
  {
    id: "the-sound-of-nostalgia",
    category: "Culture",
    title: "The Sound of Nostalgia: Why Old Music Never Goes Out of Style",
    date: "October 2026", read: "10 min",
    author: "Marco Bellini",
    image: "assets/img/culture-nostalgia.jpg",
    body: [
      "In front of the Pantheon, a street musician draws a bow across a cello, and a crowd of strangers stops to listen. The melody is centuries old, yet no one treats it as a museum piece.",
      "Old music lasts because it carries memory. A song can return us to a kitchen, a car ride or a first dance in a few notes, and every new listener adds their own memories to it.",
      "Streaming has only made the past louder. Vinyl sales keep rising, classic albums top playlists, and young artists borrow freely from records made before they were born. Nostalgia is not looking back; it is keeping the best sounds alive."
    ]
  },
  {
    id: "beyond-the-screen",
    category: "Culture",
    title: "Beyond the Screen: The Timeless Influence of Cinema",
    date: "August 2026", read: "7 min",
    author: "Daniel Okoye",
    image: "assets/img/culture-screen.jpg",
    body: [
      "The lights go down, the projector hums, and a beam of light cuts through the dark above rows of red seats. For more than a century, this moment has been one of the few rituals the whole world shares.",
      "Cinema shapes far more than what we watch. It changes how we dress, how we speak, the cities we want to visit and the stories we tell about ourselves. A single film can outlive the decade that made it.",
      "Streaming has brought movies home, but the theatre still matters. Watching with strangers, phones away, eyes on the same screen, turns a film into an event, and that shared silence is something no living room can fully copy."
    ]
  },
  {
    id: "the-beauty-of-tradition",
    category: "Culture",
    title: "The Beauty of Tradition: Preserving Craft in a Modern World",
    date: "July 2026", read: "5 min",
    author: "Priya Raman",
    image: "assets/img/culture-tradition.jpg",
    body: [
      "In a narrow workshop doorway, a sculptor shapes a clay figure with a thin wooden tool, the same way his teachers did and theirs before them. Each piece takes days; no two are ever quite the same.",
      "Traditional crafts carry knowledge that cannot be written down: how the clay should feel, when a surface is ready, where the hand should pause. When a maker stops working, that knowledge can vanish within a generation.",
      "Preserving craft is not about freezing the past. It means buying from makers, learning their stories and valuing the time a handmade object holds. Tradition survives when it remains part of everyday life."
    ]
  }
];
