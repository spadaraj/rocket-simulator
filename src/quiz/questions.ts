// The Space Quiz question bank. Every question has one right answer, three wrong ones and a
// short fact that is shown (and read aloud) after the answer, right or wrong.
//
// Levels: 1 = things a young space fan can know or guess, 2 = needs some reading, 3 = expert.
// Each topic has 8 level-1, 7 level-2 and 5 level-3 questions (the tests check this), so a
// round can be drawn at any difficulty. On Easy only the first two wrong answers are shown,
// so put the two most sensible ones first.

export type TopicId = 'rockets' | 'science' | 'moon' | 'planets' | 'explorers' | 'stars' | 'canada' | 'sim';

export interface Source {
  url: string;
  title: string;
}

export interface Question {
  topic: TopicId;
  level: 1 | 2 | 3;
  q: string;
  right: string;
  wrong: [string, string, string];
  fact: string;
  /** Simulator questions: one sentence on what to try in the Sandbox or which mission shows the idea. */
  tryIt?: string;
  /** Where the answer and the fact were checked (see sources.json and CHECKED). */
  source: Source;
}

import sources from './sources.json';

/** When the questions were last checked against their sources. Questions that name a "so far" or a count can go stale: check them again. */
export const CHECKED = '2026-11-29';

const SOURCES = sources as Record<string, Source | null>;

type Row = [q: string, right: string, wrong: [string, string, string], fact: string, tryIt?: string];

const topic = (id: TopicId, l1: Row[], l2: Row[], l3: Row[]): Question[] =>
  [l1, l2, l3].flatMap((rows, k) => rows.map(([q, right, wrong, fact, tryIt]) => ({ topic: id, level: (k + 1) as 1 | 2 | 3, q, right, wrong, fact, ...(tryIt ? { tryIt } : {}), source: SOURCES[q] as Source })));

const ROCKETS = topic(
  'rockets',
  [
    ['What do we call the moment a rocket leaves the pad?', 'Liftoff', ['Splashdown', 'Docking', 'Touchdown'], 'Liftoff is when the engines push harder than the rocket weighs, and it starts to rise.'],
    ['Which rocket carried the first astronauts to the Moon?', 'Saturn V', ['Space Shuttle', 'Falcon 9', 'Soyuz'], 'The Saturn V was about 110 metres tall: taller than a 30-storey building.'],
    ['What do a rocket’s engines throw out of their nozzles to create thrust?', 'Exhaust gas moving at several kilometres per second', ['Air scooped in from the front and squeezed', 'A jet of liquid fuel that never burns', 'Pressurised helium from the tanks'], 'A rocket pushes itself forward by throwing mass backward as fast as it can. Chemical rocket exhaust leaves the nozzle at roughly 3 to 4.5 kilometres per second, and the faster it goes, the more push every kilogram of fuel gives.'],
    ['What is the pointy top of a rocket called?', 'The nose cone', ['The launch pad', 'The tail fin', 'The engine bell'], 'A pointy nose helps the rocket slip through the air.'],
    ['Which spaceship had wings and landed on a runway like a glider?', 'The Space Shuttle', ['The Saturn V', 'The Soyuz', 'The Falcon 9'], 'The Space Shuttle flew 135 missions between 1981 and 2011.'],
    ['There is no air in space. So what does a rocket bring along to burn its fuel?', 'Its own oxygen', ['A giant fan', 'Extra wings', 'A very long hose'], 'Fire needs oxygen. Rockets carry it as a super-cold liquid called liquid oxygen.'],
    ['What special trick can a Falcon 9 booster do after launch?', 'Fly back and land standing up', ['Turn into a plane', 'Stay in space forever', 'Split into two rockets'], 'Landing the booster means it can fly again instead of being thrown away.'],
  ],
  [
    ['How many giant F-1 engines are on the bottom of a Saturn V?', '5', ['3', '9', '1'], 'Together the five F-1 engines made about 7.5 million pounds of push at liftoff. Each one was as tall as a small house.'],
    ['How many Merlin engines does a Falcon 9 first stage have?', '9', ['5', '1', '27'], 'Nine engines means the rocket can still reach orbit if one of them stops.'],
    ['What are the two tall white rockets on the sides of the Space Shuttle?', 'Solid rocket boosters', ['Escape towers', 'Fuel pods', 'Landing legs'], 'The boosters gave most of the push at liftoff, then fell away after about two minutes.'],
    ['Which is the biggest and most powerful rocket flown so far?', 'Starship', ['Saturn V', 'Space Launch System', 'Falcon Heavy'], 'Starship on its Super Heavy booster stands about 120 metres tall, or a bit more.'],
    ['What fuel do Starship’s Raptor engines burn?', 'Methane', ['Hydrogen', 'Petrol', 'Coal'], 'Methane burns cleanly, which helps an engine fly again and again.'],
    ['What was inside the Space Shuttle’s big orange tank?', 'Fuel for the main engines', ['Air for the crew', 'Drinking water', 'Parachutes'], 'The tank held super-cold liquid hydrogen and liquid oxygen. It was the only part not used again.'],
    ['What is NASA’s big rocket for the Artemis Moon missions called?', 'The Space Launch System', ['The Saturn V', 'The Atlas', 'The Electron'], 'The Space Launch System, or SLS, uses engines and boosters that come from the Space Shuttle.'],
  ],
  [
    ['About how tall was the Saturn V?', '110 metres', ['60 metres', '30 metres', '300 metres'], 'At 110 metres, the Saturn V was taller than the Statue of Liberty with its base.'],
    ['Rocket engineers say “LOX”. What does it mean?', 'Liquid oxygen', ['Launch orbit exit', 'Low orbit express', 'Light oxygen xenon'], 'Oxygen turns into a pale blue liquid at about 183 degrees below zero.'],
    ['How many engines fire when a Falcon Heavy lifts off?', '27', ['9', '18', '33'], 'A Falcon Heavy is three Falcon 9 boosters side by side: three times nine engines.'],
    ['Who flew the first liquid-fuelled rocket, in 1926?', 'Robert Goddard', ['Wernher von Braun', 'Isaac Newton', 'Neil Armstrong'], 'Goddard’s first rocket flew for about two and a half seconds and landed in a cabbage field.'],
    ['How many Raptor engines are on a Super Heavy booster?', '33', ['9', '27', '5'], 'Thirty-three engines together make more than twice the push of a Saturn V.'],
  ],
);

const SCIENCE = topic(
  'science',
  [
    ['To lift off, the push from the engines must be bigger than the rocket’s…', 'Weight', ['Height', 'Name', 'Colour'], 'Push beats weight. If the rocket is too heavy for its engines, it just sits on the pad.'],
    ['What pulls everything down toward the ground?', 'Gravity', ['Wind', 'Sunlight', 'Clouds'], 'Gravity pulls on the rocket, the fuel and the crew, all the way to space and beyond.'],
    ['Why do rockets drop their empty stages?', 'To get lighter', ['To make a splash', 'To look cool', 'To make noise'], 'An empty tank is just heavy. Dropping it lets the rest of the rocket go faster.'],
    ['At liftoff, what is most of a rocket’s weight?', 'Fuel', ['Astronauts', 'Paint', 'Windows'], 'About nine tenths of a big rocket at liftoff is fuel and oxygen.'],
    ['Is there air in space?', 'No, space is almost empty', ['Yes, lots of it', 'Only near the Moon', 'Only at night'], 'With no air there is nothing to breathe, and no air to slow a spaceship down.'],
    ['What protects a capsule from the heat when it comes home?', 'A heat shield', ['An umbrella', 'Ice cubes', 'A big fan'], 'Coming home, the air in front of a capsule gets hotter than lava. The heat shield takes it.'],
    ['What slows a capsule down just before it lands in the sea?', 'Parachutes', ['Wings', 'Anchors', 'Balloons'], 'Apollo capsules used three big parachutes to splash down at about 30 km/h.'],
    ['To stay in orbit, a spaceship has to go very fast…', 'Sideways', ['Straight up', 'Backwards', 'In zigzags'], 'Going sideways fast enough, a spaceship keeps falling around the Earth and never hits it.'],
  ],
  [
    ['About how fast must a spaceship go to stay in orbit close to Earth?', '28,000 km/h', ['2,800 km/h', '280 km/h', '1 million km/h'], 'At 28,000 km/h you would cross a whole ocean in a few minutes.'],
    ['What do engineers call the moment the air pushes hardest on a climbing rocket?', 'Max-Q', ['Staging', 'Liftoff', 'Splashdown'], 'At Max-Q the rocket is going fast but the air is still thick. A weak rocket can break here.'],
    ['About how high up does space begin?', '100 km', ['10 km', '1,000 km', '10,000 km'], 'One hundred kilometres up is called the Kármán line. Some countries, including the US, count space from 80 km. A car going straight up would get there in an hour.'],
    ['Newton said: for every action there is an equal and opposite…', 'Reaction', ['Rocket', 'Orbit', 'Gravity'], 'A rocket pushes gas down; the gas pushes the rocket up. That is action and reaction.'],
    ['What do fins at the bottom of a rocket help it do?', 'Fly straight', ['Carry more fuel', 'Cool the engines', 'Go faster'], 'Fins keep the tail behind the nose, like the feathers on an arrow.'],
    ['Why do most rockets launch toward the east?', 'The Earth’s spin gives a free push', ['The Sun rises there', 'There is less wind', 'The Moon is that way'], 'The ground in Florida is already moving east at about 1,470 km/h, so the rocket gets that for free.'],
    ['Why do astronauts float inside a space station?', 'They are falling around the Earth all the time', ['There is no gravity up there', 'Their suits are full of helium', 'The station is spinning'], 'Gravity is nearly as strong up there. The station and the crew are falling together, so they float.'],
  ],
  [
    ['Does a rocket engine need air to push against?', 'No, it works even better in empty space', ['Yes, always', 'Only at liftoff', 'Only in orbit'], 'A rocket pushes against its own exhaust, so it works where there is no air at all.'],
    ['What does “delta-v” tell you about a rocket?', 'How much it can change its speed', ['How hot its engines get', 'How tall it is', 'How loud it is'], 'Every trip in space costs delta-v. Reaching orbit takes about 9,400 metres per second of it.'],
    ['Why is hydrogen a good fuel for upper stages?', 'It gives the most push for each kilogram', ['It is the cheapest', 'It needs the smallest tanks', 'It never boils'], 'Hydrogen is very light, so it gives lots of push per kilogram. But it needs enormous tanks.'],
    ['What happens if a capsule comes home at too steep an angle?', 'It gets too hot and slows down too hard', ['It skips back out to space', 'It freezes', 'Nothing special'], 'Too steep is too hot and too hard. Too shallow, and the capsule skips off the air like a stone on a pond.'],
    ['What is a gravity turn?', 'Letting gravity slowly tip the rocket toward sideways flight', ['Spinning the rocket to stay steady', 'Flying once around the Moon', 'Turning the engines off to save fuel'], 'After a tiny nudge, gravity bends the path over, so the rocket turns without fighting the air.'],
  ],
);

const MOON = topic(
  'moon',
  [
    ['Who was the first person to walk on the Moon?', 'Neil Armstrong', ['Buzz Aldrin', 'Yuri Gagarin', 'John Glenn'], 'Neil Armstrong stepped onto the Moon on 20 July 1969. Buzz Aldrin followed about 20 minutes later.'],
    ['What are the round holes all over the Moon called?', 'Craters', ['Puddles', 'Caves', 'Nests'], 'Craters are made when space rocks crash into the Moon. With no wind or rain, they last for ages.'],
    ['Does the Moon make its own light?', 'No, it shines with light from the Sun', ['Yes, it glows by itself', 'Only when it is full', 'Only in winter'], 'Moonlight is really sunlight that has bounced off the Moon.'],
    ['What goes around the Earth about once a month?', 'The Moon', ['The Sun', 'Mars', 'Venus'], 'The Moon takes about 27 days to go once around the Earth.'],
    ['Is there air to breathe on the Moon?', 'No', ['Yes', 'Only inside craters', 'Only in the daytime'], 'With no air, astronauts on the Moon must carry their air in a backpack.'],
    ['Would you weigh more or less on the Moon?', 'Less', ['More', 'Just the same', 'Nothing at all'], 'The Moon’s gravity is weaker, so you would weigh about one sixth as much and could jump very high.'],
    ['What were the missions that landed people on the Moon called?', 'Apollo', ['Voyager', 'Hubble', 'Sputnik'], 'Six Apollo missions landed on the Moon between 1969 and 1972.'],
    ['What do we call it when the whole Moon looks round and bright?', 'A full moon', ['A new moon', 'A crescent moon', 'A half moon'], 'At full moon the Sun lights up the whole side of the Moon that faces us.'],
  ],
  [
    ['How many Apollo astronauts walked on the Moon?', '12', ['6', '2', '24'], 'Twelve astronauts walked on the Moon, two on each of the six landings.'],
    ['In what year did people first land on the Moon?', '1969', ['1959', '1979', '1999'], 'Apollo 11 landed on 20 July 1969, with about 600 million people watching on television.'],
    ['About how far away is the Moon?', '384,000 km', ['3,840 km', '38 million km', '150 million km'], 'You could line up about 30 Earths in the gap between the Earth and the Moon.'],
    ['About how long did the Apollo astronauts take to fly to the Moon?', '3 days', ['3 hours', '3 weeks', '3 months'], 'After one big push from the Saturn V’s third stage, they coasted for about three days.'],
    ['What was the Apollo 11 Moon lander called?', 'Eagle', ['Columbia', 'Snoopy', 'Falcon'], '“Houston, Tranquility Base here. The Eagle has landed.” That was Neil Armstrong’s message to Earth. Columbia was the ship that waited in orbit.'],
    ['What mostly causes the tides in the sea?', 'The Moon’s gravity', ['The wind', 'Fish swimming', 'Ships'], 'The Moon’s gravity pulls on the oceans and makes them bulge. The Sun helps a little too.'],
    ['Why do we always see the same side of the Moon?', 'It turns once each time it goes around the Earth', ['It does not spin at all', 'The other side is invisible', 'The Earth blocks the view'], 'The Moon spins exactly once per trip around the Earth, so the same face always points at us.'],
  ],
  [
    ['On which mission did a tank burst, so the crew used their Moon lander as a lifeboat?', 'Apollo 13', ['Apollo 11', 'Apollo 8', 'Apollo 17'], 'Apollo 13 never landed on the Moon, but all three astronauts got home safely.'],
    ['Which mission first carried people around the Moon, in 1968?', 'Apollo 8', ['Apollo 11', 'Apollo 1', 'Gemini 7'], 'The Apollo 8 crew were the first people to see the far side of the Moon with their own eyes.'],
    ['Which was the last Apollo mission to land on the Moon?', 'Apollo 17', ['Apollo 13', 'Apollo 20', 'Apollo 11'], 'Apollo 17 left the Moon in December 1972. It was the last time people walked there, so far.'],
    ['Which was the first spacecraft to land on the far side of the Moon?', 'Chang’e 4', ['Apollo 11', 'Luna 2', 'Surveyor 1'], 'China’s Chang’e 4 landed on the far side in 2019 and let out a little rover called Yutu-2.'],
    ['How strong is the Moon’s gravity, next to the Earth’s?', 'About one sixth', ['About half', 'About one hundredth', 'The same'], 'One sixth the gravity means a lander needs much less fuel to take off from the Moon than from Earth.'],
  ],
);

const PLANETS = topic(
  'planets',
  [
    ['Which planet is called the Red Planet?', 'Mars', ['Venus', 'Jupiter', 'Neptune'], 'Mars looks red because its dust is full of rust.'],
    ['Which is the biggest planet?', 'Jupiter', ['Saturn', 'Earth', 'Mars'], 'Jupiter is so big that more than 1,000 Earths would fit inside it.'],
    ['Which planet is famous for its big, bright rings?', 'Saturn', ['Mars', 'Venus', 'Mercury'], 'Saturn’s rings are made of billions of pieces of ice and rock.'],
    ['Which planet is closest to the Sun?', 'Mercury', ['Venus', 'Earth', 'Mars'], 'Mercury zooms around the Sun in just 88 days.'],
    ['How many planets are in our solar system?', '8', ['9', '7', '12'], 'Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune.'],
    ['Which planet has oceans of liquid water on top?', 'Earth', ['Mars', 'Mercury', 'Venus'], 'Water covers about seven tenths of the Earth, which is why it looks blue from space.'],
    ['What is in the middle of our solar system?', 'The Sun', ['The Earth', 'The Moon', 'Jupiter'], 'All the planets go around the Sun, held by its gravity.'],
    ['Which is the eighth and last planet from the Sun?', 'Neptune', ['Saturn', 'Jupiter', 'Mars'], 'Neptune is so far out that one trip around the Sun takes about 165 years.'],
  ],
  [
    ['Which is the hottest planet?', 'Venus', ['Mercury', 'Mars', 'Jupiter'], 'Venus is wrapped in thick air that traps heat. It is about 465 degrees Celsius (around 900 Fahrenheit): hot enough to melt lead.'],
    ['What is Jupiter’s Great Red Spot?', 'A giant storm', ['A volcano', 'A lake', 'A crater'], 'The storm is wider than the whole Earth and has been blowing for more than 150 years.'],
    ['Which planet spins lying on its side?', 'Uranus', ['Saturn', 'Earth', 'Mars'], 'Uranus is tipped right over, so it rolls around the Sun like a ball.'],
    ['Olympus Mons is a giant volcano. Which planet is it on?', 'Mars', ['Earth', 'Venus', 'Mercury'], 'Olympus Mons is more than twice as tall as Mount Everest.'],
    ['What kind of world is Pluto?', 'A dwarf planet', ['A moon', 'A comet', 'A star'], 'Pluto was called a planet until 2006. It is smaller than our Moon.'],
    ['Where is the asteroid belt?', 'Between Mars and Jupiter', ['Between Earth and Mars', 'Past Neptune', 'Between the Sun and Mercury'], 'The belt holds millions of space rocks, but they are so spread out that probes fly straight through.'],
    ['What are Jupiter and Saturn mostly made of?', 'Gas', ['Rock', 'Iron', 'Ice'], 'They are giant balls of hydrogen and helium, with no solid ground to land on.'],
  ],
  [
    ['Which is the biggest moon in the solar system?', 'Ganymede', ['Titan', 'Our Moon', 'Europa'], 'Ganymede goes around Jupiter and is even bigger than the planet Mercury.'],
    ['On which planet is one day longer than one year?', 'Venus', ['Mars', 'Jupiter', 'Neptune'], 'Venus turns so slowly that it goes all the way around the Sun before it finishes one spin.'],
    ['Which moon of Saturn has thick air, and lakes of liquid methane?', 'Titan', ['Enceladus', 'Europa', 'Phobos'], 'Titan is the only moon with a thick atmosphere. A probe called Huygens landed there in 2005.'],
    ['What are the two little moons of Mars called?', 'Phobos and Deimos', ['Io and Europa', 'Titan and Rhea', 'Charon and Nix'], 'Phobos and Deimos are lumpy, like potatoes, and may be captured asteroids.'],
    ['Which world in the asteroid belt is a dwarf planet?', 'Ceres', ['Vesta', 'Pluto', 'Phobos'], 'Ceres is the biggest thing in the belt. The Dawn probe used an ion engine to visit Vesta and then Ceres.'],
  ],
);

const EXPLORERS = topic(
  'explorers',
  [
    ['What do astronauts wear to go outside in space?', 'A spacesuit', ['A raincoat', 'A swimsuit', 'Pyjamas'], 'A spacesuit is like a tiny spaceship: it holds air, keeps you warm or cool, and stops space dust.'],
    ['What do we call a person who travels into space?', 'An astronaut', ['A lifeguard', 'A farmer', 'A dentist'], 'The word astronaut means “star sailor”.'],
    ['On a space station, what happens to your spoon if you let go of it?', 'It floats', ['It falls down', 'It flies up', 'It vanishes'], 'Everything floats, so astronauts stick things down with tape and Velcro.'],
    ['What is the big space lab going around the Earth where astronauts live?', 'The International Space Station', ['The Moon Base', 'The Space Hotel', 'The Star Castle'], 'Astronauts from many countries have lived on the International Space Station since November 2000.'],
    ['What kind of animal was the first to orbit the Earth?', 'A dog', ['A cat', 'A horse', 'A goldfish'], 'A dog called Laika flew on Sputnik 2 in 1957.'],
    ['How do astronauts sleep on the space station?', 'In sleeping bags tied to the wall', ['In bunk beds', 'In hammocks', 'They never sleep'], 'With no up or down, you can sleep on the wall or the ceiling. You just must not float away.'],
    ['Which planet do the rovers Curiosity and Perseverance drive around on?', 'Mars', ['Venus', 'Jupiter', 'Mercury'], 'Both rovers are the size of a car and were lowered to the ground by a rocket-powered sky crane.'],
    ['What does a telescope help us do?', 'See things that are far away', ['Hear sounds from space', 'Breathe in space', 'Fly faster'], 'A telescope gathers much more light than your eye can, so faint things become clear.'],
  ],
  [
    ['Who was the first person to fly in space?', 'Yuri Gagarin', ['Neil Armstrong', 'Alan Shepard', 'John Glenn'], 'Yuri Gagarin went once around the Earth on 12 April 1961. The flight took 108 minutes.'],
    ['Who was the first woman to fly in space?', 'Valentina Tereshkova', ['Sally Ride', 'Mae Jemison', 'Amelia Earhart'], 'Valentina Tereshkova flew alone for almost three days in 1963.'],
    ['Who was the first American to orbit the Earth?', 'John Glenn', ['Neil Armstrong', 'Buzz Aldrin', 'Jim Lovell'], 'John Glenn circled the Earth three times in 1962. The New Glenn rocket is named after him.'],
    ['What was the first satellite ever launched, in 1957?', 'Sputnik 1', ['Apollo 1', 'Hubble', 'Voyager 1'], 'Sputnik 1 was a shiny metal ball the size of a beach ball that went “beep, beep, beep”.'],
    ['How long does the space station take to go once around the Earth?', '90 minutes', ['9 minutes', '9 hours', '1 day'], 'That means the crew see about 16 sunrises and sunsets every day.'],
    ['Which famous space telescope did the Space Shuttle launch in 1990?', 'Hubble', ['Galileo', 'Sputnik', 'Apollo'], 'Astronauts fixed and upgraded Hubble five times on later Shuttle flights.'],
    ['“That’s one small step for man, one giant leap for…”', 'Mankind', ['America', 'The Moon', 'Science'], 'Neil Armstrong said this as he stepped onto the Moon.'],
  ],
  [
    ['Which spacecraft is the farthest from Earth?', 'Voyager 1', ['Hubble', 'Apollo 11', 'Curiosity'], 'Voyager 1 left Earth in 1977 and is now more than 25 billion kilometres away: so far that its radio signals take about a day to reach us.'],
    ['Who made the first spacewalk, in 1965?', 'Alexei Leonov', ['Ed White', 'Yuri Gagarin', 'Buzz Aldrin'], 'Leonov’s suit puffed up so much that he had to let some air out to squeeze back inside.'],
    ['What is the little helicopter that flew on Mars called?', 'Ingenuity', ['Curiosity', 'Sojourner', 'Dragonfly'], 'Ingenuity was built to try five flights. It made 72.'],
    ['Which space telescope has a huge gold mirror and sees heat instead of light?', 'James Webb', ['Hubble', 'Kepler', 'Spitzer'], 'The James Webb Space Telescope sits 1.5 million kilometres from Earth, behind a sunshield the size of a tennis court.'],
    ['Which probe flew past Pluto in 2015?', 'New Horizons', ['Voyager 2', 'Cassini', 'Juno'], 'New Horizons took more than nine years to get there, and found a giant heart shape on Pluto.'],
  ],
);

const STARS = topic(
  'stars',
  [
    ['What is the Sun?', 'A star', ['A planet', 'A moon', 'A comet'], 'The Sun is a star, like the ones at night. It only looks big because it is so close.'],
    ['Which star is closest to the Earth?', 'The Sun', ['The North Star', 'Sirius', 'The Evening Star'], 'The next nearest star is so far away that its light takes more than four years to get here.'],
    ['What is our galaxy called?', 'The Milky Way', ['Andromeda', 'Orion', 'The Big Dipper'], 'The Milky Way is a giant swirl with hundreds of billions of stars in it.'],
    ['What do we call a picture made by joining up stars, like Orion the Hunter?', 'A constellation', ['A galaxy', 'An orbit', 'A comet'], 'There are 88 official constellations. People have told stories about them for thousands of years.'],
    ['What is a “shooting star” really?', 'A bit of space rock burning up in the air', ['A star falling down', 'A far-away rocket', 'A firefly'], 'Most shooting stars are no bigger than a grain of sand. Their real name is meteors.'],
    ['Why can’t we see the stars in the daytime?', 'The Sun is too bright', ['They switch off', 'They hide behind the Moon', 'They only come out when it is cold'], 'The stars are still there all day. The bright blue sky just hides them.'],
    ['What has a bright head and a long glowing tail?', 'A comet', ['A planet', 'A black hole', 'A satellite'], 'A comet is a ball of ice and dust. Near the Sun it warms up and grows a tail.'],
    ['Is the Sun bigger or smaller than the Earth?', 'Much, much bigger', ['A bit smaller', 'The same size', 'Much smaller'], 'More than a million Earths could fit inside the Sun.'],
  ],
  [
    ['What is a light-year?', 'How far light travels in one year', ['A very sunny year', 'How long a star lives', 'The time the Earth takes to go around the Sun'], 'Light is the fastest thing there is. In a year it goes about 9.5 million million kilometres.'],
    ['How long does sunlight take to reach the Earth?', '8 minutes', ['8 seconds', '8 hours', '8 days'], 'When you look at the Sun’s light, you are seeing it as it was eight minutes ago.'],
    ['What colour are the very hottest stars?', 'Blue', ['Red', 'Yellow', 'Orange'], 'Red stars are the coolest and blue stars are the hottest, the opposite of taps.'],
    ['What is a black hole?', 'A place where gravity is so strong that even light can’t get out', ['A hole dug in a planet', 'An empty patch of sky', 'A moon with no light on it'], 'Black holes form when very big stars collapse at the end of their lives.'],
    ['What is the Sun mostly made of?', 'Hydrogen', ['Rock', 'Lava', 'Oxygen'], 'The Sun is about three quarters hydrogen. Most of the rest is helium.'],
    ['What do we call the huge explosion at the end of a giant star’s life?', 'A supernova', ['A big bang', 'An eclipse', 'A meteor'], 'For a few weeks, one supernova can outshine all the other stars in its galaxy put together.'],
    ['What happens in an eclipse of the Sun?', 'The Moon moves in front of the Sun', ['The Earth moves in front of the Moon', 'The Sun switches off', 'A cloud covers the Sun'], 'The Moon is 400 times smaller than the Sun but 400 times closer, so it can just cover it.'],
  ],
  [
    ['Apart from the Sun, which star is nearest to us?', 'Proxima Centauri', ['Sirius', 'The North Star', 'Betelgeuse'], 'Proxima Centauri is 4.2 light-years away. At the speed of Voyager 1, a probe would take about 75,000 years to get there.'],
    ['Which large spiral galaxy is the nearest to our own?', 'Andromeda', ['The Whirlpool', 'The Sombrero', 'The Pinwheel'], 'Andromeda is about 2.5 million light-years away. On a very dark night you can see it without a telescope.'],
    ['About how old is the universe?', '13.8 billion years', ['4.6 billion years', '65 million years', '1 trillion years'], 'The Sun and the Earth are much younger: about 4.6 billion years old.'],
    ['What makes the Sun shine?', 'Squeezing hydrogen together to make helium', ['Burning coal', 'Lightning', 'Light bouncing off other stars'], 'This is called nuclear fusion. Every second the Sun turns four million tonnes of itself into light.'],
    ['Which star looks brightest in the night sky?', 'Sirius', ['The North Star', 'Betelgeuse', 'Vega'], 'Many people guess the North Star, but it is only about the 50th brightest. Sirius is called the Dog Star.'],
  ],
);

// Canada in Space: drafted from Canadian Space Agency and government pages, then checked again by a separate reader.
const CANADA = topic(
  'canada',
  [
    ["In November 1981 the Canadian-built robotic arm called Canadarm was used in space for the very first time. Which space shuttle carried it on that flight (STS-2)?", "Columbia", ["Challenger", "Discovery", "Atlantis"], "Canadarm was first deployed on 13 November 1981 aboard Columbia on STS-2. It went on to fly on shuttle missions for about 30 years."],
    ["In October 1984 Marc Garneau became the first Canadian to fly in space, as a payload specialist on mission STS-41-G. Which space shuttle did he ride?", "Challenger", ["Columbia", "Discovery", "Atlantis"], "Garneau flew on Challenger from 5 to 13 October 1984. He flew twice more, on STS-77 in 1996 and STS-97 in 2000, and later served as president of the Canadian Space Agency (2001 to 2005)."],
    ["Canada's Alouette-1 satellite, launched in 1962 to study the ionosphere from above, was designed to last one year. About how long did the mission actually run?", "About 10 years", ["About 3 years", "About 25 years", "About 6 months"], "Alouette-1 beat its one-year design life by a decade and returned over a million images of the ionosphere. Canada was the third nation to design and build its own satellite, after the Soviet Union and the United States."],
    ["On 9 November 1972 Canada launched Anik A1. What kind of satellite was it?", "A communications satellite for TV and phone signals across Canada", ["A radar Earth-observation satellite", "A space telescope", "A navigation satellite"], "Anik A1 was the first domestic communications satellite in geostationary orbit. Telesat Canada operated the Anik series, which relayed telephone calls, data and television signals, including to the North."],
    ["The Canadian Space Agency was established in March 1989. Where is its headquarters, the John H. Chapman Space Centre?", "Longueuil, Quebec", ["Ottawa, Ontario", "Toronto, Ontario", "Winnipeg, Manitoba"], "The headquarters is named for John H. Chapman, the scientist who led the team that designed and built Alouette-1. It sits in the Saint-Hubert area of Longueuil, on Montreal's South Shore."],
    ["Canadian astronaut Jeremy Hansen flew around the Moon on Artemis II in April 2026. What was the name of the Orion spacecraft he rode in?", "Integrity", ["Freedom", "Endurance", "Odyssey"], "Hansen was the first Canadian, and the first non-American, to take part in a lunar mission. The crew also included NASA's Reid Wiseman, Victor Glover and Christina Koch."],
    ["In 1999 Julie Payette became the first Canadian to board the International Space Station, on mission STS-96. Which space shuttle carried her?", "Discovery", ["Endeavour", "Atlantis", "Columbia"], "On STS-96 the crew made the first manual docking of a shuttle to the ISS. Payette flew again in 2009 on Endeavour (STS-127), where she operated all three of the station's robotic arms."],
    ["Canada's polymer $5 bank note, issued in November 2013, shows Canadian space technology on its back. Which pair of robots is pictured?", "Canadarm2 and Dextre", ["Canadarm and the Alouette-1 satellite", "Canadarm3 and the Gateway outpost", "RADARSAT-2 and the Anik A1 satellite"], "The note went into circulation on 7 November 2013. Former ISS commander Chris Hadfield joined the Governor of the Bank of Canada at the launch event, held at the Canadian Space Agency in Saint-Hubert, Quebec."],
  ],
  [
    ["Alouette-1 was designed and built in Canada by scientists at which organization, led by John Chapman?", "The Defence Research Telecommunications Establishment (DRTE)", ["NASA's Goddard Space Flight Center", "Avro Canada", "Telesat Canada"], "DRTE scientists built Alouette-1 and a US Thor-Agena rocket launched it from California on 29 September 1962. The Canadian Space Agency's headquarters is now named after Chapman."],
    ["In 2001 Chris Hadfield made two spacewalks and became the first Canadian to go outside a spacecraft in orbit. On which shuttle mission did this happen?", "STS-100", ["STS-74", "STS-96", "STS-97"], "Hadfield's three flights were STS-74 in 1995, STS-100 in 2001 and the 2012-2013 Expedition 34/35 stay on the ISS. In March 2013 he became the first Canadian to command the ISS."],
    ["Roberta Bondar flew on Discovery in January 1992 as Canada's second astronaut in space. Which kind of mission was STS-42?", "The first International Microgravity Laboratory (IML-1) science flight", ["A Hubble Space Telescope servicing mission", "A shuttle docking with the Mir space station", "A mission to launch a communications satellite"], "STS-42 launched on 22 January 1992 and landed on 30 January after just over 8 days. Canadian life-science experiments on the flight studied how weightlessness affects the human body."],
    ["Dextre, Canada's two-armed robot, was installed on the International Space Station in 2008. How many joints does each of its arms have?", "Seven", ["Six", "Five", "Nine"], "Dextre rides on Canadarm2 and handles delicate jobs like swapping batteries and electrical parts. It was carried up on Space Shuttle Endeavour."],
    ["Canada supplied two items for the James Webb Space Telescope: the NIRISS instrument and a sensor that helps Webb find targets and hold its pointing steady. What is that sensor called?", "The Fine Guidance Sensor (FGS)", ["The Near-Infrared Camera (NIRCam)", "The Mid-Infrared Instrument (MIRI)", "The Star Tracker Array"], "The CSA calls the FGS the most sophisticated guidance sensor of any telescope ever built. In return for the hardware, Canadian astronomers get a guaranteed share of Webb's observing time."],
    ["In March 2026 the federal government announced $200 million to lease a dedicated launch pad at a multi-user spaceport. Near which Nova Scotia community is it?", "Canso", ["Sydney", "Yarmouth", "Truro"], "The 10-year lease is for a pad at Spaceport Nova Scotia in Guysborough County, run by Maritime Launch Services. It would let satellites launch to orbit from Canadian soil over the ocean."],
    ["Black Brant sounding rockets, flown by NASA for science for decades, were developed in Canada and produced commercially from 1960 by Bristol Aerospace. In which city was Bristol based?", "Winnipeg, Manitoba", ["Montreal, Quebec", "Toronto, Ontario", "Calgary, Alberta"], "The rocket technology came from the Canadian Armament Research and Development Establishment (CARDE) before being transferred to Bristol in 1960. These single-stage solid-fuel rockets carry instruments to high altitude and send readings back by radio."],
  ],
  [
    ["Canada provided the OSIRIS-REx Laser Altimeter (OLA) to map asteroid Bennu. In exchange, the Canadian Space Agency receives what share of the returned asteroid sample, which landed on Earth in September 2023?", "4%", ["1%", "10%", "25%"], "OLA fired laser pulses and timed their return to build a 3D map of Bennu from about 20 million measurements. Scientists used that map to choose the sample site, called Nightingale."],
    ["During Artemis II's flyby in April 2026, about how close did Orion pass to the Moon's surface, according to the Canadian Space Agency?", "About 6,500 km", ["About 110 km", "About 1,800 km", "About 25,000 km"], "The CSA gives the closest approach as 6,544 km from the lunar surface (NASA rounds it to 4,067 miles, about 6,545 km). The crew flew for 9 days, 1 hour and 32 minutes and travelled over 1 million kilometres."],
    ["Canadarm retired when the Space Shuttle program ended in July 2011. Which mission was its 90th and final flight?", "STS-135 (Atlantis)", ["STS-134 (Endeavour)", "STS-133 (Discovery)", "STS-125 (Atlantis, Hubble servicing)"], "The Canadian-built arm first flew in November 1981 and supported shuttle missions for roughly 30 years. STS-135 was the last flight of the whole Space Shuttle Program."],
    ["The Canadian Space Agency says its planned lunar utility rover must survive the Moon's long night, which is roughly how long?", "About two weeks", ["About 12 hours", "About three days", "About six months"], "On the Moon, night lasts about two Earth weeks and temperatures can fall to around -200 C. The rover is planned to last at least 10 years and be driven from a Canadian operations centre. As of mid-2025 it was still in early development."],
    ["Canadarm2 on the ISS is about 17 metres long. Canadarm3 was planned as Canada's robotic arm for the Gateway lunar outpost. According to the Canadian Space Agency, how long is its large arm?", "8.5 metres", ["17 metres", "3 metres", "25 metres"], "Canadarm3 pairs an 8.5 m large arm with a smaller, more dexterous arm and a tool caddy, and is designed to do some tasks autonomously. The CSA lists it as in development, with delivery no earlier than 2029, and has said it intends to repurpose the investment for the next phase of lunar exploration, so check for updates."],
  ],
);
// Flight School: real rocket science that the simulator lets Roscoe try. Each question has a Try it line naming a real mission or dial.
const FLIGHT_SCHOOL = topic(
  'sim',
  [
    ["A rocket on the launch pad weighs 500 tonnes. How hard must its engines push to lift it off the ground?", "More than the rocket's whole weight", ["Exactly as much as its weight", "Half its weight, because the air helps hold it up", "Any push at all, as long as the engines point down"], "NASA Glenn says rockets must develop thrust greater than their weight to lift off. If push equals weight, the rocket just sits there.", "Fly the Mission 'Too Heavy!', read the 'Push vs weight' meter on the result card, then raise 'How many engines' in Build until the push beats the weight."],
    ["Real rockets drop their empty first stage partway up. How does that help the stages above it?", "They no longer carry the empty tanks and spent engines, so they speed up more easily", ["The falling stage drags them along faster", "It cools the engines above so they burn longer", "It makes the rocket tilt over toward orbit"], "NASA Glenn explains that upper stages do not have to carry the expired engines and empty propellant tanks of the first stage, so they can reach higher speeds and altitudes.", "Fly the Mission 'First Orbit' with its one stage, then press 'Add a stage' in Build and watch the empty bottom stage drop away on the 'Stages' strip."],
    ["A rocket can fly straight up past 100 km, about where space begins, and still fall back to Earth. What is it missing to stay in orbit?", "Sideways speed, about 28,000 km/h", ["More height, since orbits only start above 1,000 km", "Escape from gravity, since there is no gravity in orbit", "A spin to keep it steady"], "NASA Glenn says orbital flight is a combination of altitude and horizontal velocity. At 100 miles up the orbit speed is 17,478 mph (about 28,000 km/h), and SpaceShipOne reached space without the sideways speed to orbit.", "Fly the Mission 'First Orbit' as it starts: the one-stage rocket runs out of fuel, and the 'Speed' meter on the result card shows how far short of orbit speed it fell."],
    ["Soon after liftoff, many rockets turn their engines down for a while, even though they are in a hurry. Why is this the riskiest moment for the rocket's body?", "It is going fast while the air is still thick, so the air pushes on it hardest (max Q)", ["The engines are at their hottest and could melt", "It is passing the point where gravity is strongest", "It is crossing the Earth's magnetic field"], "NASA says the Space Shuttle's main engines could be throttled between 65 and 109 percent, and its solid boosters were shaped to burn more slowly around max Q (maximum dynamic pressure) to reduce stress on the vehicle.", "Fly the Mission 'Don’t Break It', watch the 'Air push' dial, and try turning on 'Ease off in thick air' in Build."],
    ["A tall, skinny rocket with no fins can tumble. How do fins at the bottom keep it pointing the right way?", "They make the air push the tail around behind the nose, like the feathers on an arrow, so wobbles straighten out", ["They lift the rocket up like small wings", "They make the top of the rocket heavier", "They cool the engines so the rocket flies straight"], "NASA Glenn says a stable rocket has its center of pressure below its center of gravity, and larger fins are one way to get there. Large modern rockets usually steer by swiveling their engines instead.", "In the Mission 'Don’t Break It', open Build and try the 'Fins' dial: bigger fins keep the rocket pointing straight, like feathers on an arrow."],
    ["On Apollo 13, an oxygen tank exploded on the way to the Moon, and the Command Module lost its air and power. What did the three astronauts use as a lifeboat?", "The Lunar Module, the spacecraft meant for landing on the Moon", ["The Command Module they launched in", "A second capsule launched from Earth to rescue them", "A spacewalk to a waiting spacecraft"], "NASA says that after oxygen tank No. 2 blew up, Houston used the Lunar Module as a lifeboat and the crew got back on a free-return course. They shed the service module four hours before landing and splashed down in the Pacific on April 17, 1970.", "Fly the Mission 'Get Them Home' as it starts to see what happens without a lander, then add the Apollo lander in the 'On top' lander row and fly again."],
    ["Venus is hotter than Mercury's day side. Soviet Venera landers could not survive its surface for long. What is the longest any of them lasted?", "About two hours", ["About two days", "About 20 seconds", "About a week"], "NASA says Venus's surface is about 467 °C with air pressure 93 times Earth's at sea level. Ten Venera probes reached the surface; the longest survivor lasted two hours and the shortest 23 minutes.", "Fly the Mission 'Hot Hot Hot' and read the 'Working time' meter on the result card to see how long the rover lasts, then pick a Venus lander in the Lander row."],
    ["Falcon 9 has nine engines on its first stage. Besides more push, what safety job do nine engines do?", "If one engine shuts down, the other engines can often still finish the mission", ["Each engine takes a turn so none wears out", "Nine engines let it land without any fuel", "Extra engines stop the rocket from tumbling in thick air"], "SpaceX's Falcon User's Guide says the vehicle monitors each engine and can command shutdown of an off-nominal one, provided the remaining engines can still meet the mission's minimum success criteria.", "Fly the Mission 'Houston, We Have a Problem', where an engine stops 10 seconds after liftoff, and raise 'How many engines' in Build until the rocket still reaches orbit."],
  ],
  [
    ["Early Moon trips, and Artemis II in 2026, flew a 'free-return' path around the Moon. Why is it safer for the crew than going into orbit around the Moon?", "After the first push toward the Moon, gravity alone swings the ship around the Moon and back to Earth, even if the engines fail", ["The ship never gets near enough to the Moon to need a heat shield", "It uses one huge burn at the Moon to turn around, which is simpler", "The Moon's gravity speeds the ship up so it gets home sooner"], "NASA says Artemis II follows a free-return trajectory, using the gravity of the Earth and Moon to guide the crew home. NASA calls the Artemis II version a 'hybrid' free return.", "Fly the Mission 'Around the Moon' after setting 'Where to?' to Around the Moon, and watch the path loop around the Moon and come home."],
    ["Liquid hydrogen needs huge, super-cold tanks, yet it fuels engines like Saturn's RL10 and J-2. What makes it worth the trouble?", "It gives much more push for each kilogram of fuel (higher specific impulse)", ["It is denser than kerosene, so the tanks stay small", "It is the only fuel that burns in the vacuum of space", "It is cheaper and safer to store than kerosene"], "NASA's history of Saturn says liquid hydrogen appealed to designers for its high specific impulse: compared with a kerosene (RP-1) engine of similar size, it could raise specific impulse by 40 percent. RL10 and J-2 were the first big hydrogen rocket engines.", "In the Mission 'Space Q’s Own Rocket' (which unlocks the 'Engine' dial), set the top stage's 'Engine' to 'RL10B-2' (hydrogen) and then to 'Merlin 1D' (kerosene) and compare the 'Power' bar."],
    ["On Artemis I, Orion dipped into the top of the atmosphere, bounced back out for a while, then came down again to splash down. What did this 'skip' entry give mission planners?", "It lets Orion fly much farther before landing and aim for a precise splashdown spot", ["It cooled the capsule by leaving the atmosphere for good", "It let the capsule fire engines to slow down", "It let the heat shield be dropped early to save weight"], "NASA says a skip entry can reach up to 5,524 miles beyond the entry point, versus about 1,500 nautical miles for Apollo's direct entry, and it splits heating and squeeze into two gentler events. Artemis II did not skip: after Artemis I heat-shield char loss it flew a different entry profile.", "In the Mission 'Coming Home', use the 'Coming home' dial in Build: a gentle angle is cooler but can bounce the capsule back into space, a steep one gets hotter."],
    ["Mars has air, but it is thin. When a heavy rover like Curiosity lands, what finishes the job after the parachute?", "Rocket engines slow it down, then a sky crane lowers the rover on a cable", ["A much bigger parachute opens just above the ground", "Airbags alone cushion the heavy rover", "The rover's own wheels brake it on the way down"], "NASA says Mars's air is thick enough to need a heat shield but not thick enough to rely on parachutes alone. Curiosity's retrorockets slowed it to about 2 mph, then the Sky Crane lowered the rover on a strong cable.", "Fly the Mission 'Rover Drop' with its parachute-only rover, then pick 'Rover with sky crane' in the Lander row and fly again."],
    ["After its big braking burn at Mars, Mars Reconnaissance Orbiter was in a long, stretched-out orbit. To save fuel, how did it shrink that into a nearly round orbit?", "It dipped through Mars's thin upper air again and again, slowly shrinking the orbit (aerobraking)", ["It fired its main engine for a second huge burn", "It opened a parachute in orbit", "It slowed down by passing between Mars's two moons"], "NASA says aerobraking uses atmospheric friction in Mars's thin upper air to reshape the very elongated first orbit into a rounder one, and it was planned to take about six months after arrival.", "Fly the Mission 'Mars Orbiter' and see how much braking push a probe needs to stay at Mars, the push that aerobraking helps real orbiters save."],
    ["A satellite in geostationary orbit, 35,786 km up, stays over one spot on Earth. About how fast does it move through space?", "About 3 km/s, much slower than a satellite in low orbit", ["About 7.8 km/s, the same as in low orbit", "About 11 km/s, because it is farther out", "About 0.1 km/s, nearly stopped in the sky"], "ESA says low-orbit satellites travel at about 7.8 km/s and circle Earth in about 90 minutes, while satellites at 35,786 km travel at about 3 km/s (3.07 km/s precisely), matching Earth's spin so they stay above one spot.", "Fly the Mission 'Weather Watcher' and notice how high the satellite must climb (36,000 km) to circle Earth just once a day, matching the ground's spin."],
    ["Dawn's ion engine pushes with about the force of a sheet of paper resting on your hand. At full thrust, about how long would it take to speed up from 0 to 60 mph?", "About four days", ["About four hours", "About four seconds", "About four weeks"], "NASA says each Dawn ion engine at maximum thrust makes 91 millinewtons, like a sheet of notebook paper in your hand, and it would take four days to go from 0 to 60 mph. It still got Dawn to Vesta and Ceres because it pushes gently for months and years on very little fuel.", "Fly the Mission 'Two Stops' as it starts, then pick the 'Ion probe' in the Cargo row and fly again to see how little fuel it needs."],
  ],
  [
    ["A satellite in low orbit moves at about 7.8 km/s, yet a rocket needs about 9 to 10 km/s of speed change (delta-v) to get it there. Where does the extra go?", "Gravity pulling back as it climbs, plus air drag and steering, use up some of the push", ["Fuel leaks away in the cold of space", "The Earth's spin slows every launch", "The rocket must also escape the Moon's gravity"], "ESA gives low-orbit speed as about 7.8 km/s. A NASA Glenn launch study budgets 9 km/s to orbit including drag, gravity and trajectory losses, and a NASA paper says realistically about 10 km/s. The simulator's budget is 9.4 km/s.", "On the Build screen, add fuel with 'Fuel tank' until the 'Power' bar reaches its 'Space' mark, which sits at about 9.4 km/s, not 7.8."],
    ["A communications satellite is released into a stretched, egg-shaped transfer orbit whose farthest point is 35,786 km up. Why must it fire its own engine at that farthest point?", "To speed up sideways so the egg-shaped orbit becomes a circle", ["To climb even higher, because 35,786 km is too low to be useful", "To switch off its spin", "To slow down so it does not escape into deep space"], "ESA explains that satellites are launched into a geostationary transfer orbit, and at its apogee (35,786 km up) the satellite fires its engine to circularise the orbit over the equator.", "Fly the Mission 'Weather Watcher' with 'Where to?' set to High orbit, and watch 'Push #1' stretch the orbit into an egg and 'Push #2 at the top' make it round."],
    ["An engine's exhaust leaves at 3 km/s, and the full rocket weighs 10 times as much as the empty rocket. Using speed gained = exhaust speed x the natural log of the mass ratio (ln 10 is about 2.3), about how much speed does the burn add?", "About 7 km/s", ["About 30 km/s", "About 13 km/s", "About 3 km/s"], "NASA Glenn says the change in velocity during a burn depends on the natural log of the mass ratio (full mass divided by empty mass), so more fuel helps, but with diminishing returns. 3 x 2.3 is about 7 km/s.", "On the Build screen, step 'Fuel tank' up several times and watch the 'Power' bar: each step adds less than the one before."],
    ["Earth circles the Sun at about 29 km/s, so a spacecraft leaving Earth starts with that much sideways speed around the Sun. To fall close to the Sun, as Parker Solar Probe did, what must it do with that speed?", "Get rid of a lot of it (Parker used seven Venus flybys)", ["Keep it all and aim straight at the Sun", "Speed up well past 29 km/s to beat the Sun's gravity", "Stop its engines and wait for the Sun's gravity to pull it in"], "NASA says Parker launched slower than Earth's orbital speed (about 29 km/s), and its seven Venus flybys drained orbital energy, shrinking its orbit step by step to bring it closer to the Sun.", "Fly the Mission 'Closest to the Sun' and add the 'Braking stage' in Build to see how hard it is to slow a probe falling toward the Sun."],
    ["A trip to Mars takes about 8 months, and Mars keeps moving the whole time. Why can spacecraft only leave Earth for Mars during certain months (a launch window)?", "Earth and Mars must be lined up so Mars will be at the arrival spot when the spacecraft gets there", ["Rockets can only fly in the warm months", "Mars is too dim to aim at for most of the year", "The Moon blocks the way except for a few weeks"], "A JPL lesson says the Earth-to-Mars transfer orbit takes about 517 days to complete, but the trip covers half of it, about 259 days, and the spacecraft and Mars must arrive at the same place at the same time, so launch must fall in a window.", "In the Mission 'Hello Venus', change 'Launch day' in Build until it says 'Best day' and watch the trip take the smallest push (same idea for Mars)."],
  ],
);
export const QUESTIONS: Question[] = [...ROCKETS, ...SCIENCE, ...MOON, ...PLANETS, ...EXPLORERS, ...STARS, ...CANADA, ...FLIGHT_SCHOOL];
