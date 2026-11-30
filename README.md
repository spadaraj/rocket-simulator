# A1-39 Rocket Simulator

A browser-based 2D rocket engineering sandbox. Pick a rocket, launch it, and watch a physically grounded flight with live gauges. If it fails, the app explains what went wrong and how to fix it. The full design is in [PLAN.md](PLAN.md); Roscoe's blueprint is in [docs/a1-39-blueprint.png](docs/a1-39-blueprint.png).

**Done so far:**

- **Phase 1:** physics engine, A1-39 and Saturn V presets, launch to Earth orbit, failure explanations, Roscoe mode and a basic Engineer mode.
- **Phase 2:** rocket builder (swap engines and boosters, resize tanks, add or remove stages) in both modes; "Make it reach the Moon" auto-size; Engineer charts with run comparison and CSV export; fix suggestions that are tested by re-flying the rocket.
- **Phase 3:** the whole mission. Coasting systems checklist with Chaos Mode faults; boosters on parachutes and a powered core-stage landing (with a landing cam); the Moon trip as an animated delta-v ledger; capsule re-entry with heating, g-loads and splashdown; tumbling as a failure (centre of mass vs. centre of pressure vs. engine steering).
- **Phase 4:** realism and reach. Falcon 9, Falcon Heavy, Space Shuttle, SLS (Artemis II) and Starship presets; a scorecard against real flights; design-your-own engines with warnings when the numbers aren't believable; the Moon trip as a real Earth–Moon free-return flight path; installable on a tablet's home screen, working offline.
- **Build from scratch:** start from a blank rocket (one stage and a capsule), add stages, engines, boosters and payload modules (capsule, service module, Moon lander, cargo, nose fairing, escape tower), pick where it's going, and save your rockets on the device.
- **Phase 5a, Mission Mode:** a Space Q home screen with Missions and Sandbox. Twelve missions in two chapters (Launch School; Higher and Further) coached by Flight Director Did, each teaching one idea and unlocking the controls it needs; star goals invite replays. Failure cards that teach (what happened, why, fixes Roscoe can make himself with "Show me"), new controls (ease off in thick air, body strength, coming-home angle, landing fuel, orbit height), an Air push dial, two-burn climbs to geostationary orbit, and a Skill Book.
- **Phase 5b, the Moon chapter:** four more missions. Around the Moon (Artemis II), Land on the Moon (Apollo 11, which unlocks the Moon lander control), Get Them Home (Apollo 13: the service module breaks on the way and the lander becomes a lifeboat), and Moon Base Delivery (a one-way Space Q cargo lander on the A1-39). Moon failure cards now say which burn came up short and why. Finishing the chapter makes Roscoe a Moon Walker.
- **Phase 5c, the planets:** a solar system map and real transfer orbits (flat, circular planet orbits with a Lambert solver), so launch day matters: a mini map in the builder shows how well the planets line up. Chapter 4, Inner Planets (Hello Venus, Mars Orbiter, Rover Drop, Space Q Lands on Mars, Hot Hot Hot on Venus, Closest to the Sun at Mercury), and Chapter 5, the Asteroid Belt (Through the Belt, Two Stops with an ion engine at Vesta and Ceres, and a Space Rock Sample brought home in a capsule). New parts: planet probes, an orbiter, a Sun-side probe, ion and sample-return probes, a braking stage, rovers, and Mars and Venus landers. Each trip plays as a scene with a day counter, landing and Venus-timer insets, and failure cards that say which leg came up short.
- **Open missions:** every mission is open from the start, in order, so Roscoe can pick up wherever he left off. Stars still save in the browser, and the first mission without a star is marked ▶ Up next.
- **Parts Box (Sandbox):** take whole stages or single parts (engines, fuel tanks, boosters, things on top, even the Space Shuttle orbiter) from any rocket and put them on yours. The Sandbox has no limits: tap a number to type any amount of engines, boosters, tank length, stages, body strength or heat shield. Missions keep their limits.
- **Crash Detective:** a third way to play, from the home screen. A rocket that should work has failed because one part hides a fault (engines that quit, a part-filled tank, extra cargo, weak body panels, a thin heat shield). Roscoe watches the crash beside a ghost of how it should fly, reads a flight recorder (should be / this flight), swaps suspect parts on a few test flights, and names the culprit. Five cases, from the Trainer to a Saturn V Moon shot; the culprit changes every time a case is opened. Stars for solving it, naming the culprit first time, and wasting no test flights. The faults are real: each one is flown by the same physics (`src/detective/cases.ts`).
- **Space Quiz:** a fourth way to play, from the home screen: a space and rocket trivia game. Seven quizzes (Rockets, How Rockets Work, The Moon, Planets, Space Explorers, Stars and Beyond, and a Mix-Up of them all), eight questions a round, read aloud, with a fact after every answer. Each right answer fires the engines and the quiz rocket climbs; 5, 7 and 8 right earn one, two and three stars. Right answers in a row build a streak that carries on from round to round. Stars and streaks win prizes: three new rockets for the Sandbox and its Parts Box (**Saturn IB** for 5 in a row, **Soyuz** for 8 quiz stars, **New Glenn** for 10 in a row; until then they show as locked shapes in the rocket picker) and badges for the prize shelf. Each rocket also opens a bonus mission that flies it (**Apollo 7**, **Soyuz**, **Heavy Lift**), and the Canada in Space Ace badge opens **Alouette-1**. They sit greyed out in a Quiz Challenge row at the end of the mission map, saying how to unlock them, and never count toward rank or "Up next". A "for grown-ups" button on the quiz screen unlocks every prize at once so a hard question never blocks play. Missions are in `src/missions/missions.ts` (marked `unlock`), the rules in `src/quiz/unlocks.ts`. The level switch sets the difficulty: Easy asks the simpler questions with three answers to choose from, Hard the expert ones with four. Questions not yet answered right are asked first. The 120 questions are in `src/quiz/questions.ts`, the rules in `src/quiz/quiz.ts` and the prizes in `src/quiz/prizes.ts`.
- **Easy / Medium / Hard:** a switch on the home screen, changeable any time; stars are kept per level (older saves count as Medium). The physics never changes. Easy shows a few big dials (engines, fuel, stages, what's on top) plus whatever the mission needs, and the Chief Engineer looks after hidden dials (fins, body strength, easing off, heat shield, coming-home angle, landing fuel). Medium shows the dials taught so far; Hard shows them all. Every dial says what it is for, and a tap on it shows what that did to push, weight and power. Did's clues come from a plan flown on the rocket as built (`src/physics/plan.ts`): he says how many things are wrong, and is direct on Easy, points at the dial on Medium, and gives only the count on Hard. Flights have a Skip button; Easy also plays fast and stops watching soon after orbit or a failure.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # physics sanity tests + preset flights
npm run build    # static site in dist/
```

Every push to `main` runs the tests and build on GitHub Actions, and deploys to GitHub Pages when the repository variable `DEPLOY_PAGES` is `true`.

### On a tablet

Open the site in the tablet's browser (Silk on a Fire tablet) and tap **📲 Install** in the top bar, or use the browser menu's **Add to Home screen**. It then opens full screen from its own icon and works without Wi-Fi once it has loaded once.

## How it's built

- `src/physics/` is a pure TypeScript module with no UI imports. `simulate(spec, catalog)` takes a `RocketSpec` and returns a `FlightRecord` (time series, events, outcome). `flyMission(spec, catalog)` adds everything after that: the pieces falling back (`recovery.ts`), the Moon ledger (`moon.ts`) and re-entry (`reentry.ts`). SI units throughout.
- The whole flight is simulated up front (in about 50–130 ms), then the canvas plays it back. That's why pause, scrubbing and speed controls are free.
- Auto-size and fix suggestions fly the rocket many times (`src/physics/autosize.ts`, `src/physics/fixes.ts`); the app runs them in a Web Worker so the screen never freezes.
- Free-design tanks (`src/physics/design.ts`) get their propellant from volume × propellant density and are badged "estimate".
- `src/data/parts.json` is the parts catalog; every part has a `source` and a `confidence` (`published` or `estimate`). Presets are in `src/data/presets/`.

### Physics (Phase 1)

| Piece | Model |
| --- | --- |
| World | Round Earth in the equatorial plane (2D), inverse-square gravity, launch from KSC with Earth's rotation (408 m/s eastward) |
| Atmosphere | US Standard Atmosphere 1976 (analytic below 86 km, tables to 1000 km) |
| Liquid engines | thrust = F_vac − p·A_exit; mass flow from vacuum thrust and Isp |
| Solid boosters | Thrust curve scaled so the burn uses exactly the loaded propellant |
| Drag | ½ρv²·Cd(Mach)·A, with a transonic peak, using air-relative velocity |
| Steering | Vertical rise, pitch kick, gravity turn; closed-loop guidance to the target orbit once out of the thick air |
| Integration | RK4, 0.05 s step, with exact burnout events and bisection for orbit cutoff and impact |
| Failures | Won't lift off (T/W < 1), out of fuel before orbit, structural breakup (dynamic pressure over the weakest part's limit), crash |

### Physics (Phase 3)

| Piece | Model |
| --- | --- |
| Tumbling | Barrowman centre of pressure (nose, diameter changes, fins) plus Galejs body lift, against the centre of mass from every part and the propellant left in each tank. The air's twist at the flown angle of attack plus a 25 m/s design gust is compared with what the engines can resist by swivelling (each engine's gimbal range); it flips if the twist wins for half a second. Guidance keeps q·α under 1,000 Pa·rad |
| Chaos Mode | One seeded random fault per flight: engines out on a stage (the rest burn longer; a stage with no engines left stages early), a top-stage leak in orbit, or a power/guidance/comms glitch that mission control resets |
| Booster recovery | Ballistic fall with tumbling drag, then three 41 m mains at 5 km: splashdown near 23 m/s, like the Shuttle SRBs |
| Core landing | Propellant held back at staging. Entry burn with all engines whenever the air a little lower would push past 60% of the structural limit; hoverslam landing burn on the fewest engines giving T/W ≥ 2, throttled to stop at the deck. Legs take 6 m/s. No boostback: it lands on a drone ship where it falls |
| Moon leg | Delta-v ledger: TLI from the flight path below (top stage), LOI 900 and TEI 1,000 (service module), descent 2,000 and ascent 1,850 (lunar module). A flyby mission (Artemis II) needs only TLI and small corrections. With no service module, the lander's descent stage brakes into Moon orbit itself; with no capsule, a cargo lander lands and stays. Apollo 13's fault breaks the service module after TLI: the lander must give 300 m/s of lifeboat burns on the free return |
| Re-entry | 2D entry from 121.9 km at 11.0 km/s (Moon) or 7.85 km/s (orbit), L/D 0.3 with the lift rolled to stop climbing, Sutton–Graves heating, drogues at 7.3 km then three mains at 3 km. Fails on heat-shield rate or total heat, crew g over 12, or skipping back out |

### Physics (Phase 4)

| Piece | Model |
| --- | --- |
| Earth–Moon flight path | Circular restricted three-body problem in the Moon's turning frame, RK4 with steps sized to the nearer body. A free return (like Apollo 8–13 and Artemis II) is found by Nelder–Mead on burn point and push: 200 km behind the Moon, back to 50 km above Earth. From 185 km it needs 3,170 m/s and takes 5.7 days, returning at about 11 km/s. LOI and TEI happen at the closest pass, so the way home is the rest of the free return. A push that's too weak flies the real ellipse and falls back |
| G-limit throttle | Liquid engines throttle back to keep the push under a set g (Shuttle: 3 g) |
| Liquid strap-ons | Falcon Heavy side boosters burn at full thrust until empty (they can't throttle or fly back in the sim) |
| Side-mounted payload | The Shuttle orbiter rides beside the tank: drawn there, its mass at the side, its frontal area added to drag |
| Engine plausibility | Vacuum Isp against the best engine flown on each propellant (Raptor Vacuum 380 s, RD-0124 359 s, RL10B-2 465.5 s) and roughly the chemistry limit; thrust-to-weight against the best real engines (about 180); nozzle size; throttle depth; gimbal range |
| Offline app | Web manifest, icons and a service worker: the page is fetched fresh when online and served from cache offline |

### Validation: real-flight scorecard

`src/physics/golden.ts` compares the sim with real flights of the same rocket. ✅ within 5%, 🟡 within 15%. Each preset's flight settings (pitch kick, throttle-down for max-Q) follow how the real rocket flew; the physics isn't tuned per rocket.

| Rocket | Real flight | Score | Biggest gap |
| --- | --- | --- | --- |
| Saturn V | Apollo 11 | 7 of 7 within 15% | Orbit reached 13% early (the centre engines' early shutdown isn't modelled) |
| Space Shuttle | STS-30 | 6 of 6 within 15% | Max-Q 8% low |
| Falcon 9 | ISS cargo flights (approximate) | 3 of 4 within 15% | Max-Q 21% early; first stage burns out 13% early |

Re-entry against Apollo: the sim's safe lunar-return corridor is about −6° to −7.5° (Apollo aimed for −6.5° in a corridor about 2° wide), with 6.6 g at −6.5° (Apollo 11: about 6.5 g) and splashdown at 8.5 m/s (Apollo: about 9 m/s).


### Known trade-off: landing the A1-39 core

The A1-39's core burns to about 5 km/s before staging, so landing it needs an entry burn of nearly 4 km/s. Auto-size finds it must hold back about 560 t of fuel, which leaves only about 900 m/s for the Moon (about 3,170 needed). So the preset throws the core away by default; switch on "Land it" in the builder to see the trade-off. Real reusable boosters stage much slower (Super Heavy at about 1.5 km/s) and put the big job on the upper stage.

## Dev scripts

```bash
npx vite-node scripts/fly.ts a1-39        # flight report for a preset
npx vite-node scripts/sweep.ts saturn-v   # pitch-kick sweep
npx vite-node scripts/whatif.ts a1-39-as-drawn  # auto-size and fix search
npx vite-node scripts/stab.ts             # stability margins for every preset
npx vite-node scripts/recover.ts 300 600  # core landing at several reserves (t)
npx vite-node scripts/trade.ts            # land-the-core vs Moon trade study
npx vite-node scripts/reentry.ts          # re-entry angle sweep
npx vite-node scripts/golden.ts           # scorecard against real flights
npx vite-node scripts/freereturn.ts 185   # search for a free-return Moon trajectory
```
