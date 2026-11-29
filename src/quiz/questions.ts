// The Space Quiz question bank. Every question has one right answer, three wrong ones and a
// short fact that is shown (and read aloud) after the answer, right or wrong.
//
// Levels: 1 = things a young space fan can know or guess, 2 = needs some reading, 3 = expert.
// Each topic has 8 level-1, 7 level-2 and 5 level-3 questions (the tests check this), so a
// round can be drawn at any difficulty. On Easy only the first two wrong answers are shown,
// so put the two most sensible ones first.

export type TopicId = 'rockets' | 'science' | 'moon' | 'planets' | 'explorers' | 'stars';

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

export const QUESTIONS: Question[] = [...ROCKETS, ...SCIENCE, ...MOON, ...PLANETS, ...EXPLORERS, ...STARS];
