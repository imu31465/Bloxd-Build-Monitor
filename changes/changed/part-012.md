# Changed — Bundle Modifications Report (Part 012 / 083)

- **Updated at**: `2026-12-17T00:52 JST`
- **Part**: `12 / 83` (**263** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 011](part-011.md) · [Part 013 →](part-013.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/247.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/247.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0)

#### 2. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L16-L229` → after: `L8-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L8-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/247.js#L8-L38) · [Before (L16-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/247.js#L16-L229)

```diff
-     const kD = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
-       sD = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
-       UD = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
-       xD = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
-       dD = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
-       uD = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
-       pD = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
-       zD = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
-       jD = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
-       tD = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
-       eD = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
-       yD = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
-       hD = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
-       rD = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
-       GD = JSON.parse('{"sounds":{"lavaEnter":{"src":["/sounds/generatedSounds/liquid/lavaEnter.4c0623ee7e.ogg","/sounds/generatedSounds/liquid/lavaEnter.0890be4f63.m4a"],"ms":1200},"lavaExit":{"src":["/sounds/generatedSounds/liquid/lavaExit.51ddfe025d.ogg","/sounds/generatedSoun … [truncated]
-       BD = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
- ... (198 more removed lines; see GitHub link above)
+     const pI = {
+       whatIs: ["Trust no one. In Bloxd Murder Mystery friends go quiet, roles stay secret and every round turns into a guessing game full of twists and close calls. It's a social deduction game for up to 12 players. Can you work out who the Murderer is before it's too late?"],
+       howToPlay: ["When a round starts, everyone gets a secret role. Most of you will be Innocents, and your job is simply to stay alive as long as you can. One player is the Detective and gets a gun to find and stop the Murderer. And one player is the Murderer. They get their we … [truncated]
+       features: ["Up to 12 Players per Round", "Three Secret Roles: Innocent, Detective and Murderer", "Collect Moonstone to Earn a Gun", "4 Maps That Change Every Round: Mansion, Laboratory, Dinosaur and Water Park", "Map Secrets like Trapdoors, Poisoned Water, Reactor Doors and … [truncated]
+       tips: ["As an Innocent, keep moving and pick up Moonstone whenever you can", "Watch how people act. The Murderer will be trying to blend in", "As the Detective, only shoot when you're sure", "If the Detective goes down, grab that dropped gun", "As the Murderer, catch player … [truncated]
+       similarGames: ["hideseek", "infection", "horrorHotel", "ninetyNineNights"],
+       faq: [{
+         question: "What is Bloxd Murder Mystery?",
+         answer: "A social deduction mode. One player is secretly the Murderer, one is the Detective, and everyone else tries to survive and work out who the Murderer is."
+       }, {
+         question: "What are the roles in Murder Mystery?",
+         answer: "Innocents try to stay alive. The Detective tries to find and stop the Murderer. The Murderer tries to take out every other player."
+       }, {
+         question: "Who wins a round of Murder Mystery?",
+         answer: "If the Murderer takes out all the Innocents, they win. Everyone else wins by stopping the Murderer or surviving until the 4-minute timer runs out."
+       }, {
+ ... (15 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/248.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/248.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016)

#### 1. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/248.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/248.js#L2)

```diff
- export const ids = [248, 293];
+ export const ids = [248];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/248.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/248.js#L4-L7)

```diff
-   44670: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => hD,
-       f: () => eD
+   12811: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       pageBody: () => pI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L9-L29` → after: `L8-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L8-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/248.js#L8-L35) · [Before (L9-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/248.js#L9-L29)

```diff
-     FD(44679);
-     var kD = FD(66),
-       sD = FD(1319),
-       UD = FD.n(sD),
-       xD = FD(1447),
-       dD = FD(1530),
-       uD = FD(12636),
-       pD = FD(44657),
-       zD = FD(41669),
-       jD = FD(44685),
-       tD = FD(1349);
- 
-     function eD() {
-       const {
-         t: DD
-       } = (0, xD.I)();
- ... (5 more removed lines; see GitHub link above)
+     const pI = {
+       whatIs: ["Can your team last 99 nights of darkness? Bloxd Escape the Forest is a co-op horror survival game for teams of up to 6, and you can jump in for free straight from your browser. Make camp, keep the fire going, search for the missing children and watch out for whate … [truncated]
+       howToPlay: ["Your team starts around the campfire. During the day you'll gather wood, hunt Pigs and Cows for meat and explore the landmarks dotted around the forest. Throw fuel into the fire to level it up. Each new level unlocks crafting recipes and helps you find the lost … [truncated]
+       features: ["Co-op with Up to 6 Players", "Survive 99 Nights, Then See How Much Longer You Can Last", "Level Up the Campfire to Unlock New Recipes", "Rescue the Lost Kids and Send Them Home", "Quests from the Travelling Trader and Maverick the Wizard", "Explore Landmarks lik … [truncated]
+       tips: ["Keep the fire fuelled. It's your best protection at night", "Cook Raw Morsels and Steak on the fire before you eat them", 'Get back to camp as soon as you see "Night Approaches"', "Bring Monster Hearts to the fire to reach the higher levels", "Place your Radar near  … [truncated]
+       similarGames: ["horrorHotel", "containmentBreach", "classic_survivalDayNight", "backrooms"],
+       faq: [{
+         question: "What is Bloxd Escape the Forest?",
+         answer: "A co-op horror survival mode for up to 6 players. You team up, survive 99 nights, rescue the lost kids and send them home through the portal."
+       }, {
+         question: "In Escape the Forest, how do you survive 99 nights?",
+         answer: "Keep the campfire fuelled and stay close to it at night, because monsters are scared of fire. Level the fire up, cook your food and stick with your team."
+       }, {
+         question: "How many players can team up in Escape the Forest?",
+         answer: "Up to 6 in each game, and others can join to spectate."
+       }, {
+ ... (12 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L31-L1100` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/248.js#L37) · [Before (L31-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/248.js#L31-L1100)

```diff
- 
-     function yD(DD) {
-       let {
-         snapshot: JD
-       } = DD;
-       const {
-         t: FD,
-         selectedLanguage: kD
-       } = (0, xD.I)(), sD = kD.code, dD = (0, jD.e)(JD);
-       return (0, tD.jsxs)("div", {
-         className: "AchievementCreatorGames",
-         children: [(0, tD.jsx)("p", {
-           className: "AchievementCreatorGamesNotice",
-           children: 0 === dD.length ? FD("achievements:creatorGamesEmpty") : FD("achievements:creatorGamesNotice")
-         }), dD.map((DD => (0, tD.jsxs)("section", {
-           className: UD()("AchievementCreatorGame", {
- ... (1054 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/249.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/249.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/249.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/249.js#L4-L7)

```diff
-   12636: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => SD,
-       h: () => hD
+   12819: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       pageBody: () => pI
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L181-L465` → after: `L9-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L9-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/249.js#L9-L32) · [Before (L181-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/249.js#L181-L465)

```diff
-       anyLobby: "achievements:countsInAnyLobby",
-       publicLobbies: "achievements:countsInPublicLobbies",
-       publicGames: "achievements:countsInPublicGames",
-       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
-       publicGameVisits: "achievements:countsInPublicGameVisits",
-       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
-       everywhere: "achievements:countsEverywhere"
-     };
- 
-     function uD(DD, JD, FD) {
-       let sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       const UD = DD(dD[JD], {
-         game: xD(DD, FD),
-         minutes: kD.o
-       });
-       return null === sD ? UD : DD("achievements:countsInWithMaxPerMinute", {
- ... (269 more removed lines; see GitHub link above)
+       whatIs: ["Something's broken loose in an abandoned research lab, and your squad has been sent in to deal with it. Bloxd Containment Breach is a co-op PvE survival horror shooter. You fight through the infested halls, contain the anomaly before the breach spreads, and then t … [truncated]
+       howToPlay: ["Get your squad together in the lobby and visit the Loadout NPC. That's where you choose a primary gun, a secondary, throwables, healing items, armour and a perk. Then step onto a queue pad: Normal takes up to 6 players and Hard takes up to 4. You need at least  … [truncated]
+       features: ["Normal (Up to 6 Players) and Hard (Up to 4 Players) Difficulties", "A New Chain of Lab Rooms Every Run", "9 Anomaly Bosses to Find and Contain", "Encounters That Adapt as You Play", "Loadouts with Guns, Throwables, Healing, Armour and Perks", "Upgrade Your Gear  … [truncated]
+       tips: ["Stick with your squad. Being alone in the dark is how you go down", "Carry splash healing potions so you can revive teammates", "Open every loot chest you come across", "Turned into a ghost? Use Open Path to help your team", "Contain anomalies to earn boss parts for … [truncated]
+       similarGames: ["ninetyNineNights", "horrorHotel", "infection", "backrooms"],
+       faq: [{
+         question: "What is Bloxd Containment Breach?",
+         answer: "A co-op PvE horror shooter. Your squad fights through an abandoned research lab to find and contain a dangerous anomaly."
+       }, {
+         question: "How many players can play Containment Breach?",
+         answer: "Up to 6 on Normal, or up to 4 on Hard."
+       }, {
+         question: "Can I play Containment Breach solo?",
+         answer: "Not on your own, sorry. A run needs at least 2 players, so bring a friend or team up with someone in the lobby."
+       }, {
+         question: "What happens when you go down in Containment Breach?",
+ ... (8 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/250.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/250.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/250.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/250.js#L4-L8)

```diff
-   12642: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => zD,
-       e: () => tD,
-       i: () => jD
+   12828: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       pageBody: () => pI
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L10-L13` → after: `L8-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/250.js#L8-L32) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/250.js#L10-L13)

```diff
-     var kD = FD(4323);
- 
-     function sD(DD) {
-       return Number.isInteger(DD) && DD > 0 && DD <= kD.s
+     const pI = {
+       whatIs: ["You might not be the only one checking in. Bloxd Horror Hotel sends you down an infinite hallway of hotel rooms, collecting items so you can level up and decorate a room of your own. Anyone can play for free, straight from a browser tab. Just be careful what's wai … [truncated]
+       howToPlay: ["Your stay starts in a tiny room, so first things first: go and complain to the manager. The first upgrade is free. After that, upgrades cost items, beginning with a red bed you'll have to \"borrow\" from someone else's room. Head down the corridor to find what  … [truncated]
+       features: ["An Infinite Hallway of Hotel Rooms to Explore", "Forest, Mining, Maze and Buried Treasure Rooms", "Quirky Guests Who Need Your Help", "Upgrade Your Room All the Way to Level 22", "Pick from a Range of Room Colours", "Invite Friends and Control PvP, Visitors and  … [truncated]
+       tips: ["Talk to the manager first and grab your free room upgrade", "Check what your next upgrade costs, then go looking for those items in other rooms", "Help guests with their requests, like the thirsty guest in the desert room", "Use the home button on the left to fast t … [truncated]
+       similarGames: ["ninetyNineNights", "containmentBreach", "backrooms", "murderMystery"],
+       faq: [{
+         question: "What is Bloxd Horror Hotel?",
+         answer: "A spooky exploration game. You wander an endless hotel, collect items from other rooms and use them to upgrade and decorate your own."
+       }, {
+         question: "Does Horror Hotel really have infinite rooms?",
+         answer: "It does. The hallway just keeps going, with bedrooms, forests, mines, mazes and buried treasure rooms to find. There's even a secret room hidden somewhere."
+       }, {
+         question: "How do I upgrade my room in Horror Hotel?",
+         answer: "Talk to the manager. The first upgrade's free, then each level costs items you find around the hotel, starting with a red bed."
+       }, {
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/251.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/251.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L4-L6` → after: `L4-L5092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L4-L5092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/251.js#L4-L5092) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/251.js#L4-L6)

```diff
-   12662: (DD, JD, FD) => {
-     FD.d(JD, {
-       showInterestPopup: () => pD
+   12938: (II, JI) => {
+     JI.discordURLBuilder = function(II) {
+       var JI;
+       const iI = (null === (JI = null === window || void 0 === window ? void 0 : window.location) || void 0 === JI ? void 0 : JI.hostname) || "localhost",
+         pI = II.hostname.split("."),
+         rI = !II.hostname.includes("trycloudflare.com") && !II.hostname.includes("discordsays.com") && pI.length > 2 ? `/${pI[0]}` : "";
+       return II.pathname.startsWith("/.proxy") ? `${II.protocol}//${iI}${rI}${II.pathname}${II.search}` : `${II.protocol}//${iI}/.proxy/colyseus${rI}${II.pathname}${II.search}`
+     }
+   },
+   12931: (II, JI, iI) => {
+     var pI, rI, mI, EI, gI = iI(12847),
+       wI = iI(12936),
+       MI = iI(12902);
+     pI = new WeakMap, rI = new WeakMap, mI = new WeakMap, EI = new WeakMap, JI.Auth = class {
+       constructor(II) {
+         this.http = II, this.settings = {
+ ... (5073 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L8-L14` → after: `L5094-L5232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR5094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L5094-L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/251.js#L5094-L5232) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/251.js#L8-L14)

```diff
-     FD(6844);
-     var kD = FD(66),
-       sD = FD(1748),
-       UD = FD(2458),
-       xD = FD(6847),
-       dD = FD(6508),
-       uD = FD(1349);
+     class xp {
+       [KI] = !0;
+       _type;
+       _default = void 0;
+       _hasDefault = !1;
+       _view = void 0;
+       _unreliable = !1;
+       _patchOnly = !1;
+       _deprecated = !1;
+       _deprecatedThrows = !0;
+       _fullStateOnly = !1;
+       _stream = !1;
+       _optional = !1;
+       _noSync = !1;
+       _streamPriority = void 0;
+       constructor(II) {
+ ... (123 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L17-L24` → after: `L5235-L5402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR5235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L5235-L5402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/251.js#L5235-L5402) · [Before (L17-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/251.js#L17-L24)

```diff
-       var DD;
-       const JD = {
-         saved: !1
-       };
-       return sD.NotificationProvider.showCustomPopup({
-         body: DD => (0, uD.jsx)(zD, {
-           onSave: FD => {
-             JD.saved = !0, (0, dD.r)(FD), DD()
+       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xp;
+       return function(JI, iI) {
+         const pI = QJ.initialize(JI.constructor);
+         QJ.setTag(pI, iI, II)
+       }
+     }
+ 
+     function hp(II, JI) {
+       const iI = QJ.initialize(II.constructor);
+       QJ.setUnreliable(iI, JI)
+     }
+ 
+     function Zp(II, JI) {
+       const iI = QJ.initialize(II.constructor);
+       QJ.setPatchOnly(iI, JI)
+     }
+ ... (152 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L26-L32` → after: `L5404-L5466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR5404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L5404-L5466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/251.js#L5404-L5466) · [Before (L26-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/251.js#L26-L32)

```diff
-           onSkip: DD
-         }),
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0 !== (null === (DD = (0, UD.g)()) || void 0 === DD ? void 0 : DD.pickerCloseButton),
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           JD.saved || (0, dD.u)("popup")
+           set: function(II) {},
+           enumerable: !1,
+           configurable: !0
+         }, Object.defineProperty(JI, iI, pI[yI][iI]))
+       }
+     }
+     let Fp = !1;
+ 
+     function Np(II, JI, iI) {
+       Fp || (Fp = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
+       for (let pI in JI) yp(JI[pI], iI)(II.prototype, pI);
+       return II
+     }
+ 
+     function Ap(II, JI) {
+       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bp;
+ ... (47 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L34` → after: `L5468-L5508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR5468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L5468-L5508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/251.js#L5468-L5508) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/251.js#L34)

```diff
-       })
+       }
+       const LI = II => {
+           for (const JI in mI) II[JI] = mI[JI];
+           for (const JI in EI) II[JI] = EI[JI]()
+         },
+         XI = () => {
+           const II = {};
+           return LI(II), II
+         },
+         HI = "function" === typeof rI.initialize,
+         qI = rI.initialize ?? iI._initialize,
+         hI = class extends iI {
+           constructor() {
+             for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
+             const rI = JI[0];
+             void 0 === rI ? (super(), LI(this)) : super(Object.assign(XI(), HI ? (II => {
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L39-L40` → after: `L5878-L5881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR5878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L5878-L5881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/251.js#L5878-L5881) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/251.js#L39-L40)

```diff
-         onSave: JD,
-         onSkip: FD
+         root: JI,
+         id: iI,
+         slot: pI,
+         bit: rI
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L42-L47` → after: `L5883-L7368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR5883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L5883-L7368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/251.js#L5883-L7368) · [Before (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/251.js#L42-L47)

```diff
-       return (0, kD.useEffect)((() => {
-         (0, dD.n)()
-       }), []), (0, uD.jsx)(xD.c, {
-         onSave: JD,
-         onSkip: FD,
-         padDefaultFocus: !0
+       op(JI, pI, rI), JI.activeViews.delete(iI);
+       for (const mI of JI.streamTrees) mI._dropView(iI);
+       JI.releaseViewId(iI)
+     }));
+ 
+     function sp(II) {
+       if (void 0 === II) return "undefined";
+       if (null === II) return "null";
+       const JI = typeof II;
+       return "string" === JI ? JSON.stringify(II.length > 30 ? `${II.slice(0,30)}\u2026` : II) : "object" !== JI && "function" !== JI ? `${JI} ${String(II)}` : Array.isArray(II) ? `Array(${II.length})` : II.constructor?.name ?? "Object"
+     }
+     class tp {
+       iterable;
+       items;
+       id = -1;
+       _root;
+ ... (1470 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/252.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/252.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af)

#### 1. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/252.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/252.js#L2)

```diff
- export const ids = [252, 253];
+ export const ids = [252];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L4-L36` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/252.js#L4-L9) · [Before (L4-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/252.js#L4-L36)

```diff
-   12665: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       openRankBenefitPopup: () => RD
-     });
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(66),
-       xD = FD(4090),
-       dD = FD(4514),
-       uD = FD(693),
-       pD = FD(1988),
-       zD = FD(1902),
-       jD = FD(2227),
-       tD = FD(4674),
-       eD = FD(1564),
-       yD = FD(1447),
- ... (17 more removed lines; see GitHub link above)
+   12950: (II, JI, iI) => {
+     iI.r(JI);
+     var pI = iI(7927),
+       rI = iI(12952),
+       mI = iI(12961),
+       EI = iI(2342);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L38-L204` → after: `L11-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/252.js#L11-L13) · [Before (L38-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/252.js#L38-L204)

```diff
-     var KD = FD(1349);
-     let ED = null;
-     const YD = 4,
-       MD = "rankBenefitBuy";
-     let ND = !1;
- 
-     function aD(DD) {
-       var JD, FD;
-       let {
-         popup: kD,
-         placement: bD,
-         closePopup: TD
-       } = DD;
-       const {
-         t: iD
-       } = (0, yD.I)(), {
- ... (151 more removed lines; see GitHub link above)
+     (0, EI.c)((II => {
+       gI ??= new pI.Howl({
+         src: [...(0, mI.w)("uiClick").src]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L206-L274` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/252.js#L15-L17) · [Before (L206-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/252.js#L206-L274)

```diff
-       hD.NotificationProvider.showCustomPopup({
-         body: FD => (0, KD.jsx)(aD, {
-           popup: DD,
-           placement: JD,
-           closePopup: FD
-         }),
-         middleScreenPopupClassName: "RankBenefitPopupPanel",
-         disableExitButton: !0,
-         unlockPointerKey: "rankBenefitPopup"
-       }).getResult().finally((() => {
-         ED = null
-       }))
-     }
-   },
-   12670: (DD, JD, FD) => {
-     FD.d(JD, {
- ... (53 more removed lines; see GitHub link above)
+       const JI = gI.play(rI.c);
+       (0, rI.g)(gI, .5 * II, JI)
+     }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/253.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/253.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L4-L6` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/253.js#L4-L14) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/253.js#L4-L6)

```diff
-   12665: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       openRankBenefitPopup: () => RD
+   12961: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => MJ,
+       f: () => hJ,
+       i: () => PJ,
+       l: () => xJ,
+       n: () => DJ,
+       q: () => eJ,
+       u: () => ZJ,
+       w: () => kJ,
+       z: () => XJ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8-L42` → after: `L16-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L16-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/253.js#L16-L147) · [Before (L8-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/253.js#L8-L42)

```diff
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(66),
-       xD = FD(4090),
-       dD = FD(4514),
-       uD = FD(693),
-       pD = FD(1988),
-       zD = FD(1902),
-       jD = FD(2227),
-       tD = FD(4674),
-       eD = FD(1564),
-       yD = FD(1447),
-       hD = FD(1748),
-       rD = FD(2326),
-       GD = FD(1755),
-       BD = FD(4518),
- ... (19 more removed lines; see GitHub link above)
+     const pI = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
+       rI = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
+       mI = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
+       EI = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
+       gI = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
+       wI = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
+       MI = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
+       uI = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
+       xI = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
+       kI = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
+       eI = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
+       PI = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
+       DI = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
+       LI = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
+       XI = JSON.parse('{"sounds":{"lavaEnter":{"src":["/sounds/generatedSounds/liquid/lavaEnter.4c0623ee7e.ogg","/sounds/generatedSounds/liquid/lavaEnter.0890be4f63.m4a"],"ms":1200},"lavaExit":{"src":["/sounds/generatedSounds/liquid/lavaExit.51ddfe025d.ogg","/sounds/generatedSoun … [truncated]
+       HI = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
+ ... (116 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L45-L59` → after: `L150-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L150-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/253.js#L150-L153) · [Before (L45-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/253.js#L45-L59)

```diff
-       var JD, FD;
-       let {
-         popup: kD,
-         placement: bD,
-         closePopup: TD
-       } = DD;
-       const {
-         t: iD
-       } = (0, yD.I)(), {
-         userContext: mD
-       } = (0, fD.b)(), ED = (0, ID.g)(), aD = mD.getPlayerRanks().includes(uD.d.rank), RD = (0, UD.useRef)(aD), [HD, oD] = (0, UD.useState)(jD.subscriptionsSold), gD = ED && (0, jD.subscriptionsSold)() && HD, vD = null !== (JD = kD.noteKey) && void 0 !== JD ? JD : ED ? function(D … [truncated]
-         return "homes" !== DD.benefit ? null : "rankBenefit:homeLockedTitle" === DD.titleKey ? "rankBenefit:homeLockedHint" : DD.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
-       }(kD) : null, PD = ED && (0, pD.g)(uD.d.id, Date.now()), lD = (0, qD.g)(PD && gD), OD = (0, qD.e)(ED), QD = function(DD, JD) {
-         return null === JD ? `rankBenefitPopup:${DD}` : `rankBenefitPopup:${DD}:${JD}`
-       }(kD.benefit, bD), XD = ED ? gD || !PD ? "cancel" : "content" : "confirm";
+       const JI = wJ.get(II);
+       if (void 0 === JI) throw new Error(`Invalid sound name ${II} (not in any sound group)`);
+       return JI
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L61-L83` → after: `L155-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L155-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/253.js#L155-L193) · [Before (L61-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/253.js#L61-L83)

```diff
-       function wD() {
-         ND ? TD() : ((0, eD.A)(MD), TD(), async function(DD, JD) {
-           ND = !0;
-           try {
-             const FD = xD.h.id,
-               kD = await (0, BD.i)(FD, null, DD, JD);
-             if (!kD) return;
-             const sD = await rD.premiumCurrencyWalletStore.purchase(FD, null, kD, JD);
-             if (null !== sD) return sD === dD.f.rankTierNotSold && (0, ZD.c)(FD), void hD.NotificationProvider.showAlertPopup({
-               title: sD,
-               confirmText: "general:ok",
-               unlockPointerKey: "rankBenefitBuyFailed"
-             });
-             (0, zD.reportAnalyticsClick)({
-               id: "store.purchase_done",
-               value: "self:superRank"
- ... (7 more removed lines; see GitHub link above)
+     function xJ(II) {
+       return uJ(II).group
+     }
+ 
+     function kJ(II) {
+       return uJ(II).file
+     }
+ 
+     function eJ(II) {
+       return wJ.has(II)
+     }
+ 
+     function PJ(II, JI) {
+       return DJ(II).includes(JI)
+     }
+ 
+ ... (23 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L85-L166` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/253.js#L195) · [Before (L85-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/253.js#L85-L166)

```diff
-       return (0, UD.useEffect)((() => {
-         aD && !RD.current && TD(), RD.current = aD
-       }), [aD, TD]), (0, KD.jsxs)(GD.g, {
-         className: "RankBenefitPopup",
-         title: kD.titleKey,
-         subtitle: ED ? kD.textKey : null !== (FD = kD.textKeyNoPurchase) && void 0 !== FD ? FD : kD.textKey,
-         textOpts: {
-           title: kD.params,
-           subtitle: kD.params
-         },
-         confirm: ED ? void 0 : {
-           text: "general:ok",
-           onClick: TD
-         },
-         padStartsOn: XD,
-         cancel: ED ? {
- ... (66 more removed lines; see GitHub link above)
+       return iI
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L170-L199` → after: `L199-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L199-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/253.js#L199-L225) · [Before (L170-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/253.js#L170-L199)

```diff
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const FD = function(DD, JD, FD) {
-         return null !== JD || DD.onlyWhereSold && !FD() ? void 0 !== DD.limitLine && JD !== DD.benefit ? {
-           kind: "line",
-           line: DD.limitLine
-         } : {
-           kind: "drop"
-         } : {
-           kind: "open"
-         }
-       }(DD, ED, ID.e);
-       if ("open" !== FD.kind) return void("line" === FD.kind && function(DD) {
-         var JD;
-         iD.e.addMessage({
-           content: [DD]
-         });
- ... (14 more removed lines; see GitHub link above)
+       return HJ.get(II)
+     }
+   },
+   12952: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => pI,
+       g: () => rI,
+       h: () => EI
+     });
+     const pI = "__default";
+ 
+     function rI(II, JI, iI) {
+       II.volume(JI, iI);
+       if (!(JI >= 0 && JI <= 1)) return;
+       if (!("loaded" !== II.state() || II._playLock)) return;
+       const pI = II._soundById(iI);
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L201-L217` → after: `L227-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L227-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/253.js#L227-L229) · [Before (L201-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/253.js#L201-L217)

```diff
-       }(FD.line));
-       ED = DD.benefit, (0, zD.reportAnalyticsClick)({
-         id: "rank_benefit.shown",
-         value: DD.benefit
-       });
-       hD.NotificationProvider.showCustomPopup({
-         body: FD => (0, KD.jsx)(aD, {
-           popup: DD,
-           placement: JD,
-           closePopup: FD
-         }),
-         middleScreenPopupClassName: "RankBenefitPopupPanel",
-         disableExitButton: !0,
-         unlockPointerKey: "rankBenefitPopup"
-       }).getResult().finally((() => {
-         ED = null
- ... (1 more removed lines; see GitHub link above)
+       };
+       for (const pI of mI) II.on(pI, iI);
+       iI()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/254.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/254.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce)

#### 1. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/254.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/254.js#L2)

```diff
- export const ids = [254];
+ export const ids = [254, 255];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L4` → after: `L4-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L4-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/254.js#L4-L220) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/254.js#L4)

```diff
-   41951: (DD, JD, FD) => {
+   12965: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       openRankBenefitPopup: () => SI
+     });
+     var pI = iI(1427),
+       rI = iI.n(pI),
+       mI = iI(66),
+       EI = iI(4268),
+       gI = iI(4824),
+       wI = iI(749),
+       MI = iI(2135),
+       uI = iI(2048),
+       xI = iI(2771),
+       kI = iI(4972),
+       eI = iI(1680),
+       PI = iI(1566),
+ ... (201 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L100-L365` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/254.js#L224) · [Before (L100-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/254.js#L100-L365)

```diff
-       h: () => zD,
-       k: () => pD,
-       n: () => xD,
-       o: () => kD,
-       r: () => UD
-     });
-     const kD = 2;
- 
-     function sD(DD, JD, FD) {
-       const kD = DD.filter((DD => DD.name !== JD)),
-         sD = kD.filter((DD => "none" === DD.role)).sort(((DD, JD) => JD.at - DD.at)),
-         UD = kD.filter((DD => "none" !== DD.role)).sort(((DD, JD) => FD.indexOf(DD.role) - FD.indexOf(JD.role) || JD.at - DD.at));
-       return [...DD.some((DD => DD.name === JD)) && null !== JD ? [JD] : [], ...[...sD, ...UD].map((DD => DD.name))]
-     }
- 
-     function UD(DD, JD) {
- ... (250 more removed lines; see GitHub link above)
+       j: () => pI
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/255.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/255.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/255.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/255.js#L4)

```diff
-   12672: (DD, JD, FD) => {
+   12965: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/255.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/255.js#L6-L7)

```diff
-       LegacyTouchCodeEditorIcon: () => GD,
-       LegacyTouchMenusRightOfCamera: () => rD
+       openRankBenefitPopup: () => SI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L9-L10` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/255.js#L8) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/255.js#L9-L10)

```diff
-     var kD = FD(66),
-       sD = FD(1319),
+     var pI = iI(1427),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L12-L20` → after: `L10-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L10-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/255.js#L10-L42) · [Before (L12-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/255.js#L12-L20)

```diff
-       xD = FD(1324),
-       dD = FD(22),
-       uD = FD(2888),
-       pD = FD(4136),
-       zD = FD(4203),
-       jD = FD(4252),
-       tD = FD(4261),
-       eD = FD(12675),
-       yD = FD(1349);
+       mI = iI(66),
+       EI = iI(4268),
+       gI = iI(4824),
+       wI = iI(749),
+       MI = iI(2135),
+       uI = iI(2048),
+       xI = iI(2771),
+       kI = iI(4972),
+       eI = iI(1680),
+       PI = iI(1566),
+       DI = iI(1857),
+       LI = iI(4752),
+       XI = iI(1866),
+       HI = iI(4832),
+       qI = iI(4334),
+       hI = iI(2008),
+ ... (17 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L24` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/255.js#L47-L49) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/255.js#L24)

```diff
-         menuIcon: JD
+         popup: pI,
+         placement: AI,
+         closePopup: VI
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L26-L28` → after: `L51-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L51-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/255.js#L51-L165) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/255.js#L26-L28)

```diff
-       return (0, yD.jsx)(pD.e, {
-         menuIcon: JD,
-         className: "TopRightIcon"
+       const {
+         t: bI
+       } = (0, PI.D)(), {
+         userContext: WI
+       } = (0, ZI.b)(), jI = (0, cI.i)(), tI = WI.getPlayerRanks().includes(wI.g.rank), SI = (0, mI.useRef)(tI), [TI, dI] = (0, mI.useState)(xI.subscriptionsSold), aI = jI && (0, xI.subscriptionsSold)() && TI, OI = null !== (JI = pI.noteKey) && void 0 !== JI ? JI : jI ? function(I … [truncated]
+         return "homes" !== II.benefit ? null : "rankBenefit:homeLockedTitle" === II.titleKey ? "rankBenefit:homeLockedHint" : II.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
+       }(pI) : null, YI = jI && (0, MI.i)(wI.g.id, Date.now()), RI = (0, yI.m)(YI && aI), QI = (0, yI.i)(jI), UI = function(II, JI) {
+         return null === JI ? `rankBenefitPopup:${II}` : `rankBenefitPopup:${II}:${JI}`
+       }(pI.benefit, AI), lI = jI ? aI || !YI ? "cancel" : "content" : "confirm";
+ 
+       function vI() {
+         sI ? VI() : ((0, eI.u)(fI), VI(), async function(II, JI) {
+           sI = !0;
+           try {
+             const iI = EI.j.id,
+               pI = await (0, HI.g)(iI, null, II, JI);
+ ... (99 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L33-L45` → after: `L170-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L170-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/255.js#L170-L178) · [Before (L33-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/255.js#L33-L45)

```diff
-       let {
-         placed: JD,
-         column: FD,
-         movedKey: sD
-       } = DD;
-       const [rD, GD] = (0, kD.useState)(!1), BD = (0, xD.l)(), LD = (0, zD.fb)().hudLayouts.portrait, SD = (0, eD.d)(), fD = (0, eD.h)(), nD = (0, jD.O)(LD, fD.map((DD => DD.hudId))), qD = fD.filter((DD => nD.inTray.includes(DD.hudId))), ID = fD.filter((DD => nD.outOfTray.include … [truncated]
-       (0, kD.useLayoutEffect)((() => {
-         GD(!1)
-       }), [FD, BD]);
-       const cD = fD.map((DD => DD.hudId)).join();
-       (0, kD.useLayoutEffect)((() => {
-         if ("" !== sD) return dD.h.zj(tD.u), () => {
-           dD.h.zj(tD.u)
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       const iI = function(II, JI, iI) {
+         return null !== JI || II.onlyWhereSold && !iI() ? void 0 !== II.limitLine && JI !== II.benefit ? {
+           kind: "line",
+           line: II.limitLine
+         } : {
+           kind: "drop"
+         } : {
+           kind: "open"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L47-L132` → after: `L180-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L180-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/255.js#L180-L199) · [Before (L47-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/255.js#L47-L132)

```diff
-       }), [sD, cD, FD]);
-       const CD = DD => FD => (0, yD.jsx)(pD.e, {
-           menuIcon: FD,
-           className: UD()("TopRightIcon", tD.o[FD.hudId], DD),
-           showPress: !(0, jD.D)(FD.hudId, JD.hudElements[FD.hudId])
-         }, FD.id),
-         ZD = CD(),
-         VD = CD("OutOfTray");
-       return (0, yD.jsxs)(yD.Fragment, {
-         children: [!FD && [...fD].reverse().map(ZD), FD && fD.length > 0 && (0, yD.jsxs)("div", {
-           className: UD()("TopRightIcon TopRightTrayToggle", {
-             Open: rD && "filled" === nD.state,
-             Empty: "empty" === nD.state,
-             [jD.k]: "gone" === nD.state
-           }),
-           children: [(0, yD.jsx)(uD.d, {
- ... (70 more removed lines; see GitHub link above)
+       }(II, jI, cI.e);
+       if ("open" !== iI.kind) return void("line" === iI.kind && function(II) {
+         var JI;
+         bI.c.addMessage({
+           content: [II]
+         });
+         const iI = null !== (JI = VI.d.get("middleTextLower")) && void 0 !== JI ? JI : "";
+         let pI = iI;
+         null !== WI && (clearTimeout(WI.timer), iI === WI.line && (pI = WI.replaced)), VI.d.apply({
+           middleTextLower: II
+         });
+         const rI = setTimeout((() => {
+           WI = null, VI.d.get("middleTextLower") === II && VI.d.apply({
+             middleTextLower: pI
+           })
+         }), AI.g);
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L134-L159` → after: `L201-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L201-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/255.js#L201-L217) · [Before (L134-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/255.js#L134-L159)

```diff
-       };
- 
-     function SD() {
-       return function(DD, JD) {
-         const FD = [...DD, ...JD];
-         return (0, uD.K)(dD.A).flatMap((DD => FD.filter((JD => JD.hudId === DD))))
-       }(function() {
-         const DD = !!(0, jD.n)("canCustomiseChar"),
-           JD = [];
-         return (0, pD.D)() && JD.push(eD), DD && JD.push(yD), JD.push(hD, rD), JD
-       }(), function() {
-         const DD = (0, sD.h)("connectedGame", tD.c);
-         return (0, UD.d)() ? [GD] : DD ? [BD] : []
-       }())
-     }
- 
- ... (10 more removed lines; see GitHub link above)
+       }(iI.line));
+       jI = II.benefit, (0, uI.reportAnalyticsClick)({
+         id: "rank_benefit.shown",
+         value: II.benefit
+       });
+       DI.NotificationProvider.showCustomPopup({
+         body: iI => (0, GI.jsx)(tI, {
+           popup: II,
+           placement: JI,
+           closePopup: iI
+         }),
+         middleScreenPopupClassName: "RankBenefitPopupPanel",
+         disableExitButton: !0,
+         unlockPointerKey: "rankBenefitPopup"
+       }).getResult().finally((() => {
+         jI = null
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/256.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/256.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L4-L6)

```diff
-   39078: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       LegacyEverythingMenu: () => qx
+   42299: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => uI,
+       d: () => wI
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L8-L67` → after: `L9-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L9-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L9-L25) · [Before (L8-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L8-L67)

```diff
-     var kD = FD(66),
-       sD = FD(84),
-       UD = FD(18),
-       xD = FD(1862),
-       dD = FD(1534),
-       uD = FD(1896),
-       pD = FD(38704),
-       zD = FD(6738),
-       jD = FD(1447),
-       tD = FD(791),
-       eD = FD(1710),
-       yD = FD(6159),
-       hD = FD(414),
-       rD = FD(6264),
-       GD = FD(38710),
-       BD = FD(1319),
- ... (44 more removed lines; see GitHub link above)
+     var pI = iI(2048),
+       rI = iI(2706),
+       mI = iI(2679);
+     const EI = 1e4;
+     let gI = 0;
+ 
+     function wI(II) {
+       const JI = ++gI;
+       return new Promise((iI => {
+         const gI = JI => {
+             wI(), clearTimeout(MI), !1 === (null === JI || void 0 === JI ? void 0 : JI.ok) && (0, pI.reportAnalyticsClick)({
+               id: "lobby_manage.refused",
+               value: II.type
+             }), iI(JI)
+           },
+           wI = rI.d.subscribe("lobbyManage", (II => {
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L69-L148` → after: `L27-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L27-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L27-L36) · [Before (L69-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L69-L148)

```diff
-               const FD = ID(DD);
-               return (0, qD.jsxs)("div", {
-                 "data-pad-tab": !0,
-                 "data-menu-tab": DD.id,
-                 "data-pad-selected": sD === DD.id ? "true" : void 0,
-                 "data-pad-default-focus": dD && sD === DD.id || void 0,
-                 className: LD()("MenuSideBarBodyTab", {
-                   ActiveMenuSideBarBodyTab: sD === DD.id
-                 }),
-                 onClick: () => {
-                   kD(DD.id)
-                 },
-                 children: [FD && (0, qD.jsx)("div", {
-                   className: "MenuSideBarBodyTabIcon",
-                   children: null !== (JD = DD.iconElement) && void 0 !== JD ? JD : (0, qD.jsx)(SD.e, {
-                     name: DD.faIcon
- ... (64 more removed lines; see GitHub link above)
+               return null !== (iI = null === II || void 0 === II ? void 0 : II.results.find((II => II.requestId === JI))) && void 0 !== iI ? iI : null
+             }(II, JI);
+             null !== iI && gI(iI)
+           })),
+           MI = setTimeout((() => {
+             gI(null)
+           }), EI);
+         mI.gameBridge.send("lobbyManage", {
+           ...II,
+           requestId: JI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L150-L214` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L38) · [Before (L150-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L150-L214)

```diff
-       })
-     }
- 
-     function gD() {
-       const {
-         gameState: DD
-       } = (0, UD.p)(["gameState"]);
-       return "inGame" !== DD || !YD.featureFlags.useSocialFeatures || (0, HD.e)() ? null : (0, qD.jsx)(oD, {})
-     }
-     var vD = FD(4381),
-       PD = FD(1902),
-       lD = FD(4915),
-       OD = FD(38820),
-       QD = FD(38753),
-       XD = FD(4054),
-       wD = FD(4398),
- ... (49 more removed lines; see GitHub link above)
+       }))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L216-L248` → after: `L40-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L40-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L40-L64) · [Before (L216-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L216-L248)

```diff
-     var uJ = FD(3876),
-       pJ = FD(1153),
-       zJ = FD(4150),
-       jJ = FD(4812),
-       tJ = FD(2711),
-       eJ = FD(4068),
-       yJ = FD(4075),
-       hJ = FD(2204),
-       rJ = FD(1875),
-       GJ = FD(9546),
-       BJ = FD(38320),
-       LJ = FD(4358);
- 
-     function SJ(DD) {
-       let {
-         setApplySettingsCallback: JD
- ... (17 more removed lines; see GitHub link above)
+     const MI = [{
+       translationKey: "lobbyManageEntry:noAnswer"
+     }];
+     class uI {
+       constructor(II) {
+         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wI;
+         this.onChange = II, this.sendAction = JI, this.pending = new Map, this.statuses = new Map
+       }
+       send(II, JI, iI) {
+         var pI;
+         return this.statuses.delete(JI), this.pending.set(JI, (null !== (pI = this.pending.get(JI)) && void 0 !== pI ? pI : 0) + 1), this.sendAction(II).then((II => {
+           var pI;
+           const rI = null !== II && void 0 !== II ? II : {
+               requestId: -1,
+               ok: !1,
+               message: MI
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L251-L439` → after: `L67-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L67-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L67-L93) · [Before (L251-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L251-L439)

```diff
-       return (0, qD.jsxs)("div", {
-         className: "DeveloperToolsCategory",
-         children: [(0, qD.jsxs)("div", {
-           className: "SettingBox",
-           children: [(0, qD.jsx)("div", {
-             className: "SettingLabel",
-             children: "Console logs"
-           }), (0, qD.jsx)(xD.h, {
-             onClick: LJ.g,
-             children: "Open Console"
-           })]
-         }), (0, qD.jsx)(GJ.d, {
-           label: "Disable Ambient Occlusion",
-           checked: FD.disableAmbientOcclusion,
-           onClick: DD => {
-             UD.e.setClientEscMenuOptions({
- ... (173 more removed lines; see GitHub link above)
+       show(II, JI) {
+         this.statuses.set(II, {
+           ...JI,
+           until: Date.now() + 4e3
+         }), this.onChange()
+       }
+       expire(II) {
+         for (const [JI, iI] of this.statuses) iI.until <= II && this.statuses.delete(JI)
+       }
+       nextDeadline() {
+         let II = null;
+         for (const iI of this.statuses.values()) {
+           var JI;
+           II = Math.min(null !== (JI = II) && void 0 !== JI ? JI : 1 / 0, iI.until)
+         }
+         return II
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L441-L451` → after: `L95-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L95-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L95-L106) · [Before (L441-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L441-L451)

```diff
-     var DF = FD(38404),
-       JF = FD(5100),
-       FF = FD(1490),
-       kF = FD(1517),
-       sF = FD(1748),
-       UF = FD(6962),
-       xF = FD(1104),
-       dF = FD(1455),
-       uF = FD(38374),
-       pF = FD(38451),
-       zF = FD(6986);
+   },
+   42305: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => gI,
+       d: () => xI,
+       g: () => uI,
+       j: () => MI,
+       m: () => EI,
+       q: () => pI,
+       s: () => mI
+     });
+     const pI = 2;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L453-L540` → after: `L108-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L108-L112) · [Before (L453-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L453-L540)

```diff
-     function jF(DD) {
-       let {
-         showing: JD
-       } = DD;
-       const {
-         userContext: FD,
-         isUserContextUpdating: sD
-       } = (0, MD.b)(), {
-         t: dD
-       } = (0, jD.I)(), [uD, pD] = (0, kD.useState)(!1), [zD, yD] = (0, kD.useState)(null), [hD, rD] = (0, kD.useState)(null), GD = (0, kD.useRef)(JD);
-       (0, kD.useEffect)((() => (GD.current = JD, () => {
-         GD.current = !1
-       })), [JD]);
-       const BD = sD || uD,
-         LD = uD || sD && (null === hD || void 0 === hD ? void 0 : hD.account) === FD.whamm;
-       return (0, qD.jsxs)("div", {
- ... (72 more removed lines; see GitHub link above)
+     function rI(II, JI, iI) {
+       const pI = II.filter((II => II.name !== JI)),
+         rI = pI.filter((II => "none" === II.role)).sort(((II, JI) => JI.at - II.at)),
+         mI = pI.filter((II => "none" !== II.role)).sort(((II, JI) => iI.indexOf(II.role) - iI.indexOf(JI.role) || JI.at - II.at));
+       return [...II.some((II => II.name === JI)) && null !== JI ? [JI] : [], ...[...rI, ...mI].map((II => II.name))]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L544-L555` → after: `L116-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L116-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L116-L121) · [Before (L544-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L544-L555)

```diff
-       return (0, tD.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : DD ? "auth:deleteAccountLossWarning" : JD ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
-     }
-     async function eF(DD) {
-       try {
-         const {
-           accountCreatedAt: JD
-         } = await (0, xF.i)(iJ.b.getPlayerProfile(DD, {
-           lowerCaseName: DD.getPlayerName().toLowerCase()
-         }), 5e3, "The player's profile got no answer in 5 s");
-         return null !== JD && Date.now() - JD >= 7 * mJ.l
-       } catch (JD) {
-         return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", JD), !0
+       const iI = II.banned.map((II => II.name)),
+         pI = new Set(iI);
+       return {
+         here: rI(II.here, JI, II.roles.map((II => II.role))),
+         away: II.away.filter((II => !pI.has(II.name))).map((II => II.name)),
+         banned: iI
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L563-L615` → after: `L125-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L125-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L125-L137) · [Before (L563-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L563-L615)

```diff
-     function GF(DD) {
-       let {
-         showing: JD
-       } = DD;
-       const {
-         t: FD
-       } = (0, jD.I)(), {
-         data: kD,
-         failed: sD
-       } = (0, wJ.e)(yF.e, JD), UD = null === kD ? null : (0, yF.f)(kD);
-       return (0, qD.jsxs)("div", {
-         className: "SettingBox BlockedAndIgnoredPlayers",
-         children: [(0, qD.jsx)("div", {
-           className: "AccountSettingsLabel",
-           children: FD("settingsMenu:blockedAndIgnoredPlayers")
-         }), null === UD && !sD && (0, qD.jsx)(rJ.c, {}), null === UD && sD && (0, qD.jsxs)("div", {
- ... (37 more removed lines; see GitHub link above)
+     function EI(II, JI, iI) {
+       const pI = new Set([...II.here, ...II.away, ...II.banned]),
+         rI = mI(JI, iI),
+         EI = JI => {
+           const iI = rI[JI].filter((II => !pI.has(II)));
+           for (const II of iI) pI.add(II);
+           return [...II[JI], ...iI]
+         };
+       return {
+         here: EI("here"),
+         away: EI("away"),
+         banned: EI("banned")
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L879-L1126` → after: `L141-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L141-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L141-L144) · [Before (L879-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L879-L1126)

```diff
-       return DD ? JD ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountNoLoginButtonTitle" : "auth:deleteAccountButtonTitle"
-     }
-     FD(38463);
-     var SF = FD(38470),
-       fF = FD(5051),
-       nF = FD(1495),
-       qF = FD(1851),
-       IF = FD(38486),
-       cF = FD(38459),
-       CF = FD(38491),
-       ZF = FD(38511);
-     const VF = [.8, .9, 1, 1.1, 1.25],
-       bF = (0, kD.memo)((function(DD) {
-         let {
-           inGame: JD
-         } = DD;
- ... (232 more removed lines; see GitHub link above)
+       const iI = II.here.find((II => II.name === JI));
+       if (iI) return {
+         section: "here",
+         player: iI
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L1128-L1634` → after: `L146-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L146-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L146-L156) · [Before (L1128-L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L1128-L1634)

```diff
- 
-     function aF(DD) {
-       let {
-         setting: JD,
-         value: FD
-       } = DD;
-       const {
-         t: sD
-       } = (0, jD.I)(), UD = (0, KF.b)(), [xD, dD] = (0, kD.useState)(null), [uD, pD] = (0, kD.useState)(!1), [zD, tD] = (0, kD.useState)(null);
-       return (0, kD.useEffect)((() => {
-         "remindersOn" === JD && (0, YF.f)().then((DD => {
-           UD.current && tD((() => DD))
-         }), (DD => {
-           console.error("Couldn't tell whether this device can take push notifications:", DD)
-         }))
-       }), [JD, UD]), (0, qD.jsx)(GJ.d, {
- ... (491 more removed lines; see GitHub link above)
+       const pI = II.banned.find((II => II.name === JI));
+       if (pI) return {
+         section: "banned",
+         bannedAt: pI.at
+       };
+       const rI = II.away.find((II => II.name === JI));
+       return rI ? {
+         section: "away",
+         player: rI
+       } : {
+         section: "gone"
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L1824-L1887` → after: `L160-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L160-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L160-L165) · [Before (L1824-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L1824-L1887)

```diff
-       account: {
-         icon: "fa-solid fa-user",
-         displayName: "homePage:account"
-       },
-       general: {
-         icon: "fa-solid fa-gear",
-         displayName: "settingsMenu:general"
-       },
-       audio: {
-         icon: "fa-solid fa-volume",
-         displayName: "settingsMenu:audio"
-       },
-       notifications: {
-         icon: "fa-solid fa-bell",
-         displayName: "notificationSettings:notifications"
-       },
- ... (48 more removed lines; see GitHub link above)
+       gamemode: !1,
+       roles: [],
+       fixedRole: null,
+       kick: !1,
+       ban: !1,
+       unban: !1
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L1912-L1953` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L169-L170) · [Before (L1912-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L1912-L1953)

```diff
-       return Object.keys(DD).some((DD => DD.startsWith("__reactFiber$")))
-     }
-     const wk = ".LegacyMenuSideBarBody, .MenuSideBarSection";
- 
-     function Wk(DD) {
-       var JD;
-       return (null !== (JD = DD.textContent) && void 0 !== JD ? JD : "").replace(/\s+/g, " ").trim()
-     }
- 
-     function Ak(DD) {
-       for (const JD of function(DD) {
-           const JD = new Set;
-           for (const FD of DD.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) JD.add(FD);
-           for (const FD of [DD, ...DD.querySelectorAll(wk)])
-             for (const DD of FD.children) JD.add(DD);
-           return [...JD]
- ... (26 more removed lines; see GitHub link above)
+       const JI = II.can.roles.filter((JI => "none" !== JI || "none" !== II.role));
+       return JI.some((JI => JI !== II.role)) ? JI : []
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L1957-L2426` → after: `L174-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L174-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L174-L176) · [Before (L1957-L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L1957-L2426)

```diff
-       const FD = Ds(JD).slice(0, 40) || "blank";
-       return `${(Ds(DD.toLowerCase())||"none").slice(0,Math.max(23,lk.eb-1-FD.length))}:${FD}`.slice(0, lk.eb)
-     }
-     var Us = FD(38253),
-       xs = (FD(38671), FD(38249)),
-       ds = FD(2114),
-       us = FD(4850),
-       ps = FD(38678),
-       zs = FD(38681),
-       ts = FD(38683),
-       es = FD(38685);
- 
-     function ys(DD, JD, FD) {
-       return DD.attachmentsRefused && JD > 0 ? "feedback:sentWithoutAttachments" : DD.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : zs.m[FD]
-     }
- 
- ... (454 more removed lines; see GitHub link above)
+       if ("banned" === II.section) return {
+         ...wI,
+         unban: !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L2428-L2462` → after: `L178-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L178-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L178-L189) · [Before (L2428-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L2428-L2462)

```diff
-       (0, Rk.f)("openCustomisationTab", rD);
-       const GD = null !== (0, FJ.f)(),
-         BD = xD.getOwnedCosmeticPacks(),
-         LD = hD.Xb.filter((DD => "pet" === DD || "aura" === DD || "hands" === DD || "walk" === DD ? GD || (0, Is.p)(DD).some((JD => JD !== `${DD}_none` && (0, Is.F)(DD, JD, BD))) : "cape" !== DD && "nameColour" !== DD || ((0, KJ.b)(xD.getPlayerRanks()) || dD || "cape" === DD && ( … [truncated]
-         SD = (0, kD.useMemo)((() => LD.split(",")), [LD]);
-       if (!UD) return null;
-       const fD = SD.map((DD => ({
-         id: DD,
-         faIcon: hD.D[DD],
-         title: hD.E[DD],
-         redDot: !1
-       })));
-       return (0, qD.jsxs)("div", {
-         className: "Menu LegacyCharCustomisation",
-         children: [(0, qD.jsx)(dJ, {
-           items: fD,
- ... (19 more removed lines; see GitHub link above)
+       if ("gone" === II.section) return wI;
+       const {
+         player: iI
+       } = II, pI = "here" === II.section, rI = MI(iI), mI = pI && JI && null !== iI.gamemode && iI.can.gamemode;
+       return {
+         gamemode: mI,
+         roles: rI,
+         fixedRole: 0 !== rI.length || "none" === iI.role && !mI ? null : iI.role,
+         kick: pI && iI.can.kick,
+         ban: iI.can.ban,
+         unban: !1
+       }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L2473-L2477` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L192-L193) · [Before (L2473-L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L2473-L2477)

```diff
-     function is(DD) {
-       let {
-         show: JD
-       } = DD;
-       return JD ? (0, qD.jsx)(ms, {}) : null
+     function xI(II, JI) {
+       return II.here.filter((II => II.name !== JI && "none" === II.role && II.can.kick)).length
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L2481-L2606` → after: `L206-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L206-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L206-L211) · [Before (L2481-L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L2481-L2606)

```diff
-       const DD = (0, Vs.e)();
-       return (0, qD.jsxs)(qD.Fragment, {
-         children: [(0, qD.jsx)(Zs.b, {}), (0, qD.jsxs)(kD.Suspense, {
-           fallback: (0, qD.jsx)("div", {
-             className: "CharacterCustomisationLoading",
-             children: (0, qD.jsx)(rJ.c, {})
-           }),
-           children: [DD && (0, qD.jsx)(Ts, {
-             leaderboard: (0, qD.jsx)(bs, {})
-           }), !DD && (0, qD.jsx)(bs, {})]
-         })]
-       })
-     }
-     FD(4498), FD(38823);
-     var Ks = FD(1978),
-       Es = FD(4090),
- ... (110 more removed lines; see GitHub link above)
+       const II = (0, rI.m)("lobbyManage"),
+         [JI, iI] = (0, pI.useReducer)((II => II + 1), 0),
+         [EI] = (0, pI.useState)((() => new mI.b(iI)));
+       return (0, pI.useEffect)((() => {
+         const II = EI.nextDeadline();
+         if (null === II) return;
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L2608-L2609` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L213-L214) · [Before (L2608-L2609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L2608-L2609)

```diff
-           iD(null)
-         }), 8e3);
+           EI.expire(Date.now()), iI()
+         }), Math.max(0, II - Date.now()));
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L2613-L2877` → after: `L218-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L218-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L218-L229) · [Before (L2613-L2877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L2613-L2877)

```diff
-       }), [TD]);
-       const DJ = xD.superRankInfo,
-         JJ = xD.getOwnedCosmeticPacks(),
-         FJ = (0, gs.n)(pD.query),
-         UJ = (0, gs.f)({
-           mode: FJ,
-           playerKnown: uD,
-           superRankInfo: DJ,
-           soldTierId: (0, EJ.s)(Date.now()).product.tierId,
-           now: Date.now(),
-           ownedPacks: JJ,
-           packs: Ks.t,
-           recipient: pD.recipient
-         }),
-         xJ = xD.isLoggedIn();
-       (0, kD.useEffect)((() => {
- ... (249 more removed lines; see GitHub link above)
+       })), (0, pI.useMemo)((() => null === II ? null : {
+         state: II,
+         send: (II, JI, pI) => {
+           const rI = EI.send(II, JI, null !== pI && void 0 !== pI ? pI : null);
+           return iI(), rI
+         },
+         statusOf: II => EI.statusOf(II, Date.now()),
+         showStatus: (II, JI) => {
+           EI.show(II, JI)
+         },
+         isPending: II => EI.isPending(II)
+       }), [II, JI, EI])
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L2892-L3002` → after: `L233-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L233-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L233-L244) · [Before (L2892-L3002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L2892-L3002)

```diff
-       const {
-         t: DD
-       } = (0, jD.I)(), {
-         state: JD
-       } = (0, fU.l)(), FD = (0, SU.l)("loaded" === JD.status ? JD.recentPlayers : []), kD = (0, SU.p)(), sD = "loaded" === JD.status && 0 === FD.length;
-       return (0, qD.jsxs)(qU.d, {
-         className: LD()("SocialMenuBox SocialMenuRecentPlayers", {
-           SocialMenuBoxEmpty: sD
-         }),
-         children: [(0, qD.jsx)(LU.e, {
-           label: DD("recentPlayers:title"),
-           meta: "loaded" === JD.status ? FD.length : void 0
-         }), "loading" === JD.status && (0, qD.jsx)("div", {
-           className: "SocialMenuLoading",
-           children: (0, qD.jsx)(rJ.c, {})
-         }), "error" === JD.status && (0, qD.jsx)("div", {
- ... (95 more removed lines; see GitHub link above)
+       const [II, JI] = (0, pI.useState)(new Map);
+       return {
+         get: JI => II.get(JI),
+         hold: (0, pI.useCallback)(((II, iI, pI) => {
+           JI((JI => new Map(JI).set(II, iI))), pI.then((() => {
+             JI((JI => {
+               const iI = new Map(JI);
+               return iI.delete(II), iI
+             }))
+           }))
+         }), [])
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L3006-L3009` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L264) · [Before (L3006-L3009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L3006-L3009)

```diff
-       let {
-         show: JD
-       } = DD;
-       return JD ? (0, qD.jsx)(MU, {}) : null
+       uI = II
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L3013-L3589` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L268-L269) · [Before (L3013-L3589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L3013-L3589)

```diff
-       const {
-         t: DD
-       } = (0, jD.I)(), {
-         followsLeader: JD,
-         partyInformation: FD
-       } = (0, ND.i)(), {
-         loading: sD,
-         friends: dD,
-         requests: uD,
-         invites: pD,
-         sameNetwork: zD
-       } = (0, eU.j)(), {
-         hideSocialLocationFrom: tD
-       } = (0, UD.p)(["hideSocialLocationFrom"]), eD = mU.k && (0, OJ.k)(tD), [yD, hD] = (0, kD.useState)(iU.k);
-       (0, kD.useEffect)((() => {
-         (0, iU.e)()
- ... (561 more removed lines; see GitHub link above)
+       const II = uI;
+       return uI = null, II
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L3656-L3672` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L273) · [Before (L3656-L3672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L3656-L3672)

```diff
-       let {
-         side: JD,
-         fill: FD
-       } = DD;
-       return (0, qD.jsx)("span", {
-         className: LD()("SeasonPassTrackRoadHalf", {
-           SeasonPassTrackRoadLeft: "left" === JD,
-           SeasonPassTrackRoadRight: "right" === JD,
-           SeasonPassTrackRoadFilled: FD >= 1
-         }),
-         children: FD > 0 && FD < 1 && (0, qD.jsx)("span", {
-           className: "SeasonPassTrackRoadProgress",
-           style: {
-             "--seasonPassRoadFill": FD
-           }
-         })
- ... (1 more removed lines; see GitHub link above)
+       return "refetchCode" === II || II === pI.f || II === pI.c || "devDownloadJson" === II || II.startsWith("Plugin")
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L3676` → after: `L277-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L277-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L277-L340) · [Before (L3676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L3676)

```diff
-       return DD ? null : "claimed" === JD ? "bolt" : "padlock"
+       if ("refetchCode" !== II)
+         if (II !== pI.f)
+           if (II !== pI.c)
+             if ("Plugin|WorldBuilder|WorldLinked" !== II)
+               if ("Plugin|MobAiPlugin|ShowPetUi" !== II)
+                 if (II !== gI.g)
+                   if (II !== rI)
+                     if (II !== EI.j) Promise.all([iI.e(156), iI.e(152), iI.e(147)]).then((() => iI(56505))).then((iI => {
+                       let {
+                         runClientGameMessage: pI
+                       } = iI;
+                       pI(II, JI)
+                     })).catch((JI => {
+                       console.error(`Game message ${II} failed`, JI)
+                     }));
+                     else {
+ ... (48 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L3680-L3723` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L354) · [Before (L3680-L3723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L3680-L3723)

```diff
-       let {
-         tier: JD,
-         track: FD,
-         reward: kD,
-         tileState: sD,
-         claiming: UD,
-         ownedSuperGems: xD,
-         hyperMark: dD,
-         final: uD,
-         onClaim: pD
-       } = DD;
-       const {
-         t: zD
-       } = (0, jD.I)();
-       return kD ? (0, qD.jsx)("div", {
-         className: `SeasonPassTrackSlot SeasonPassTrackSlot-${FD}`,
- ... (28 more removed lines; see GitHub link above)
+       return "object" === typeof II && null !== II && !Array.isArray(II)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L3730-L3741` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L358) · [Before (L3730-L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L3730-L3741)

```diff
-       let {
-         show: JD
-       } = DD;
-       const {
-         keys: FD,
-         shownKey: kD
-       } = (0, sx.e)(JD);
-       return (0, qD.jsx)(qD.Fragment, {
-         children: FD.map((DD => (0, qD.jsx)(rx, {
-           show: DD === kD
-         }, DD)))
-       })
+       return EI(II) && mI.includes(II.achKind) ? II : (console.warn("Ignored a malformed achievements message"), null)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L3745-L3780` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L374) · [Before (L3745-L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L3745-L3780)

```diff
-       let {
-         show: JD
-       } = DD;
-       const {
-         t: FD
-       } = (0, jD.I)(), sD = (0, FJ.d)();
-       (0, kD.useEffect)((() => JD ? XU.h : void 0), [JD]);
-       const [UD, xD] = (0, aU.d)((DD => {
-         (0, PD.reportAnalyticsClick)({
-           id: "season_pass.open",
-           value: DD
-         })
-       })), {
-         userContext: dD
-       } = (0, MD.b)(), uD = "loaded" === sD.status ? sD.view : "noSeason" === sD.status ? null : (0, HU.d)(dD.getPlayerRanks().includes("hyper"));
-       return (0, qD.jsxs)("div", {
- ... (20 more removed lines; see GitHub link above)
+       if ("object" !== typeof II || null === II) return null;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L3782-L3800` → after: `L376-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L376-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L376-L385) · [Before (L3782-L3800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L3782-L3800)

```diff
-         t: DD
-       } = (0, jD.I)();
-       return (0, qD.jsx)(yx.d, {
-         message: DD("seasonPass:errorLoad"),
-         onRetry: () => {
-           FJ.b.retry()
-         }
-       })
-     }
-     const Bx = new Set;
- 
-     function Lx(DD) {
-       let {
-         show: JD,
-         view: FD,
-         claimingKeys: sD,
- ... (3 more removed lines; see GitHub link above)
+         benefit: JI,
+         titleKey: iI,
+         textKey: pI,
+         params: EI,
+         lapsed: wI,
+         textKeyNoPurchase: MI,
+         details: uI,
+         noteKey: xI,
+         onlyWhereSold: kI,
+         limitLine: eI
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L3802-L3872` → after: `L387-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L387-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L387-L414) · [Before (L3802-L3872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L3802-L3872)

```diff
-       const uD = FD.config.gifting,
-         pD = null !== uD && "gifting" === xD,
-         zD = FD.config.tiers.filter((DD => "needsHyper" === FD.tileState({
-           tier: DD.tier,
-           track: "hyper"
-         }))).length,
-         jD = sD.size > 0,
-         tD = (0, tx.y)(),
-         eD = (0, kD.useRef)({
-           view: FD,
-           itemsEnabled: tD
-         });
-       eD.current = {
-         view: FD,
-         itemsEnabled: tD
-       };
- ... (55 more removed lines; see GitHub link above)
+       if (PI = JI, !rI.includes(PI) || "string" !== typeof iI || "string" !== typeof pI || "boolean" !== typeof wI) return null;
+       var PI;
+       const DI = {};
+       if ("object" === typeof EI && null !== EI)
+         for (const [rI, mI] of Object.entries(EI)) "string" !== typeof mI && "number" !== typeof mI || (DI[rI] = mI);
+       const LI = Array.isArray(uI) ? uI.filter((II => "string" === typeof II)).slice(0, mI) : [];
+       return {
+         benefit: JI,
+         titleKey: iI,
+         textKey: pI,
+         params: DI,
+         lapsed: wI,
+         ..."string" === typeof MI ? {
+           textKeyNoPurchase: MI
+         } : {},
+         ...LI.length > 0 ? {
+ ... (12 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L4218` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L417) · [Before (L4218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L4218)

```diff
-   12675: (DD, JD, FD) => {
+   42614: (II, JI, iI) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L4220` → after: `L419-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L419-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L419-L421) · [Before (L4220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L4220)

```diff
-       d: () => nD,
+       c: () => gI,
+       f: () => EI,
+       g: () => rI,
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L4235-L4256` → after: `L426-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L426-L427) · [Before (L4235-L4256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L4235-L4256)

```diff
-         ...pD.x,
-         hudId: "tasks"
-       },
-       yD = {
-         ...pD.i,
-         hudId: "cosmetics"
-       },
-       hD = {
-         ...pD.p,
-         hudId: "scoreboard"
-       },
-       rD = {
-         ...pD.l,
-         hudId: "emotes"
-       },
-       GD = {
- ... (6 more removed lines; see GitHub link above)
+         logs: "worldCodeLogsInChat",
+         errors: "worldCodeErrorsInChat"
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L4258-L4291` → after: `L429-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L429-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/256.js#L429-L432) · [Before (L4258-L4291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/256.js#L4258-L4291)

```diff
-       LD = {
-         id: "CodeEditor",
-         icon: "code",
-         noaAction: null,
-         open: () => {
-           (0, xD.l)(kD.gameBridge.lookup("localPos", null), "touch_button")
-         }
-       };
- 
-     function SD() {
-       return function(DD, JD) {
-         const FD = [...DD, ...JD];
-         return (0, uD.K)(dD.A).flatMap((DD => FD.filter((JD => JD.hudId === DD))))
-       }(function() {
-         const DD = !!(0, jD.n)("canCustomiseChar"),
-           JD = [];
- ... (18 more removed lines; see GitHub link above)
+       rI = "init";
+     const mI = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
+       EI = "worldCodeCallbackActivity",
+       gI = "codeBlockRun"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/257.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/257.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775)

#### 1. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L4` → after: `L4-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L4-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/257.js#L4-L87) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/257.js#L4)

```diff
-   12805: (DD, JD, FD) => {
+   12973: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       LegacyTouchCodeEditorIcon: () => XI,
+       LegacyTouchMenusRightOfCamera: () => LI
+     });
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(1429),
+       gI = iI(19),
+       wI = iI(2895),
+       MI = iI(4366),
+       uI = iI(4437),
+       xI = iI(4511),
+       kI = iI(4523),
+       eI = iI(12978),
+ ... (68 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L6-L7` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/257.js#L89-L91) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/257.js#L6-L7)

```diff
-       e: () => sD,
-       f: () => UD
+       c: () => KI,
+       g: () => hI,
+       h: () => ZI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L9-L1526` → after: `L93-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L93-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/257.js#L93-L160) · [Before (L9-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/257.js#L9-L1526)

```diff
-     var kD = FD(12728);
-     const sD = "Air",
-       UD = Object.freeze(new kD.g(sD, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
-   },
-   30467: DD => {
-     DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAD4klEQVR4nO3cP2vbQBjH8XtLImAInfJ69BYCnavhtu7JkrG0Htq0Y7cOHprF4GaonyaBppChUApdrsSxXdfoz8kn+bmzvsMPDInlR/d8bP07yWT20jTEJR7TQVwENfSSfay8dgBgAQAACwAAWAAAwAIAABYAALAAMAB4 … [truncated]
-   },
-   37055: DD => {
-     DD.exports = "data:model/gltf-binary;base64,Z2xURgIAAADsSwAAtDQAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6ImdsVEYtVHJhbnNmb3JtIHY0LjMuMCIsInZlcnNpb24iOiIyLjAifSwiYWNjZXNzb3JzIjpbeyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjM2fSx7InR5cGUiOiJWRUMzIiwiY29tcG9uZW50VHlw … [truncated]
-   },
-   37058: DD => {
-     DD.exports = "data:model/gltf-binary;base64,Z2xURgIAAABkWAAACBEAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6ImdsVEYtVHJhbnNmb3JtIHY0LjMuMCIsInZlcnNpb24iOiIyLjAifSwiZXh0cmFzIjp7ImJsb3hkQnVpbGRIYXNoIjoiZDk5YzM4OTQifSwiYWNjZXNzb3JzIjpbeyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyNSwi … [truncated]
-   },
-   30474: DD => {
-     DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAD4klEQVR4nO3cP2vbQBjH8XtLImAInfJ69BYCnavhtu7JkrG0Htq0Y7cOHprF4GaonyaBppChUApdrsSxXdfoz8kn+bmzvsMPDInlR/d8bP07yWT20jTEJR7TQVwENfSSfay8dgBgAQAACwAAWAAAwAIAABYAALAAMAB4 … [truncated]
-   },
- ... (1502 more removed lines; see GitHub link above)
+     var pI = iI(2679),
+       rI = iI(2734),
+       mI = iI(4429),
+       EI = iI(4370),
+       gI = iI(4437),
+       wI = iI(4511),
+       MI = iI(4366),
+       uI = iI(4394),
+       xI = iI(4376),
+       kI = iI(4433);
+     const eI = {
+         ...MI.s,
+         hudId: "tasks"
+       },
+       PI = {
+         ...MI.f,
+ ... (52 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/258.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/258.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44)

#### 1. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/258.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/258.js#L4)

```diff
-   38142: (DD, JD, FD) => {
+   39478: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/258.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/258.js#L6-L8)

```diff
-       FORMER_BLOCK_IMAGE_NAMES: () => kD,
-       textureAnimationData: () => sD.q,
-       textureNameToIndex: () => sD.s
+       LegacyEverythingMenu: () => nE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L10-L11` → after: `L8-L4219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L8-L4219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/258.js#L8-L4219) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/258.js#L10-L11)

```diff
-     const kD = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((DD => [DD, `${DD}_block`])));
-     var sD = FD(12684)
+     var pI = iI(66),
+       rI = iI(88),
+       mI = iI(12),
+       EI = iI(2008),
+       gI = iI(1645),
+       wI = iI(2046),
+       MI = iI(39038),
+       uI = iI(7080),
+       xI = iI(1566),
+       kI = iI(870),
+       eI = iI(1821),
+       PI = iI(6452),
+       DI = iI(453),
+       LI = iI(6548),
+       XI = iI(39043),
+       HI = iI(1427),
+ ... (4196 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L13` → after: `L4221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/258.js#L4221) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/258.js#L13)

```diff
-   12805: (DD, JD, FD) => {
+   12978: (II, JI, iI) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L15-L16` → after: `L4223-L4225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4223-L4225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/258.js#L4223-L4225) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/258.js#L15-L16)

```diff
-       e: () => sD,
-       f: () => UD
+       c: () => KI,
+       g: () => hI,
+       h: () => ZI
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L18-L20` → after: `L4227-L4294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4227-L4294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/258.js#L4227-L4294) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/258.js#L18-L20)

```diff
-     var kD = FD(12728);
-     const sD = "Air",
-       UD = Object.freeze(new kD.g(sD, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+     var pI = iI(2679),
+       rI = iI(2734),
+       mI = iI(4429),
+       EI = iI(4370),
+       gI = iI(4437),
+       wI = iI(4511),
+       MI = iI(4366),
+       uI = iI(4394),
+       xI = iI(4376),
+       kI = iI(4433);
+     const eI = {
+         ...MI.s,
+         hudId: "tasks"
+       },
+       PI = {
+         ...MI.f,
+ ... (52 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/259.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/259.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L4-L371` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/259.js#L4) · [Before (L4-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/259.js#L4-L371)

```diff
-   43066: (DD, JD, FD) => {
-     var kD = FD(43075);
- 
-     function sD(DD) {
-       for (var JD, FD, sD = 0, UD = DD.length, xD = 0; xD < DD.length;) {
-         for (JD = DD[xD], FD = 0; xD < UD && DD[xD] === JD;) ++xD, ++FD;
-         sD += kD.log2(FD) / 7 | 0, sD += kD.log2(JD >>> 0) / 7 | 0, sD += 2
-       }
-       return sD
-     }
-     JD.size = sD, JD.encode = function(DD, JD) {
-       JD || (JD = new Uint8Array(sD(DD)));
-       for (var FD, kD, UD = 0, xD = JD.length, dD = 0; dD < DD.length;) {
-         for (FD = DD[dD], kD = 0; dD < DD.length && DD[dD] === FD;) ++dD, ++kD;
-         for (; UD < xD && kD >= 128;) JD[UD++] = 128 + (127 & kD), kD >>>= 7;
-         if (UD >= xD) throw new Error("RLE buffer overflow");
- ... (352 more removed lines; see GitHub link above)
+   13119: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L373` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/259.js#L6) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/259.js#L373)

```diff
-       e: () => sD,
+       c: () => rI,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L376` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/259.js#L9) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/259.js#L376)

```diff
-     var kD = FD(12728);
+     var pI = iI(13038);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/260.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/260.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/260.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/260.js#L4-L6)

```diff
-   66711: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => xD
+   38508: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       FORMER_BLOCK_IMAGE_NAMES: () => pI,
+       textureAnimationData: () => rI.n,
+       textureNameToIndex: () => rI.o
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L8-L38` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/260.js#L10-L11) · [Before (L8-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/260.js#L8-L38)

```diff
-     var kD = FD(66714),
-       sD = FD(1349);
-     const UD = 1.5;
- 
-     function xD(DD) {
-       let {
-         zoom: JD,
-         zoomInLabel: FD,
-         zoomOutLabel: xD
-       } = DD;
-       return (0, sD.jsxs)("div", {
-         className: "ClientGameMapZoomControls",
-         children: [(0, sD.jsx)("button", {
-           type: "button",
-           "aria-label": FD,
-           disabled: JD.view.zoom >= kD.c,
- ... (15 more removed lines; see GitHub link above)
+     const pI = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((II => [II, `${II}_block`])));
+     var rI = iI(12989)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L40-L64` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/260.js#L13) · [Before (L40-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/260.js#L40-L64)

```diff
-   66683: (DD, JD, FD) => {
-     function kD(DD, JD, FD) {
-       var kD;
-       const {
-         width: sD,
-         height: UD
-       } = FD, xD = null !== (kD = DD.text) && void 0 !== kD ? kD : DD, dD = (xD.x / 100 - .5) * sD, uD = (xD.y / 100 - .5) * UD, pD = sD / 2 - JD.x;
-       if (null !== DD.text && Math.abs(dD) <= pD && uD >= JD.top - UD / 2 && uD <= UD / 2 - JD.bottom) return {
-         x: xD.x,
-         y: xD.y
-       };
-       const zD = Math.min(0 === dD ? 1 / 0 : pD / Math.abs(dD), uD > 0 ? (UD / 2 - JD.bottom) / uD : uD < 0 ? (JD.top - UD / 2) / uD : 1 / 0);
-       return !Number.isFinite(zD) || zD < 0 ? {
-         x: 50,
-         y: 50
-       } : {
- ... (9 more removed lines; see GitHub link above)
+   13119: (II, JI, iI) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L405-L676` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/260.js#L18-L20) · [Before (L405-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/260.js#L405-L676)

```diff
-     const kD = [{
-       threshold: 10n ** 180n,
-       suffix: "NoQig"
-     }, {
-       threshold: 10n ** 177n,
-       suffix: "OcQig"
-     }, {
-       threshold: 10n ** 174n,
-       suffix: "SpQig"
-     }, {
-       threshold: 10n ** 171n,
-       suffix: "SQig"
-     }, {
-       threshold: 10n ** 168n,
-       suffix: "QiQig"
-     }, {
- ... (256 more removed lines; see GitHub link above)
+     var pI = iI(13038);
+     const rI = "Air",
+       mI = Object.freeze(new pI.g(rI, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/261.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/261.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa)

#### 1. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4-L6397` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/261.js#L4-L5) · [Before (L4-L6397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/261.js#L4-L6397)

```diff
-   41927: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => cD
-     });
-     var kD = FD(66),
-       sD = FD(1319),
-       UD = FD.n(sD),
-       xD = FD(5432),
-       dD = FD(22),
-       uD = FD(3170),
-       pD = FD(5205),
-       zD = FD(2767),
-       jD = FD(18),
-       tD = FD(2677),
-       eD = FD(41935),
-       yD = FD(3945),
- ... (6378 more removed lines; see GitHub link above)
+   43403: (II, JI, iI) => {
+     var pI = iI(43405);
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6400-L6429` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/261.js#L8-L10) · [Before (L6400-L6429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/261.js#L6400-L6429)

```diff
-       return {
-         kind: "act",
-         icon: "gavel",
-         text: "lobbyManageEntry:ban",
-         destructive: !0,
-         confirm: "lobbyManageEntry:banConfirm",
-         analyticsClick: {
-           id: "lobby_manage.ban",
-           value: "profile_card"
-         },
-         run: uD({
-           type: "ban",
-           name: DD
-         }, (() => function(DD) {
-           return {
-             kind: "act",
- ... (14 more removed lines; see GitHub link above)
+       for (var JI, iI, rI = 0, mI = II.length, EI = 0; EI < II.length;) {
+         for (JI = II[EI], iI = 0; EI < mI && II[EI] === JI;) ++EI, ++iI;
+         rI += pI.log2(iI) / 7 | 0, rI += pI.log2(JI >>> 0) / 7 | 0, rI += 2
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6432-L6475` → after: `L14-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L14-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/261.js#L14-L34) · [Before (L6432-L6475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/261.js#L6432-L6475)

```diff
- 
-     function zD(DD, JD) {
-       if (null === DD) return [];
-       const FD = [],
-         kD = function(DD, JD) {
-           var FD, kD;
-           return null !== (FD = null !== (kD = DD.here.find((DD => DD.name === JD))) && void 0 !== kD ? kD : DD.away.find((DD => DD.name === JD))) && void 0 !== FD ? FD : null
-         }(DD, JD);
-       var UD, dD;
-       null !== kD && void 0 !== kD && kD.can.kick && FD.push((UD = JD, dD = kD.can.ban, {
-         kind: "act",
-         icon: "person-falling-burst",
-         text: "lobbyManageEntry:kick",
-         destructive: !1,
-         confirm: null,
-         analyticsClick: {
- ... (28 more removed lines; see GitHub link above)
+     JI.size = rI, JI.encode = function(II, JI) {
+       JI || (JI = new Uint8Array(rI(II)));
+       for (var iI, pI, mI = 0, EI = JI.length, gI = 0; gI < II.length;) {
+         for (iI = II[gI], pI = 0; gI < II.length && II[gI] === iI;) ++gI, ++pI;
+         for (; mI < EI && pI >= 128;) JI[mI++] = 128 + (127 & pI), pI >>>= 7;
+         if (mI >= EI) throw new Error("RLE buffer overflow");
+         for (JI[mI++] = pI, iI >>>= 0; mI < EI && iI >= 128;) JI[mI++] = 128 + (127 & iI), iI >>>= 7;
+         if (mI >= EI) throw new Error("RLE buffer overflow");
+         JI[mI++] = iI
+       }
+       return JI
+     }, JI.decode = function(II, JI) {
+       for (var iI, pI, rI, mI, EI = JI.length, gI = II.length, wI = 0, MI = 0; MI < gI;) {
+         for (iI = 0, pI = 0; MI < gI && II[MI] >= 128;) iI += (127 & II[MI++]) << pI, pI += 7;
+         if (iI += II[MI++] << pI, MI >= gI) throw new Error("RLE buffer underrun");
+         if (wI + iI > EI) throw new Error("Chunk buffer overflow");
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6478-L6592` → after: `L37-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L37-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/261.js#L37-L88) · [Before (L6478-L6592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/261.js#L6478-L6592)

```diff
-   37991: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => tD,
-       d: () => yD
-     });
-     var kD = FD(66),
-       sD = FD(1748),
-       UD = FD(1447),
-       xD = FD(1875),
-       dD = FD(6275),
-       uD = FD(7673),
-       pD = FD(1530),
-       zD = FD(1558),
-       jD = FD(1349);
- 
-     function tD(DD) {
- ... (99 more removed lines; see GitHub link above)
+   43405: (II, JI) => {
+     function iI(II) {
+       var JI = 32;
+       return (II &= -II) && JI--, 65535 & II && (JI -= 16), 16711935 & II && (JI -= 8), 252645135 & II && (JI -= 4), 858993459 & II && (JI -= 2), 1431655765 & II && (JI -= 1), JI
+     }
+     JI.INT_BITS = 32, JI.INT_MAX = 2147483647, JI.INT_MIN = -1 << 31, JI.sign = function(II) {
+       return (II > 0) - (II < 0)
+     }, JI.abs = function(II) {
+       var JI = II >> 31;
+       return (II ^ JI) - JI
+     }, JI.min = function(II, JI) {
+       return JI ^ (II ^ JI) & -(II < JI)
+     }, JI.max = function(II, JI) {
+       return II ^ (II ^ JI) & -(II < JI)
+     }, JI.isPow2 = function(II) {
+       return !(II & II - 1) && !!II
+ ... (36 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6595-L6600` → after: `L91-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L91-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/261.js#L91-L95) · [Before (L6595-L6600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/261.js#L6595-L6600)

```diff
-   38212: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => ID,
-       d: () => nD,
-       f: () => qD,
-       j: () => yD
+   43398: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       emptyColumnHeight: () => qI,
+       loadHeatmapSchematic: () => hI,
+       readSchematicBlocks: () => ZI
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6602` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/261.js#L97) · [Before (L6602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/261.js#L6602)

```diff
-     var kD = FD(1319),
+     var pI = iI(3527),
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6604-L6797` → after: `L99-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L99-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/261.js#L99-L121) · [Before (L6604-L6797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/261.js#L6604-L6797)

```diff
-       UD = FD(66),
-       xD = FD(84),
-       dD = FD(1763),
-       uD = FD(1862),
-       pD = FD(1761),
-       zD = FD(1536),
-       jD = FD(1447),
-       tD = FD(38221),
-       eD = FD(1349);
- 
-     function yD(DD) {
-       const [JD, FD] = (0, UD.useState)((() => (0, tD.o)(DD)));
-       return (0, UD.useEffect)((() => (FD((0, tD.o)(DD)), (0, tD.M)((() => {
-         FD((0, tD.o)(DD))
-       })))), [DD]), JD
-     }
- ... (178 more removed lines; see GitHub link above)
+       mI = iI(3492),
+       EI = iI(43403),
+       gI = iI(955),
+       wI = iI(12989),
+       MI = iI(43413);
+     const uI = [{
+         name: "x",
+         type: "int"
+       }, {
+         name: "y",
+         type: "int"
+       }, {
+         name: "z",
+         type: "int"
+       }],
+       xI = [{
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6799-L6926` → after: `L123-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L123-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/261.js#L123-L127) · [Before (L6799-L6926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/261.js#L6799-L6926)

```diff
-       }), [JD, zD, BD]), (0, UD.useEffect)((() => {
-         zD && (null === JD || void 0 === JD || JD.scrollIntoView({
-           block: "nearest",
-           inline: "nearest"
-         }))
-       }), [JD, zD]);
-       const nD = (0, UD.useCallback)((DD => {
-         rD(DD), kD && (kD.current = DD)
-       }), [rD, kD]);
-       return (0, xD.createPortal)((0, eD.jsxs)(eD.Fragment, {
-         children: [LD && (0, eD.jsx)(fD, {
-           rect: LD,
-           margin: jD
-         }), (0, eD.jsxs)("div", {
-           ref: nD,
-           ...hD({
- ... (112 more removed lines; see GitHub link above)
+       }, {
+         name: "dimensions",
+         type: {
+           type: "record",
+           fields: uI
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6961-L6967` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/261.js#L182) · [Before (L6961-L6967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/261.js#L6961-L6967)

```diff
- 
-     function CD(DD) {
-       var JD;
-       return null !== (JD = nD(DD).find((JD => cD(DD, JD)))) && void 0 !== JD ? JD : null
-     }
- 
-     function ZD(DD) {
+     async function ZI(II, JI) {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6969-L7083` → after: `L184-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L184-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/261.js#L184-L244) · [Before (L6969-L7083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/261.js#L6969-L7083)

```diff
-       fD(jD[DD]), (null === (JD = rD) || void 0 === JD ? void 0 : JD.name) === DD && (rD = null)
-     }
- 
-     function VD(DD) {
-       const JD = (rD ? [rD.name] : ["welcome", "docsOverview"]).find((JD => CD(JD) === DD));
-       if (!JD) return;
-       ID(JD).add(DD);
-       const FD = zD[DD];
-       FD && (fD(FD), rD || hD.add(DD)), null === CD(JD) && ZD(JD), LD()
-     }
- 
-     function bD(DD, JD) {
-       const FD = nD(DD),
-         kD = ID(DD);
-       for (let sD = FD.indexOf(JD) - 1; sD >= 0; sD--)
-         if (kD.has(FD[sD]) && qD(FD[sD])) return FD[sD];
- ... (99 more removed lines; see GitHub link above)
+       if (II.byteLength < 4) throw new Error("The file is too short to be a schematic.");
+       const pI = new DataView(II.buffer, II.byteOffset, II.byteLength).getUint32(0, !0);
+       if (pI > DI) throw new Error("The file isn't a schematic this version of Bloxd can read.");
+       const rI = (pI >= PI ? eI : kI).decode(mI.ux.from(II.subarray(4)), 0).value;
+       if (!rI) throw new Error("The file isn't a schematic.");
+       if (0 === rI.chunkData.length) throw new Error("The schematic has no blocks in it.");
+       const gI = null !== (iI = rI.pasteOffset) && void 0 !== iI ? iI : {
+           x: 0,
+           y: 0,
+           z: 0
+         },
+         wI = [gI.x, gI.y, gI.z].map((II => Math.floor(II / HI))),
+         MI = rI.chunkData.map((II => ({
+           x: II.x + wI[0],
+           y: II.y + wI[1],
+           z: II.z + wI[2],
+ ... (45 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7085-L7092` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/261.js#L246) · [Before (L7085-L7092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/261.js#L7085-L7092)

```diff
-     }
- 
-     function jD(DD, JD, FD) {
-       const kD = zD(DD, JD),
-         {
-           numLines: UD,
-           charsPerLine: xD
-         } = sD[FD];
+       if (0 === ZI.length) throw new Error("The schematic has no blocks in it.");
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7094-L7095` → after: `L248-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L248-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/261.js#L248-L254) · [Before (L7094-L7095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/261.js#L7094-L7095)

```diff
-         numLines: Math.max(1, Math.floor(UD / dD * kD.height)),
-         charsPerLine: Math.max(1, Math.floor(xD * kD.width))
+         name: rI.name,
+         surface: {
+           positions: Int32Array.from(ZI),
+           colours: Uint8Array.from(yI),
+           count: ZI.length / 3
+         },
+         columnTops: [...hI.values()]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7116` → after: `L259-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/261.js#L259-L261) · [Before (L7116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/261.js#L7116)

```diff
-       return DD.slice(0, yD)
+       if (0 === II) return !0;
+       const JI = wI.e[II];
+       return void 0 === JI || JI.Pk || JI.transTex || !1 === JI.solid
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7123-L7144` → after: `L265-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L265-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/261.js#L265-L308) · [Before (L7123-L7144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/261.js#L7123-L7144)

```diff
-       const JD = Math.max(0, BD - DD);
-       return Math.min(rD, JD)
-     }
- 
-     function SD(DD, JD) {
-       return DD.slice(0, LD(JD))
-     }
-     const fD = {
-       book: {
-         numLines: 13,
-         charsPerLine: 19,
-         uiFontSize: 1.95
-       },
-       wp: {
-         numLines: 1,
-         charsPerLine: 19,
- ... (6 more removed lines; see GitHub link above)
+       let JI = 1 / 0,
+         iI = -1 / 0,
+         pI = 1 / 0,
+         rI = -1 / 0;
+       for (const {
+           chunkX: PI,
+           chunkZ: DI,
+           heights: LI
+         }
+         of II) LI.forEach(((II, mI) => {
+         if (II === qI) return;
+         const EI = PI * HI + mI % HI,
+           gI = DI * HI + Math.floor(mI / HI);
+         JI = Math.min(JI, EI), iI = Math.max(iI, EI), pI = Math.min(pI, gI), rI = Math.max(rI, gI)
+       }));
+       const mI = iI - JI + 1,
+ ... (28 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7156-L7164` → after: `L312-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L312-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/261.js#L312-L315) · [Before (L7156-L7164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/261.js#L7156-L7164)

```diff
-     function qD(DD, JD, FD, kD, sD) {
-       (sD || kD) && (DD = DD.slice(0, null !== sD && void 0 !== sD ? sD : JD * FD));
-       const UD = DD.split("\n");
-       if (UD.length > JD && UD.splice(JD, UD.length - JD), !kD)
-         for (let xD = 0; xD < UD.length; xD++) {
-           const DD = UD[xD];
-           DD.length > FD && (UD[xD] = DD.substring(0, FD), UD.length < JD && UD.splice(xD + 1, 0, DD.substring(FD)))
-         }
-       return UD.join("\n")
+     function cI() {
+       return new Promise((II => {
+         setTimeout(II, 0)
+       }))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7167-L7174` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/261.js#L318) · [Before (L7167-L7174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/261.js#L7167-L7174)

```diff
-   42345: (DD, JD, FD) => {
-     function kD(DD, JD) {
-       return null === DD || null === JD ? DD === JD : DD[0] === JD[0] && DD[1] === JD[1] && DD[2] === JD[2]
-     }
- 
-     function sD(DD) {
-       return [DD[0] + .5, DD[1] + .5, DD[2] + .5]
-     }
+   43413: (II, JI, iI) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7176-L7178` → after: `L320-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L320-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/261.js#L320-L328) · [Before (L7176-L7178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/261.js#L7176-L7178)

```diff
-       c: () => sD,
-       f: () => kD
-     })
+       d: () => rI
+     });
+     var pI = iI(43417);
+     async function rI() {
+       const {
+         averageColors: II
+       } = await iI.e(10).then((() => iI(39517)));
+       return new pI.b(II)
+     }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7180` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/261.js#L330) · [Before (L7180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/261.js#L7180)

```diff
-   42277: (DD, JD, FD) => {
+   43417: (II, JI, iI) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7182-L7183` → after: `L332-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/261.js#L332-L333) · [Before (L7182-L7183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/261.js#L7182-L7183)

```diff
-       e: () => uD,
-       g: () => dD
+       b: () => gI,
+       d: () => EI
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7186-L7192` → after: `L337-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/261.js#L337-L338) · [Before (L7186-L7192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/261.js#L7186-L7192)

```diff
-         files: {
-           "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
-           "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
-         },
-         dependencies: [],
-         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
-         types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
+         Water: [63, 118, 228],
+         Lava: [232, 110, 30]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7194-L7282` → after: `L340-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L340-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/261.js#L340-L368) · [Before (L7194-L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/261.js#L7194-L7282)

```diff
-       sD = {
-         files: {
-           "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\ … [truncated]
-         },
-         dependencies: ["helpers"],
-         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
-         types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every  … [truncated]
-       },
-       UD = {
-         files: {
-           "chunk.ts": 'import { setTimeout } from "./timers"\n\n/**\n * Forces a chunk to be loaded.\n * @param x - The x coordinate of the chunk\n * @param y - The y coordinate of the chunk\n * @param z - The z coordinate of the chunk\n * @param onLoaded - The function to call w … [truncated]
-           "index.ts": 'import { handleTimers } from "./timers"\n\ntick = () => {\n\thandleTimers()\n}\n\nexport { setTimeout, setInterval, clearTimeout, clearInterval } from "./timers"\nexport type { TimeoutId, IntervalId } from "./timers"\nexport { forceLoadChunk } from "./chunk … [truncated]
-           "random.ts": "/**\n * Generates a random integer between min and max, inclusive.\n * @param min - The minimum value.\n * @param max - The maximum value.\n * @param includeMax - Whether to include the max value in the range. Defaults to false.\n * @returns A random integ … [truncated]
-           "timers.ts": 'import { PlayerId } from "@bloxd"\n\ndeclare const __brand: unique symbol\ntype Branded<T, B> = T & { [__brand]: B }\nexport type TimeoutId = Branded<number, "TimeoutId">\nexport type IntervalId = Branded<number, "IntervalId">\n\nlet nextTimeoutId: number  … [truncated]
-         },
-         dependencies: [],
- ... (73 more removed lines; see GitHub link above)
+       mI = [150, 150, 150],
+       EI = -2147483648;
+     class gI {
+       constructor(II) {
+         this.averages = II, this.byId = new Map
+       }
+       get(II) {
+         var JI, iI, EI, gI, wI;
+         const MI = this.byId.get(II);
+         if (void 0 !== MI) return MI;
+         const uI = null !== (JI = null === (iI = pI.e[II]) || void 0 === iI ? void 0 : iI.name) && void 0 !== JI ? JI : "",
+           xI = uI.split("|")[0],
+           kI = null !== (EI = this.averages[uI]) && void 0 !== EI ? EI : this.averages[xI],
+           eI = null !== (gI = null !== (wI = null === kI || void 0 === kI ? void 0 : kI[0]) && void 0 !== wI ? wI : rI[xI]) && void 0 !== gI ? gI : 0 === (null === kI || void 0 === kI ? void 0 : kI.length) ? null : mI;
+         return this.byId.set(II, eI), eI
+       }
+ ... (13 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7285` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/261.js#L371) · [Before (L7285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/261.js#L7285)

```diff
-   42287: (DD, JD, FD) => {
+   13119: (II, JI, iI) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7288-L7352` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/261.js#L374) · [Before (L7288-L7352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/261.js#L7288-L7352)

```diff
-       g: () => dD,
-       h: () => xD,
-       k: () => UD,
-       m: () => pD,
-       q: () => zD,
-       u: () => yD,
-       x: () => eD,
-       z: () => tD
-     });
-     var kD = FD(757);
-     const sD = ["quickjs", "ses"];
- 
-     function UD(DD) {
-       return sD.includes(DD)
-     }
- 
- ... (49 more removed lines; see GitHub link above)
+       f: () => mI
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7354-L7367` → after: `L376-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L376-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/261.js#L376-L379) · [Before (L7354-L7367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/261.js#L7354-L7367)

```diff
-     var kD = FD(4147);
-     const sD = 5,
-       UD = "[SCHEMATIC]",
-       xD = 1024e4;
- 
-     function dD(DD) {
-       return DD.endsWith(".bloxdschem") && (0, kD.p)(DD.slice(0, -11) + ".ts") && DD.length <= 64
-     }
- 
-     function uD(DD) {
-       return Object.fromEntries(Object.keys(DD).map((DD => [DD, UD])))
-     }
-   },
-   41968: () => {}
+     var pI = iI(13038);
+     const rI = "Air",
+       mI = Object.freeze(new pI.g(rI, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/262.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/262.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/262.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/262.js#L4-L7)

```diff
-   38010: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       getLatestPublishedUpdateLog: () => dD,
-       updateLogsData: () => xD
+   42278: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => nI
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L9-L200` → after: `L8-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L8-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/262.js#L8-L75) · [Before (L9-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/262.js#L9-L200)

```diff
-     var kD = FD(193),
-       sD = FD(414);
-     const UD = "\xa0\xa0\xa0\xa0",
-       xD = [{
-         author: ["Xander", "pegasys"],
-         date: new Date("2026-12-11T15:00:00Z"),
-         title: "Snowball Forts \u2744\ufe0f",
-         description: "Team Ice vs Team Snow! Freeze the other team with snowballs to push the line, build ice and snow walls and thaw your friends.\n\n\ud83c\udf81 Win 10 rounds before 4pm (UK time) on 26 December to earn the Christmas Trousers + Shoes\n\ud83c\udf84 They go with  … [truncated]
-         image: "snowball_forts_jolly_jim.jpg",
-         onClickImage: {
-           type: "playGame",
-           game: "snowballForts"
-         },
-         callToAction: {
-           color: "blue",
-           label: "Play now",
- ... (176 more removed lines; see GitHub link above)
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(5687),
+       gI = iI(19),
+       wI = iI(3205),
+       MI = iI(5489),
+       uI = iI(2730),
+       xI = iI(12),
+       kI = iI(2640),
+       eI = iI(42286),
+       PI = iI(4122),
+       DI = iI(5608),
+       LI = iI(5060),
+       XI = iI(5046),
+       HI = iI(5038),
+ ... (52 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L202-L218` → after: `L77-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L77-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/262.js#L77-L348) · [Before (L202-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/262.js#L202-L218)

```diff
-         callToAction: {
-           color: "blue",
-           label: "Try it now",
-           action: {
-             type: "playGame",
-             game: "luckyBedwars"
-           }
-         }
-       }, {
-         author: "ellie",
-         date: kD.g,
-         title: "Skyblock: Wild Infernos! \ud83d\udd25",
-         description: "A fire mage has vanished into the Wild Infernos, and Emberwatch Outpost needs your help!\n\n Climb the Tower of Doom, escape the Shuffling Crypt and earn the Magmaward, the only armour that survives the volcano. Finish Lorenzo's combat lessons in the Hub and … [truncated]
-         image: "skyblock_wild_infernos.jpg",
-         onClickImage: {
-           type: "playGame",
- ... (1 more removed lines; see GitHub link above)
+         fI = (0, MI.j)(WI && null !== AI && void 0 !== AI ? AI : null),
+         sI = (0, HI.g)(nI);
+       (0, pI.useEffect)((() => () => {
+         HI.b.closeIfOwner(nI)
+       }), []);
+       const tI = null !== FI && null !== GI,
+         SI = [];
+       WI && null !== oI && !rI.includes(NI) && SI.push({
+         icon: "flag",
+         text: tI ? "general:reportPlayer" : "general:report",
+         onClick: () => {
+           gI.p.Mx("OpenReportMenu", {
+             playerEId: NI,
+             playerName: AI,
+             ME: oI,
+             serverChatMsgId: oI.serverChatMsgId
+ ... (256 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L220-L246` → after: `L350-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L350-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/262.js#L350-L362) · [Before (L220-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/262.js#L220-L246)

```diff
-         callToAction: {
-           color: "blue",
-           label: "Brave the Infernos",
-           action: {
-             type: "playGame",
-             game: "skyblock"
-           }
-         }
-       }, {
-         author: ["pegasys", "Oliver", "Xander"],
-         date: new Date("2026-10-28T12:00:00Z"),
-         title: "New Game: Trick or Treat \ud83c\udf83",
-         description: "Race around a haunted town grabbing glowing jack o'lanterns!\n\n Knock on doors for treats, throw tricks at your rivals, hunt down the Great Pumpkin and run from the crones. Whoever holds the most treats at midnight wins!\n\n The event has ended. Everyone wh … [truncated]
-         image: "trick_or_treat.jpg",
-         mobileNotification: {
-           title: "New Game: Trick or Treat \ud83c\udf83",
- ... (11 more removed lines; see GitHub link above)
+         fI = II => {
+           bI.NotificationProvider.showInputPopup({
+             title: "codeEditor:newFile",
+             subtitle: "codeEditor:newFilePathHint",
+             placeholderText: "lib/util.js",
+             initialValue: void 0 === II ? void 0 : `${II}/`,
+             submitText: "general:create",
+             secondaryButtonText: "general:cancel",
+             middleScreenPopupContainerClassName: `FileTreePathPopup ${aI.c}`,
+             validate: II => oI(II)
+           }).getResult().then((II => {
+             "notificationTornDown" !== II && null !== II && "submit" === II.type && kI(II.value)
+           }))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L248-L264` → after: `L364-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L364-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/262.js#L364-L375) · [Before (L248-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/262.js#L248-L264)

```diff
-         callToAction: {
-           color: "blue",
-           label: "Try it now",
-           action: {
-             type: "openSettings",
-             category: "texturePack"
-           }
-         }
-       }, {
-         author: "pegasys",
-         date: new Date("2026-10-22T12:00:00Z"),
-         title: "New Game: Build a Factory 2 \ud83c\udfed",
-         description: "Your own floating island, your own factory!\n\n Mine ore in the Wilds below, automate it with machines and conveyor belts, and power up your Core to unlock new tech.",
-         image: "build_a_factory_2.jpg",
-         onClickImage: {
-           type: "playGame",
- ... (1 more removed lines; see GitHub link above)
+         tI = II => {
+           bI.NotificationProvider.showInputPopup({
+             title: "codeEditor:renameFile",
+             subtitle: "codeEditor:newFilePathHint",
+             initialValue: II,
+             submitText: "codeEditor:rename",
+             secondaryButtonText: "general:cancel",
+             middleScreenPopupContainerClassName: `FileTreePathPopup ${aI.c}`,
+             validate: JI => JI === II ? "That is already the file's path" : oI(JI, II)
+           }).getResult().then((JI => {
+             "notificationTornDown" !== JI && null !== JI && "submit" === JI.type && eI(II, JI.value)
+           }))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L266-L268` → after: `L377-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L377-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/262.js#L377-L397) · [Before (L266-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/262.js#L266-L268)

```diff
-         mobileNotification: {
-           title: "New Game: Build a Factory 2 \ud83c\udfed",
-           body: "Build machines on your own floating island and watch them work!"
+         OI = II => {
+           const JI = II => II.replace(/\/+$/, "");
+           bI.NotificationProvider.showInputPopup({
+             title: "codeEditor:renameFolder",
+             subtitle: "codeEditor:renameFolderHint",
+             initialValue: II,
+             submitText: "codeEditor:rename",
+             secondaryButtonText: "general:cancel",
+             middleScreenPopupContainerClassName: `FileTreePathPopup ${aI.c}`,
+             validate: iI => {
+               const pI = JI(iI);
+               if (pI === II) return "That is already the folder's path";
+               for (const [JI, rI] of(0, nI.n)(CI, II, pI)) {
+                 const II = oI(rI, JI);
+                 if (null !== II) return II
+               }
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L270-L299` → after: `L399-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L399-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/262.js#L399-L716) · [Before (L270-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/262.js#L270-L299)

```diff
-         callToAction: {
-           color: "blue",
-           label: "Start building",
-           action: {
-             type: "playGame",
-             game: "buildAFactory2"
-           }
-         }
-       }, {
-         date: new Date("2026-10-21T13:00:00Z"),
-         title: "Skyblock Official Trailer",
-         description: "We have released the official trailer for Bloxd Skyblock!",
-         youtubeVideoId: "A2LktM6_YFM",
-         callToAction: {
-           color: "blue",
-           label: "Watch on YouTube",
- ... (14 more removed lines; see GitHub link above)
+         YI = II => {
+           bI.NotificationProvider.showPromptPopup({
+             title: "codeEditor:deleteFile",
+             subtitle: "codeEditor:deleteFileConfirm",
+             textOpts: {
+               subtitle: {
+                 path: II
+               }
+             },
+             confirmText: "general:delete",
+             destructive: !0,
+             cancelText: "general:cancel",
+             middleScreenPopupContainerClassName: aI.c
+           }).getResult().then((JI => {
+             !0 === JI && LI(II)
+           }))
+ ... (302 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L301-L320` → after: `L718-L1942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L718-L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/262.js#L718-L1942) · [Before (L301-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/262.js#L301-L320)

```diff
-         callToAction: {
-           color: "blue",
-           label: "Explore the mines",
-           action: {
-             type: "playGame",
-             game: "skyblock"
-           }
-         }
-       }, {
-         author: "Oliver",
-         date: new Date("2026-10-14T12:00:00Z"),
-         title: "Invite Your Friends! \ud83d\udce8",
-         description: "Invite a friend to your game or party from their profile, and they'll get a notification to join you.\n\n Missed one? Your invites wait in the Social menu until they expire.",
-         callToAction: {
-           color: "blue",
-           label: "Open Social",
- ... (4 more removed lines; see GitHub link above)
+         rI = (0, nI.e)(JI),
+         mI = (0, nI.e)(pI);
+       if (yI.g in pI && yI.h in pI) {
+         const II = null !== rI && void 0 !== rI ? rI : yI.h,
+           iI = II === yI.g ? yI.h : yI.g;
+         var EI;
+         if (!(II in pI)) pI[II] = null !== (EI = JI[II]) && void 0 !== EI ? EI : "";
+         return delete pI[iI], pI
+       }
+       var gI;
+       return rI && !(rI in pI) ? (mI || (pI[rI] = null !== (gI = JI[rI]) && void 0 !== gI ? gI : ""), pI) : (mI || rI || (pI[yI.g] = null !== (iI = pI[yI.g]) && void 0 !== iI ? iI : "", delete pI[yI.h]), pI)
+     }
+ 
+     function rJ(II, JI) {
+       const iI = (0, nI.e)(JI),
+         pI = yI.g in JI && yI.h in JI;
+ ... (1209 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L322-L331` → after: `L1944-L1957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR1944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L1944-L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/262.js#L1944-L1957) · [Before (L322-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/262.js#L322-L331)

```diff
-         showPopupOnLoad: !1
-       }, {
-         author: ["JBL", "AnxietreeDev"],
-         date: new Date("2026-10-13T13:45:00Z"),
-         title: "New Horror Hotel Rooms!",
-         description: "Just when you thought you'd completed it...\n Decide if you want to find out the meaning of life!",
-         image: "horror_hotel_more_rooms.jpg",
-         onClickImage: {
-           type: "playGame",
-           game: "horrorHotel"
+         kI = [],
+         eI = (mI, EI) => {
+           var gI;
+           EI ? kI.push({
+             ...mI,
+             place: {
+               join: EI
+             },
+             preview: pI.groups[EI],
+             keepsCodeRoom: !0
+           }) : (gI = mI.place, YJ(OJ(dJ(II, iI, gI), JI), rI) || kI.push({
+             ...mI,
+             keepsCodeRoom: !1
+           }))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L333-L335` → after: `L1959-L2340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR1959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L1959-L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/262.js#L1959-L2340) · [Before (L333-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/262.js#L333-L335)

```diff
-         mobileNotification: {
-           title: "New Horror Hotel Rooms!",
-           body: "Just when you thought you'd completed it...\n Decide if you want to find out the meaning of life!"
+         [PI, DI] = ri(pI.main),
+         [LI, XI] = ri(pI.code),
+         HI = {
+           left: [pI.main.left + 10 + 20, DI],
+           right: [pI.main.left + pI.main.width - 10 - 20, DI],
+           top: [PI, pI.main.top + 10 + 20],
+           bottom: [PI, pI.main.top + pI.main.height - 10 - 20]
+         };
+       for (const qI of GJ) {
+         const II = {
+             dock: qI
+           },
+           JI = pI.docks[qI],
+           iI = EI(qI) > 1 && JI ? Ei(JI, fJ(qI)) : gi(qI, pI),
+           gI = (0 === rI[qI].length ? wi(qI, iI, pI, MI(qI)) : xI(qI)) ? Mi(mI, iI, pI) : null,
+           [wI, uI] = ii[qI];
+ ... (366 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L337-L353` → after: `L2342-L2353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR2342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L2342-L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/262.js#L2342-L2353) · [Before (L337-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/262.js#L337-L353)

```diff
-         callToAction: {
-           color: "blue",
-           label: "Try it now",
-           action: {
-             type: "playGame",
-             game: "horrorHotel"
-           }
-         }
-       }, {
-         author: "pegasys",
-         date: new Date("2026-10-09T12:00:00Z"),
-         title: "Lucky Bedwars: New Armour & Weapons! \u2694\ufe0f",
-         description: "Open Super Armour and Super Weapon lucky blocks to loot powerful new gear sets, each with its own special ability:\n \u2022 Spectral Armour - stand still to turn invisible.\n \u2022 Astral Armour - jump higher.\n \u2022 Magmasteel Weapons - set the ground un … [truncated]
-         image: "lucky_bedwars_gear_sets.jpg",
-         onClickImage: {
-           type: "playGame",
- ... (1 more removed lines; see GitHub link above)
+         CI = (II, JI) => {
+           const iI = function(II, JI, iI, pI) {
+             const rI = sJ(II, iI),
+               mI = OJ(II, JI)[rI],
+               EI = pI.groups[iI];
+             if (!mI.some((II => 1 === II.ids.length && II.ids[0] === iI)) || !EI) return null;
+             const gI = fJ(rI);
+             return (mI.length > 1 ? (gI ? EI.height : EI.width) < 160 : gI ? pI.codeWidth < 280 : pI.code.height < 160) ? Mi(Object.keys(pI.groups).filter((II => II !== iI)), EI, pI) : null
+           }(JI, uI, II, qi(nI(II).closest(".CodeEditorMainArea")));
+           return iI ? (XI(II, iI), dJ(JI, II, {
+             join: iI
+           })) : JI
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L355-L357` → after: `L2355-L2968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR2355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L2355-L2968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/262.js#L2355-L2968) · [Before (L355-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/262.js#L355-L357)

```diff
-         mobileNotification: {
-           title: "Lucky Bedwars: New Armour & Weapons! \u2694\ufe0f",
-           body: "Loot new armour and weapon sets with special abilities - turn invisible, set enemies on fire and more!"
+         FI = (0, pI.useRef)(null),
+         NI = uI.join();
+       (0, pI.useLayoutEffect)((() => {
+         const II = FI.current;
+         FI.current = uI;
+         const JI = uI.filter((JI => II && !II.includes(JI)));
+         if (EI || 0 === JI.length) return;
+         const iI = RJ.get(),
+           pI = JI.reduce(aJ, iI),
+           rI = 1 === JI.length ? CI(JI[0], pI) : pI;
+         YJ(rI, iI) || wI(rI)
+       }), [NI, EI]);
+       const AI = Object.fromEntries(uI.map((II => [II, xI(II).close]))),
+         VI = OJ(gI, uI),
+         bI = II => tJ(gI, II.ids[0]).ids[0],
+         WI = function(II) {
+ ... (598 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L359-L632` → after: `L2970-L5198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR2970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L2970-L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/262.js#L2970-L5198) · [Before (L359-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/262.js#L359-L632)

```diff
-         callToAction: {
-           color: "blue",
-           label: "Play now!",
-           action: {
-             type: "playGame",
-             game: "luckyBedwars"
-           }
-         }
-       }, {
-         author: ["Dirty Flea Sack", "ellie", "Harry", "AnxietreeDev"],
-         date: new Date("2026-10-07T08:00:00Z"),
-         title: "New Game: Skyblock!",
-         description: "Your Skyblock adventure begins! Complete quests, explore new islands and conquer dungeons in our new questing RPG!",
-         image: "skyblock_thumbnail_large.jpg",
-         onClickImage: {
-           type: "playGame",
- ... (258 more removed lines; see GitHub link above)
+         uI = JI ? (0, rp.h)(MI, "pointerup") : null,
+         xI = {
+           onPointerDown: II => {
+             null === uI || void 0 === uI || uI.onPointerDown(II)
+           },
+           onPointerMove: II => {
+             EI.current = mp(II)
+           },
+           onPointerLeave: () => {
+             EI.current = null
+           },
+           onPointerUp: null === uI || void 0 === uI ? void 0 : uI.onPointerUp,
+           onClick: II => {
+             "pointerType" in II.nativeEvent && "touch" === II.nativeEvent.pointerType || MI(II)
+           }
+         };
+ ... (2213 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L634-L650` → after: `L5200-L5363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR5200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L5200-L5363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/262.js#L5200-L5363) · [Before (L634-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/262.js#L634-L650)

```diff
-         callToAction: {
-           color: "blue",
-           label: "Storm the frontline!",
-           action: {
-             type: "playGame",
-             game: "frontline"
-           }
-         }
-       }, {
-         date: new Date("2026-07-20T13:00:00Z"),
-         title: "Slimes and Night are in Survival! \ud83c\udf19",
-         image: "day_night_slime.jpg",
-         description: "Will tamed slimes help you survive the night?\n \u2022 Day & Night is now enabled by default in survival\n \u2022 New rare slime mobs with bright slime trails\n \u2022 New mob settings for custom game devs",
-         author: ["Harry", "Tom"],
-         mobileNotification: {
-           title: "Slimes and Day & Night in Survival!",
- ... (1 more removed lines; see GitHub link above)
+         children: [kI, JI && (0, gI.jsx)("div", {
+           className: "ResizableSidePanelHandle",
+           role: "separator",
+           "aria-orientation": qI ? "horizontal" : "vertical",
+           onPointerDown: II => {
+             if (0 !== II.button) return;
+             II.preventDefault();
+             const JI = eI.current,
+               iI = Array.from(JI.parentElement.children).reduce(((II, iI) => {
+                 const pI = getComputedStyle(iI);
+                 if (iI === JI || "0" === pI.flexGrow) return II;
+                 const rI = qI ? pI.minHeight : pI.minWidth,
+                   mI = parseFloat(rI);
+                 "auto" === rI || rI.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${rI} isn't a length, so it may be squeezed`);
+                 const EI = Math.max(MI, mI || 0);
+                 return II + Math.max(0, (II => qI ? II.clientHeight : II.clientWidth)(iI) - EI)
+ ... (148 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L652-L657` → after: `L5365-L5368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR5365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L5365-L5368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/262.js#L5365-L5368) · [Before (L652-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/262.js#L652-L657)

```diff
-         callToAction: {
-           color: "blue",
-           label: "Try it now!",
-           action: {
-             type: "playGame",
-             game: "classic_survival"
+         optOut: {
+           cancelText: "aiHelperSafetyCheck:noThanks",
+           decline: () => {
+             EI.set(!1)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L660-L676` → after: `L5371-L6234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR5371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L5371-L6234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/262.js#L5371-L6234) · [Before (L660-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/262.js#L660-L676)

```diff
-       }, {
-         date: new Date("2026-07-15T09:00:00Z"),
-         title: "Containment Breach - New Anomalies! \ud83e\uddea",
-         image: "containmentBreachBroodfather.jpg",
-         description: 'Two new anomalies just breached containment:\n \u2022 ANOM-0808 "Broodfather" \ud83e\udddf - spawns zombies faster than you can kill them, and the corpses explode. Don\'t stand near the bodies!\n \u2022 ANOM-1033 "Deadlock" \ud83d\udca3 - the room is rigged  … [truncated]
-         author: "ellie",
-         mobileNotification: {
-           title: "Containment Breach update \ud83e\uddea",
-           body: "Face the Broodfather & Deadlock, and build your perfect loadout!"
-         },
-         callToAction: {
-           color: "blue",
-           label: "Fight the new anomalies!",
-           action: {
-             type: "playGame",
-             game: "containmentBreach"
- ... (1 more removed lines; see GitHub link above)
+       });
+     async function wI() {
+       return null !== await EI.refresh() ? EI.get() : null === EI.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await gI.ask(), EI.get())
+     }
+   },
+   42669: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => rI
+     });
+     var pI = iI(42626);
+     class rI {
+       constructor(II, JI) {
+         this.accept = II, this.popup = JI, this.isAsking = !1, this.closePopup = null
+       }
+       async ask() {
+         if (this.isAsking) return !1;
+ ... (848 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L678-L686` → after: `L6236-L6277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR6236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L6236-L6277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/262.js#L6236-L6277) · [Before (L678-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/262.js#L678-L686)

```diff
-       }, {
-         date: new Date("2026-07-08T09:00:00Z"),
-         title: "Bedwars ranked 1v1 and new 4v4 map",
-         image: "4v4_interchange.jpg",
-         description: "New ranked Bedwars mode for 1v1! \u2694\ufe0f\nSmaller map and faster pace, no teammates to blame now.\n\nAnd try out the new 4v4 map, Interchange! \ud83d\ude97\n\nAlso includes quality of life changes:\n \u2022 Win streak system\n \u2022 MVP system\n \u2022 … [truncated]
-         author: ["Harry", "jasninus", "pixelbaker"],
-         mobileNotification: {
-           title: "Play 1v1 Bedwars now!",
-           body: "Also try out new 4v4 Map: Interchange! \u2694\ufe0f"
+         await CI(II, JI)
+       }
+     }
+     async function AI(II) {
+       if (II.size > 64) return gI;
+       const JI = await II.text();
+       return Array.from(JI).some((II => {
+         const JI = II.charCodeAt(0);
+         return JI < 9 || JI > 13 && JI < 32 || 65533 === JI
+       })) ? gI : JI
+     }
+     async function VI(II, JI) {
+       try {
+         const {
+           dir: iI,
+           fileName: pI
+ ... (26 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L688-L718` → after: `L6279-L6388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR6279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L6279-L6388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/262.js#L6279-L6388) · [Before (L688-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/262.js#L688-L718)

```diff
-         callToAction: {
-           color: "blue",
-           label: "Play 1v1 now!",
-           action: {
-             type: "playGame",
-             game: "bedwars_1v1"
-           }
-         }
-       }, {
-         date: new Date("2026-07-06T09:00:00Z"),
-         title: "Frontline \u2694\ufe0f vs Containment Breach \ud83e\uddea",
-         image: "FrontlineVContainmentBreach.png",
-         description: "Two new games are here, with two completely different fights. Which one's your favorite?\nFrontline \u2694\ufe0f :\n \u2022 Classic all-out warfare on a massive scale\n \u2022 Grab a vehicle, capture points for your team, and earn new powerful kits!\nContain … [truncated]
-         author: ["ellie", "Harry"],
-         mobileNotification: {
-           title: "Two new squad shooters \u2694\ufe0f\ud83e\uddea",
- ... (15 more removed lines; see GitHub link above)
+         kI = async () => {
+           if (!gI) try {
+             if (!await DI(II, "readwrite")) return;
+             const iI = await hI(II);
+             gI || JI(iI)
+           } catch (iI) {
+             console.error("[WorldCodeDirectorySync] Failed to read watched directory", iI)
+           }
+         };
+       kI();
+       const eI = window.FileSystemObserver;
+       if (eI) try {
+         uI = new eI((() => {
+           xI()
+         })), uI.observe(II, {
+           recursive: !0
+ ... (94 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L720-L736` → after: `L6390-L6460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR6390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L6390-L6460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/262.js#L6390-L6460) · [Before (L720-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/262.js#L720-L736)

```diff
-         mobileNotification: {
-           title: "New Pirates map \ud83c\udff4\u200d\u2620\ufe0f",
-           body: "Play the new Pirates map - Dynasty Docks!"
-         }
-       }, {
-         date: new Date("2026-06-23T12:00:00Z"),
-         title: "\ud83d\udfe8Backrooms Update!\ud83d\udfe8",
-         description: "Backrooms just got deadlier - escaping isn't always as simple as finding the blue room.\n\u2022 Meet the Crone: a new hostile mob that charges at you and hits hard \ud83d\udc80\n\u2022 Floor exits can now be locked - search the level for keys before you can  … [truncated]
-         image: "backrooms_crone_keys.png",
-         author: "pegasys",
-         callToAction: {
-           color: "blue",
-           label: "Play Backrooms!",
-           action: {
-             type: "playGame",
-             game: "backrooms"
- ... (1 more removed lines; see GitHub link above)
+         children: yI.map((II => {
+           let {
+             icon: JI,
+             text: iI,
+             onPointerDown: pI,
+             analyticsClick: rI
+           } = II;
+           return (0, DI.jsxs)("div", {
+             className: "FloatingAction",
+             "data-pad-focusable": !0,
+             onPointerUp: II => {
+               void 0 !== rI && (0, kI.reportAnalyticsClick)(rI), pI(II), qI(!1), II.stopPropagation()
+             },
+             children: [(0, DI.jsx)(uI.d, {
+               name: JI
+             }), (0, DI.jsx)("div", {
+ ... (55 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L738-L796` → after: `L6462-L6501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR6462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L6462-L6501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/262.js#L6462-L6501) · [Before (L738-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/262.js#L738-L796)

```diff
-         mobileNotification: {
-           title: "\ud83d\udfe8New Mob in the Backrooms!\ud83d\udfe8",
-           body: "the Crone now walks the endless halls, and some exits now have keys! \ud83d\udc80\ud83d\udd11"
-         }
-       }, {
-         date: new Date("2026-06-23T11:00:00Z"),
-         title: "One Block new skill and rotating trader!",
-         description: "Try out the Farming skill in One Block! \ud83c\udf3e\nWhile farming, you now sometimes get gold crops \ud83e\ude99\nActivate the skill to grow and harvest everything around you \ud83e\uddd1\u200d\ud83c\udf3e\nOther skills have also been reworked slightly.\n\ … [truncated]
-         image: "one_block_skills_rework.jpg",
-         author: ["jasninus"],
-         callToAction: {
-           color: "blue",
-           label: "Try it now!",
-           action: {
-             type: "playGame",
-             game: "oneBlock"
- ... (43 more removed lines; see GitHub link above)
+         run: wI({
+           type: "ban",
+           name: II
+         }, (() => function(II) {
+           return {
+             kind: "act",
+             icon: "user-unlock",
+             text: "lobbyManageEntry:unban",
+             destructive: !1,
+             confirm: null,
+             analyticsClick: {
+               id: "lobby_manage.unban",
+               value: "profile_card"
+             },
+             run: wI({
+               type: "unban",
+ ... (24 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L798-L2149` → after: `L6503-L7240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR6503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L6503-L7240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/262.js#L6503-L7240) · [Before (L798-L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/262.js#L798-L2149)

```diff
-         mobileNotification: {
-           title: "Go to the moon! \ud83d\ude80\ud83c\udf15",
-           body: "You can now go to the moon in Build a Factory \ud83c\udfed"
-         }
-       }, {
-         date: new Date("2026-06-11T14:00:00Z"),
-         title: "Chunklock Protectors!\ud83d\udd10",
-         description: "Chunklock now has Protectors! Place a Protector block to protect your chunk from attackers\ud83d\udee1\ufe0f\nBut you need to fuel your Protectors to keep them protected from attackers\ud83d\udd25\nAttackers can raid your Protectors if they are willing to do … [truncated]
-         image: "chunklock_thumbnail.jpg",
-         author: ["pixelbaker", "jasninus"]
-       }, {
-         date: new Date("2026-06-10T13:00:00Z"),
-         title: "Chunklock is here!\ud83d\udd13",
-         description: "In Chunklock, you have to unlock every chunk first!\nMine, gather, and pay to crack open each chunk and claim the next.",
-         image: "chunklock_thumbnail.jpg",
-         author: ["pixelbaker", "jasninus"],
- ... (1336 more removed lines; see GitHub link above)
+         run: wI({
+           type: "kick",
+           name: mI
+         }, (() => gI ? MI(mI) : null))
+       })), null !== pI && void 0 !== pI && pI.can.ban && iI.push(MI(JI));
+       const uI = null !== pI && (0, EI.j)(pI).length > 0;
+       let xI = "lobbyManageEntry:manageLobby";
+       return uI && (xI = "none" === pI.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), iI.push({
+         kind: "leave",
+         icon: "users-gear",
+         text: xI,
+         destructive: !1,
+         onClick: () => {
+           (0, rI.e)({
+             page: "players",
+             focusName: JI,
+ ... (722 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L2151-L2215` → after: `L7242-L7248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR7242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L7242-L7248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/262.js#L7242-L7248) · [Before (L2151-L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/262.js#L2151-L2215)

```diff
-         author: "Oliver",
-         callToAction: {
-           color: "blue",
-           label: "Get in on the Apple App Store",
-           action: {
-             type: "openUrl",
-             url: "https://apps.apple.com/gb/app/bloxd-io/id6720761703"
-           }
-         }
-       }, {
-         date: new Date("2025-07-03T13:00:00Z"),
-         title: "Jungle Update!",
-         description: "Jungle biomes can now be found in Bloxd! Explore the dense foliage to find jungle ruins, mango trees, wildcats and gorillas! You can tame wildcats with meat, and they'll get the zoomies if you feed them a very special plant... The gorillas may look friendly, … [truncated]
-         image: "jungle.jpg",
-         author: "Dirty Flea Sack",
-         callToAction: {
- ... (49 more removed lines; see GitHub link above)
+         dependencies: [],
+         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
+         types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
+       },
+       rI = {
+         files: {
+           "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\ … [truncated]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L2217-L2263` → after: `L7250-L7259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR7250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L7250-L7259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/262.js#L7250-L7259) · [Before (L2217-L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/262.js#L2217-L2263)

```diff
-         author: "Oliver",
-         callToAction: {
-           color: "blue",
-           label: "Get in on Play Store",
-           action: {
-             type: "openUrl",
-             url: "https://play.google.com/store/apps/details?id=io.bloxd.play"
-           }
-         }
-       }, {
-         date: new Date("2025-05-30T12:00:00Z"),
-         title: "Knight Sword, Golem Pickaxe and Fur Armour!",
-         description: "A bunch of new items have dropped in Bloxd! Draugr Knights now carry a new sword - it's more powerful than a Diamond Sword, and it has knockback too! Golems now drop Golem Eyes, which can be used to craft a Golem Pickaxe. This special pickaxe has a chance to … [truncated]
-         image: "unique_tools_and_armour.jpg",
-         author: "Dirty Flea Sack"
-       }, {
- ... (31 more removed lines; see GitHub link above)
+         dependencies: ["helpers"],
+         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
+         types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every  … [truncated]
+       },
+       mI = {
+         files: {
+           "chunk.ts": 'import { setTimeout } from "./timers"\n\n/**\n * Forces a chunk to be loaded.\n * @param x - The x coordinate of the chunk\n * @param y - The y coordinate of the chunk\n * @param z - The z coordinate of the chunk\n * @param onLoaded - The function to call w … [truncated]
+           "index.ts": 'import { handleTimers } from "./timers"\n\ntick = () => {\n\thandleTimers()\n}\n\nexport { setTimeout, setInterval, clearTimeout, clearInterval } from "./timers"\nexport type { TimeoutId, IntervalId } from "./timers"\nexport { forceLoadChunk } from "./chunk … [truncated]
+           "random.ts": "/**\n * Generates a random integer between min and max, inclusive.\n * @param min - The minimum value.\n * @param max - The maximum value.\n * @param includeMax - Whether to include the max value in the range. Defaults to false.\n * @returns A random integ … [truncated]
+           "timers.ts": 'import { PlayerId } from "@bloxd"\n\ndeclare const __brand: unique symbol\ntype Branded<T, B> = T & { [__brand]: B }\nexport type TimeoutId = Branded<number, "TimeoutId">\nexport type IntervalId = Branded<number, "IntervalId">\n\nlet nextTimeoutId: number  … [truncated]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L2265-L2891` → after: `L7261-L7319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR7261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L7261-L7319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/262.js#L7261-L7319) · [Before (L2265-L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/262.js#L2265-L2891)

```diff
-         author: "Oliver",
-         callToAction: {
-           color: "blue",
-           label: "Get in on Play Store",
-           action: {
-             type: "openUrl",
-             url: "https://play.google.com/store/apps/details?id=io.bloxd.play"
-           }
-         }
-       }, {
-         date: new Date("2025-05-02T12:00:00Z"),
-         title: "Frozen Badlands!",
-         description: "Hostile mobs have made their way to the surface... and they've brought a new biome with them - the Frozen Badlands! Explore this new biome to find a new tree type, new blocks, and new mobs. Pay special attention for the Draugr Knight, which will now spawn de … [truncated]
-         image: "frozen_badlands.jpg",
-         author: "Dirty Flea Sack",
-         callToAction: {
- ... (611 more removed lines; see GitHub link above)
+         dependencies: [],
+         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
+         types: 'import { PlayerId } from \'@bloxd\';\n\ndeclare const __brand: unique symbol;\ntype Branded<T, B> = T & {\n    [__brand]: B;\n};\ntype TimeoutId = Branded<number, "TimeoutId">;\ntype IntervalId = Branded<number, "IntervalId">;\n/**\n * Registers a function to be c … [truncated]
+       },
+       EI = {
+         files: {
+           "MapVoter.ts": 'import { PlayerId } from "@bloxd"\nimport { BaseMapInfo, BaseTeamInfo } from "./types"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\nimport { shuffleArray, getRandomItem, setTimeout } from "@plugins/helpers"\n\nconst MAP_VOTING_CATEGORY = " … [truncated]
+           "SessionBasedGame.ts": 'import { BaseTeamInfo, BaseMapInfo, SessionBasedGameSetupOptions, MapSource } from "./types"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\nimport { BlockName, CustomTextStyling, PlayerId, Pos } from "@bloxd"\nimport { style, getDime … [truncated]
+           "SessionBasedPlayer.ts": 'import { BaseTeamInfo, BaseMapInfo } from "./types"\nimport { ChatTags, PlayerId, Pos, RecursiveReadonly } from "@bloxd"\nimport { SessionBasedGame } from "./SessionBasedGame"\nimport { style, getLowHigh } from "./helpers"\n\n/** Opacity a spec … [truncated]
+           "helpers.ts": 'import { CustomTextStyling, Pos, RecursiveReadonly, TranslatedText } from "@bloxd"\nimport { MapSource, MaybeRecursiveReadonly } from "./types"\n\nexport function style(msg: string | TranslatedText, colour: string): CustomTextStyling {\n\treturn [{ str: m … [truncated]
+           "index.ts": 'import { ChatTags, CustomTextStyling, EntityId, PlayerId, Pos, TranslatedText, RecursiveReadonly, BlockName } from "@bloxd"\nimport { BaseTeamInfo, BaseMapInfo, MapSource, SessionBasedGameSetupOptions } from "./types"\nimport { SessionBasedPlayer } from "./ … [truncated]
+           "types.ts": 'import { BlockName, CustomTextStyling, Pos, RecursiveReadonly } from "@bloxd"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\n\nexport type BaseTeamInfo = RecursiveReadonly<{\n\tname: string\n\tmaxPlayers: number\n\tcolour: string\n}>\n\n/** A w … [truncated]
+         },
+         dependencies: ["helpers"],
+         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __defNormalProp = (obj, key, value) => key in obj … [truncated]
+         types: 'import * as _bloxd from \'@bloxd\';\nimport { PlayerId, CustomTextStyling, BlockName, ChatTags, Pos, RecursiveReadonly } from \'@bloxd\';\n\ndeclare class SessionBasedGame<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends Session … [truncated]
+ ... (43 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L2894-L2896` → after: `L7322-L7333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR7322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L7322-L7333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/262.js#L7322-L7333) · [Before (L2894-L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/262.js#L2894-L2896)

```diff
-       const JD = Date.now();
-       let FD = null;
-       for (const kD of xD) kD.date.getTime() > JD || DD && !DD(kD) || (!FD || kD.date.getTime() > FD.date.getTime()) && (FD = kD);
+       const JI = [],
+         iI = new Set,
+         pI = II => {
+           if (iI.has(II)) return;
+           const rI = gI[II];
+           if (rI) {
+             iI.add(II);
+             for (const II of rI.dependencies) pI(II);
+             JI.push(II)
+           }
+         };
+       for (const rI of II) pI(rI);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L2899` → after: `L7336-L7419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR7336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L7336-L7419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/262.js#L7336-L7419) · [Before (L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/262.js#L2899)

```diff
-   }
+   },
+   42630: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => wI,
+       h: () => gI,
+       j: () => EI,
+       k: () => mI,
+       n: () => MI,
+       p: () => uI,
+       q: () => PI,
+       u: () => eI,
+       v: () => kI
+     });
+     var pI = iI(813);
+     const rI = ["quickjs", "ses"];
+ 
+ ... (68 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/263.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/263.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696)

#### 1. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/263.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/263.js#L2)

```diff
- export const ids = [263, 264];
+ export const ids = [263];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/263.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/263.js#L4)

```diff
-   38012: (DD, JD, FD) => {
+   38307: (II, JI, iI) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/263.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/263.js#L6)

```diff
-       logProfilePictureLayerFailure: () => UD
+       getLatestPublishedUpdateLog: () => gI,
+       updateLogsData: () => EI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L8-L27` → after: `L9-L2928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L9-L2928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/263.js#L9-L2928) · [Before (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/263.js#L8-L27)

```diff
-     var kD = FD(1585),
-       sD = FD(38014);
- 
-     function UD(DD, JD, FD, UD) {
-       (0, kD.logClientLineFromEveryPage)("profile picture layer failed to load", {
-         site: "profilePicture",
-         layer: DD,
-         src: JD,
-         outcome: FD,
-         failures: String(UD),
-         ...(0, sD.deviceLogFields)()
-       })
-     }
-   },
-   38014: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
- ... (4 more removed lines; see GitHub link above)
+     var pI = iI(196),
+       rI = iI(453);
+     const mI = "\xa0\xa0\xa0\xa0",
+       EI = [{
+         author: "Slushie",
+         date: new Date("2026-12-16T15:45:00Z"),
+         title: "SuperGem Gift Cards \ud83c\udf81",
+         description: "Give SuperGems to any Bloxd player with a gift card!\n\n\ud83c\udf81 Anyone can buy one at bloxd.io/gift-card, no account needed\n\u26a1 The code arrives in seconds\n\ud83d\udc8e Got a code? Redeem it from the Store",
+         image: "gift_cards.jpg",
+         onClickImage: {
+           type: "custom",
+           id: "giftCards"
+         },
+         callToAction: {
+           color: "gold",
+           label: "See gift cards",
+ ... (2904 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L30-L39` → after: `L2931-L2934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R2931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L2931-L2934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/263.js#L2931-L2934) · [Before (L30-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/263.js#L30-L39)

```diff
-       return "number" === typeof DD && Number.isFinite(DD) && DD > 0 ? String(DD) : "unknown"
-     }
- 
-     function xD() {
-       var DD;
-       return {
-         gpu: null !== (DD = (0, sD.v)()) && void 0 !== DD ? DD : "unknown",
-         deviceMemory: UD((0, kD.w)()),
-         cores: UD(navigator.hardwareConcurrency)
-       }
+       const JI = Date.now();
+       let iI = null;
+       for (const pI of EI) pI.date.getTime() > JI || void 0 !== pI.showIf || II && !II(pI) || (!iI || pI.date.getTime() > iI.date.getTime()) && (iI = pI);
+       return iI
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/264.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/264.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42)

#### 1. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/264.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/264.js#L2)

```diff
- export const ids = [264];
+ export const ids = [264, 265];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L4` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/264.js#L4-L22) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/264.js#L4)

```diff
-   38014: (DD, JD, FD) => {
+   38311: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       logProfilePictureLayerFailure: () => mI
+     });
+     var pI = iI(1696),
+       rI = iI(38317);
+ 
+     function mI(II, JI, iI, mI) {
+       (0, pI.logClientLineFromEveryPage)("profile picture layer failed to load", {
+         site: "profilePicture",
+         layer: II,
+         src: JI,
+         outcome: iI,
+         failures: String(mI),
+         ...(0, rI.deviceLogFields)()
+       })
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L8-L9` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/264.js#L26-L27) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/264.js#L8-L9)

```diff
-     var kD = FD(3132),
-       sD = FD(905);
+     var pI = iI(3174),
+       rI = iI(991);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L18-L19` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/264.js#L36-L37) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/264.js#L18-L19)

```diff
-         gpu: null !== (DD = (0, sD.v)()) && void 0 !== DD ? DD : "unknown",
-         deviceMemory: UD((0, kD.w)()),
+         gpu: null !== (II = (0, rI.r)()) && void 0 !== II ? II : "unknown",
+         deviceMemory: mI((0, pI.v)()),
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/265.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/265.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250)

#### 1. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/265.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/265.js#L2)

```diff
- export const ids = [264, 265];
+ export const ids = [265];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L4-L330` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/265.js#L4) · [Before (L4-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/265.js#L4-L330)

```diff
-   55388: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       CharacterPreview: () => qD
-     });
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(66),
-       xD = FD(5516),
-       dD = FD(757),
-       uD = FD(4429),
-       pD = FD(4706),
-       zD = FD(38865),
-       jD = FD(5465),
-       tD = FD(4575),
-       eD = FD(1585),
-       yD = FD(4701),
- ... (311 more removed lines; see GitHub link above)
+   38317: (II, JI, iI) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L334-L335` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/265.js#L8-L9) · [Before (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/265.js#L334-L335)

```diff
-     var kD = FD(3132),
-       sD = FD(905);
+     var pI = iI(3174),
+       rI = iI(991);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L344-L345` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/265.js#L18-L19) · [Before (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/265.js#L344-L345)

```diff
-         gpu: null !== (DD = (0, sD.v)()) && void 0 !== DD ? DD : "unknown",
-         deviceMemory: UD((0, kD.w)()),
+         gpu: null !== (II = (0, rI.r)()) && void 0 !== II ? II : "unknown",
+         deviceMemory: mI((0, pI.v)()),
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/266.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/266.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927)

#### 1. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/266.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/266.js#L2)

```diff
- export const ids = [266];
+ export const ids = [265, 266];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L4-L10016` → after: `L4-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L4-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/266.js#L4-L128) · [Before (L4-L10016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/266.js#L4-L10016)

```diff
-   38020: function(module, __unused_webpack_exports, __webpack_require__) {
-     var n;
-     this || self, n = function() {
-       return function() {
-         var __webpack_modules__ = {
-             4264: function(DD, JD, FD) {
-               DD.exports = FD(7588)
-             },
-             5036: function(DD, JD, FD) {
-               FD(1719), FD(5677), FD(6394), FD(5334), FD(6969), FD(2021), FD(8328), FD(2129);
-               var kD = FD(1287);
-               DD.exports = kD.Promise
-             },
-             2582: function(DD, JD, FD) {
-               FD(1646), FD(6394), FD(2004), FD(462), FD(8407), FD(2429), FD(1172), FD(8288), FD(1274), FD(8201), FD(6626), FD(3211), FD(9952), FD(15), FD(9831), FD(7521), FD(2972), FD(6956), FD(5222), FD(2257);
-               var kD = FD(1287);
- ... (9997 more removed lines; see GitHub link above)
+   56098: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       CharacterPreview: () => KI
+     });
+     var pI = iI(1427),
+       rI = iI.n(pI),
+       mI = iI(66),
+       EI = iI(5779),
+       gI = iI(813),
+       wI = iI(4702),
+       MI = iI(4984),
+       uI = iI(39196),
+       xI = iI(5735),
+       kI = iI(4891),
+       eI = iI(1696),
+       PI = iI(4977),
+ ... (109 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L10018-L10151` → after: `L130-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L130-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/266.js#L130-L143) · [Before (L10018-L10151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/266.js#L10018-L10151)

```diff
-                   for (zD = Object.entries(DD[10].header), sD = 0; sD < zD.length; sD += 1) {
-                     var UD = es(DD, zD, sD);
-                     jD[sD] ? jD[sD].p(UD, FD) : (jD[sD] = bs(UD), jD[sD].c(), jD[sD].m(JD, null))
-                   }
-                   for (; sD < jD.length; sD += 1) jD[sD].d(1);
-                   jD.length = zD.length
-                 }
-               },
-               i: function(DD) {
-                 pD || ((0, xD.Ui)(dD.$$.fragment, DD), pD = !0)
-               },
-               o: function(DD) {
-                 (0, xD.etI)(dD.$$.fragment, DD), pD = !1
-               },
-               d: function(DD) {
-                 DD && (0, xD.ogt)(JD), (0, xD.vpE)(dD), (0, xD.RMB)(jD, DD)
- ... (118 more removed lines; see GitHub link above)
+                   return !(null !== (JI = II.cantDraw) && void 0 !== JI && JI.call(II))
+                 }), (JI => (console.error("Failed to draw the character preview", JI), tI.current === II && vI.current === pI && II.isReady() && HI("draw", JI, qJ.current), !1))),
+                 mI = new Promise((II => {
+                   setTimeout((() => {
+                     II("capped")
+                   }), 1e4)
+                 }));
+               Promise.race([rI, mI]).then((mI => {
+                 if (tI.current !== II || vI.current !== pI) return;
+                 iI && EJ.current && gJ(!1);
+                 const EI = QI.current;
+                 JI && !zI.current && EI && (zI.current = !0, "capped" === mI ? function(II, JI, iI, pI, rI) {
+                   qI.has(iI.owner) || (qI.add(iI.owner), HI("unfinished", new Error("the character preview hadn't drawn after 10000 ms"), iI, (() => {
+                     var JI;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L10153` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/266.js#L145-L146) · [Before (L10153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/266.js#L10153)

```diff
-                       10: DD.item
+                       ...null === (JI = II.drawWaitState) || void 0 === JI ? void 0 : JI.call(II),
+                       ...(0, LI.deviceLogFields)()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L10155-L10520` → after: `L148-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L148-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/266.js#L148-L151) · [Before (L10155-L10520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/266.js#L10155-L10520)

```diff
-                   }, function(DD) {
-                     return DD.item ? 1024 : 0
-                   }],
-                   empty: [Ls],
-                   header: [Bs]
-                 },
-                 $$scope: {
-                   ctx: DD
-                 }
-               }
-             }), {
-               c: function() {
-                 JD = (0, xD.bGB)("div"), FD = (0, xD.bGB)("div"), (0, xD.YCL)(kD.$$.fragment), (0, xD.Ljt)(FD, "class", "vc-plugin-content"), (0, xD.Ljt)(JD, "class", "vc-table")
-               },
-               m: function(DD, UD) {
-                 (0, xD.$Tr)(DD, JD, UD), (0, xD.R3I)(JD, FD), (0, xD.yef)(kD, FD, null), sD = !0
- ... (350 more removed lines; see GitHub link above)
+                   }))), pI(!1), JI.then((II => {
+                     II && rI()
+                   }))
+                 }(II, rI, qJ.current, EI, (() => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L10522-L10679` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/266.js#L153-L154) · [Before (L10522-L10679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/266.js#L10522-L10679)

```diff
-                   for (kD = DD[0].childNodes, UD = 0; UD < kD.length; UD += 1) {
-                     var uD = Xs(DD, kD, UD);
-                     sD[UD] ? (sD[UD].p(uD, FD), (0, xD.Ui)(sD[UD], 1)) : (sD[UD] = uU(uD), sD[UD].c(), (0, xD.Ui)(sD[UD], 1), sD[UD].m(JD.parentNode, JD))
-                   }
-                   for ((0, xD.dvw)(), UD = kD.length; UD < sD.length; UD += 1) dD(UD);
-                   (0, xD.gbL)()
-                 }
-               },
-               i: function(DD) {
-                 if (!FD) {
-                   for (var JD = 0; JD < kD.length; JD += 1)(0, xD.Ui)(sD[JD]);
-                   FD = !0
-                 }
-               },
-               o: function(DD) {
-                 sD = sD.filter(Boolean);
- ... (142 more removed lines; see GitHub link above)
+                   tI.current === II && vI.current === pI && II.isReady() && (null === (JI = UI.current) || void 0 === JI || JI.call(UI))
+                 })) : EI(mI))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L10681-L10735` → after: `L156-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/266.js#L156-L159) · [Before (L10681-L10735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/266.js#L10681-L10735)

```diff
-             }, kD, function(JD) {
-               xD.cKT.call(this, DD, JD)
-             }]
-           }
-           var eU = function(JD) {
-               function FD(DD) {
-                 var FD;
-                 return FD = JD.call(this) || this, (0, xD.S1n)((0, sD.Z)(FD), DD, tU, jU, xD.N8, {
-                   node: 0
-                 }), FD
-               }
-               return (0, UD.Z)(FD, JD), (0, DD.Z)(FD, [{
-                 key: "node",
-                 get: function() {
-                   return this.$$.ctx[0]
-                 },
- ... (39 more removed lines; see GitHub link above)
+             }))
+           }), [gJ]);
+         return (0, mI.useImperativeHandle)(JI, (() => {
+           const II = (II, JI) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L10737-L10752` → after: `L161-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L161-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/266.js#L161-L166) · [Before (L10737-L10752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/266.js#L10737-L10752)

```diff
-             return (0, xD.FIv)(DD, Hs, (function(DD) {
-               return FD(0, kD = DD)
-             })), [kD, function(JD) {
-               xD.cKT.call(this, DD, JD)
-             }]
-           }
-           var GU = function(DD) {
-               function JD(JD) {
-                 var FD;
-                 return FD = DD.call(this) || this, (0, xD.S1n)((0, sD.Z)(FD), JD, rU, hU, xD.N8, {}), FD
-               }
-               return (0, UD.Z)(JD, DD), JD
-             }(xD.f_C),
-             BU = GU,
-             LU = function(DD) {
-               function JD(JD, FD, kD) {
+             (SI.current[II] = JI, null !== nI && void 0 !== nI && nI[II]) || (null === (iI = tI.current) || void 0 === iI || iI.setCosmetic(II, JI), hJ())
+           };
+           return {
+             updateCosmetic: II,
+             setAllCosmetics(JI) {
+               for (const pI of gI.s) {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L10754-L10973` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/266.js#L168) · [Before (L10754-L10973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/266.js#L10754-L10973)

```diff
-                 return void 0 === kD && (kD = {}), (sD = DD.call(this, JD, FD, BU, kD) || this).isInited = !1, sD.observer = void 0, sD.nodeMap = void 0, sD
-               }(0, UD.Z)(JD, DD);
-               var FD = JD.prototype;
-               return FD.onShow = function() {
-                 this.isInited || this._init()
-               }, FD.YK = function() {
-                 DD.prototype.YK.call(this), this.isInited && (this.observer.disconnect(), this.isInited = !1, this.nodeMap = void 0, Hs.set(void 0))
-               }, FD.onAddTool = function(DD) {
-                 var JD = this;
-                 DD([{
-                   name: "Expand",
-                   global: !1,
-                   onClick: function(DD) {
-                     JD._expandActivedNode()
-                   }
-                 }, {
- ... (204 more removed lines; see GitHub link above)
+                 II(pI, null !== (iI = JI[pI]) && void 0 !== iI ? iI : (0, wI.e)(pI))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L10977-L10988` → after: `L171-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/266.js#L171-L173) · [Before (L10977-L10988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/266.js#L10977-L10988)

```diff
-             CU = function(DD, JD, FD) {
-               "undefined" != typeof document && void 0 !== document.cookie && (document.cookie = encodeURIComponent(DD) + "=" + encodeURIComponent(JD) + function(DD) {
-                 void 0 === DD && (DD = {});
-                 var JD = DD,
-                   FD = JD.path,
-                   kD = JD.domain,
-                   sD = JD.expires,
-                   UD = JD.secure,
-                   xD = JD.sameSite,
-                   dD = ["none", "lax", "strict"].indexOf((xD || "").toLowerCase()) > -1 ? xD : null;
-                 return [null == FD ? "" : ";path=" + FD, null == kD ? "" : ";domain=" + kD, null == sD ? "" : ";expires=" + sD.toUTCString(), void 0 === UD || !1 === UD ? "" : ";secure", null === dD ? "" : ";SameSite=" + dD].join("")
-               }(FD))
+             isReady() {
+               var II, JI;
+               return null !== (II = null === (JI = tI.current) || void 0 === JI ? void 0 : JI.isReady()) && void 0 !== II && II
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L10990-L10991` → after: `L175-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/266.js#L175-L177) · [Before (L10990-L10991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/266.js#L10990-L10991)

```diff
-             ZU = function() {
-               return "undefined" == typeof document || void 0 === document.cookie ? "" : document.cookie
+             resetCamera() {
+               var II;
+               null === (II = tI.current) || void 0 === II || II.resetCamera()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L10993-L11124` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/266.js#L179-L181) · [Before (L10993-L11124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/266.js#L10993-L11124)

```diff
-             VU = function() {
-               function JD() {}
-               var FD = JD.prototype;
-               return FD.key = function(DD) {
-                 return DD < this.keys.length ? this.keys[DD] : null
-               }, FD.setItem = function(DD, JD, FD) {
-                 CU(DD, JD, FD)
-               }, FD.getItem = function(DD) {
-                 var JD = cU(ZU());
-                 return Object.prototype.hasOwnProperty.call(JD, DD) ? JD[DD] : null
-               }, FD.removeItem = function(DD, JD) {
-                 for (var FD, kD, sD = ["", "/"], UD = (null == (FD = location) || null == (kD = FD.hostname) ? void 0 : kD.split(".")) || []; UD.length > 1;) sD.push(UD.join(".")), UD.shift();
-                 for (var xD = 0; xD < sD.length; xD++)
-                   for (var dD, uD, pD = (null == (dD = location) || null == (uD = dD.pathname) ? void 0 : uD.split("/")) || [], zD = ""; pD.length > 0;) {
-                     zD += ("/" === zD ? "" : "/") + pD.shift();
-                     var jD = IU(IU({}, JD), {}, {
- ... (116 more removed lines; see GitHub link above)
+             setOrbit(II) {
+               var JI;
+               null === (JI = tI.current) || void 0 === JI || JI.setOrbit(II)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L11126-L11460` → after: `L183-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L183-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/266.js#L183-L236) · [Before (L11126-L11460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/266.js#L11126-L11460)

```diff
-             iU = function(FD) {
-               function kD() {
-                 var DD;
-                 return (DD = FD.call(this) || this).storage = new Map, TU.activedName.subscribe((function(DD) {
-                   var JD = (0, Kk.U2)(TU.defaultStorages);
-                   JD.length > 0 && -1 === JD.indexOf(DD) && TU.activedName.set(JD[0])
-                 })), TU.defaultStorages.subscribe((function(JD) {
-                   -1 === JD.indexOf((0, Kk.U2)(TU.activedName)) && TU.activedName.set(JD[0]), DD.updateEnabledStorages()
-                 })), DD
-               }(0, UD.Z)(kD, FD);
-               var sD = kD.prototype;
-               return sD.getItem = function() {
-                 var DD = fU(cF().mark((function DD(JD) {
-                   return cF().wrap((function(DD) {
-                     for (;;) switch (DD.prev = DD.next) {
-                       case 0:
- ... (319 more removed lines; see GitHub link above)
+             turnCamera(II) {
+               var JI;
+               const iI = MI.e[cI];
+               null === (JI = tI.current) || void 0 === JI || JI.setOrbit({
+                 ...iI,
+                 yaw: iI.yaw + II
+               })
+             },
+             async ensureReadyForCapture(II) {
+               var JI;
+               await (null === (JI = tI.current) || void 0 === JI ? void 0 : JI.untilDrawn(II))
+             },
+             getDevTools() {
+               var II;
+               return null !== (II = tI.current) && void 0 !== II && II.isReady() ? tI.current.dev : null
+             },
+ ... (38 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L11462-L11508` → after: `L238-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L238-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/266.js#L238-L248) · [Before (L11462-L11508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/266.js#L11462-L11508)

```diff
-           }
- 
-           function RU(DD) {
-             for (var JD, FD, kD, sD, UD = DD[0], dD = [], uD = 0; uD < UD.length; uD += 1) dD[uD] = aU(mU(DD, UD, uD));
-             var pD = function(DD) {
-                 return (0, xD.etI)(dD[DD], 1, 1, (function() {
-                   dD[DD] = null
-                 }))
-               },
-               zD = null;
-             return UD.length || (zD = KU()), {
-               c: function() {
-                 JD = (0, xD.bGB)("div"), (FD = (0, xD.bGB)("div")).innerHTML = '<div class="vc-table-col">Key</div> \n    <div class="vc-table-col vc-table-col-2">Value</div> \n    <div class="vc-table-col vc-table-col-1 vc-table-action"></div>', kD = (0, xD.DhX)();
-                 for (var DD = 0; DD < dD.length; DD += 1) dD[DD].c();
-                 zD && zD.c(), (0, xD.Ljt)(FD, "class", "vc-table-row"), (0, xD.Ljt)(JD, "class", "vc-table")
-               },
- ... (31 more removed lines; see GitHub link above)
+           };
+           return ZI.push(pI), () => {
+             JI = !1, II();
+             const iI = tI.current;
+             hI === iI && (iI.resetCamera(), hI = null), iI.close(), tI.current = null;
+             const rI = ZI.indexOf(pI);
+             if (ZI.splice(rI, 1), rI === ZI.length && rI > 0) {
+               const II = ZI[rI - 1];
+               queueMicrotask((() => {
+                 ZI.at(-1) === II && null === hI && uI.g.sharesCharacter() && II.reopen()
+               }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L11511-L11892` → after: `L251-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L251-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/266.js#L251-L542) · [Before (L11511-L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/266.js#L11511-L11892)

```diff
- 
-           function HU(DD, FD, kD) {
-             var sD, UD = this && this.__awaiter || function(DD, JD, FD, kD) {
-                 return new(FD || (FD = Promise))((function(sD, UD) {
-                   function xD(DD) {
-                     try {
-                       uD(kD.next(DD))
-                     } catch (DD) {
-                       UD(DD)
-                     }
-                   }
- 
-                   function dD(DD) {
-                     try {
-                       uD(kD.throw(DD))
-                     } catch (DD) {
- ... (366 more removed lines; see GitHub link above)
+         }), []), (0, mI.useEffect)((() => {
+           tI.current.setStill(GI)
+         }), [GI]), (0, mI.useEffect)((() => {
+           oI <= 0 || fI <= 0 || tI.current.resize(oI, fI)
+         }), [oI, fI]), (0, mI.useEffect)((() => {
+           const II = uI.g.sharesCharacter() && hI !== tI.current;
+           if (!YI || JJ.current === WI || II) return;
+           JJ.current = WI;
+           const JI = tI.current;
+           void 0 === WI ? (JI.resetCamera(), JI.setOrbit(MI.e[cI])) : JI.setZoom(WI)
+         }), [WI, YI, cI]), (0, mI.useEffect)((() => {
+           if (0 === dI) return;
+           const II = TI.current;
+           for (const JI of gI.s) {
+             const iI = null === nI || void 0 === nI ? void 0 : nI[JI],
+               pI = II[JI];
+ ... (276 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/267.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/267.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/267.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/267.js#L2)

```diff
- export const ids = [267, 268];
+ export const ids = [267];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L4-L36` → after: `L4-L5409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L4-L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/267.js#L4-L5409) · [Before (L4-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/267.js#L4-L36)

```diff
-   38027: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       GemsBought: () => vD
-     });
-     var kD = FD(66),
-       sD = FD(1319),
-       UD = FD.n(sD),
-       xD = FD(1447),
-       dD = FD(4575),
-       uD = FD(38034),
-       pD = FD(6738),
-       zD = FD(2449),
-       jD = FD(4838),
-       tD = FD(2349),
-       eD = FD(5868),
-       yD = FD(4563),
- ... (17 more removed lines; see GitHub link above)
+   38323: function(module, __unused_webpack_exports, __webpack_require__) {
+     var n;
+     this || self, n = function() {
+       return function() {
+         var __webpack_modules__ = {
+             4264: function(II, JI, iI) {
+               II.exports = iI(7588)
+             },
+             5036: function(II, JI, iI) {
+               iI(1719), iI(5677), iI(6394), iI(5334), iI(6969), iI(2021), iI(8328), iI(2129);
+               var pI = iI(1287);
+               II.exports = pI.Promise
+             },
+             2582: function(II, JI, iI) {
+               iI(1646), iI(6394), iI(2004), iI(462), iI(8407), iI(2429), iI(1172), iI(8288), iI(1274), iI(8201), iI(6626), iI(3211), iI(9952), iI(15), iI(9831), iI(7521), iI(2972), iI(6956), iI(5222), iI(2257);
+               var pI = iI(1287);
+ ... (5390 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L38-L120` → after: `L5411-L8877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR5411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L5411-L8877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/267.js#L5411-L8877) · [Before (L38-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/267.js#L38-L120)

```diff
-         })
-       })),
-       SD = 520,
-       fD = 220,
-       nD = 100;
- 
-     function qD(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       try {
-         const kD = uD.soundManager.play(DD, JD);
-         1 !== FD && kD.rate(FD)
-       } catch (kD) {
-         console.warn("[gems-bought] a sound failed to play", kD)
-       }
-     }
- 
- ... (67 more removed lines; see GitHub link above)
+         }, __nested_webpack_require_223763__.g = function() {
+           if ("object" == typeof globalThis) return globalThis;
+           try {
+             return this || new Function("return this")()
+           } catch (II) {
+             if ("object" == typeof window) return window
+           }
+         }(), __nested_webpack_require_223763__.o = function(II, JI) {
+           return Object.prototype.hasOwnProperty.call(II, JI)
+         };
+         var __nested_webpack_exports__ = {};
+         return function() {
+           __nested_webpack_require_223763__.d(__nested_webpack_exports__, {
+             default: function() {
+               return Rm
+             }
+ ... (3451 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L122-L127` → after: `L8879-L10103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR8879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L8879-L10103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/267.js#L8879-L10103) · [Before (L122-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/267.js#L122-L127)

```diff
-               transform: `translate(${zD}px, ${eD}px) scale(0.55)`,
-               opacity: 1
-             }], {
-               duration: SD,
-               delay: FD > 1 ? fD * sD / (FD - 1) : 0,
-               fill: "both"
+               fixedHeight: !0
+             }, XI, HI, pI, function(II) {
+               iI(3, wI = II)
+             }]
+           }
+           var Np = function(JI) {
+               function iI(II) {
+                 var iI;
+                 return iI = JI.call(this) || this, (0, EI.S1n)((0, rI.Z)(iI), II, Fp, Cp, EI.N8, {
+                   pluginId: 7,
+                   showCmd: 0,
+                   filterType: 8,
+                   showTimestamps: 1,
+                   scrollToTop: 9,
+                   scrollToBottom: 10,
+                   options: 11
+ ... (1209 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L129-L133` → after: `L10105-L10221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR10105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L10105-L10221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/267.js#L10105-L10221) · [Before (L129-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/267.js#L129-L133)

```diff
-           return hD.onfinish = () => {
-             JD.style.visibility = "hidden";
-             const kD = yD ? LD : rD;
-             LD -= kD, GD.f.addInFlight(GD.d, -kD), DD.animate([{
-               scale: yD ? "1.22" : "1.12"
+             var jJ = II[10].responseSize > 0 && Vr(II);
+             return {
+               c: function() {
+                 JI = (0, EI.bGB)("div"), iI = (0, EI.bGB)("dl"), pI = (0, EI.bGB)("dd"), rI = (0, EI.fLW)(qJ), mI = (0, EI.bGB)("dd"), gI = (0, EI.fLW)(hJ), wI = (0, EI.bGB)("dd"), MI = (0, EI.fLW)(ZJ), uI = (0, EI.bGB)("dd"), xI = (0, EI.fLW)(KJ), kI = (0, EI.DhX)(), eI = (0, EI … [truncated]
+               },
+               m: function(II, PJ) {
+                 (0, EI.$Tr)(II, JI, PJ), (0, EI.R3I)(JI, iI), (0, EI.R3I)(iI, pI), (0, EI.R3I)(pI, rI), (0, EI.R3I)(iI, mI), (0, EI.R3I)(mI, gI), (0, EI.R3I)(iI, wI), (0, EI.R3I)(wI, MI), (0, EI.R3I)(iI, uI), (0, EI.R3I)(uI, xI), (0, EI.R3I)(JI, kI), (0, EI.R3I)(JI, eI), (0, EI.R … [truncated]
+               },
+               p: function(pI, mI) {
+                 II = pI, (!LJ || 1024 & mI) && qJ !== (qJ = II[10].name + "") && (0, EI.rTO)(rI, qJ), (!LJ || 1024 & mI) && hJ !== (hJ = II[10].method + "") && (0, EI.rTO)(gI, hJ), (!LJ || 1024 & mI) && ZJ !== (ZJ = II[10].statusText + "") && (0, EI.rTO)(MI, ZJ), (!LJ || 1024 & m … [truncated]
+                 var wI = {};
+                 1024 & mI && (wI.content = II[10]), qI.$set(wI), (!LJ || 1024 & mI) && yJ !== (yJ = II[10].url + "") && (0, EI.rTO)(nI, yJ), (!LJ || 1024 & mI) && cJ !== (cJ = II[10].method + "") && (0, EI.rTO)(bI, cJ), (!LJ || 1024 & mI) && nJ !== (nJ = II[10].requestType + "")  … [truncated]
+                   VJ = null
+                 })), (0, EI.gbL)()), null !== II[10].getData ? bJ ? (bJ.p(II, mI), 1024 & mI && (0, EI.Ui)(bJ, 1)) : ((bJ = Kr(II)).c(), (0, EI.Ui)(bJ, 1), bJ.m(eI, IJ)) : bJ && ((0, EI.dvw)(), (0, EI.etI)(bJ, 1, 1, (function() {
+                   bJ = null
+                 })), (0, EI.gbL)()), null !== II[10].postData ? WJ ? (WJ.p(II, mI), 1024 & mI && (0, EI.Ui)(WJ, 1)) : ((WJ = cr(II)).c(), (0, EI.Ui)(WJ, 1), WJ.m(eI, JJ)) : WJ && ((0, EI.dvw)(), (0, EI.etI)(WJ, 1, 1, (function() {
+ ... (101 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L135-L335` → after: `L10223-L10301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR10223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L10223-L10301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/267.js#L10223-L10301) · [Before (L135-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/267.js#L135-L335)

```diff
-               scale: "1"
-             }], {
-               duration: yD ? 380 : 140,
-               easing: "ease-out"
-             }), qD(yD ? "rpgHandleCoins1" : "pickUp", yD ? .45 : .3, yD ? 1 : 1 + .5 * sD / Math.max(1, FD - 1)), yD && (BD = setTimeout((() => {
-               pD.current()
-             }), UD))
-           }, hD
-         }));
-         return () => {
-           clearTimeout(BD);
-           for (const DD of nD) DD.onfinish = null, DD.cancel();
-           GD.f.addInFlight(GD.d, -LD)
-         }
-       }), [JD, FD, sD, UD]), (0, BD.jsx)(BD.Fragment, {
-         children: Array.from({
- ... (185 more removed lines; see GitHub link above)
+               fixedHeight: !0
+             }, rI, function(II) {
+               return xI(II.id)
+             }]
+           }
+           var jr = function(JI) {
+               function iI(II) {
+                 var iI;
+                 return iI = JI.call(this) || this, (0, EI.S1n)((0, rI.Z)(iI), II, Gr, Wr, EI.N8, {
+                   options: 5
+                 }), iI
+               }
+               return (0, mI.Z)(iI, JI), (0, II.Z)(iI, [{
+                 key: "options",
+                 get: function() {
+                   return this.$$.ctx[5]
+ ... (63 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L337-L343` → after: `L10303-L10306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR10303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L10303-L10306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/267.js#L10303-L10306) · [Before (L337-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/267.js#L337-L343)

```diff
-         }
-         if ("exit" === hD) {
-           const DD = setTimeout((() => {
-             (0, yD.h)(FD)
-           }), CD ? 0 : iD);
-           return () => {
-             clearTimeout(DD)
+ 
+           function vr(II, JI, iI) {
+             var pI = II.slice();
+             return pI[11] = JI[iI], pI
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L345-L537` → after: `L10308-L10456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR10308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L10308-L10456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/267.js#L10308-L10456) · [Before (L345-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/267.js#L345-L537)

```diff
-         }
-       }), [hD, OD, XD, FD, CD, AD]);
-       const pJ = FD.amount + FD.bonus;
-       return (0, BD.jsx)(pD.d, {
-         className: "GemsBoughtScreen",
-         close: sJ,
-         togglePointerLock: !0,
-         forcePointerUnlock: !0,
-         globallyUniqueKey: "gemsBought",
-         closeOnPressBackground: !1,
-         escDoesExit: !1,
-         children: (0, BD.jsxs)("div", {
-           className: UD()("GemsBought", `GemsBought_${hD}`, `GemsBought_tier${FD.tier}`, {
-             GemsBoughtBig: OD.big,
-             GemsBoughtOwnWallet: JJ
-           }),
- ... (177 more removed lines; see GitHub link above)
+ 
+           function zr(II) {
+             var JI, iI, pI, rI = II[0].nodeType === Node.ELEMENT_NODE && Br(II),
+               mI = II[0].nodeType === Node.TEXT_NODE && um(II);
+             return {
+               c: function() {
+                 JI = (0, EI.bGB)("div"), rI && rI.c(), iI = (0, EI.DhX)(), mI && mI.c(), (0, EI.Ljt)(JI, "class", "vcelm-l"), (0, EI.VHj)(JI, "vc-actived", II[0]._isActived), (0, EI.VHj)(JI, "vc-toggle", II[0]._isExpand), (0, EI.VHj)(JI, "vcelm-noc", II[0]._isSingleLine)
+               },
+               m: function(II, gI) {
+                 (0, EI.$Tr)(II, JI, gI), rI && rI.m(JI, null), (0, EI.R3I)(JI, iI), mI && mI.m(JI, null), pI = !0
+               },
+               p: function(II, pI) {
+                 II[0].nodeType === Node.ELEMENT_NODE ? rI ? (rI.p(II, pI), 1 & pI && (0, EI.Ui)(rI, 1)) : ((rI = Br(II)).c(), (0, EI.Ui)(rI, 1), rI.m(JI, iI)) : rI && ((0, EI.dvw)(), (0, EI.etI)(rI, 1, 1, (function() {
+                   rI = null
+                 })), (0, EI.gbL)()), II[0].nodeType === Node.TEXT_NODE ? mI ? mI.p(II, pI) : ((mI = um(II)).c(), mI.m(JI, null)) : mI && (mI.d(1), mI = null), 1 & pI && (0, EI.VHj)(JI, "vc-actived", II[0]._isActived), 1 & pI && (0, EI.VHj)(JI, "vc-toggle", II[0]._isExpand), 1 & p … [truncated]
+               },
+ ... (133 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L539-L541` → after: `L10458-L10547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR10458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L10458-L10547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/267.js#L10458-L10547) · [Before (L539-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/267.js#L539-L541)

```diff
-             return null === (UD = this.liveHowl()) || void 0 === UD || UD.fade(DD, FD, sD, JD), kD
-           },
-           rate: DD => {
+             return {
+               c: function() {
+                 JI = (0, EI.fLW)("/")
+               },
+               m: function(II, iI) {
+                 (0, EI.$Tr)(II, JI, iI)
+               },
+               d: function(II) {
+                 II && (0, EI.ogt)(JI)
+               }
+             }
+           }
+ 
+           function mm(II) {
+             var JI, iI, pI, rI, mI = [gm, Em],
+               gI = [];
+ ... (74 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L543-L582` → after: `L10549-L10657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR10549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L10549-L10657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/267.js#L10549-L10657) · [Before (L543-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/267.js#L543-L582)

```diff
-             return null === (FD = this.liveHowl()) || void 0 === FD || FD.rate(DD, JD), kD
-           },
-           stopsAtOnce: () => this._howl.playing(JD) && !this._howl._playLock,
-           isAlive: () => {
-             const DD = this._howl._soundById(JD);
-             return !this._loadFailed && !!DD && !DD._ended
-           },
-           getDurationMs: () => this._howl._soundById(JD) ? 1e3 * this._howl.duration(JD) / this._howl.rate(JD) : 0,
-           getVolume: () => FD * this._volumeMultiplier.getTotalMultipliedVal(),
-           getRelativeVolume: () => FD,
-           setRelativeVolume: DD => {
-             if (DD > 1) throw new Error("Volume should be <= 1");
-             FD = hD.e.get("soundOnFromAd") ? DD : 0;
-             const sD = this.liveHowl();
-             return sD && (0, xD.e)(sD, Math.min(1, FD * this._volumeMultiplier.getTotalMultipliedVal()), JD), kD
-           },
- ... (24 more removed lines; see GitHub link above)
+             return {
+               c: function() {
+                 JI = (0, EI.fLW)("...")
+               },
+               m: function(II, iI) {
+                 (0, EI.$Tr)(II, JI, iI)
+               },
+               p: EI.ZTd,
+               i: EI.ZTd,
+               o: EI.ZTd,
+               d: function(II) {
+                 II && (0, EI.ogt)(JI)
+               }
+             }
+           }
+ 
+ ... (93 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L584-L588` → after: `L10659-L10683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR10659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L10659-L10683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/267.js#L10659-L10683) · [Before (L584-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/267.js#L584-L588)

```diff
-             return null === (FD = this.liveHowl()) || void 0 === FD || FD.pos(DD[2], DD[1], DD[0], JD), kD
-           },
-           setMuffle: DD => {
-             const FD = this.liveHowl();
-             return FD && (0, nD.d)(FD, JD, DD), kD
+             (0, EI.FIv)(II, dr, (function(II) {
+               return iI(3, pI = II)
+             }));
+             var rI = JI.node,
+               mI = (0, gI.x)(),
+               wI = ["br", "hr", "img", "input", "link", "meta"];
+             return (0, gI.H3)((function() {
+               Ur.use()
+             })), (0, gI.ev)((function() {
+               Ur.unuse()
+             })), II.$$set = function(II) {
+               "node" in II && iI(0, rI = II.node)
+             }, II.$$.update = function() {
+               9 & II.$$.GV && rI && (iI(0, rI._isActived = rI === pI, rI), iI(0, rI._isNullEndTag = function(II) {
+                 return wI.indexOf(II.nodeName) > -1
+               }(rI), rI), iI(0, rI._isSingleLine = 0 === rI.childNodes.length || rI._isNullEndTag, rI))
+ ... (9 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L590-L670` → after: `L10685-L10714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR10685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L10685-L10714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/267.js#L10685-L10714) · [Before (L590-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/267.js#L590-L670)

```diff
-         };
-         return kD
-       }
-       liveHowl() {
-         return this._unloaded ? null : this._howl
-       }
-       loaded() {
-         return "loaded" === this._howl.state()
-       }
-       unloadOnceIdle() {
-         (0, xD.i)(this._howl, (() => {
-           this._unloaded = !0
-         }))
-       }
-       setGlobalVolume(DD) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", DD), this._howl.volume(DD)
- ... (65 more removed lines; see GitHub link above)
+           var em = function(JI) {
+               function iI(II) {
+                 var iI;
+                 return iI = JI.call(this) || this, (0, EI.S1n)((0, rI.Z)(iI), II, km, xm, EI.N8, {
+                   node: 0
+                 }), iI
+               }
+               return (0, mI.Z)(iI, JI), (0, II.Z)(iI, [{
+                 key: "node",
+                 get: function() {
+                   return this.$$.ctx[0]
+                 },
+                 set: function(II) {
+                   this.$$set({
+                     node: II
+                   }), (0, EI.yl1)()
+ ... (14 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L672-L674` → after: `L10716-L10717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR10716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L10716-L10717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/267.js#L10716-L10717) · [Before (L672-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/267.js#L672-L674)

```diff
-               isAlive: () => {
-                 var DD, JD;
-                 return null !== (DD = null === (JD = nD) || void 0 === JD ? void 0 : JD.isAlive()) && void 0 !== DD && DD
+               m: function(II, rI) {
+                 (0, EI.$Tr)(II, JI, rI), (0, EI.yef)(iI, JI, null), pI = !0
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L676-L678` → after: `L10719-L10721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR10719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L10719-L10721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/267.js#L10719-L10721) · [Before (L676-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/267.js#L676-L678)

```diff
-               canStop: () => {
-                 var DD, JD;
-                 return null !== (DD = null === (JD = nD) || void 0 === JD ? void 0 : JD.stopsAtOnce()) && void 0 !== DD && DD
+               p: function(II, JI) {
+                 var pI = {};
+                 1 & JI[0] && (pI.node = II[0]), iI.$set(pI)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L680` → after: `L10723-L10744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR10723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L10723-L10744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/267.js#L10723-L10744) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/267.js#L680)

```diff
-               stop: () => {
+               i: function(II) {
+                 pI || ((0, EI.Ui)(iI.$$.fragment, II), pI = !0)
+               },
+               o: function(II) {
+                 (0, EI.etI)(iI.$$.fragment, II), pI = !1
+               },
+               d: function(II) {
+                 II && (0, EI.ogt)(JI), (0, EI.vpE)(iI)
+               }
+             }
+           }
+ 
+           function Lm(II, JI, iI) {
+             var pI;
+             return (0, EI.FIv)(II, Tr, (function(II) {
+               return iI(0, pI = II)
+ ... (6 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L682` → after: `L10746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR10746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L10746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/267.js#L10746) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/267.js#L682)

```diff
-                 null === (DD = nD) || void 0 === DD || DD.stop()
+                 return iI = II.call(this) || this, (0, EI.S1n)((0, rI.Z)(iI), JI, Lm, Dm, EI.N8, {}), iI
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L684-L704` → after: `L10748-L10907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR10748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L10748-L10907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/267.js#L10748-L10907) · [Before (L684-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/267.js#L684-L704)

```diff
-             })) return cD
-         }
-         return nD = GD.play(zD), nD.setRelativeVolume(JD), nD.setPannerAttr({
-           refDistance: uD
-         }), nD.setPosition([LD[0], LD[1] + sD.g.ke * sD.g.playerEyeToHeightRatio, LD[2]]), !zD && (0, fD.k)() && (0, fD.h)(hD, DD, LD[0] - SD[0], LD[2] - SD[2]), nD
-       }
-       preload(DD) {
-         const JD = (0, kD.v)(DD) ? [DD] : (0, kD.A)(DD);
-         if (0 === JD.length) throw new Error(`Invalid sound name ${DD} (no sound has it or starts with it)`);
-         for (const FD of JD) this.loadSound(this.stereoSounds, FD)
-       }
-       preloadAtIdle(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LD.d;
-         const FD = DD.filter((DD => !this.idlePreloads.has(DD)));
-         for (const sD of FD) this.idlePreloads.add(sD);
-         const kD = this.idlePreloadGeneration;
- ... (5 more removed lines; see GitHub link above)
+               return (0, mI.Z)(JI, II), JI
+             }(EI.f_C),
+             Hm = Xm,
+             qm = function(II) {
+               function JI(JI, iI, pI) {
+                 var rI;
+                 return void 0 === pI && (pI = {}), (rI = II.call(this, JI, iI, Hm, pI) || this).isInited = !1, rI.observer = void 0, rI.nodeMap = void 0, rI
+               }(0, mI.Z)(JI, II);
+               var iI = JI.prototype;
+               return iI.onShow = function() {
+                 this.isInited || this._init()
+               }, iI.QV = function() {
+                 II.prototype.QV.call(this), this.isInited && (this.observer.disconnect(), this.isInited = !1, this.nodeMap = void 0, Tr.set(void 0))
+               }, iI.onAddTool = function(II) {
+                 var JI = this;
+                 II([{
+ ... (144 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L706` → after: `L10909-L10910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR10909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L10909-L10910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/267.js#L10909-L10910) · [Before (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/267.js#L706)

```diff
-               return this.preload(DD), Promise.resolve()
+               var gI = II[mI](EI),
+                 wI = gI.value
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L708-L735` → after: `L10912-L11892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR10912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L10912-L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/267.js#L10912-L11892) · [Before (L708-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/267.js#L708-L735)

```diff
-               return Promise.reject(JD)
-             }
-           }
-         })
-       }
-       loadSound(DD, JD) {
-         const FD = DD[JD];
-         if (FD) return FD;
-         const sD = this.makeSound(DD, JD);
-         for (const xD of null !== (UD = (0, kD.y)(JD)) && void 0 !== UD ? UD : []) {
-           var UD;
-           DD[xD] || this.makeSound(DD, xD)
-         }
-         return sD
-       }
-       makeSound(DD, JD) {
- ... (12 more removed lines; see GitHub link above)
+               return void iI(II)
+             }
+             gI.done ? JI(wI) : Promise.resolve(wI).then(pI, rI)
+           }
+ 
+           function Zm(II) {
+             return function() {
+               var JI = this,
+                 iI = arguments;
+               return new Promise((function(pI, rI) {
+                 var mI = II.apply(JI, iI);
+ 
+                 function EI(II) {
+                   hm(mI, pI, rI, EI, gI, "next", II)
+                 }
+ 
+ ... (965 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/268.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/268.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813)

#### 1. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/268.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/268.js#L4)

```diff
-   38043: (DD, JD, FD) => {
+   38342: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L8` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/268.js#L8-L13) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/268.js#L8)

```diff
-     var kD = FD(3278);
+     var pI = iI(1566),
+       rI = iI(1908),
+       mI = iI(5464),
+       EI = iI(5701),
+       gI = iI(5605),
+       wI = iI(1453);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L11` → after: `L16-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L16-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/268.js#L16-L31) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/268.js#L11)

```diff
-       return DD === (0, kD.e)().XE ? (0, kD.e)().pY : DD
+       let {
+         children: JI
+       } = II;
+       const {
+         t: iI
+       } = (0, pI.D)();
+       return (0, wI.jsxs)(EI.c, {
+         className: "SocialMenuBox SocialMenuParty",
+         children: [(0, wI.jsx)(gI.e, {
+           label: (0, wI.jsxs)(wI.Fragment, {
+             children: [(0, wI.jsx)(rI.d, {
+               name: "user-group"
+             }), " ", iI("socialBar:party")]
+           })
+         }), (0, wI.jsx)(mI.b, {}), JI]
+       })
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L14-L280` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/268.js#L34) · [Before (L14-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/268.js#L14-L280)

```diff
-   38034: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       soundManager: () => ZD,
-       soundVolumes: () => ID
-     });
-     var kD = FD(12619),
-       sD = FD(870),
-       UD = FD(7616),
-       xD = FD(12612),
-       dD = FD(38040),
-       uD = FD(38095),
-       pD = FD(38043),
-       zD = FD(439),
-       jD = FD.n(zD),
-       tD = FD(3278),
-       eD = FD(38087),
- ... (251 more removed lines; see GitHub link above)
+   38334: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/269.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/269.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L2)

```diff
- export const ids = [268, 269];
+ export const ids = [269];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L4-L6)

```diff
-   41731: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       GiftOpening: () => xJ
+   38350: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => XI,
+       d: () => eI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L9` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L10) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L9)

```diff
-       sD = FD(1319),
+       rI = iI(1427),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L11-L27` → after: `L12-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L12-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L12-L29) · [Before (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L11-L27)

```diff
-       xD = FD(1447),
-       dD = FD(18),
-       uD = FD(1902),
-       pD = FD(4706),
-       zD = FD(6738),
-       jD = FD(1862),
-       tD = FD(1788),
-       eD = FD(2449),
-       yD = FD(4682),
-       hD = FD(4108),
-       rD = FD(1385),
-       GD = FD(5868),
-       BD = FD(1349);
-     const LD = {
-       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
-       sweater: "\u2744"
- ... (1 more removed lines; see GitHub link above)
+       EI = iI(38357),
+       gI = iI(4566),
+       wI = iI(38354),
+       MI = iI(1908),
+       uI = iI(3302),
+       xI = iI(1453);
+     const kI = new Map;
+ 
+     function eI(II) {
+       return (0, wI.d)(II).then((JI => {
+         if (null !== JI) {
+           kI.set(II, JI);
+           for (const II of Object.values(JI))(0, uI.l)(II)
+         }
+       }))
+     }
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L31-L36` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L33-L34) · [Before (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L31-L36)

```diff
-         wrap: JD,
-         className: FD,
-         rootRef: kD,
-         bodyRef: sD,
-         lidRef: xD,
-         seamRef: dD
+         src: JI,
+         silhouette: iI
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L38-L86` → after: `L36-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L36-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L36-L71) · [Before (L38-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L38-L86)

```diff
-       const uD = LD[JD];
-       return (0, BD.jsxs)("div", {
-         className: UD()("GiftBox", `GiftBoxWrap_${JD}`, FD),
-         ref: kD,
-         children: [(0, BD.jsx)("div", {
-           className: "GiftBoxPlinth"
-         }), (0, BD.jsxs)("div", {
-           className: "GiftBoxBody",
-           ref: sD,
-           children: [(0, BD.jsxs)("div", {
-             className: "GiftBoxCube",
-             children: [(0, BD.jsxs)("div", {
-               className: "GiftBoxFace GiftBoxFront",
-               children: [uD && (0, BD.jsx)("span", {
-                 className: "GiftBoxPrint",
-                 children: uD
- ... (33 more removed lines; see GitHub link above)
+       const [rI] = (0, pI.useState)((() => DI++)), [mI, EI] = (0, pI.useState)(!1);
+       if (mI) return null;
+       const gI = `AchievementArtOutline${rI}${iI?"Silhouette":""}`;
+       return (0, xI.jsxs)("svg", {
+         className: "AchievementIconArt",
+         viewBox: "-8 -8 144 144",
+         children: [(0, xI.jsxs)("filter", {
+           id: gI,
+           colorInterpolationFilters: "sRGB",
+           children: [(0, xI.jsx)("feComponentTransfer", {
+             in: iI ? "SourceAlpha" : "SourceGraphic",
+             result: "art",
+             children: (0, xI.jsx)("feFuncA", {
+               type: "table",
+               tableValues: "0 1 1 1"
+             })
+ ... (20 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L88-L90` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L73-L76) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L88-L90)

```diff
-           }), (0, BD.jsx)("div", {
-             className: "GiftBoxSeam",
-             ref: dD
+           }) : (0, xI.jsx)("feComposite", {
+             in: "art",
+             in2: "outline",
+             operator: "over"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L95-L97` → after: `L159-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L159-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L159-L185) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L95-L97)

```diff
-     var fD = FD(6548),
-       nD = FD(4874),
-       qD = FD(3940);
+   },
+   42071: (II, JI, iI) => {
+     iI.d(JI, {
+       A: () => gI,
+       E: () => ZI,
+       F: () => FI,
+       G: () => hI,
+       I: () => uI,
+       J: () => LI,
+       L: () => HI,
+       M: () => eI,
+       Q: () => XI,
+       R: () => AI,
+       S: () => kI,
+       b: () => nI,
+       f: () => CI,
+ ... (11 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L100-L109` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L188) · [Before (L100-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L100-L109)

```diff
-       const [FD] = JD.cosmeticPacks;
-       return void 0 !== FD ? (0, qD.j)(FD) : JD.superDays > 0 ? DD("paymentHistory:superRankDays", {
-         count: JD.superDays
-       }) : JD.hyperDays > 0 ? DD("paymentHistory:hyperRankDays", {
-         count: JD.hyperDays
-       }) : void 0 !== JD.seasonPassLevel ? DD("paymentHistory:seasonPassLevel", {
-         level: JD.seasonPassLevel
-       }) : DD("paymentHistory:premiumCurrency", {
-         count: JD.premiumCurrency
-       })
+       return II(`achievements:set_${JI}`)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L112-L119` → after: `L200-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L200-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L200-L208) · [Before (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L112-L119)

```diff
-     function cD(DD) {
-       var JD, FD;
-       const {
-         t: kD
-       } = (0, xD.I)(), sD = (0, nD.h)(null !== (JD = DD.message) && void 0 !== JD ? JD : "");
-       return null === sD ? null : kD(sD.key, {
-         name: DD.recipientName,
-         tier: null !== (FD = DD.tierLabel) && void 0 !== FD ? FD : ""
+     function MI(II, JI, iI) {
+       let rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+       const mI = II(wI[JI], {
+         game: gI(II, iI),
+         minutes: pI.m
+       });
+       return null === rI ? mI : II("achievements:countsInWithMaxPerMinute", {
+         where: mI,
+         max: rI
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L123-L144` → after: `L212-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L212-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L212-L225) · [Before (L123-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L123-L144)

```diff
-     function CD(DD) {
-       let {
-         gift: JD,
-         shown: FD
-       } = DD;
-       const {
-         t: kD
-       } = (0, xD.I)(), sD = cD(JD);
-       return (0, BD.jsxs)("div", {
-         className: UD()("GiftOpeningCard", {
-           GiftOpeningCardShown: FD
-         }),
-         children: [(0, BD.jsx)("div", {
-           className: "GiftOpeningItem SmallTextBold",
-           children: ID(kD, JD.items)
-         }), null !== sD && (0, BD.jsx)("div", {
- ... (6 more removed lines; see GitHub link above)
+     function uI(II, JI, iI, mI) {
+       const EI = mI.filter((II => {
+         var JI;
+         return (null === (JI = (0, rI.j)(II)) || void 0 === JI ? void 0 : JI.scope) === iI
+       })).length;
+       if (iI === pI.mb) return 1 === EI ? II("achievements:toastBackfillAccountOne") : II("achievements:toastBackfillAccountMany", {
+         count: EI.toLocaleString(JI)
+       });
+       const wI = gI(II, iI);
+       return 1 === EI ? II("achievements:toastBackfillOne", {
+         game: wI
+       }) : II("achievements:toastBackfillMany", {
+         count: EI.toLocaleString(JI),
+         game: wI
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L148-L155` → after: `L229-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L229-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L229-L234) · [Before (L148-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L148-L155)

```diff
-     function ZD(DD) {
-       let {
-         gift: JD
-       } = DD;
-       const FD = cD(JD);
-       return null === FD ? null : (0, BD.jsx)("div", {
-         className: "GiftOpeningIntroMessage SmallTextLight",
-         children: `"${FD}"`
+     function xI(II, JI, iI) {
+       const pI = iI.amount.toLocaleString(JI);
+       return 1 === iI.amount ? II(`achievements:reward_${iI.currency}_one`, {
+         count: pI
+       }) : II(`achievements:reward_${iI.currency}_many`, {
+         count: pI
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L159-L199` → after: `L238-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L238-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L238-L240) · [Before (L159-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L159-L199)

```diff
-     function VD(DD) {
-       let {
-         gift: JD,
-         preview: FD,
-         analyticsValue: kD,
-         onReplay: sD,
-         onClose: UD
-       } = DD;
-       const {
-         t: pD
-       } = (0, xD.I)(), {
-         gameState: zD
-       } = (0, dD.p)(["gameState"]), eD = !FD && JD.items.cosmeticPacks.length > 0 && !(0, dD.i)(zD);
-       return (0, BD.jsxs)("div", {
-         className: "GiftOpeningButtons",
-         children: [FD && (0, BD.jsxs)(jD.h, {
- ... (25 more removed lines; see GitHub link above)
+     function kI() {
+       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+       return (0, mI.i)((0, EI.r)(II))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L219-L220` → after: `L243-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L243-L244) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L219-L220)

```diff
-     function KD(DD, JD) {
-       return "sting" === DD ? TD[JD] : iD[DD]
+     function eI(II, JI, iI) {
+       return kI(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? PI(II, JI, iI) : null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L223-L229` → after: `L247-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L247-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L247-L250) · [Before (L223-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L223-L229)

```diff
-     function ED(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       try {
-         bD.soundManager.play(KD(DD, JD), mD[DD]).rate(Math.pow(2, 2 * FD / 12))
-       } catch (kD) {
-         console.warn("[gift-opening] a sound failed to play", kD)
-       }
+     function PI(II, JI, iI) {
+       return iI > 0 ? II("achievements:seasonPassXp", {
+         xp: iI.toLocaleString(JI)
+       }) : null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L231-L551` → after: `L252-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L252-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L252-L256) · [Before (L231-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L231-L551)

```diff
-     const YD = "cubic-bezier(0.22, 1, 0.36, 1)";
-     class MD {
-       constructor(DD, JD) {
-         this.parts = DD, this.options = JD, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
-       }
-       setPhase(DD) {
-         this.phase = DD, this.options.onPhase(DD)
-       }
-       at(DD, JD) {
-         this.timers.push(setTimeout(JD, DD))
-       }
-       animate(DD, JD, FD) {
-         this.animations.push(DD.animate(JD, {
-           fill: "forwards",
-           ...FD
-         }))
- ... (305 more removed lines; see GitHub link above)
+ 
+     function DI(II, JI, iI, pI) {
+       const rI = null === iI ? [] : [iI];
+       for (const mI of pI) rI.push(xI(II, JI, mI));
+       return rI
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L600-L605` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L259-L260) · [Before (L600-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L600-L605)

```diff
-     function HD(DD) {
-       const JD = RD[DD];
-       return {
-         ...JD,
-         burstAt: JD.chargeMs + JD.hitStopMs
-       }
+     function LI(II, JI, iI, pI) {
+       return DI(II, JI, eI(II, JI, iI), pI)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L613-L620` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L263-L264) · [Before (L613-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L613-L620)

```diff
-     function gD(DD, JD, FD) {
-       const kD = document.createElement("canvas"),
-         sD = Math.ceil(DD * JD);
-       kD.width = sD, kD.height = sD;
-       const UD = kD.getContext("2d");
-       return UD && FD(UD, sD), {
-         image: kD
-       }
+     function XI(II, JI, iI, pI) {
+       return DI(II, JI, PI(II, JI, iI), pI)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L623-L626` → after: `L267-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L267-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L267-L277) · [Before (L623-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L623-L626)

```diff
-     function vD(DD, JD) {
-       return gD(16, JD, ((JD, FD) => {
-         JD.fillStyle = DD, JD.fillRect(.3 * FD, 0, .4 * FD, FD)
-       }))
+     function HI(II, JI, iI, pI, rI) {
+       const mI = LI(II, JI, iI, pI);
+       if (0 === mI.length) return null;
+       const EI = 1 === mI.length ? mI[0] : II("achievements:claimAnd", {
+         first: mI.slice(0, -1).join(", "),
+         last: mI.at(-1)
+       });
+       return null === rI ? EI : II("achievements:toastClaimIn", {
+         what: EI,
+         game: gI(II, rI)
+       })
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L629-L632` → after: `L280-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L280-L281) · [Before (L629-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L629-L632)

```diff
-     function PD(DD, JD, FD) {
-       return gD(14, FD, ((FD, kD) => {
-         FD.fillStyle = JD, FD.fillRect(0, 0, kD, kD), FD.fillStyle = DD, FD.fillRect(0, 0, kD, .35 * kD)
-       }))
+     function qI(II, JI) {
+       return II(`achievements:difficulty_${JI}`)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L636-L645` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L285) · [Before (L636-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L636-L645)

```diff
-       return gD(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, JD, ((JD, FD) => {
-         const kD = FD / 2;
-         JD.fillStyle = DD, JD.beginPath();
-         for (let DD = 0; DD < 10; DD++) {
-           const FD = DD % 2 === 0 ? kD : .45 * kD,
-             sD = -Math.PI / 2 + DD * Math.PI / 5;
-           JD.lineTo(kD + Math.cos(sD) * FD, kD + Math.sin(sD) * FD)
-         }
-         JD.closePath(), JD.fill()
-       }))
+       return JI.hidden ? II("achievements:secretTitle") : JI.definition.title
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L649-L652` → after: `L289-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L289-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L289-L291) · [Before (L649-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L649-L652)

```diff
-       return gD(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, JD, ((JD, FD) => {
-         const kD = JD.createRadialGradient(FD / 2, FD / 2, 0, FD / 2, FD / 2, FD / 2);
-         kD.addColorStop(0, "rgba(255,255,255,1)"), kD.addColorStop(.25, DD), kD.addColorStop(1, "rgba(0,0,0,0)"), JD.fillStyle = kD, JD.fillRect(0, 0, FD, FD)
-       }))
+       return II("achievements:tier", {
+         tier: `${JI.index}/${JI.count}`
+       })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L699-L701` → after: `L294-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L294-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L294-L297) · [Before (L699-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L699-L701)

```diff
-     function wD(DD) {
-       let [JD, FD] = DD;
-       return JD + Math.random() * (FD - JD)
+     function KI(II, JI) {
+       return JI.hidden ? JI.definition.hint ? II("achievements:secretHint", {
+         hint: JI.definition.hint
+       }) : "" : JI.definition.description
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L704-L705` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L300-L301) · [Before (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L704-L705)

```diff
-     function WD(DD) {
-       return DD[Math.floor(Math.random() * DD.length)]
+     function yI(II, JI) {
+       return null !== JI.unlockedAt || JI.hidden || null === JI.progressLimit ? null : II(`achievements:progressLimit_${JI.progressLimit}`)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L707-L837` → after: `L303-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L303-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L303-L313) · [Before (L707-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L707-L837)

```diff
-     class AD {
-       constructor(DD, JD) {
-         var FD, kD, sD;
-         this.canvas = DD, this.options = JD, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
-           const JD = Math.min(DD - this.lastAt, 50);
-           this.lastAt = DD, this.spawnLingering(JD), this.step(JD), this.draw();
-           const FD = DD < this.embersUntil || DD < this.rainUntil;
-           this.frame = this.particles.length > 0 || FD ? requestAnimationFrame(this.Yj) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
-         }, this.context = DD.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, JD.phone ? 1.5 : 2), this.sprites = (FD = JD.wrap, kD = oD[JD.tier], sD = this.scale, {
-           burst: QD[FD](sD),
-           spark: OD(kD, sD),
-           rain: [lD("#ffc83d", sD, 16), vD("#ffc83d", sD), vD("#fff1b8", sD)]
-         }), this.resize()
-       }
-       resize() {
-         const {
- ... (115 more removed lines; see GitHub link above)
+ 
+     function cI(II, JI, iI) {
+       const pI = II(`achievements:rarity_${iI.tier}`);
+       if (iI.percent > 0 && iI.percent < .1) return II("achievements:rarityUnderTenth", {
+         tier: pI
+       });
+       const rI = iI.percent < 1 ? 1 : 0;
+       return II("achievements:rarityLine", {
+         tier: pI,
+         percent: (Math.floor(iI.percent * 10 ** rI) / 10 ** rI).toLocaleString(JI, {
+           maximumFractionDigits: rI
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L839-L885` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L315) · [Before (L839-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L839-L885)

```diff
-       }
-       clear() {
-         var DD;
-         this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (DD = this.context) || void 0 === DD || DD.clearRect(0, 0, this.canvas.width, this.canvas.height)
-       }
-       stop() {
-         this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
-       }
-       wake() {
-         0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.Yj), this.canvas.style.visibility = "visible")
-       }
-       step(DD) {
-         const JD = DD / 1e3;
-         let FD = 0;
-         for (const kD of this.particles)
-           if (kD.ageMs += DD, !(kD.ageMs >= kD.lifeMs)) {
- ... (31 more removed lines; see GitHub link above)
+       })
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L894-L1146` → after: `L318-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L318-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L318-L322) · [Before (L894-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L894-L1146)

```diff
-     function xJ(DD) {
-       let {
-         request: JD
-       } = DD;
-       const {
-         t: FD
-       } = (0, xD.I)(), {
-         userContext: sD
-       } = (0, rD.b)(), {
-         gift: LD,
-         preview: nD
-       } = JD, {
-         isTouchScreen: qD
-       } = (0, dD.p)(["isTouchScreen"]), ID = function(DD) {
-         var JD;
-         const FD = ND.i.find((JD => JD.id === DD));
- ... (237 more removed lines; see GitHub link above)
+     function nI(II, JI) {
+       return new Date(1e3 * JI).toLocaleDateString(II, {
+         day: "numeric",
+         month: "short",
+         year: "numeric"
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1156-L1157` → after: `L326-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L326-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L326-L331) · [Before (L1156-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L1156-L1157)

```diff
-     function sD(DD) {
-       return DD === (0, kD.e)().XE ? (0, kD.e)().pY : DD
+     function CI(II, JI) {
+       return new Date(JI).toLocaleDateString(II, {
+         month: "short",
+         year: "numeric",
+         timeZone: "UTC"
+       })
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1159-L1325` → after: `L333-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L333-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L333-L337) · [Before (L1159-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L1159-L1325)

```diff
-   },
-   38034: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       soundManager: () => ZD,
-       soundVolumes: () => ID
-     });
-     var kD = FD(12619),
-       sD = FD(870),
-       UD = FD(7616),
-       xD = FD(12612),
-       dD = FD(38040),
-       uD = FD(38095),
-       pD = FD(38043),
-       zD = FD(439),
-       jD = FD.n(zD),
-       tD = FD(3278),
- ... (151 more removed lines; see GitHub link above)
+ 
+     function FI(II, JI, iI) {
+       return II(`achievements:timeLeft_${iI.unit}`, {
+         count: iI.count.toLocaleString(JI)
+       })
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1327-L1424` → after: `L339-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L339-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/269.js#L339-L343) · [Before (L1327-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/269.js#L1327-L1424)

```diff
-     const ZD = new class {
-       constructor() {
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new rD.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yD.h.subscribe("appManagerUpdated|soundVolume", (DD => {
-           const JD = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
-           for (const FD of JD) FD.setGlobalVolume(DD)
-         }))
-       }
-       play(DD, JD) {
-         var FD;
-         let UD, xD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (FD = (0, tD.e)()) || void 0 === FD ? void 0 : FD.pY,
-           dD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eD.c,
-           uD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : eD.e,
-           zD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         var yD;
-         (0, tD.e)() ? UD = !!Array.isArray(xD) || (0, pD.b)(xD) !== (null === (yD = (0, tD.e)()) || void 0 === yD ? void 0 : yD.pY): UD = !1;
-         const hD = (0, kD.o)(DD),
- ... (82 more removed lines; see GitHub link above)
+ 
+     function NI(II, JI, iI) {
+       return II("achievements:endsIn", {
+         time: FI(II, JI, iI)
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/270.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/270.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/270.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/270.js#L2)

```diff
- export const ids = [268, 270];
+ export const ids = [270];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/270.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/270.js#L4-L7)

```diff
-   41756: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       openTeamRace: () => LJ,
-       showTeamRaceResult: () => SJ
+   38350: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => XI,
+       d: () => eI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/270.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/270.js#L9-L10)

```diff
-     FD(4503), FD(38993), FD(39001);
-     var kD = FD(1319),
+     var pI = iI(66),
+       rI = iI(1427),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L12-L80` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L12-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/270.js#L12-L24) · [Before (L12-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/270.js#L12-L80)

```diff
-       UD = FD(66),
-       xD = FD(1447),
-       dD = FD(1748),
-       uD = FD(38034),
-       pD = FD(4054),
-       zD = FD(1788),
-       jD = FD(2342),
-       tD = FD(1862),
-       eD = (FD(5007), FD(2227)),
-       yD = FD(3881),
-       hD = FD(4664),
-       rD = FD(2983),
-       GD = FD(1984),
-       BD = FD(4801),
-       LD = FD(4915),
-       SD = FD(2449),
- ... (53 more removed lines; see GitHub link above)
+       EI = iI(38357),
+       gI = iI(4566),
+       wI = iI(38354),
+       MI = iI(1908),
+       uI = iI(3302),
+       xI = iI(1453);
+     const kI = new Map;
+ 
+     function eI(II) {
+       return (0, wI.d)(II).then((JI => {
+         if (null !== JI) {
+           kI.set(II, JI);
+           for (const II of Object.values(JI))(0, uI.l)(II)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L82-L140` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/270.js#L26) · [Before (L82-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/270.js#L82-L140)

```diff
-       }), [pD]), (0, ZD.jsxs)("div", {
-         className: "TeamRaceVersus",
-         children: [(0, ZD.jsx)("div", {
-           className: "TeamRaceVersusTeams",
-           children: JD.teams.map(((DD, kD) => {
-             let {
-               team: xD
-             } = DD;
-             return (0, ZD.jsxs)(UD.Fragment, {
-               children: [1 === kD && (0, ZD.jsx)("div", {
-                 className: "TeamRaceVs",
-                 children: FD("teamRace:vs")
-               }), (0, ZD.jsxs)("div", {
-                 className: sD()("TeamRaceCrest", bD(xD), {
-                   TeamRaceCrestOwn: xD === JD.own.team
-                 }),
- ... (43 more removed lines; see GitHub link above)
+       }))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L237-L740` → after: `L34-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L34-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/270.js#L34-L67) · [Before (L237-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/270.js#L237-L740)

```diff
-         alt: "",
-         draggable: !1
-       });
-       return void 0 === dD ? (0, ZD.jsx)("div", {
-         className: eD,
-         children: yD
-       }) : (0, ZD.jsxs)("button", {
-         type: "button",
-         className: sD()(eD, "TeamRaceArtButton"),
-         "aria-label": uD("teamRace:seePrize"),
-         onClick: dD,
-         children: [yD, (0, ZD.jsx)(zD.e, {
-           className: "TeamRaceArtZoom",
-           name: "magnifying-glass-plus"
-         })]
-       })
- ... (488 more removed lines; see GitHub link above)
+         silhouette: iI
+       } = II;
+       const [rI] = (0, pI.useState)((() => DI++)), [mI, EI] = (0, pI.useState)(!1);
+       if (mI) return null;
+       const gI = `AchievementArtOutline${rI}${iI?"Silhouette":""}`;
+       return (0, xI.jsxs)("svg", {
+         className: "AchievementIconArt",
+         viewBox: "-8 -8 144 144",
+         children: [(0, xI.jsxs)("filter", {
+           id: gI,
+           colorInterpolationFilters: "sRGB",
+           children: [(0, xI.jsx)("feComponentTransfer", {
+             in: iI ? "SourceAlpha" : "SourceGraphic",
+             result: "art",
+             children: (0, xI.jsx)("feFuncA", {
+               type: "table",
+ ... (18 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L747-L838` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/270.js#L89) · [Before (L747-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/270.js#L747-L838)

```diff
- 
-     function eJ(DD) {
-       let {
-         race: JD,
-         teamState: FD,
-         share: kD,
-         lists: dD,
-         shown: uD,
-         openPrize: pD,
-         openKey: zD,
-         setOpenKey: jD,
-         scrollMemory: tD
-       } = DD;
-       const {
-         t: eD
-       } = (0, xD.I)(), {
- ... (76 more removed lines; see GitHub link above)
+     const XI = (0, pI.memo)((function(II) {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L840-L841` → after: `L91-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L91-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/270.js#L91-L96) · [Before (L840-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/270.js#L840-L841)

```diff
-         race: JD,
-         lists: FD
+         scope: JI,
+         id: iI,
+         locked: rI,
+         hidden: uI = !1,
+         lockBadge: eI = !0,
+         className: PI
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L843-L884` → after: `L98-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L98-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/270.js#L98-L110) · [Before (L843-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/270.js#L843-L884)

```diff
-       const {
-         t: kD
-       } = (0, xD.I)(), [dD, uD] = (0, UD.useState)(JD.own.team), [pD, zD] = uJ(JD, JD.own.team), [jD, tD] = (0, UD.useState)({
-         sun: null,
-         moon: null
-       }), eD = (DD, JD) => {
-         tD((FD => ({
-           ...FD,
-           [DD]: JD
-         })))
-       }, yD = (0, UD.useRef)({
-         sun: null,
-         moon: null
-       }), hD = iD(JD);
-       return null !== pD ? pD : (0, ZD.jsxs)("div", {
-         className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
- ... (26 more removed lines; see GitHub link above)
+       const DI = function(II) {
+           var JI;
+           const [iI, rI] = (0, pI.useState)(null);
+           return (0, pI.useEffect)((() => {
+             if (null === II || kI.has(II) || !(0, wI.b)(II)) return;
+             let JI = !0;
+             return (0, wI.d)(II).then((iI => {
+               null !== iI && (kI.set(II, iI), JI && rI({
+                 scope: II,
+                 art: iI
+               }))
+             })), () => {
+               JI = !1
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L886-L922` → after: `L112-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L112-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/270.js#L112-L121) · [Before (L886-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/270.js#L886-L922)

```diff
-           }))
-         }), (0, ZD.jsx)("div", {
-           className: "SeasonGifting TeamRaceLists",
-           children: JD.teams.map(((DD, kD) => (0, ZD.jsx)("div", {
-             className: sD()("TeamRaceListSlot", {
-               TeamRaceListShown: DD.team === dD
-             }),
-             children: (0, ZD.jsx)(eJ, {
-               race: JD,
-               teamState: DD,
-               share: hD[kD],
-               lists: FD,
-               shown: DD.team === dD,
-               openPrize: zD,
-               openKey: jD[DD.team],
-               setOpenKey: eD,
- ... (21 more removed lines; see GitHub link above)
+           }), [II]), null === II ? null : (null === iI || void 0 === iI ? void 0 : iI.scope) === II ? iI.art : null !== (JI = kI.get(II)) && void 0 !== JI ? JI : null
+         }(uI ? null : JI),
+         XI = DI && Object.hasOwn(DI, iI) ? DI[iI] : null,
+         HI = uI ? null : function(II, JI) {
+           var iI, pI;
+           return null !== (iI = null === (pI = EI.d.getDefinition((0, gI.e)(II, JI))) || void 0 === pI ? void 0 : pI.category) && void 0 !== iI ? iI : null
+         }(JI, iI);
+       return (0, xI.jsxs)("span", {
+         className: mI()("AchievementIcon", HI && `AchievementTile-${HI}`, PI, {
+           AchievementIconLocked: rI
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L924-L1010` → after: `L123-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L123-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/270.js#L123-L136) · [Before (L924-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/270.js#L924-L1010)

```diff
-         unlockPointerKey: "teamRace"
-       })
-     }
- 
-     function LJ(DD, JD) {
-       null !== DD.result ? ((0, hJ.i)("result", DD.raceId, JD), SJ(DD, DD.result, !0)) : (0, hJ.e)("intro", DD.raceId, JD) ? fJ(DD) : ((0, hJ.i)("intro", DD.raceId, JD), BJ((JD => (0, ZD.jsx)(qJ, {
-         race: DD,
-         close: JD
-       }))))
-     }
- 
-     function SJ(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       BJ((kD => (0, ZD.jsx)(VJ, {
-         race: DD,
-         result: JD,
- ... (71 more removed lines; see GitHub link above)
+         "aria-hidden": "true",
+         children: [(0, xI.jsxs)("span", {
+           className: "AchievementIconFace",
+           children: [uI && (0, xI.jsx)("span", {
+             className: "AchievementIconSecretMark",
+             children: "?"
+           }), null !== XI && (0, xI.jsx)(LI, {
+             src: XI,
+             silhouette: rI
+           }, XI)]
+         }), rI && eI && (0, xI.jsx)("span", {
+           className: "AchievementIconLockBadge",
+           children: (0, xI.jsx)(MI.d, {
+             name: "lock"
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1024` → after: `L140-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L140-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/270.js#L140-L150) · [Before (L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/270.js#L1024)

```diff
-     }
+     }))
+   },
+   38354: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => mI,
+       d: () => EI
+     });
+     var pI = iI(4572);
+     const rI = new Map([
+       [pI.mb, () => iI.e(354).then((() => iI(44617))).then((II => II.default))]
+     ]);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1027-L1052` → after: `L153-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L153-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/270.js#L153-L157) · [Before (L1027-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/270.js#L1027-L1052)

```diff
-       let {
-         race: JD,
-         close: FD,
-         from: kD
-       } = DD;
-       const {
-         t: sD
-       } = (0, xD.I)();
-       return (0, ZD.jsxs)(tD.X, {
-         className: "TeamRaceLeaderboardLink",
-         analyticsClick: {
-           id: "team_race.leaderboard",
-           value: kD
-         },
-         onClick: () => {
-           FD(),
- ... (10 more removed lines; see GitHub link above)
+       return rI.has(II)
+     }
+     async function EI(II) {
+       const JI = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rI).get(II);
+       return JI ? JI().catch((JI => (console.error(`Failed to load achievement art for ${II}`, JI), null))) : null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1056-L1094` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/270.js#L174-L175) · [Before (L1056-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/270.js#L1056-L1094)

```diff
-       let {
-         race: JD,
-         close: FD
-       } = DD;
-       const {
-         t: kD
-       } = (0, xD.I)(), {
-         team: UD,
-         superGems: dD,
-         place: uD
-       } = JD.own, pD = VD(kD, UD);
-       return (0, ZD.jsxs)("div", {
-         className: sD()("TeamRaceYou SmallTextBold", bD(UD)),
-         children: [(0, ZD.jsxs)("span", {
-           className: "TeamRaceYouScore",
-           children: [(0, ZD.jsx)(CD.b, {
- ... (23 more removed lines; see GitHub link above)
+       var JI, iI;
+       return null !== (JI = null === (iI = pI.d.getDefinition(II)) || void 0 === iI ? void 0 : iI.title) && void 0 !== JI ? JI : null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1098-L1148` → after: `L179-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/270.js#L179-L180) · [Before (L1098-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/270.js#L1098-L1148)

```diff
-       let {
-         opened: JD,
-         close: FD
-       } = DD;
-       const {
-         t: kD
-       } = (0, xD.I)(), sD = function(DD) {
-         const JD = (0, rJ.e)(!0);
-         return "loaded" === JD.status && JD.race.raceId === DD.raceId ? JD.race : DD
-       }(JD), [UD, dD] = uJ(sD, sD.own.team);
-       return null !== UD ? UD : (0, ZD.jsxs)("div", {
-         className: "PremiumCurrencyPurchase TeamRace",
-         children: [(0, ZD.jsxs)("div", {
-           className: "TeamRaceHead",
-           children: [(0, ZD.jsx)("div", {
-             className: "PremiumCurrencyPurchaseTitle SmallTextBold",
- ... (35 more removed lines; see GitHub link above)
+       var JI, iI;
+       return null !== (JI = null === (iI = pI.d.getDefinition(II)) || void 0 === iI ? void 0 : iI.description) && void 0 !== JI ? JI : null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1152-L1176` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/270.js#L184-L185) · [Before (L1152-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/270.js#L1152-L1176)

```diff
-       let {
-         race: JD,
-         result: FD,
-         className: kD
-       } = DD;
-       const {
-         t: UD
-       } = (0, xD.I)(), {
-         team: dD,
-         superGems: uD,
-         place: pD
-       } = JD.own, zD = FD.winningTeam === dD && "top" !== FD.ownPrize && "skin" !== FD.ownPrize && null !== pD && pD <= JD.prizePlaces, jD = null !== pD && !zD;
-       return (0, ZD.jsxs)("span", {
-         className: sD()("TeamRaceFinalScore", kD, bD(dD)),
-         children: [(0, ZD.jsx)(WD, {
-           labelKey: "teamRace:yourScore",
- ... (9 more removed lines; see GitHub link above)
+       const JI = (0, rI.j)(II);
+       return null !== JI && void 0 !== pI.d.getDefinition(II) && (0, EI.b)(JI.scope)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1181-L1184` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/270.js#L190) · [Before (L1181-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/270.js#L1181-L1184)

```diff
-         race: JD,
-         result: FD,
-         close: kD,
-         sting: UD
+         achievementKey: JI
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1186-L1562` → after: `L192-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L192-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/270.js#L192-L197) · [Before (L1186-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/270.js#L1186-L1562)

```diff
-       const {
-         t: dD
-       } = (0, xD.I)(), {
-         winningTeam: uD,
-         ownPrize: jD,
-         restPrizeTo: eD
-       } = FD, {
-         team: yD,
-         superGems: hD
-       } = JD.own, rD = uD === yD, GD = JD.prizes[yD], BD = VD(dD, yD), LD = QD(null !== jD && void 0 !== jD ? jD : "skin"), SD = XD(dD, GD, LD), fD = null === jD ? null : "rest" === jD ? GD.restPack : GD.topPack, nD = "rest" === jD && !0 === FD.ownHyperPiece, [qD, ID] = uJ(JD, yD … [truncated]
-       return GJ(UD && null !== jD), null !== qD ? qD : (0, ZD.jsxs)("div", {
-         className: sD()("PremiumCurrencyPurchase TeamRace", {
-           TeamRaceLost: !rD,
-           TeamRaceWithHyperPiece: nD
-         }),
-         children: [(0, ZD.jsxs)("div", {
- ... (361 more removed lines; see GitHub link above)
+       const iI = (0, rI.j)(JI);
+       return iI && pI.d.getDefinition(JI) ? (0, gI.jsx)(mI.b, {
+         scope: iI.scope,
+         id: iI.name,
+         locked: !1
+       }) : null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/271.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/271.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136)

#### 1. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/271.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/271.js#L4)

```diff
-   38097: (DD, JD, FD) => {
+   38364: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/271.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/271.js#L6)

```diff
-       encode: () => ED
+       d: () => uI,
+       h: () => kI,
+       j: () => xI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L8-L51` → after: `L10-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L10-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/271.js#L10-L682) · [Before (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/271.js#L8-L51)

```diff
-     var kD = (DD => (DD[DD.Border = -1] = "Border", DD[DD.Data = 0] = "Data", DD[DD.Function = 1] = "Function", DD[DD.Position = 2] = "Position", DD[DD.Timing = 3] = "Timing", DD[DD.Alignment = 4] = "Alignment", DD))(kD || {});
-     const sD = [1, 0],
-       UD = [2, 3],
-       xD = [3, 2],
-       dD = {
-         L: [0, 1],
-         M: sD,
-         Q: UD,
-         H: xD
-       },
-       uD = /^\d*$/,
-       pD = /^[A-Z0-9 $%*+./:-]*$/,
-       zD = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
-       jD = 1,
-       tD = 40,
-       eD = [
- ... (28 more removed lines; see GitHub link above)
+     var pI = iI(4572);
+ 
+     function rI(II) {
+       return Number.isInteger(II) && II > 0 && II <= pI.p
+     }
+ 
+     function mI(II, JI, iI, mI) {
+       const wI = (0, pI.yb)(JI);
+       return void 0 === JI.reward || mI && rI(JI.reward) || wI.push(`reward must be an integer 1-${pI.p}, in a set with a reward`), (0, pI.rb)(II) || wI.push(`id must match ${pI.i} and not be a prototype key`), JI.progress && (Object.hasOwn(iI, JI.progress.counter) || wI.push(`pr … [truncated]
+     }
+     const EI = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
+ 
+     function gI(II) {
+       return void 0 === II || /(Z|[+-]\d\d:\d\d)$/.test(II) && !Number.isNaN(Date.parse(II))
+     }
+ 
+ ... (657 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L54-L241` → after: `L685-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L685-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/271.js#L685-L720) · [Before (L54-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/271.js#L54-L241)

```diff
-         this.mask = kD, this.applyMask(kD), this.drawFormatBits(kD)
-       }
-       size;
-       mask;
-       modules = [];
-       types = [];
-       getModule(DD, JD) {
-         return DD >= 0 && DD < this.size && JD >= 0 && JD < this.size && this.modules[JD][DD]
-       }
-       drawFunctionPatterns() {
-         for (let FD = 0; FD < this.size; FD++) this.setFunctionModule(6, FD, FD % 2 === 0, kD.Timing), this.setFunctionModule(FD, 6, FD % 2 === 0, kD.Timing);
-         this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
-         const DD = this.getAlignmentPatternPositions(),
-           JD = DD.length;
-         for (let FD = 0; FD < JD; FD++)
-           for (let kD = 0; kD < JD; kD++) 0 === FD && 0 === kD || 0 === FD && kD === JD - 1 || FD === JD - 1 && 0 === kD || this.drawAlignmentPattern(DD[FD], DD[kD]);
- ... (172 more removed lines; see GitHub link above)
+       }),
+       uI = [{
+         set: MI
+       }],
+       xI = uI.map((II => {
+         let {
+           set: JI
+         } = II;
+         return JI.scope
+       }));
+ 
+     function kI(II, JI) {
+       var iI;
+       let pI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       const rI = null === (iI = uI.find((JI => JI.set.scope === II))) || void 0 === iI ? void 0 : iI.set;
+       return void 0 !== rI && Object.hasOwn("achievement" === pI ? rI.achievements : rI.counters, JI)
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L245-L266` → after: `L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/271.js#L724) · [Before (L245-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/271.js#L245-L266)

```diff
-       if (JD < 0 || JD > 31 || DD >>> JD !== 0) throw new RangeError("Value out of range");
-       for (let kD = JD - 1; kD >= 0; kD--) FD.push(DD >>> kD & 1)
-     }
- 
-     function GD(DD, JD) {
-       return 0 !== (DD >>> JD & 1)
-     }
-     class BD {
-       constructor(DD, JD, FD) {
-         if (this.mode = DD, this.numChars = JD, this.bitData = FD, JD < 0) throw new RangeError("Invalid argument");
-         this.bitData = FD.slice()
-       }
-       getData() {
-         return this.bitData.slice()
-       }
-     }
- ... (6 more removed lines; see GitHub link above)
+       return null !== JI || EI(II, iI) > 0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L270-L310` → after: `L728-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L728-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/271.js#L728-L734) · [Before (L270-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/271.js#L270-L310)

```diff
-       const JD = [];
-       for (const FD of DD) rD(FD, 8, JD);
-       return new BD(fD, DD.length, JD)
-     }
- 
-     function ID(DD) {
-       if (!CD(DD)) throw new RangeError("String contains non-numeric characters");
-       const JD = [];
-       for (let FD = 0; FD < DD.length;) {
-         const kD = Math.min(DD.length - FD, 3);
-         rD(Number.parseInt(DD.substring(FD, FD + kD), 10), 3 * kD + 1, JD), FD += kD
-       }
-       return new BD(LD, DD.length, JD)
-     }
- 
-     function cD(DD) {
- ... (25 more removed lines; see GitHub link above)
+       let JI = null;
+       for (const {
+           startsAtMs: iI,
+           endsAtMs: rI
+         }
+         of pI.m)
+         for (const pI of [iI, rI]) pI > II && (null === JI || pI < JI) && (JI = pI);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L313-L317` → after: `L737-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L737-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/271.js#L737-L804) · [Before (L313-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/271.js#L313-L317)

```diff
- 
-     function bD(DD) {
-       DD = encodeURI(DD);
-       const JD = [];
-       for (let FD = 0; FD < DD.length; FD++) "%" !== DD.charAt(FD) ? JD.push(DD.charCodeAt(FD)) : (JD.push(Number.parseInt(DD.substring(FD + 1, FD + 3), 16)), FD += 2);
+   },
+   38357: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => gI,
+       d: () => wI
+     });
+     var pI = iI(4566),
+       rI = iI(4572),
+       mI = iI(38364),
+       EI = iI(38372);
+     class gI {
+       constructor(II) {
+         this.sets = II, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
+         const JI = II.filter((II => II.games === rI.y));
+         if (1 !== JI.length) throw new Error(`Expected one global achievement set, got ${JI.length}`);
+         this.globalSet = JI[0];
+ ... (52 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L319-L423` → after: `L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/271.js#L806) · [Before (L319-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/271.js#L319-L423)

```diff
-     }
- 
-     function TD(DD) {
-       if (DD < jD || DD > tD) throw new RangeError("Version number out of range");
-       let JD = (16 * DD + 128) * DD + 64;
-       if (DD >= 2) {
-         const FD = Math.floor(DD / 7) + 2;
-         JD -= (25 * FD - 10) * FD - 55, DD >= 7 && (JD -= 36)
-       }
-       return JD
-     }
- 
-     function iD(DD, JD) {
-       return Math.floor(TD(DD) / 8) - eD[JD[0]][DD] * yD[JD[0]][DD]
-     }
- 
- ... (89 more removed lines; see GitHub link above)
+     })).sort(((II, JI) => Number(JI.games === rI.y) - Number(II.games === rI.y) || (II.scope < JI.scope ? -1 : II.scope > JI.scope ? 1 : 0))))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/272.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/272.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/272.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/272.js#L2)

```diff
- export const ids = [271, 272];
+ export const ids = [272];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/272.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/272.js#L4)

```diff
-   38478: (DD, JD, FD) => {
+   38386: (II, JI, iI) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/272.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/272.js#L6)

```diff
-       c: () => uD
+       showInterestPopup: () => MI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L8-L48` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/272.js#L8) · [Before (L8-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/272.js#L8-L48)

```diff
-     var kD = FD(5199),
-       sD = FD(1447),
-       UD = FD(5229),
-       xD = FD(1862),
-       dD = FD(1349);
- 
-     function uD(DD) {
-       let {
-         text: JD,
-         shareLabel: FD
-       } = DD;
-       const {
-         t: uD
-       } = (0, sD.I)(), [pD, zD] = (0, UD.g)(), jD = void 0 !== FD && (0, UD.c)();
-       return (0, dD.jsxs)("div", {
-         className: "CopyTextRow",
- ... (25 more removed lines; see GitHub link above)
+     iI(7179);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L50-L59` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/272.js#L10-L14) · [Before (L50-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/272.js#L50-L59)

```diff
-       sD = FD(38097),
-       UD = FD(837),
-       xD = FD(378),
-       dD = FD(38478),
-       uD = FD(5868),
-       pD = FD(1564),
-       zD = FD(5891),
-       jD = FD(5898),
-       tD = FD(1349);
-     const eD = "DevPhoneTest";
+       rI = iI(1857),
+       mI = iI(4646),
+       EI = iI(7185),
+       gI = iI(6787),
+       wI = iI(1453);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L62-L86` → after: `L17-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L17-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/272.js#L17-L32) · [Before (L62-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/272.js#L62-L86)

```diff
-       const [DD, JD] = (0, kD.useState)((() => {
-         if ((0, jD.l)(window.location.hostname, (0, zD.o)())) return window.location.href;
-         const DD = (0, zD.s)();
-         return null !== DD ? (0, jD.r)(window.location.href, DD) : void 0
-       }));
-       return (0, kD.useEffect)((() => {
-         if (void 0 !== DD) return;
-         let FD = !0;
-         return async function() {
-           if ((0, UD.p)(xD.e.localDomain)) return xD.e.localDomain;
-           try {
-             const DD = await fetch(UD.c, {
-                 cache: "no-store"
-               }),
-               {
-                 addresses: JD
- ... (9 more removed lines; see GitHub link above)
+       var II;
+       const JI = {
+         saved: !1
+       };
+       return rI.NotificationProvider.showCustomPopup({
+         body: II => (0, wI.jsx)(uI, {
+           onSave: iI => {
+             JI.saved = !0, (0, gI.r)(iI), II()
+           },
+           onSkip: II
+         }),
+         middleScreenPopupClassName: "InterestPopup",
+         disableExitButton: !0 !== (null === (II = (0, mI.r)()) || void 0 === II ? void 0 : II.pickerCloseButton),
+         ignoreBackgroundPress: !0,
+         onClose: () => {
+           JI.saved || (0, gI.t)("popup")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L121` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/272.js#L39-L40) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/272.js#L121)

```diff
-         onDismiss: JD
+         onSave: JI,
+         onSkip: iI
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L123-L160` → after: `L42-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/272.js#L42-L47) · [Before (L123-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/272.js#L123-L160)

```diff
-       const FD = yD(),
-         sD = (0, kD.useRef)({
-           run: 0,
-           at: -1 / 0
-         });
-       (0, uD.h)("skipped"), (0, kD.useEffect)((() => ((0, pD.A)(eD, {
-         overridesPause: !0
-       }), () => {
-         (0, pD.z)(eD)
-       })), []);
-       return (0, tD.jsxs)("div", {
-         className: "DevPhoneTestOverlay",
-         children: [(0, tD.jsxs)("h1", {
-           className: "DevPhoneTestTitle",
-           children: ["Test on your ", (0, tD.jsx)("span", {
-             onClick: () => {
- ... (22 more removed lines; see GitHub link above)
+       return (0, pI.useEffect)((() => {
+         (0, gI.n)()
+       }), []), (0, wI.jsx)(EI.c, {
+         onSave: JI,
+         onSkip: iI,
+         padDefaultFocus: !0
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/273.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/273.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/273.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/273.js#L2)

```diff
- export const ids = [273];
+ export const ids = [273, 274];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L4-L23` → after: `L4-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L4-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/273.js#L4-L36) · [Before (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/273.js#L4-L23)

```diff
-   38100: function(DD) {
-     var JD;
-     "undefined" !== typeof self && self, JD = function() {
-       return function(DD) {
-         var JD = {};
- 
-         function FD(kD) {
-           if (JD[kD]) return JD[kD].exports;
-           var sD = JD[kD] = {
-             i: kD,
-             l: !1,
-             exports: {}
-           };
-           return DD[kD].call(sD.exports, sD, sD.exports, FD), sD.l = !0, sD.exports
-         }
-         return FD.m = DD, FD.c = JD, FD.d = function(DD, JD, kD) {
- ... (4 more removed lines; see GitHub link above)
+   38394: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       GemsBought: () => OI
+     });
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(1566),
+       gI = iI(4891),
+       wI = iI(38398),
+       MI = iI(7080),
+       uI = iI(4334),
+       xI = iI(5131),
+       kI = iI(3281),
+       eI = iI(6143),
+       PI = iI(4878),
+ ... (17 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L25-L158` → after: `L38-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L38-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/273.js#L38-L42) · [Before (L25-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/273.js#L25-L158)

```diff
-         }, FD.n = function(DD) {
-           var JD = DD && DD.__esModule ? function() {
-             return DD.default
-           } : function() {
-             return DD
-           };
-           return FD.d(JD, "a", JD), JD
-         }, FD.o = function(DD, JD) {
-           return Object.prototype.hasOwnProperty.call(DD, JD)
-         }, FD.p = "", FD(FD.s = 3)
-       }([function(DD, JD, FD) {
-         Object.defineProperty(JD, "__esModule", {
-           value: !0
-         });
-         var kD = function() {
-           function DD(DD, JD) {
- ... (118 more removed lines; see GitHub link above)
+         })
+       })),
+       hI = 520,
+       ZI = 220,
+       KI = 100;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L160-L188` → after: `L44-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L44-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/273.js#L44-L52) · [Before (L160-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/273.js#L160-L188)

```diff
-         function dD(DD) {
-           var JD = xD.locate(DD);
-           if (!JD) return null;
-           for (var FD = 0, kD = JD; FD < kD.length; FD++) {
-             var dD = kD[FD],
-               uD = UD.extract(DD, dD),
-               pD = sD.decode(uD.matrix);
-             if (pD) return {
-               binaryData: pD.bytes,
-               data: pD.text,
-               chunks: pD.chunks,
-               version: pD.version,
-               location: {
-                 topRightCorner: uD.mappingFunction(dD.dimension, 0),
-                 topLeftCorner: uD.mappingFunction(0, 0),
-                 bottomRightCorner: uD.mappingFunction(dD.dimension, dD.dimension),
- ... (13 more removed lines; see GitHub link above)
+     function yI(II, JI) {
+       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       try {
+         const pI = wI.soundManager.play(II, JI);
+         1 !== iI && pI.rate(iI)
+       } catch (pI) {
+         console.warn("[gems-bought] a sound failed to play", pI)
+       }
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L190-L209` → after: `L54-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L54-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/273.js#L54-L63) · [Before (L190-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/273.js#L190-L209)

```diff
-         function pD(DD, JD, FD, sD) {
-           void 0 === sD && (sD = {});
-           var UD = uD;
-           Object.keys(UD || {}).forEach((function(DD) {
-             UD[DD] = sD[DD] || UD[DD]
-           }));
-           var xD = "attemptBoth" === UD.inversionAttempts || "invertFirst" === UD.inversionAttempts,
-             pD = "onlyInvert" === UD.inversionAttempts || "invertFirst" === UD.inversionAttempts,
-             zD = kD.binarize(DD, JD, FD, xD),
-             jD = zD.binarized,
-             tD = zD.inverted,
-             eD = dD(pD ? tD : jD);
-           return eD || "attemptBoth" !== UD.inversionAttempts && "invertFirst" !== UD.inversionAttempts || (eD = dD(pD ? jD : tD)), eD
-         }
-         pD.default = pD, JD.default = pD
-       }, function(DD, JD, FD) {
- ... (4 more removed lines; see GitHub link above)
+     function cI(II) {
+       const JI = II.getBoundingClientRect();
+       if (0 === JI.width || 0 === JI.height) return !1;
+       for (const iI of document.elementsFromPoint(JI.left + JI.width / 2, JI.top + JI.height / 2))
+         if (null === iI.closest(".GemsBoughtScreen")) {
+           if (II.contains(iI)) return !0;
+           if (!CI(iI)) return !1
+         } return !1
+     }
+     const nI = .9;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L211-L221` → after: `L65-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L65-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/273.js#L65-L141) · [Before (L211-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/273.js#L211-L221)

```diff
-         function sD(DD, JD, FD) {
-           return DD < JD ? JD : DD > FD ? FD : DD
-         }
-         var UD = function() {
-           function DD(DD, JD) {
-             this.width = DD, this.data = new Uint8ClampedArray(DD * JD)
-           }
-           return DD.prototype.get = function(DD, JD) {
-             return this.data[JD * this.width + DD]
-           }, DD.prototype.set = function(DD, JD, FD) {
-             this.data[JD * this.width + DD] = FD
+     function CI(II) {
+       return !(II instanceof HTMLImageElement || II instanceof HTMLCanvasElement || II instanceof HTMLVideoElement || II instanceof HTMLIFrameElement || II instanceof SVGElement) && [null, "::before", "::after"].every((JI => function(II) {
+         var JI;
+         if ("none" !== II.backgroundImage) return !1;
+         const iI = null === (JI = /rgba?\(([^)]*)\)/.exec(II.backgroundColor)) || void 0 === JI ? void 0 : JI[1].split(/[\s,/]+/).filter(Boolean)[3];
+         return "transparent" === II.backgroundColor || void 0 !== iI && Number(iI) < nI
+       }(getComputedStyle(II, JI))))
+     }
+ 
+     function FI(II) {
+       let {
+         flight: JI,
+         count: iI,
+         total: rI,
+         endAfterMs: mI = KI,
+         takeHeld: EI,
+ ... (61 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L223-L269` → after: `L143-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L143-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/273.js#L143-L147) · [Before (L223-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/273.js#L223-L269)

```diff
-         }();
-         JD.binarize = function(DD, JD, FD, xD) {
-           if (DD.length !== JD * FD * 4) throw new Error("Malformed data passed to binarizer.");
-           for (var dD = new UD(JD, FD), uD = 0; uD < JD; uD++)
-             for (var pD = 0; pD < FD; pD++) {
-               var zD = DD[4 * (pD * JD + uD) + 0],
-                 jD = DD[4 * (pD * JD + uD) + 1],
-                 tD = DD[4 * (pD * JD + uD) + 2];
-               dD.set(uD, pD, .2126 * zD + .7152 * jD + .0722 * tD)
-             }
-           for (var eD = Math.ceil(JD / 8), yD = Math.ceil(FD / 8), hD = new UD(eD, yD), rD = 0; rD < yD; rD++)
-             for (var GD = 0; GD < eD; GD++) {
-               var BD = 0,
-                 LD = 1 / 0,
-                 SD = 0;
-               for (pD = 0; pD < 8; pD++)
- ... (31 more removed lines; see GitHub link above)
+         }));
+         return () => {
+           clearTimeout(HI);
+           for (const II of KI) II.onfinish = null, II.cancel();
+           XI.g.addInFlight(XI.d, -qI)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L271-L278` → after: `L149-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L149-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/273.js#L149-L234) · [Before (L271-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/273.js#L271-L278)

```diff
-       }, function(DD, JD, FD) {
-         Object.defineProperty(JD, "__esModule", {
-           value: !0
-         });
-         var kD = FD(0),
-           sD = FD(6),
-           UD = FD(9),
-           xD = FD(10);
+       }), [JI, iI, rI, mI]), (0, HI.jsx)(HI.Fragment, {
+         children: Array.from({
+           length: iI
+         }, ((II, JI) => (0, HI.jsx)("div", {
+           ref: II => {
+             wI.current[JI] = II
+           },
+           className: "GemsBoughtFlyingGem",
+           children: (0, HI.jsx)(uI.f, {})
+         }, JI)))
+       })
+     }
+     var NI = iI(4871);
+     const AI = 2600,
+       VI = 1900,
+       bI = 260,
+ ... (70 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L280-L282` → after: `L236-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L236-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/273.js#L236-L254) · [Before (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/273.js#L280-L282)

```diff
-         function dD(DD, JD) {
-           for (var FD = DD ^ JD, kD = 0; FD;) kD++, FD &= FD - 1;
-           return kD
+     function OI(II) {
+       var JI;
+       let {
+         bought: iI
+       } = II;
+       const {
+         t: rI
+       } = (0, EI.D)(), [DI, LI] = (0, pI.useState)("load"), [hI, ZI] = (0, pI.useState)(null), [KI, nI] = (0, pI.useState)(!1), [CI] = (0, pI.useState)(gI.b), OI = (0, pI.useRef)(null), YI = (0, pI.useRef)(null), RI = (0, pI.useRef)(DI);
+       RI.current = DI;
+       const QI = null !== (JI = aI[iI.tier]) && void 0 !== JI ? JI : aI[0],
+         UI = kI.b[iI.tier],
+         lI = iI.bonus > 0 && null !== iI.bonusTrack,
+         [vI, zI] = (0, pI.useState)(CI);
+       (0, eI.d)(vI ? "unseen" : null), (0, pI.useEffect)((() => {
+         const II = setTimeout((() => {
+           zI(!0)
+ ... (3 more added lines; see GitHub link above)
```
