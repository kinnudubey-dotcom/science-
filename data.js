const contentLibrary = {
    science: [
        {
            id: 'quantum',
            title: 'Quantum World',
            icon: '⚛️',
            content: `
                <h2>The Strange World of the Very Small</h2>
                <p>Quantum physics explores the behavior of matter and energy at the atomic and subatomic levels, revealing a world often stranger than fiction. In this microscopic realm, the rules of everyday reality do not apply.</p>
                <h3>Particles or Waves?</h3>
                <p>One of the biggest mysteries is the "Dual Nature" of matter. Electrons and photons (light particles) behave as both solid particles and rippling waves simultaneously! This was proven in the famous Double Slit Experiment.</p>
                <h3>Spooky Action at a Distance</h3>
                <p><strong>Quantum Entanglement</strong> is a phenomenon where two particles become linked. Whatever happens to one immediately affects the other, regardless of how far apart they are. Albert Einstein called this "spooky action at a distance."</p>
                <h3>Schrödinger's Cat</h3>
                <p>A famous thought experiment suggests that a tiny particle can be in two states at once. Applied to a cat in a box, the cat could act as if it is both alive and dead until you open the box to check!</p>
            `,
            quiz: [
                { q: "What is the 'Dual Nature' of matter?", options: ["Solid and Liquid", "Particle and Wave", "Gas and Plasma"], a: 1 },
                { q: "What did Einstein call Quantum Entanglement?", options: ["Magic Connection", "Spooky Action at a Distance", "The Invisible String"], a: 1 },
                { q: "In the famous experiment, is the cat alive or dead?", options: ["Alive", "Dead", "Both until observed"], a: 2 }
            ]
        },
        {
            id: 'dna',
            title: 'DNA & Biology',
            icon: '🧬',
            content: `
                <h2>The Blueprint of Life</h2>
                <p>Deoxyribonucleic acid (DNA) is a molecule that carries the genetic instructions for the development, functioning, growth, and reproduction of all known organisms.</p>
                <h3>Code of Life</h3>
                <p>Humans share <strong>99%</strong> of their DNA with other humans and about <strong>96%</strong> with chimpanzees. Astonishingly, we also share about 50% of our DNA with bananas!</p>
                <h3>Microscopic Universe</h3>
                <p>Your body is made of about 37 trillion cells. But guess what? You host more bacterial cells than human cells! You are like a walking planet for trillions of tiny creatures.</p>
                <h3>The Power of the Heart</h3>
                <p>The human heart is an incredible pump. It circulates approximately 2,000 gallons of blood every single day. If you laid out all your blood vessels, they would wrap around the Earth twice!</p>
            `,
            quiz: [
                { q: "How much DNA do humans share with bananas?", options: ["10%", "50%", "99%"], a: 1 },
                { q: "What carries genetic instructions?", options: ["RNA", "DNA", "ATP"], a: 1 },
                { q: "How many times could your blood vessels wrap around Earth?", options: ["Once", "Twice", "Ten times"], a: 1 }
            ]
        },
        {
            id: 'chemistry',
            title: 'Amazing Chemistry',
            icon: '🧪',
            content: `
                <h2>The Elements of Everything</h2>
                <p>Chemistry is the study of matter—what things are made of. Everything you touch, see, and breathe is made of chemical elements.</p>
                <h3>Fun Element Facts</h3>
                <ul>
                    <li><strong>Hydrogen</strong>: The most common element in the universe (75%). Every hydrogen atom in your body was created 13.5 billion years ago!</li>
                    <li><strong>Gold (Au)</strong>: One of the only metals that isn't silvery. Its symbol comes from the Latin 'Aurum', meaning 'shining dawn'.</li>
                    <li><strong>Oxygen</strong>: In liquid form, oxygen is magnetic and pale blue!</li>
                    <li><strong>Mercury</strong>: The only metal that is liquid at room temperature. It's very toxic!</li>
                </ul>
                <h3>Weird Water</h3>
                <p>Water is unique. Unlike most substances, it expands when it freezes. This makes ice lighter than water, which is why icebergs float.</p>
            `,
            quiz: [
                { q: "Which element is the most common in the universe?", options: ["Oxygen", "Carbon", "Hydrogen"], a: 2 },
                { q: "What happens to water when it freezes?", options: ["It shrinks", "It expands", "It explodes"], a: 1 },
                { q: "Which metal is liquid at room temperature?", options: ["Gold", "Iron", "Mercury"], a: 2 }
            ]
        },
        {
            id: 'ai',
            title: 'Artificial Intelligence',
            icon: '🤖',
            content: `
                <h2>Teaching Machines to Think</h2>
                <p>AI is the science of making computers smart. We use things called "Neural Networks" which mimic the human brain.</p>
                <h3>Machine Learning</h3>
                <p>Instead of programming rules, we show the computer millions of pictures of, say, a cat. It eventually "learns" what a cat looks like on its own!</p>
                <h3>Future of AI</h3>
                <p>AI helps doctors find diseases, drives cars self-autonomously, and even writes code (like me!). But don't worry, robots don't have feelings... yet.</p>
            `,
            quiz: [
                { q: "What mimics the human brain in AI?", options: ["Neural Networks", "Circuit Boards", "Hard Drives"], a: 0 },
                { q: "How does Machine Learning work?", options: ["Magic", "Learning from data/examples", "Strict rules"], a: 1 },
                { q: "Can robots currently feel emotions?", options: ["Yes", "No", "Only sadness"], a: 1 }
            ]
        },
        {
            id: 'relativity',
            title: 'Einstein\'s Relativity',
            icon: '🕰️',
            content: `
                <h2>Time is Relative</h2>
                <p>Albert Einstein discovered that time is not constant. It can slow down or speed up depending on how fast you are moving!</p>
                <h3>Time Dilation</h3>
                <p>The faster you move, the slower time goes for you. If you flew on a spaceship at near light speed for a year, you might return to Earth to find that 50 years have passed for everyone else. You would effectively travel into the future!</p>
                <h3>E = mc²</h3>
                <p>This famous equation means Energy equals Mass times the Speed of Light squared. It shows that a tiny amount of mass can be turned into a <em>huge</em> amount of energy (like the sun does).</p>
            `,
            quiz: [
                { q: "What happens to time as you move faster?", options: ["It speeds up", "It slows down", "It stops"], a: 1 },
                { q: "Who discovered Relativity?", options: ["Newton", "Einstein", "Galileo"], a: 1 },
                { q: "What does 'c' stand for in E=mc²?", options: ["Carbon", "Speed of Light", "Constant"], a: 1 }
            ]
        },
        {
            id: 'crispr',
            title: 'Genetic Editing',
            icon: '✂️',
            content: `
                <h2>Hacking Life</h2>
                <p>CRISPR is a new technology that lets scientists "cut and paste" DNA sequences. It's like a word processor for life itself.</p>
                <h3>Curing Diseases</h3>
                <p>Scientists hope to use CRISPR to cure genetic diseases by fixing the broken gene in a person's DNA. It works like a pair of molecular scissors.</p>
                <h3>Glowing Animals?</h3>
                <p>Scientists have already used genetic editing to make mice and fish glow in the dark by adding jellyfish genes to them!</p>
            `,
            quiz: [
                { q: "What is CRISPR compared to?", options: ["A hammer", "Molecular scissors", "A flashlight"], a: 1 },
                { q: "What can CRISPR edit?", options: ["DNA", "Muscles", "Bones"], a: 0 },
                { q: "Which animal gene makes things glow?", options: ["Lion", "Jellyfish", "Owl"], a: 1 }
            ]
        },
        {
            id: 'biolum',
            title: 'Bioluminescence',
            icon: '💡',
            content: `
                <h2>Living Light</h2>
                <p>Some creatures can create their own light! Fireflies, anglerfish, and some mushrooms glow in the dark.</p>
                <h3>How?</h3>
                <p>It's a chemical reaction. A molecule called <em>luciferin</em> reacts with oxygen to create light with almost no heat. It is the most efficient light in the world—90% efficient, compared to a lightbulb which is only 10% efficient!</p>
                <h3>Why glow?</h3>
                <p>Animals use it to attract mates (fireflies), lure prey (anglerfish), or scare away predators.</p>
            `,
            quiz: [
                { q: "What molecule creates light in animals?", options: ["Luciferin", "Melanin", "Chlorophyll"], a: 0 },
                { q: "How efficient is bioluminescence?", options: ["10%", "50%", "90%"], a: 2 },
                { q: "Why do Anglerfish glow?", options: ["To read", "To lure prey", "To sleep"], a: 1 }
            ]
        }
    ],
    astronomy: [
        {
            id: 'solar_system',
            title: 'Solar System 3D',
            icon: '🌞',
            content: `
                <h2>Our Cosmic Neighborhood</h2>
                <p>Watch the planets orbit! The inner planets move much faster than the outer giants.</p>
                
                <div class="orbit-system">
                    <div class="sun-center">☀️</div>
                    <div class="planet-orbiter mercury"></div>
                    <div class="planet-orbiter venus"></div>
                    <div class="planet-orbiter earth"></div>
                    <div class="planet-orbiter mars"></div>
                    <div class="planet-orbiter jupiter"></div>
                    <div class="planet-orbiter saturn"></div>
                </div>
                
                <h3>The Planets</h3>
                <ul>
                    <li><strong>Mercury</strong>: The fastest planet. It has no atmosphere, so it burns by day and freezes by night.</li>
                    <li><strong>Venus</strong>: The hottest planet (475°C). Its thick clouds trap heat like a blanket.</li>
                    <li><strong>Earth</strong>: The only one with liquid water on the surface. Home!</li>
                    <li><strong>Mars</strong>: The Red Planet. It has the largest volcano (Olympus Mons) and huge canyons.</li>
                    <li><strong>Jupiter</strong>: The King. A gas giant so big that 1,300 Earths could fit inside. It has a storm called the Great Red Spot.</li>
                    <li><strong>Saturn</strong>: Famous for its beautiful rings made of ice and rock chunks.</li>
                    <li><strong>Uranus</strong>: The ice giant that spins on its side!</li>
                    <li><strong>Neptune</strong>: The windy planet. Winds here blow faster than the speed of sound.</li>
                </ul>
            `,
            quiz: [
                { q: "Which planet is the hottest?", options: ["Mercury", "Venus", "Mars"], a: 1 },
                { q: "Which planet moves the fastest?", options: ["Earth", "Mercury", "Neptune"], a: 1 },
                { q: "What are Saturn's rings made of?", options: ["Dust", "Ice and Rock", "Gas"], a: 1 }
            ]
        },
        {
            id: 'dark_matter',
            title: 'Dark Matter',
            icon: '👻',
            content: `
                <h2>The Invisible Glue</h2>
                <p>Imagine looking at a car moving but seeing no engine. That's how scientists feel about the universe. We can see stars and galaxies, but they move as if there is huge amount of invisible gravity pulling them.</p>
                <h3>What is it?</h3>
                <p>We call this invisible stuff <strong>Dark Matter</strong>. It makes up about 27% of the universe. It doesn't shine, reflect, or absorb light, so we can't see it. We only know it's there because of its gravity.</p>
                <h3>Dark Energy</h3>
                <p>Even stranger is "Dark Energy", which makes up 68% of the universe. While gravity pulls things together, Dark Energy is pushing the universe apart, making it expand faster and faster every second!</p>
            `,
            quiz: [
                { q: "Can we see Dark Matter?", options: ["Yes", "No", "Only at night"], a: 1 },
                { q: "What does Dark Energy do?", options: ["Pulls things together", "Pushes the universe apart", "Nothing"], a: 1 },
                { q: "How much of the universe is Dark Matter?", options: ["5%", "27%", "90%"], a: 1 }
            ]
        },
        {
            id: 'blackhole',
            title: 'Black Holes',
            icon: '⚫',
            content: `
                <h2>The Ultimate Trap</h2>
                <p>A black hole is a region of spacetime where gravity is so strong that nothing—no particles or even electromagnetic radiation such as light—can escape from it.</p>
                <h3>How are they born?</h3>
                <p>They are formed when massive stars (much bigger than our Sun) run out of fuel and collapse under their own weight. This collapse squeezes a huge amount of mass into a tiny point called a <strong>Singularity</strong>.</p>
                <h3>Spaghettification</h3>
                <p>If you fell into a black hole, the gravity at your feet would be so much stronger than at your head that you would be stretched out like a long noodle. Scientists literally call this process "Spaghettification"!</p>
            `,
            quiz: [
                { q: "What is the center of a black hole called?", options: ["Core", "Singularity", "Void"], a: 1 },
                { q: "What happens if you fall in?", options: ["You float", "Spaghettification", "You bounce"], a: 1 },
                { q: "Can light escape a black hole?", options: ["Yes", "No", "Sometimes"], a: 1 }
            ]
        },
        {
            id: 'great_attractor',
            title: 'The Great Attractor',
            icon: '🧲',
            content: `
                <h2>The Galactic Mystery</h2>
                <p>Something is pulling us. The Great Attractor is a gravitational anomaly in intergalactic space at the center of the Laniakea Supercluster.</p>
                <h3>The Zone of Avoidance</h3>
                <p>It is pulling our Milky Way galaxy (and thousands of others) towards it at 14 million miles per hour! But we can't see what it is because it lies behind the "Zone of Avoidance"—a thick band of dust within our own galaxy that blocks our view.</p>
            `,
            quiz: [
                { q: "What is pulling our galaxy?", options: ["The Sun", "The Great Attractor", "A Black Hole"], a: 1 },
                { q: "Why can't we see it?", options: ["It's too far", "Zone of Avoidance", "It's invisible"], a: 1 },
                { q: "How fast are we moving towards it?", options: ["100 mph", "1 million mph", "14 million mph"], a: 2 }
            ]
        },
        {
            id: 'jwst',
            title: 'James Webb Telescope',
            icon: '🔭',
            content: `
                <div class="jwst-view">
                    <span style="font-size:3rem">🕸️✨🌌</span>
                </div>
                <h2>The Time Machine</h2>
                <p>The James Webb Space Telescope (JWST) is the most powerful telescope ever built. It doesn't see visible light like your eyes; it sees <strong>Infrared</strong> radiation (heat).</p>
                <h3>Seeing Through Dust</h3>
                <p>Infrared light goes right through gas and dust clouds. This lets JWST see baby stars being born inside nebulas that looked like solid walls to older telescopes like Hubble.</p>
                <h3>First Light</h3>
                <p>Because light takes time to travel, looking far away is looking back in time. JWST can see galaxies that formed just after the Big Bang, over 13 billion years ago!</p>
            `,
            quiz: [
                { q: "What kind of light does JWST see?", options: ["Visible", "Ultraviolet", "Infrared"], a: 2 },
                { q: "Why is it called a Time Machine?", options: ["It travels in time", "It sees old light", "It predicts the future"], a: 1 },
                { q: "Can it see through dust?", options: ["Yes", "No", "Only a little"], a: 0 }
            ]
        },
        {
            id: 'stellar_evo',
            title: 'Stellar Evolution',
            icon: '🌟',
            content: `
                <h2>The Life of a Star</h2>
                <p>Stars are not eternal. They are born, they live for billions of years, and they die in spectacular ways.</p>
                <div style="display: flex; gap: 10px; justify-content: center; margin: 1rem 0;">
                    <span style="font-size:2rem">☁️</span> ➔ <span style="font-size:2rem">☀️</span> ➔ <span style="font-size:2rem">🔴</span> ➔ <span style="font-size:2rem">💥</span>
                </div>
                <h3>1. Nebula (Birth)</h3>
                <p>A giant cloud of gas and dust collapses under gravity to form a hot core.</p>
                <h3>2. Main Sequence (Life)</h3>
                <p>The star turns on! It fuses hydrogen into helium. Our Sun is in this phase right now.</p>
                <h3>3. Red Giant (Old Age)</h3>
                <p>When fuel runs low, the star expands massively. In 5 billion years, our Sun will grow so big it will swallow Earth!</p>
                <h3>4. Death</h3>
                <p>Small stars fade away as White Dwarfs. Massive stars explode as <strong>Supernovas</strong>, leaving behind a Neutron Star or a Black Hole.</p>
            `,
            quiz: [
                { q: "Where are stars born?", options: ["Nebula", "Black Hole", "Planet"], a: 0 },
                { q: "What phase is our Sun in?", options: ["Red Giant", "Main Sequence", "White Dwarf"], a: 1 },
                { q: "What happens to massive stars when they die?", options: ["Fade away", "Supernova", "Freeze"], a: 1 }
            ]
        }
    ],
    earth: [
        {
            id: 'tectonics',
            title: 'Plate Tectonics',
            icon: '🌋',
            content: `
                <h2>The Moving Puzzle</h2>
                <p>The ground beneath your feet is moving! Earth's outer shell is broken into massive pieces called "Tectonic Plates". They float on the hot, gooey mantle below.</p>
                <h3>Pangea</h3>
                <p>250 million years ago, all Earth's land was one giant supercontinent called <strong>Pangea</strong>. Over time, the plates drifted apart to form the continents we know today.</p>
                <h3>Mountains & Earthquakes</h3>
                <p>When plates crash into each other, they push up rocks to form mountains. The Himalayas are still growing because India is crashing into Asia!</p>
            `,
            quiz: [
                { q: "What was the supercontinent called?", options: ["Pangea", "Gondwana", "Atlantis"], a: 0 },
                { q: "What causes earthquakes?", options: ["Wind", "Moving Plates", "Ocean Waves"], a: 1 },
                { q: "What forms when plates crash?", options: ["Canyons", "Mountains", "Lakes"], a: 1 }
            ]
        },
        {
            id: 'crystals',
            title: 'Crystals & Gems',
            icon: '💎',
            content: `
                <h2>Nature's Geometry</h2>
                <p>Crystals are solid materials where atoms are arranged in a highly organized, repeating pattern. This gives them their beautiful, sharp geometric shapes.</p>
                <h3>Giant Crystals</h3>
                <p>In the Cave of Crystals in Mexico, there are gypsum beams up to 36 feet long and weighing 55 tons! It is so hot and humid inside that humans can only visit for a few minutes.</p>
            `,
            quiz: [
                { q: "Why do crystals have sharp shapes?", options: ["They are cut", "Atom arrangement", "Magic"], a: 1 },
                { q: "Where are giant gypsum crystals found?", options: ["USA", "Mexico", "China"], a: 1 },
                { q: "Are snowflakes crystals?", options: ["Yes", "No", "Sort of"], a: 0 }
            ]
        },
        {
            id: 'weather',
            title: 'Extreme Weather',
            icon: '⚡',
            content: `
                <h2>The Power of Atmosphere</h2>
                <p>Weather is the state of the atmosphere around us. It can be beautiful or deadly.</p>
                <h3>Lightning</h3>
                <p>A single bolt of lightning is 5 times hotter than the surface of the Sun! It happens when electrical charges build up in storm clouds.</p>
                <h3>Rainbows</h3>
                <p>Rainbows are optical illusions. They happen when sunlight passes through raindrops and splits into colors.</p>
            `,
            quiz: [
                { q: "How hot is lightning?", options: ["Hotter than the Sun", "Cold", "Warm"], a: 0 },
                { q: "What creates a rainbow?", options: ["Magic", "Sunlight through rain", "Clouds"], a: 1 },
                { q: "Are rainbows full circles?", options: ["Yes", "No", "Only some"], a: 0 }
            ]
        },
        {
            id: 'climate',
            title: 'Climate Change',
            icon: '🌡️',
            content: `
                <h2>Earth's Fever</h2>
                <p>The Earth is getting warmer. Greenhouse gases like Carbon Dioxide (CO2) trap heat from the sun, acting like a blanket around the planet.</p>
                <div class="climate-slider-container">
                    <input type="range" min="1900" max="2100" value="2024" oninput="this.nextElementSibling.innerText = 'Year: ' + this.value">
                    <p>Year: 2024</p>
                </div>
                <h3>The Effects</h3>
                <p>A warmer Earth means rising sea levels and more extreme weather. Scientists are working hard to invent clean energy to stop this.</p>
            `,
            quiz: [
                { q: "What gas traps heat?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen"], a: 1 },
                { q: "What is happening to Earth's temperature?", options: ["Cooling down", "Warming up", "Staying same"], a: 1 },
                { q: "What acts like a blanket for Earth?", options: ["Clouds", "Greenhouse Gases", "Trees"], a: 1 }
            ]
        },
        {
            id: 'volcanoes',
            title: 'Super Volcanoes',
            icon: '🗻',
            content: `
                <h2>Fire from Below</h2>
                <p>Volcanoes are openings in the Earth's crust where magma, ash, and gas escape. They can create new land—Hawaii was built entirely by underwater volcanoes!</p>
                <h3>Olympus Mons</h3>
                <p>Earth has impressive volcanoes, but Mars has the king. <strong>Olympus Mons</strong> is a volcano on Mars that is 3 times the height of Mount Everest.</p>
            `,
            quiz: [
                { q: "What comes out of volcanoes?", options: ["Water", "Magma", "Ice"], a: 1 },
                { q: "Where is the largest volcano?", options: ["Earth", "Mars", "Venus"], a: 1 },
                { q: "How was Hawaii formed?", options: ["Earthquakes", "Volcanoes", "Meteor"], a: 1 }
            ]
        }
    ]
};
