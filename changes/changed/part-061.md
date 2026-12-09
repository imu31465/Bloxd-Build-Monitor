# Changed — Bundle Modifications Report (Part 061 / 127)

- **Updated at**: `2026-12-10T00:58 JST`
- **Part**: `61 / 127` (**289** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 060](part-060.md) · [Part 062 →](part-062.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/286.js` (pj3onf.6e808522 → 8wx45.6e265ffb · continued)

- **File**: `bundles/bloxd.io/chunks/js/286.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469)

#### 4. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L16-L147` → after: `L161-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/286.js#L161-L163) · [Before (L16-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/286.js#L16-L147)

```diff
-     const le = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
-       Me = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
-       ae = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
-       Re = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
-       ne = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
-       Ye = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
-       re = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
-       oe = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
-       Ke = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
-       ie = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
-       Ae = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
-       we = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
-       fe = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
-       Ne = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
-       Pe = JSON.parse('{"sounds":{"lavaEnter":{"src":["/sounds/generatedSounds/liquid/lavaEnter.4c0623ee7e.ogg","/sounds/generatedSounds/liquid/lavaEnter.0890be4f63.m4a"],"ms":1200},"lavaExit":{"src":["/sounds/generatedSounds/liquid/lavaExit.51ddfe025d.ogg","/sounds/generatedSoun … [truncated]
-       me = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
- ... (116 more removed lines; see GitHub link above)
+     var Lt = ht(4137),
+       Rt = ht(4129),
+       At = ht(4659);
```

#### 5. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L149-L151` → after: `L165-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L165-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/286.js#L165-L226) · [Before (L149-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/286.js#L149-L151)

```diff
-     function oQ(ee) {
-       const Qe = YQ.get(ee);
-       if (void 0 === Qe) throw new Error(`Invalid sound name ${ee} (not in any sound group)`);
+     function bt(tt, pt) {
+       return tt(`achievements:set_${pt}`)
+     }
+     const Ut = {
+       anyLobby: "achievements:countsInAnyLobby",
+       publicLobbies: "achievements:countsInPublicLobbies",
+       publicGames: "achievements:countsInPublicGames",
+       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
+       publicGameVisits: "achievements:countsInPublicGameVisits",
+       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
+       everywhere: "achievements:countsEverywhere"
+     };
+ 
+     function Gt(tt, pt, ht) {
+       let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+       const At = tt(Ut[pt], {
+ ... (46 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L155-L156` → after: `L230-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L230-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/286.js#L230-L240) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/286.js#L155-L156)

```diff
-     function KQ(ee) {
-       return oQ(ee).group
+     function Ot(tt, pt, ht, Lt, Rt) {
+       const At = Tt(tt, pt, ht, Lt);
+       if (0 === At.length) return null;
+       const Ut = 1 === At.length ? At[0] : tt("achievements:claimAnd", {
+         first: At.slice(0, -1).join(", "),
+         last: At.at(-1)
+       });
+       return null === Rt ? Ut : tt("achievements:toastClaimIn", {
+         what: Ut,
+         game: bt(tt, Rt)
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L159-L160` → after: `L243-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/286.js#L243-L244) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/286.js#L159-L160)

```diff
-     function iQ(ee) {
-       return oQ(ee).file
+     function rt(tt, pt) {
+       return tt(`achievements:difficulty_${pt}`)
```

#### 8. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L163-L164` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/286.js#L247-L248) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/286.js#L163-L164)

```diff
-     function AQ(ee) {
-       return YQ.has(ee)
+     function ft(tt, pt) {
+       return pt.hidden ? tt("achievements:secretTitle") : pt.definition.title
```

#### 9. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L168` → after: `L252-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L252-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/286.js#L252-L254) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/286.js#L168)

```diff
-       return fQ(ee).includes(Qe)
+       return tt("achievements:tier", {
+         tier: `${pt.index}/${pt.count}`
+       })
```

#### 10. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L171-L173` → after: `L257-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L257-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/286.js#L257-L260) · [Before (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/286.js#L171-L173)

```diff
-     function fQ(ee) {
-       if (!(ee in nQ)) throw new Error(`Invalid sound group ${ee}`);
-       return Object.keys(nQ[ee].sounds)
+     function it(tt, pt) {
+       return pt.hidden ? pt.definition.hint ? tt("achievements:secretHint", {
+         hint: pt.definition.hint
+       }) : "" : pt.definition.description
```

#### 11. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L177-L179` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/286.js#L263-L264) · [Before (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/286.js#L177-L179)

```diff
-     function PQ(ee) {
-       let Qe = NQ.get(ee);
-       return void 0 === Qe && (Qe = [...YQ.keys()].filter((Qe => Qe.startsWith(ee))), NQ.set(ee, Qe)), Qe
+     function qt(tt, pt) {
+       return null !== pt.unlockedAt || pt.hidden || null === pt.progressLimit ? null : tt(`achievements:progressLimit_${pt.progressLimit}`)
```

#### 12. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L184-L195` → after: `L267-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L267-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/286.js#L267-L278) · [Before (L184-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/286.js#L184-L195)

```diff
-     function cQ(ee) {
-       const Qe = PQ(ee),
-         je = Qe[Math.floor(Math.random() * Qe.length)];
-       if (Qe.length > 1) {
-         const Qe = function(ee, Qe) {
-           const je = `${Qe}\n${ee}`;
-           let le = pQ.get(je);
-           return void 0 === le && (le = PQ(ee).filter((ee => YQ.get(ee).group === Qe)), pQ.set(je, le)), le
-         }(ee, YQ.get(je).group);
-         Qe.length > 1 ? mQ.set(je, Qe) : mQ.delete(je)
-       }
-       return je
+     function ot(tt, pt, ht) {
+       const Lt = tt(`achievements:rarity_${ht.tier}`);
+       if (ht.percent > 0 && ht.percent < .1) return tt("achievements:rarityUnderTenth", {
+         tier: Lt
+       });
+       const Rt = ht.percent < 1 ? 1 : 0;
+       return tt("achievements:rarityLine", {
+         tier: Lt,
+         percent: (Math.floor(ht.percent * 10 ** Rt) / 10 ** Rt).toLocaleString(pt, {
+           maximumFractionDigits: Rt
+         })
+       })
```

#### 13. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L198-L199` → after: `L281-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L281-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/286.js#L281-L294) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/286.js#L198-L199)

```diff
-     function vQ(ee) {
-       return mQ.get(ee)
+     function It(tt, pt) {
+       return new Date(1e3 * pt).toLocaleDateString(tt, {
+         day: "numeric",
+         month: "short",
+         year: "numeric"
+       })
+     }
+ 
+     function Qt(tt, pt) {
+       return new Date(pt).toLocaleDateString(tt, {
+         month: "short",
+         year: "numeric",
+         timeZone: "UTC"
+       })
```

#### 14. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L202` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/286.js#L321) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/286.js#L202)

```diff
-   39983: (ee, Qe, je) => {
+   40250: (tt, pt, ht) => {
```

#### 15. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L205` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/286.js#L324-L325) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/286.js#L205)

```diff
-       e: () => ae
+       c: () => ft,
+       d: () => Yt
```

#### 16. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L207-L208` → after: `L327-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L327-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/286.js#L327-L354) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/286.js#L207-L208)

```diff
-     const le = "__default",
-       Me = ["end", "stop", "playerror"];
+     var Lt = ht(64),
+       Rt = ht(2033),
+       At = ht.n(Rt),
+       bt = ht(707),
+       Ut = ht(723),
+       Gt = ht(2215),
+       et = ht(1823),
+       kt = ht(2049),
+       mt = ht(2047),
+       Tt = ht(1345);
+     const Ot = new(At())({
+         ttl: 6e4,
+         max: 100
+       }),
+       rt = new Set;
+ 
+ ... (12 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L211-L216` → after: `L357-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L357-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/286.js#L357-L407) · [Before (L211-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/286.js#L211-L216)

```diff
-       const je = () => {
-         if (function(ee) {
-             return "loaded" === ee.state() && !ee.playing() && !ee._playLock
-           }(ee)) {
-           for (const Qe of Me) ee.off(Qe, je);
-           ee.unload(), null === Qe || void 0 === Qe || Qe()
+       const ht = Kt(pt),
+         Lt = Ot.get(ht);
+       if ((null === Lt || void 0 === Lt ? void 0 : Lt.userContext) === tt) return Lt.response;
+       const Rt = async function(tt, pt) {
+         try {
+           return await tt()
+         } catch (Lt) {
+           var ht;
+           if (!(Lt instanceof bt.b) || 429 !== Lt.httpCode) throw Lt;
+           if (await (0, Ut.R)((0, kt.g)(Math.max(ot, null !== (ht = Lt.retryAfterMs) && void 0 !== ht ? ht : 0))), !pt()) throw qt.add(Lt), Lt;
+           return tt()
+         }
+       }((() => et.d.makeSocialApiRequest("/social/get-player-achievements", tt, pt)), (() => {
+         var tt;
+         return (null === (tt = Ot.get(ht)) || void 0 === tt ? void 0 : tt.response) === Rt
+       })).then((tt => function(tt) {
+ ... (35 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L218-L220` → after: `L409-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L409-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/286.js#L409-L453) · [Before (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/286.js#L218-L220)

```diff
-       };
-       for (const le of Me) ee.on(le, je);
-       je()
+       }), [mt, Ot] = (0, Lt.useState)(0);
+       return (0, Lt.useEffect)((() => {
+         const tt = () => {
+           Ot((tt => tt + 1))
+         };
+         return rt.add(tt), () => {
+           rt.delete(tt)
+         }
+       }), []), (0, Lt.useEffect)((() => {
+         if (null === Gt || ht) return;
+         let tt = !0;
+         return kt((tt => tt.key === Gt && tt.userContext === pt && "loaded" === tt.state.status ? tt : {
+           key: Gt,
+           userContext: pt,
+           state: {
+             status: "loading"
+ ... (29 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/287.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/287.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1)

#### 1. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/287.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/287.js#L4)

```diff
-   40127: (ee, Qe, je) => {
+   40231: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/287.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/287.js#L6)

```diff
-       settleGuestBackupConflict: () => Ae
+       e: () => kt,
+       f: () => Tt,
+       i: () => mt
```

#### 3. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L8-L34` → after: `L10-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L10-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/287.js#L10-L70) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/287.js#L8-L34)

```diff
-     var le = je(1395),
-       Me = je(2283),
-       ae = je(1539),
-       Re = je(2228),
-       ne = je(20),
-       Ye = je(2676),
-       re = je(1426),
-       oe = je(1160),
-       Ke = je(1336),
-       ie = je(2692);
-     async function Ae() {
-       try {
-         await Re.d;
-         const Qe = await Ke.userContextManager.getCurrentUserContext(),
-           je = oe.c.heldConflict();
-         if (null === je) return;
- ... (11 more removed lines; see GitHub link above)
+     var Lt = ht(4137);
+ 
+     function Rt(tt) {
+       return Number.isInteger(tt) && tt > 0 && tt <= Lt.s
+     }
+ 
+     function At(tt, pt, ht, At) {
+       const Gt = (0, Lt.rb)(pt);
+       return void 0 === pt.reward || At && Rt(pt.reward) || Gt.push(`reward must be an integer 1-${Lt.s}, in a set with a reward`), (0, Lt.kb)(tt) || Gt.push(`id must match ${Lt.k} and not be a prototype key`), pt.progress && (Object.hasOwn(ht, pt.progress.counter) || Gt.push(`pr … [truncated]
+     }
+     const bt = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
+ 
+     function Ut(tt) {
+       return void 0 === tt || /(Z|[+-]\d\d:\d\d)$/.test(tt) && !Number.isNaN(Date.parse(tt))
+     }
+ 
+ ... (45 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L36-L37` → after: `L72-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L72-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/287.js#L72-L837) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/287.js#L36-L37)

```diff
-         await async function(ee, Qe) {
-           if ("reason" in Qe) {
+         if (Ot.length > 0) {
+           const pt = `Invalid achievement set "${tt.scope}":\n${Ot.join("\n")}`;
+           0, console.error(pt)
+         }
+         return {
+           scope: tt.scope,
+           games: tt.games,
+           earnIn: null !== (et = tt.earnIn) && void 0 !== et ? et : "publicLobbies",
+           seedVersion: null !== (kt = tt.seedVersion) && void 0 !== kt ? kt : null,
+           killsPerVictim: null !== (mt = tt.killsPerVictim) && void 0 !== mt ? mt : 3,
+           reward: ft,
+           launchedAt: tt.launchedAt,
+           counters: Tt,
+           achievements: it
+         }
+       }({
+ ... (750 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L39` → after: `L839-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L839-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/287.js#L839-L840) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/287.js#L39)

```diff
-             return "hasProgress" === Qe.reason && (null === (je = oe.c.heldConflict()) || void 0 === je ? void 0 : je.pageAccountId) !== ee.pageAccountId ? void fe("held", ee) : (await oe.c.settle(), void fe("hasProgress" === Qe.reason ? "fK" : Qe.reason, ee))
+             const Lt = null !== (pt = this.setsByGame.get(ht)) && void 0 !== pt ? pt : [];
+             Lt.push(tt), this.setsByGame.set(ht, Lt)
```

#### 6. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L41-L60` → after: `L842-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L842-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/287.js#L842-L875) · [Before (L41-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/287.js#L41-L60)

```diff
-           if (!we(await Ke.userContextManager.getCurrentUserContext(), ee)) return void fe("held", ee);
-           const {
-             backup: le
-           } = ee;
-           fe("yielded", ee);
-           const {
-             gameAccountReleased: Me
-           } = Qe, ae = await (0, ie.g)(le, {
-             leftKeepsGameAccount: !Me,
-             gameAccountReleased: Me
-           });
-           if (ae !== le.accountId) return void console.error(`The app's guest backup gave the device ${le.accountId}, but it signed in as ${ae}`);
-           (0, Ye.g)(await Ke.userContextManager.getCurrentUserContext(), "welcomeBack")
-         }(je, le)
-       } catch (ee) {
-         console.error("Failed to settle the app's guest backup's conflict:", ee)
- ... (4 more removed lines; see GitHub link above)
+       }
+       getAchievementSet(tt) {
+         var pt;
+         return null !== (pt = this.setByScope.get(tt)) && void 0 !== pt ? pt : null
+       }
+       getAchievementSetsForGame(tt) {
+         var pt;
+         return null !== (pt = this.setsByGame.get(tt)) && void 0 !== pt ? pt : []
+       }
+       getModeKey(tt) {
+         var pt, ht;
+         return null !== (pt = null === (ht = this.getAchievementSetsForGame(tt)[0]) || void 0 === ht ? void 0 : ht.scope) && void 0 !== pt ? pt : tt
+       }
+       getDefinition(tt) {
+         const pt = (0, Lt.k)(tt),
+           ht = pt && this.getAchievementSet(pt.scope);
+ ... (18 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L62-L63` → after: `L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/287.js#L877) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/287.js#L62-L63)

```diff
-         whamm: je,
-         type: ae
+         set: pt
```

#### 8. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L65-L80` → after: `L879-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L879-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/287.js#L879-L880) · [Before (L65-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/287.js#L65-L80)

```diff
-       return je === Qe.pageAccountId && null !== ae && (ae === le.c.ANONYMOUS || (0, Me.c)(ae)) && !(0, ne.f)(ne.d.get("gameState"))
-     }
- 
-     function fe(ee, Qe) {
-       let {
-         unread: je,
-         pageAccountId: le,
-         backup: Me
-       } = Qe;
-       (0, ae.logClientLineFromEveryPage)("guest_backup_conflict", {
-         outcome: ee,
-         unread: je ? "1" : "0",
-         page: le,
-         backup: Me.accountId
-       })
-     }
+       return pt
+     })).sort(((tt, pt) => Number(pt.games === Rt.y) - Number(tt.games === Rt.y) || (tt.scope < pt.scope ? -1 : tt.scope > pt.scope ? 1 : 0))))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/288.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/288.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1)

#### 1. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/288.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/288.js#L4-L8)

```diff
-   43241: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       reportShaderPackCouldntRun: () => Ke,
-       reportShaderPackFailedInGame: () => ie,
-       reportShaderPackSession: () => Ae
+   40289: (tt, pt, ht) => {
+     ht.d(pt, {
+       showInterestPopup: () => Gt
```

#### 2. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L10-L21` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/288.js#L8-L13) · [Before (L10-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/288.js#L10-L21)

```diff
-     var le = je(713),
-       Me = je(856),
-       ae = je(1832),
-       Re = je(2174),
-       ne = je(1837),
-       Ye = je(40175),
-       re = je(1039),
-       oe = je(4973);
- 
-     function Ke(ee) {
-       (0, Re.reportClientError)("matchmake_failed", ee, le.p[le.p.SHADER_PACK])
-     }
+     ht(6563);
+     var Lt = ht(64),
+       Rt = ht(1631),
+       At = ht(6569),
+       bt = ht(6115),
+       Ut = ht(1504);
```

#### 3. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L24-L29` → after: `L16-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L16-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/288.js#L16-L30) · [Before (L24-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/288.js#L24-L29)

```diff
-       Ke("shaderPack:failedToCompile"), oe.shaderPackPage.loadActive().then((async ee => {
-         if (null !== ee && void 0 !== ee && ee.presetCopy) {
-           const {
-             turnOffFailedPreset: Qe
-           } = await je.e(163).then((() => je(8691)));
-           await Qe(ee.presetCopy)
+       const tt = {
+         saved: !1
+       };
+       return Rt.NotificationProvider.showCustomPopup({
+         body: pt => (0, Ut.jsx)(et, {
+           onSave: ht => {
+             tt.saved = !0, (0, bt.q)(ht), pt()
+           },
+           onSkip: pt
+         }),
+         middleScreenPopupClassName: "InterestPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         onClose: () => {
+           tt.saved || (0, bt.u)("popup")
```

#### 4. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L82-L101` → after: `L36-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L36-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/288.js#L36-L46) · [Before (L82-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/288.js#L82-L101)

```diff
-       let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Re.k;
-       const je = (0, ae.b)(Qe, ne),
-         oe = function(ee) {
-           const Qe = ee.getItem(Ye);
-           return "string" !== typeof Qe ? null : Qe
-         }(Qe),
-         Ke = function() {
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re.k).getItem(re)
-         }(Qe);
-       let ie;
-       return ie = null !== je && null !== oe && (0, ae.e)(Qe, ne) && function(ee, Qe, je) {
-           const Me = (0, le.dc)(ee),
-             ae = (0, le.dc)(Qe),
-             Re = (0, le.Zb)(ee),
-             ne = (0, le.Zb)(Qe);
-           return !(Me !== ae || !je) || Me === ae && Re === ne
- ... (4 more removed lines; see GitHub link above)
+       let {
+         onSave: pt,
+         onSkip: ht
+       } = tt;
+       return (0, Lt.useEffect)((() => {
+         (0, bt.m)()
+       }), []), (0, Ut.jsx)(At.b, {
+         onSave: pt,
+         onSkip: ht,
+         padDefaultFocus: !0
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/289.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/289.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848)

#### 1. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L4-L1559` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/289.js#L4) · [Before (L4-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/289.js#L4-L1559)

```diff
-   45492: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       LobbyManageView: () => pQ
-     });
-     var le = je(69),
-       Me = je(1815),
-       ae = je(40813),
-       Re = je(3904),
-       ne = je(3909),
-       Ye = je(3888),
-       re = je(40297);
- 
-     function oe() {
-       const [ee, Qe] = (0, le.useState)(new Map);
-       return {
-         get: Qe => ee.get(Qe),
- ... (1540 more removed lines; see GitHub link above)
+   40308: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1659` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/289.js#L13-L14) · [Before (L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/289.js#L1659)

```diff
-       s: () => ae
+       s: () => Op,
+       u: () => qp
```

#### 3. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1661-L1711` → after: `L16-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L16-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/289.js#L16-L142) · [Before (L1661-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/289.js#L1661-L1711)

```diff
-     const le = 2;
- 
-     function Me(ee, Qe, je) {
-       const le = ee.filter((ee => ee.name !== Qe)),
-         Me = le.filter((ee => "none" === ee.role)).sort(((ee, Qe) => Qe.at - ee.at)),
-         ae = le.filter((ee => "none" !== ee.role)).sort(((ee, Qe) => je.indexOf(ee.role) - je.indexOf(Qe.role) || Qe.at - ee.at));
-       return [...ee.some((ee => ee.name === Qe)) && null !== Qe ? [Qe] : [], ...[...Me, ...ae].map((ee => ee.name))]
-     }
- 
-     function ae(ee, Qe) {
-       const je = ee.banned.map((ee => ee.name)),
-         le = new Set(je);
-       return {
-         here: Me(ee.here, Qe, ee.roles.map((ee => ee.role))),
-         away: ee.away.filter((ee => !le.has(ee.name))).map((ee => ee.name)),
-         banned: je
- ... (35 more removed lines; see GitHub link above)
+     const Lt = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
+       Rt = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
+       At = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
+       bt = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
+       Ut = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
+       Gt = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
+       et = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
+       kt = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
+       mt = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
+       Tt = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
+       Ot = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
+       rt = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
+       ft = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
+       Kt = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
+       it = JSON.parse('{"sounds":{"lavaEnter":{"src":["/sounds/generatedSounds/liquid/lavaEnter.4c0623ee7e.ogg","/sounds/generatedSounds/liquid/lavaEnter.0890be4f63.m4a"],"ms":1200},"lavaExit":{"src":["/sounds/generatedSounds/liquid/lavaExit.51ddfe025d.ogg","/sounds/generatedSoun … [truncated]
+       qt = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
+ ... (111 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1713-L1721` → after: `L144-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L144-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/289.js#L144-L147) · [Before (L1713-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/289.js#L1713-L1721)

```diff
-     }
-     const Ye = {
-       gamemode: !1,
-       roles: [],
-       fixedRole: null,
-       kick: !1,
-       ban: !1,
-       unban: !1
-     };
+     const kp = new Map([...Up].map((tt => {
+       const pt = Object.keys(Gp).filter((pt => pt.startsWith(tt) && /^[A-Z]/.test(pt.slice(tt.length))));
+       return [tt, pt]
+     })));
```

#### 5. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1724-L1744` → after: `L150-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/289.js#L150-L152) · [Before (L1724-L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/289.js#L1724-L1744)

```diff
-       const Qe = ee.can.roles.filter((Qe => "none" !== Qe || "none" !== ee.role));
-       return Qe.some((Qe => Qe !== ee.role)) ? Qe : []
-     }
- 
-     function oe(ee, Qe) {
-       if ("banned" === ee.section) return {
-         ...Ye,
-         unban: !0
-       };
-       if ("gone" === ee.section) return Ye;
-       const {
-         player: je
-       } = ee, le = "here" === ee.section, Me = re(je), ae = le && Qe && null !== je.gamemode && je.can.gamemode;
-       return {
-         gamemode: ae,
-         roles: Me,
- ... (5 more removed lines; see GitHub link above)
+       const pt = ep.get(tt);
+       if (void 0 === pt) throw new Error(`Invalid sound name ${tt} (not in any sound group)`);
+       return pt
```

#### 6. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1765-L1822` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/289.js#L156) · [Before (L1765-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/289.js#L1765-L1822)

```diff
-       let {
-         label: Qe,
-         icon: je,
-         placeholder: Me,
-         onSubmit: Ke
-       } = ee;
-       const ie = (0, le.useRef)(null),
-         [Ae, we] = (0, le.useState)(""),
-         [fe, Ne] = (0, le.useState)("Enter"),
-         [Pe, me] = (0, le.useState)(null);
-       (0, le.useEffect)((() => {
-         if ("Success" !== fe && "Error" !== fe) return;
-         const ee = setTimeout((() => {
-           "Success" === fe && ie.current && (ie.current.value = "", we("")), Ne("Enter")
-         }), "Success" === fe ? 1e3 : 4e3);
-         return () => {
- ... (42 more removed lines; see GitHub link above)
+       return mp(tt).group
```

#### 7. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1844-L1894` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/289.js#L160) · [Before (L1844-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/289.js#L1844-L1894)

```diff
-       let {
-         visibility: Qe,
-         onPick: je
-       } = ee;
-       const {
-         t: Me
-       } = (0, Re.F)(), Ke = (0, le.useRef)([]);
-       return (0, Ye.jsx)("div", {
-         className: "WorldSocialTiles",
-         role: "group",
-         "aria-label": Me("worldSocial:whoCanJoin"),
-         children: oe.map(((ee, le) => {
-           const Re = ee === Qe;
-           return (0, Ye.jsxs)("button", {
-             ref: ee => {
-               Ke.current[le] = ee
- ... (35 more removed lines; see GitHub link above)
+       return mp(tt).file
```

#### 8. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1907-L1943` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/289.js#L164) · [Before (L1907-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/289.js#L1907-L1943)

```diff
-       let {
-         IK: Qe,
-         children: je,
-         ...ne
-       } = ee;
-       const {
-         t: Ye
-       } = (0, le.F)();
-       return (0, Re.jsx)("div", {
-         className: "WhitelistTickRow",
-         onClick: () => {
-           Qe.onChange(!Qe.on)
-         },
-         children: (0, Re.jsx)(Me.c, {
-           ...ne,
-           opensProfileCard: !1,
- ... (21 more removed lines; see GitHub link above)
+       return ep.has(tt)
```

#### 9. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2047-L2057` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/289.js#L168) · [Before (L2047-L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/289.js#L2047-L2057)

```diff
-       var je;
-       return {
-         isError: !1,
-         name: ee,
-         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
-         cosmetics: null !== Qe && void 0 !== Qe ? Qe : {},
-         nameColour: null !== (je = null === Qe || void 0 === Qe ? void 0 : Qe.nameColour) && void 0 !== je ? je : le.b,
-         location: {
-           status: "offline"
-         }
-       }
+       return Kp(tt).includes(pt)
```

#### 10. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2061-L2153` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/289.js#L172-L173) · [Before (L2061-L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/289.js#L2061-L2153)

```diff
-       let {
-         player: Qe,
-         isFriend: je = !1,
-         status: le,
-         showLocation: Ye = void 0 === le,
-         IK: Ke,
-         onSendFriendRequest: ie,
-         actions: Ae,
-         zIndex: we
-       } = ee;
-       const {
-         t: fe
-       } = (0, Me.F)();
-       let Ne = le;
-       null !== Ke && void 0 !== Ke && Ke.on && (Ne = (0, oe.jsxs)(oe.Fragment, {
-         children: [null !== le && void 0 !== le ? le : (0, oe.jsx)(ne.b, {
- ... (77 more removed lines; see GitHub link above)
+       if (!(tt in Gp)) throw new Error(`Invalid sound group ${tt}`);
+       return Object.keys(Gp[tt].sounds)
```

#### 11. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2158` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/289.js#L178-L179) · [Before (L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/289.js#L2158)

```diff
-       ne.set(ee.lobbyName, ee)
+       let pt = ip.get(tt);
+       return void 0 === pt && (pt = [...ep.keys()].filter((pt => pt.startsWith(tt))), ip.set(tt, pt)), pt
```

#### 12. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2162-L2221` → after: `L185-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L185-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/289.js#L185-L193) · [Before (L2162-L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/289.js#L2162-L2221)

```diff
-       const [Qe] = (0, le.useState)((() => function(ee) {
-         var Qe;
-         const je = null !== (Qe = ne.get(ee)) && void 0 !== Qe ? Qe : null;
-         return null !== je && void 0 !== je && je.answer && "error" in je.answer ? null : je
-       }(ee))), [je, Re] = (0, le.useState)((() => null !== Qe && void 0 !== Qe && Qe.answer && "settings" in Qe.answer ? Qe.answer.settings : null)), [Ye, re] = (0, le.useState)(!0), [oe, Ke] = (0, le.useState)(null !== je), ie = (0, le.useRef)(je);
-       ie.current = je;
-       const Ae = (0, le.useRef)(0),
-         we = (0, le.useRef)(0),
-         fe = (0, le.useRef)(!1),
-         Ne = (0, le.useRef)(!0),
-         Pe = (0, le.useCallback)((async Qe => {
-           const je = ++Ae.current,
-             le = await (null !== Qe && void 0 !== Qe ? Qe : Me.c.getSocialSettings(ee));
-           Ne.current && je === Ae.current && (Ke(!0), re(!1), "error" in le || Re(le.settings))
-         }), [ee]),
-         me = (0, le.useCallback)((() => {
- ... (44 more removed lines; see GitHub link above)
+       const pt = qp(tt),
+         ht = pt[Math.floor(Math.random() * pt.length)];
+       if (pt.length > 1) {
+         const pt = function(tt, pt) {
+           const ht = `${pt}\n${tt}`;
+           let Lt = Ip.get(ht);
+           return void 0 === Lt && (Lt = qp(tt).filter((tt => ep.get(tt).group === pt)), Ip.set(ht, Lt)), Lt
+         }(tt, ep.get(ht).group);
+         pt.length > 1 ? op.set(ht, pt) : op.delete(ht)
```

#### 13. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2284-L2302` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/289.js#L199) · [Before (L2284-L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/289.js#L2284-L2302)

```diff
-       if (null === ee) return !0;
-       const {
-         visibility: Qe
-       } = ee;
-       return "public" === Qe || "unlisted" === Qe || "whitelist" === Qe && ee.canManage
-     }
- 
-     function Ye(ee, Qe, je) {
-       if (je) {
-         const je = Qe.filter((Qe => !le(ee.whitelist, Qe)));
-         return {
-           ...ee,
-           whitelist: [...ee.whitelist, ...je]
-         }
-       }
-       return {
- ... (3 more removed lines; see GitHub link above)
+       return op.get(tt)
```

#### 14. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2320` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/289.js#L202) · [Before (L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/289.js#L2320)

```diff
-   40813: (ee, Qe, je) => {
+   40312: (tt, pt, ht) => {
```

#### 15. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2322` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/289.js#L204-L205) · [Before (L2322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/289.js#L2322)

```diff
-       b: () => ae
+       e: () => Lt,
+       g: () => At
```

#### 16. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2324-L2325` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/289.js#L207-L208) · [Before (L2324-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/289.js#L2324-L2325)

```diff
-     var le = je(69),
-       Me = je(3888);
+     const Lt = "__default",
+       Rt = ["end", "stop", "playerror"];
```

#### 17. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2327-L2340` → after: `L210-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L210-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/289.js#L210-L220) · [Before (L2327-L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/289.js#L2327-L2340)

```diff
-     function ae() {
-       const ee = (0, Me.k)("lobbyLeaderboardInfo");
-       return (0, le.useMemo)((() => function(ee) {
-         if (null === ee) return null;
-         const Qe = Object.entries(ee),
-           je = Qe.filter((ee => {
-             let [, Qe] = ee;
-             return void 0 !== Qe
-           }));
-         if (je.length === Qe.length) return ee;
-         const le = Object.fromEntries(je),
-           Me = Object.keys(ee).filter((ee => !Object.hasOwn(le, ee)));
-         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Me.join(", ")}`), le
-       }(ee)), [ee])
+     function At(tt, pt) {
+       const ht = () => {
+         if (function(tt) {
+             return "loaded" === tt.state() && !tt.playing() && !tt._playLock
+           }(tt)) {
+           for (const pt of Rt) tt.off(pt, ht);
+           tt.unload(), null === pt || void 0 === pt || pt()
+         }
+       };
+       for (const Lt of Rt) tt.on(Lt, ht);
+       ht()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/290.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/290.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b)

#### 1. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/290.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/290.js#L4)

```diff
-   44244: (ee, Qe, je) => {
+   40424: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L6-L66` → after: `L6-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L6-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/290.js#L6-L17) · [Before (L6-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/290.js#L6-L66)

```diff
-       default: () => xe
-     });
-     je(8464);
-     var le = je(69),
-       Me = je(44253),
-       ae = je(44504),
-       Re = je(44628),
-       ne = je(44667),
-       Ye = je(44687),
-       re = je(41040),
-       oe = je(40907),
-       Ke = je(44831),
-       ie = je(44895),
-       Ae = (je(44920), je(430)),
-       we = je(862),
-       fe = je(1412),
- ... (45 more removed lines; see GitHub link above)
+       PartyStripFigures: () => Kt
+     });
+     var Lt = ht(64),
+       Rt = ht(6633),
+       At = ht(37499),
+       bt = ht(40430),
+       Ut = ht(40461),
+       Gt = ht(6619),
+       et = ht(1026),
+       kt = ht(39749),
+       mt = ht(39763),
+       Tt = ht(6631);
```

#### 3. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L70-L80` → after: `L87-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/290.js#L87-L89) · [Before (L70-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/290.js#L70-L80)

```diff
-         heatmap: Qe,
-         scale: je,
-         fullyOpaqueFrom: Ue,
-         bounds: ye,
-         fitBounds: Ie,
-         schematic: He,
-         controls: se,
-         onStepTime: be,
-         onShowAllTime: de,
-         onTogglePlaying: ke,
-         getReadout: Xe = null
+         people: pt,
+         onShown: ht,
+         onStills: et
```

#### 4. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L82-L101` → after: `L91-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L91-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/290.js#L91-L111) · [Before (L82-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/290.js#L82-L101)

```diff
-       const {
-         t: xe
-       } = (0, fe.F)(), {
-         clientEscMenuOptions: aQ
-       } = (0, Ne.n)(["clientEscMenuOptions"]), YQ = (0, le.useRef)(null), rQ = (0, le.useRef)(null), oQ = (0, le.useRef)(null), KQ = (0, Pe.e)(YQ), [iQ, AQ] = (0, le.useState)(!1), [wQ, fQ] = (0, le.useState)(!1), [NQ, PQ] = (0, le.useState)(!0), mQ = (0, le.useRef)(!1), [pQ, cQ] … [truncated]
-       zQ[0] === BQ[0] && zQ[1] === BQ[1] && zQ[2] === BQ[2] || (LQ(BQ), null !== gQ && tQ({
-         ...gQ,
-         position: RQ(gQ.position, RQ(zQ, nQ(BQ, -1)))
-       }));
-       const TQ = (0, le.useMemo)((() => function(ee) {
-           return [ee.max[0] - ee.min[0] + 1, ee.max[1] - ee.min[1] + 1, ee.max[2] - ee.min[2] + 1]
-         }(ye)), [ye]),
-         UQ = (0, le.useMemo)((() => function(ee, Qe) {
-           const je = [],
-             le = [];
-           for (const [Me, ae] of Object.entries(ee.frequencies)) {
- ... (4 more removed lines; see GitHub link above)
+       const kt = (0, Lt.useRef)(null),
+         mt = (0, Lt.useRef)(ht);
+       mt.current = ht;
+       const Tt = (0, Lt.useRef)(!1),
+         Ot = (0, Lt.useRef)(null),
+         Kt = pt.map((tt => Object.entries((0, Rt.j)(tt.cosmetics)))),
+         it = JSON.stringify(Kt),
+         qt = (0, Lt.useMemo)((() => {
+           const tt = Kt.map(((tt, pt) => ({
+             cosmetics: tt,
+             size: 0 === pt ? Gt.d : Gt.e,
+             bC: null,
+             animation: bt.j,
+             lift: Gt.b
+           })));
+           return {
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L104-L107` → after: `L114-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L114-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/290.js#L114-L204) · [Before (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/290.js#L104-L107)

```diff
-           return {
-             positions: Int32Array.from(je),
-             values: Float64Array.from(le),
-             count: le.length
+         }), [it]);
+       (0, Ut.d)(kt, At.g, qt), (0, Lt.useEffect)((() => {
+         var tt;
+         Tt.current = !1, null === (tt = mt.current) || void 0 === tt || tt.call(mt, !1)
+       }), [qt]);
+       const ot = void 0 !== et;
+       return (0, Lt.useEffect)((() => {
+         if (!ot) return;
+         const tt = new rt(kt.current, pt, et);
+         return Tt.current && tt.drawn(), Ot.current = tt, () => {
+           tt.stop(), Ot.current = null
+         }
+       }), [ot, it]), (0, ft.jsx)("div", {
+         className: "PartyStripFigures",
+         ref: kt
+       })
+ ... (75 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L109-L447` → after: `L206-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L206-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/290.js#L206-L224) · [Before (L109-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/290.js#L109-L447)

```diff
-         }(Qe, BQ)), [Qe, BQ]),
-         qQ = Fe * aQ.cameraFOV / 100,
-         JQ = KQ.height > 0 ? KQ.width / KQ.height : 1,
-         WQ = (0, le.useMemo)((() => function(ee, Qe) {
-           return {
-             min: [ee.min[0] - Qe[0], ee.min[1] - Qe[1], ee.min[2] - Qe[2]],
-             max: [ee.max[0] - Qe[0] + 1, ee.max[1] - Qe[1] + 1, ee.max[2] - Qe[2] + 1]
-           }
-         }(Ie, BQ)), [Ie, BQ]),
-         CQ = jQ(WQ, JQ, qQ),
-         yQ = null !== gQ && void 0 !== gQ ? gQ : CQ,
-         IQ = (0, le.useRef)({
-           fittedView: CQ,
-           fieldOfView: qQ,
-           mouseSensitivity: aQ.mouseSensitivity,
-           canLock: NQ
- ... (323 more removed lines; see GitHub link above)
+         }
+       }
+     }
+     const Ut = bt([0, 0, 0], [0, 0, 0], .07),
+       Gt = (0, Rt.c)((0, Lt.e)(Ut), "mobIdle"),
+       et = bt([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       kt = bt([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       mt = (0, Rt.c)((0, Lt.e)(et), "gunReady"),
+       Tt = (0, Rt.c)((0, Lt.e)(kt), "gunAimed")
+   },
+   40437: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Rt,
+       d: () => At
+     });
+     const Lt = new WeakMap;
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L451-L765` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/290.js#L228-L229) · [Before (L451-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/290.js#L451-L765)

```diff
-       let {
-         heading: Qe,
-         pitch: je,
-         onViewFrom: Me,
-         onTurn: ae,
-         onFlip: Re
-       } = ee;
-       const {
-         t: ne
-       } = (0, fe.F)(), Ye = (0, le.useRef)(null), re = eQ({
-         heading: Qe,
-         pitch: je
-       }), oe = QQ(Qe), Ke = rQ(re, oe), ie = be + de + 2, Ae = se.flatMap((ee => [1, -1].map((Qe => {
-         const je = nQ(ee.direction, Qe);
-         return {
-           ...ee,
- ... (299 more removed lines; see GitHub link above)
+       var pt;
+       return null !== (pt = Lt.get(tt)) && void 0 !== pt ? pt : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/291.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/291.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4)

#### 1. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L4` → after: `L4-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L4-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/291.js#L4-L153) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/291.js#L4)

```diff
-   45399: (ee, Qe, je) => {
+   57305: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       PostMatchWinners: () => Ot
+     });
+     var Lt = ht(64),
+       Rt = ht(1330),
+       At = ht.n(Rt),
+       bt = ht(37499),
+       Ut = ht(40430),
+       Gt = ht(40461),
+       et = ht(2444),
+       kt = ht(40787),
+       mt = ht(40791),
+       Tt = ht(1504);
+     const Ot = (0, Lt.memo)((function(tt) {
+       var pt, ht;
+ ... (134 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L9-L12` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/291.js#L158) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/291.js#L9-L12)

```diff
-     var le = je(4058),
-       Me = je(1412),
-       ae = je(39898),
-       Re = je(1515);
+     const Lt = new WeakMap;
```

#### 3. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L14-L15` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/291.js#L160-L161) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/291.js#L14-L15)

```diff
-     function ne(ee) {
-       return `AchievementDifficulty-${ee}`
+     function Rt(tt, pt) {
+       return Lt.set(tt, pt), tt
```

#### 4. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L19-L38` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/291.js#L165-L166) · [Before (L19-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/291.js#L19-L38)

```diff
-       let {
-         difficulty: Qe,
-         labelShown: je = !0
-       } = ee;
-       const {
-         t: Ye
-       } = (0, Me.F)(), re = le.g.indexOf(Qe) + 1;
-       return (0, Re.jsxs)("span", {
-         className: `AchievementDifficultyPips ${ne(Qe)}`,
-         children: [(0, Re.jsx)("span", {
-           className: "AchievementDifficultyPipRow",
-           "aria-hidden": !0,
-           children: le.g.map(((ee, Qe) => (0, Re.jsx)("span", {
-             className: Qe < re ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
-           }, ee)))
-         }), (0, Re.jsx)("span", {
- ... (4 more removed lines; see GitHub link above)
+       var pt;
+       return null !== (pt = Lt.get(tt)) && void 0 !== pt ? pt : null
```

#### 5. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L40-L699` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/291.js#L168) · [Before (L40-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/291.js#L40-L699)

```diff
-   },
-   45424: (ee, Qe, je) => {
-     je.d(Qe, {
-       b: () => ne
-     });
-     var le = je(1315),
-       Me = je.n(le),
-       ae = je(1412),
-       Re = je(1515);
- 
-     function ne(ee) {
-       let {
-         value: Qe,
-         target: je,
-         compact: le = !1
-       } = ee;
- ... (644 more removed lines; see GitHub link above)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/292.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/292.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76)

#### 1. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L4)

```diff
-   40722: (ee, Qe, je) => {
+   40451: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L6-L7)

```diff
-       b: () => ve,
-       f: () => ce
+       e: () => Ut,
+       i: () => bt,
+       l: () => Rt
```

#### 3. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L9-L35` → after: `L10-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L10-L15) · [Before (L9-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L9-L35)

```diff
-     var le = je(3639),
-       Me = je(1765),
-       ae = je(69),
-       Re = je(8486),
-       ne = je(3604),
-       Ye = je(1521),
-       re = je(2379),
-       oe = je(2320),
-       Ke = je(1768),
-       ie = je(1412),
-       Ae = je(40728),
-       we = je(1315),
-       fe = je.n(we),
-       Ne = je(1616),
-       Pe = je(1676),
-       me = je(1504),
- ... (11 more removed lines; see GitHub link above)
+     const Lt = 1024,
+       Rt = 16,
+       At = 36e4;
+     class bt {
+       constructor(tt) {
+         this.boneCount = tt, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * tt), this.position = new Float64Array(3 * tt), this.scale = new Float64Array(3 * tt).fill(1), this.touched = new Uint8Arra … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L37-L39` → after: `L17-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L17-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L17-L25) · [Before (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L37-L39)

```diff
- 
-       function We() {
-         return !Fe && (Je(), !0)
+       clampToLimits() {
+         for (let tt = 0; tt < this.boneCount; tt++)
+           if (0 !== this.touched[tt])
+             for (let pt = 3 * tt; pt < 3 * tt + 3; pt++) {
+               const tt = this.rotation[pt],
+                 ht = this.position[pt],
+                 bt = this.scale[pt];
+               tt >= -36e4 && tt <= At || (this.rotation[pt] = Gt(tt, At)), ht >= -1024 && ht <= Lt || (this.position[pt] = Gt(ht, Lt)), bt >= -Rt && bt <= Rt || (this.scale[pt] = Gt(bt, Rt, 1))
+             }
```

#### 5. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L41-L46` → after: `L27-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L27-L31) · [Before (L41-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L41-L46)

```diff
-       return (0, Me.e)("PlayerPhysicsTypeUpdate", (ee => {
-         ee !== qe.current && (qe.current = ee, ee === Re.r.SLEEPING ? (Te.current || (ze.current = re.gameBridge.lookup("cameraZoom", null), Te.current = !0), Le.current = !0, re.gameBridge.send("setCameraZoom", 3), je(!0), Ge(function() {
-           for (const ee of re.gameBridge.lookup("blocksStandingOn", null)) {
-             if (Ae.c.leafBeds.includes(ee)) return console.log(`Found leaf bed: ${ee}`), 1;
-             if (Ae.c.woolBeds.includes(ee)) return console.log(`Found woold bed: ${ee}`), 2;
-             if (Ae.c.strongBeds.includes(ee)) return console.log(`Found strong bed ${ee}`), 3
+       reset() {
+         for (let tt = 0; tt < this.boneCount; tt++)
+           if (0 !== this.touched[tt]) {
+             this.touched[tt] = 0;
+             for (let pt = 3 * tt; pt < 3 * tt + 3; pt++) this.rotation[pt] = 0, this.position[pt] = 0, this.scale[pt] = 1
```

#### 6. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L48-L139` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L33) · [Before (L48-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L48-L139)

```diff
-           return 1
-         }())) : (Te.current = !1, je(!1), ve(null), Ge(1)))
-       })), (0, ae.useEffect)((() => () => {
-         (0, Ye.n)(ce)
-       }), []), (0, ae.useEffect)((() => {
-         Qe ? (0, Ye.p)(ce) : ((0, Ye.n)(ce), Le.current && (re.gameBridge.send("setCameraZoom", ze.current), Le.current = !1))
-       }), [Qe]), (0, me.u)("overlay", Ue, We, Qe), (0, pe.jsx)(le.c, {
-         className: "SleepingOverlay",
-         "data-camera-keeper": "",
-         in: Qe,
-         timeout: 300,
-         nodeRef: Ue,
-         unmountOnExit: !0,
-         children: (0, pe.jsx)("div", {
-           ref: Ue,
-           onClick: ee => {
- ... (76 more removed lines; see GitHub link above)
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L189-L190` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L36-L37) · [Before (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L189-L190)

```diff
-       constructor() {
-         this.lostAtMs = null
+       constructor(tt) {
+         this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * tt), this.position = new Float64Arra … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L192-L193` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L39-L40) · [Before (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L192-L193)

```diff
-       update(ee, Qe) {
-         return ee ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= Qe, Qe - this.lostAtMs >= 250)
+       touch(tt, pt, ht) {
+         0 === this.touched[tt] && (this.touched[tt] = 1, this.touchedBones[this.touchedCount++] = tt), this.boneWeight[tt] += pt, ht && (this.overrides[tt] = 1)
```

#### 9. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L195-L196` → after: `L42-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L42-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L42-L63) · [Before (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L195-L196)

```diff
-       reset() {
-         this.lostAtMs = null
+       applyTo(tt, pt, ht) {
+         let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         for (let Rt = 0; Rt < this.touchedCount; Rt++) {
+           const At = this.touchedBones[Rt],
+             bt = this.boneWeight[At];
+           if (ht || 1 === this.overrides[At]) {
+             const ht = pt * Math.min(1, bt);
+             for (let pt = 3 * At; pt < 3 * At + 3; pt++) tt.rotation[pt] += (this.rotation[pt] / bt - tt.rotation[pt]) * ht, tt.position[pt] += (this.position[pt] / bt - tt.position[pt]) * ht, tt.scale[pt] += (1 + this.scaleDelta[pt] / bt - tt.scale[pt]) * ht
+           } else {
+             const ht = Lt && bt > 1 ? pt / bt : pt;
+             for (let pt = 3 * At; pt < 3 * At + 3; pt++) tt.rotation[pt] += this.rotation[pt] * ht, tt.position[pt] += this.position[pt] * ht, tt.scale[pt] *= 1 + this.scaleDelta[pt] * ht
+           }
+           tt.touched[At] = 1
+         }
+       }
+       clear() {
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L200-L205` → after: `L92-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L92-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L92-L102) · [Before (L200-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L200-L205)

```diff
-       constructor(ee, Qe) {
-         this.press = ee, this.release = Qe, this.downAtMs = null, this.token = null, this.latched = !1
-       }
-       update(ee, Qe, je, le) {
-         if (ee && null === this.downAtMs) return this.downAtMs = je, this.latched = le, void(this.token = this.press(le));
-         null !== this.downAtMs && (this.latched ? ee && this.end() : !Qe && je - this.downAtMs >= 40 && this.end())
+       createAnimationScript(tt) {
+         const {
+           Sh: pt,
+           loop: ht,
+           tL: Lt
+         } = tt;
+         return {
+           Sh: Math.round(pt),
+           Jh: this.createLoopMode(null !== ht && void 0 !== ht && ht),
+           tL: this.createNodeSkeletonAnimationScript(null !== Lt && void 0 !== Lt ? Lt : null)
+         }
```

#### 11. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L207-L208` → after: `L104-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L104-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L104-L113) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L207-L208)

```diff
-       isLatched() {
-         return null !== this.downAtMs && this.latched
+       createLoopMode(tt) {
+         switch (tt) {
+           case !1:
+             return Lt.j.NoLoop;
+           case !0:
+             return Lt.j.LoopOnLastFrame;
+           case "hold-on-last-frame":
+             return Lt.j.HoldOnLastFrame
+         }
+         throw new Error(`Invalid loop mode schema: ${tt}`)
```

#### 12. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L210-L211` → after: `L115-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L115-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L115-L122) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L210-L211)

```diff
-       unlatch() {
-         this.latched = !1
+       createNodeSkeletonAnimationScript(tt) {
+         if (null === tt) return null;
+         const pt = {};
+         for (const ht in tt) {
+           const Lt = tt[ht];
+           pt[ht] = this.createNodeAnimationScript(Lt)
+         }
+         return pt
```

#### 13. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L213-L214` → after: `L124-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L124-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L124-L132) · [Before (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L213-L214)

```diff
-       cancel() {
-         null !== this.downAtMs && this.end()
+       createNodeAnimationScript(tt) {
+         const {
+           timeline: pt
+         } = tt, ht = pt.filter((tt => Number.isFinite(tt.timeFraction)));
+         return ht.sort(((tt, pt) => tt.timeFraction - pt.timeFraction)), {
+           rotation: this.createTimelineFromKeyframes(ht, "rotation", Ot),
+           position: this.createTimelineFromKeyframes(ht, "position", ft),
+           scale: this.createTimelineFromKeyframes(ht, "scale", ft, it)
+         }
```

#### 14. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L216-L218` → after: `L134-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L134-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L134-L156) · [Before (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L216-L218)

```diff
-       end() {
-         const ee = this.token;
-         this.downAtMs = null, this.token = null, this.latched = !1, this.release(ee)
+       createTimelineFromKeyframes(tt, pt, ht) {
+         let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt => tt;
+         const Rt = [];
+         for (const et of tt) {
+           const tt = et[pt];
+           if (tt) {
+             const pt = this.createAnimationFrameWithoutPrecomputes(et.timeFraction, tt, Lt);
+             mt(pt) && Rt.push(pt)
+           }
+         }
+         const At = [];
+         for (let et = 0; et < Rt.length; et++) {
+           var bt, Ut, Gt;
+           const tt = Rt[et],
+             pt = null !== (bt = Rt[et - 1]) && void 0 !== bt ? bt : tt,
+             Lt = null !== (Ut = Rt[et + 1]) && void 0 !== Ut ? Ut : tt,
+ ... (7 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L220-L266` → after: `L158-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L158-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L158-L165) · [Before (L220-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L220-L266)

```diff
-     }
-     const Be = {
-         kind: "specialAction",
-         action: "SpecialAction2"
-       },
-       ze = ee => {
-         let Qe = null;
-         const je = new Fe.b,
-           le = () => {
-             Qe && (((ee, Qe, je) => {
-               switch (je.kind) {
-                 case "reload":
-                   return void Qe.specialActionUp("SpecialAction1");
-                 case "specialAction":
-                   return void Qe.specialActionUp(je.action);
-                 case "customButton":
- ... (31 more removed lines; see GitHub link above)
+       createAnimationFrameWithoutPrecomputes(tt, pt, ht) {
+         let Lt, Rt, At = null;
+         var bt;
+         if ("object" === typeof pt && "point" in pt) At = null !== (bt = pt.LL) && void 0 !== bt ? bt : null, Lt = pt.point, Rt = pt.point;
+         else if ("object" === typeof pt && "pre" in pt) {
+           var Ut;
+           At = null !== (Ut = pt.LL) && void 0 !== Ut ? Ut : null, Lt = pt.pre, Rt = pt.post
+         } else Lt = pt, Rt = pt;
```

#### 16. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L268-L287` → after: `L167-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L167-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L167-L170) · [Before (L268-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L268-L287)

```diff
-           update: (Re, ne, re, oe) => {
-             var ie;
-             const Ae = (0, he.l)(ee.contextActionInputs()),
-               we = null !== (ie = Ae[0]) && void 0 !== ie ? ie : Be;
-             (0, Ge.b)((0, he.g)(we) ? we : null);
-             const fe = (0, he.d)(Ae);
-             (0, Ge.c)(fe);
-             const Ne = (0, Ye.g)("actionButton");
-             if (fe) {
-               const ee = je.update(ne.wasPressed(Ne), ne.isHeld(Ne), re, oe);
-               "tap" === ee ? ae(Re, we, [Ne], re) : "hold" === ee && (Ke.e.consumeButton(Ne), Me.i.iK(ce.j, Ae))
-             } else je.release(), ne.wasPressed(Ne) && ae(Re, we, [Ne], re);
-             Qe && re - Qe.atMs >= 40 && !Qe.heldBy.some((ee => (0, Se.K)(ne.frame.values, ee))) && le()
-           },
-           pressPicked: (ee, Qe) => {
-             ae(ee, Qe, [(0, Ye.g)("menuConfirm"), (0, Ye.g)("actionButton")], performance.now())
- ... (4 more removed lines; see GitHub link above)
+           timeFraction: tt,
+           LL: this.createLerpMode(At),
+           pre: ht(Lt),
+           post: ht(Rt)
```

#### 17. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L289-L302` → after: `L172-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L172-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L172-L180) · [Before (L289-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L289-L302)

```diff
-       };
-     var Le = je(10455);
-     var Te = je(45006),
-       Ue = je(11072),
-       qe = je(3916),
-       Je = je(10501),
-       We = je(11180);
-     var Ce = je(45003),
-       ye = je(11182),
-       Ie = je(45018),
-       He = je(11169),
-       se = je(11078),
-       be = je(11084),
-       de = je(11093);
+       }
+       createLerpMode(tt) {
+         return null === tt ? Lt.g.Linear : et.LERP_MODE_SCHEMA_MAPPING[tt]
+       }
+     }
+     et.LERP_MODE_SCHEMA_MAPPING = {
+       linear: Lt.g.Linear,
+       "catmull-rom-spline": Lt.g.CatmullRomSpline
+     };
```

#### 18. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L305` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L183) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L305)

```diff
-         this.bodies = ee, this.gesture = new Fe.b, this.zoomBodies = null
+         this.animationSchema = tt
```

#### 19. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L307-L311` → after: `L185-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L185-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L185-L195) · [Before (L307-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L307-L311)

```diff
-       update(ee, Qe, je, le, Me) {
-         if (!Me) return this.release(), ee.wasPressed(Qe);
-         if (null !== this.zoomBodies) return ee.isHeld(Qe) || this.endZoom(), !1;
-         const ae = this.gesture.update(ee.wasPressed(Qe), ee.isHeld(Qe), je, le);
-         return "hold" === ae && ee.isHeld(Qe) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === ae
+       createAnimationScript() {
+         const {
+           animation_length: tt,
+           loop: pt,
+           bones: ht
+         } = this.animationSchema;
+         return {
+           Sh: Math.round(1e3 * tt),
+           Jh: this.createLoopMode(null !== pt && void 0 !== pt && pt),
+           tL: this.createNodeSkeletonAnimationScript(null !== ht && void 0 !== ht ? ht : null)
+         }
```

#### 20. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L313-L314` → after: `L197-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L197-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L197-L206) · [Before (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L313-L314)

```diff
-       release() {
-         this.gesture.release(), this.endZoom()
+       createLoopMode(tt) {
+         switch (tt) {
+           case !1:
+             return Lt.j.NoLoop;
+           case !0:
+             return Lt.j.LoopOnLastFrame;
+           case "hold_on_last_frame":
+             return Lt.j.HoldOnLastFrame
+         }
+         throw new Error(`Invalid Blockbench loop mode schema: ${tt}`)
```

#### 21. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L316-L318` → after: `L208-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L208-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L208-L215) · [Before (L316-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L316-L318)

```diff
-       endZoom() {
-         var ee;
-         null === (ee = this.zoomBodies) || void 0 === ee || ee.zoom(!1), this.zoomBodies = null
+       createNodeSkeletonAnimationScript(tt) {
+         if (null === tt) return null;
+         const pt = {};
+         for (const ht in tt) {
+           const Lt = tt[ht];
+           pt[ht] = this.createNodeAnimationScript(Lt)
+         }
+         return pt
```

#### 22. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L320-L326` → after: `L217-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L217-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L217-L222) · [Before (L320-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L320-L326)

```diff
-     }
-     var Oe = je(10975),
-       Xe = je(11037);
-     const xe = () => Oe.b[(0, ie.g)().tapHoldTime].wheelMs,
-       Ee = () => ((0, oe.b)(), (0, Xe.c)("controllerMenuKey")),
-       Ve = (ee, Qe, je) => new te((je => {
-         const le = ee.bodies();
+       createNodeAnimationScript(tt) {
+         const {
+           rotation: pt,
+           position: ht,
+           scale: Lt
+         } = tt;
```

#### 23. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L328-L329` → after: `L224-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L224-L226) · [Before (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L328-L329)

```diff
-           bodies: le,
-           press: Qe(le, je)
+           rotation: this.createAnimationTimeline(null !== pt && void 0 !== pt ? pt : null, ot, Ot, !0),
+           position: this.createAnimationTimeline(null !== ht && void 0 !== ht ? ht : null, Qt, ft, !1),
+           scale: this.createAnimationTimeline(null !== Lt && void 0 !== Lt ? Lt : null, Kt, ft, !1)
```

#### 24. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L331-L425` → after: `L228-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L228-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L228-L246) · [Before (L331-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L331-L425)

```diff
-       }), (ee => {
-         let {
-           bodies: Qe,
-           press: le
-         } = ee;
-         je(Qe, le)
-       })),
-       ue = {
-         running: !1,
-         latchedAtMs: -1 / 0
-       },
-       Ze = ee => {
-         const Qe = {
-           x: 0,
-           y: 0,
-           magnitude: 0,
- ... (79 more removed lines; see GitHub link above)
+       }
+       createAnimationTimeline(tt, pt, ht, Lt) {
+         if (null === tt) return [];
+         (Array.isArray(tt) || "number" === typeof tt) && (tt = {
+           "0.0": tt
+         });
+         const Rt = Object.entries(tt).map((tt => {
+           let [ht, Lt] = tt;
+           const Rt = Number(ht) / this.animationSchema.animation_length;
+           return this.createAnimationFrameWithoutPrecomputes(Rt, Lt, pt)
+         })).filter(mt);
+         Rt.sort(((tt, pt) => tt.timeFraction - pt.timeFraction)), Lt && function(tt) {
+           for (let pt = 1; pt < tt.length; pt++) {
+             const ht = tt[pt - 1].post,
+               Lt = tt[pt],
+               Rt = Yt(Lt.pre),
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L427` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L248-L249) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L427)

```diff
-               mode: re.sneakMode
+               pre: Rt,
+               post: At
```

#### 26. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L429-L512` → after: `L251-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L251-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L251-L263) · [Before (L429-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L429-L512)

```diff
-           },
-           mQ = (ee, Qe) => {
-             const je = (0, Ye.g)("chat");
-             if ("off" === (0, ie.g)().quickChat) return void(ee.wasPressed(je) && (Ke.e.consumeButton(je), Me.i.iK(Ue.e)));
-             const le = De.update(ee.wasPressed(je), ee.isHeld(je), Qe, xe());
-             "tap" === le || "hold" === le && null === (0, fe.c)() ? Me.i.iK(Ue.e) : "hold" === le && (Ke.e.consumeButton(je), Me.i.iK(pe.l))
-           },
-           pQ = (Qe, je) => {
-             ((ee, Qe) => {
-               const je = (0, me.b)(),
-                 le = (0, Ye.g)("emoteWheel");
-               if ("wheel" === (0, ie.g)().emoteButton) return ee.wasPressed(le) && (Ke.e.consumeButton(le), Me.i.iK("requestEmoteWheelPadOpen", !0)), (0, me.b)() !== je;
-               const ae = eQ.update(ee.wasPressed(le), ee.isHeld(le), Qe, xe());
-               return "tap" === ae ? Me.i.iK("requestEmoteRepeatLast") : "hold" === ae && (Ke.e.consumeButton(le), Me.i.iK("requestEmoteWheelPadOpen", !1)), (0, me.b)() !== je
-             })(Qe, je) || mQ(Qe, je), Qe.wasPressed((0, Ye.g)("inventory")) && (Ke.e.consumeButton((0, Ye.g)("inventory")), (0, ne.W)(Ee(), "inventory", ee.hasFullInventory())), Qe.wasPressed((0, Ye.g)("pause")) && (Ke.e.consumeButton((0, Ye.g)("pause")), (0, re.d)() === Re.r.SOC … [truncated]
-               if ("shop" === (0, Je.c)()) return Me.i.iK(We.i), void(0, ne.T)(ee, Re.r.SHOP, !0);
- ... (68 more removed lines; see GitHub link above)
+           }
+         }(Rt);
+         const At = [];
+         for (let et = 0; et < Rt.length; et++) {
+           var bt, Ut, Gt;
+           const tt = Rt[et],
+             pt = null !== (bt = Rt[et - 1]) && void 0 !== bt ? bt : tt,
+             Lt = null !== (Ut = Rt[et + 1]) && void 0 !== Ut ? Ut : tt,
+             kt = null !== (Gt = Rt[et + 2]) && void 0 !== Gt ? Gt : Lt;
+           At.push({
+             ...tt,
+             ...ht(pt.post, pt.timeFraction, tt.post, tt.timeFraction, Lt.pre, Lt.timeFraction, kt.pre, kt.timeFraction)
+           })
```

#### 27. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L515-L545` → after: `L267-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L267-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L267-L280) · [Before (L515-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L515-L545)

```diff
-   },
-   45006: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => we,
-       g: () => Ne,
-       i: () => Ae
-     });
-     var le = je(1521),
-       Me = je(5762),
-       ae = je(11123),
-       Re = je(40722),
-       ne = je(2095),
-       Ye = je(1403),
-       re = je(10517),
-       oe = je(11028),
-       Ke = je(11150);
- ... (15 more removed lines; see GitHub link above)
+       createAnimationFrameWithoutPrecomputes(tt, pt, ht) {
+         let Lt, Rt, At = null;
+         if ("object" === typeof pt && "post" in pt) {
+           var bt;
+           At = null !== (bt = pt.lerp_mode) && void 0 !== bt ? bt : null, Rt = ht(pt.post), Lt = void 0 !== pt.pre ? ht(pt.pre) : Rt
+         } else {
+           const tt = ht(pt);
+           Rt = tt, Lt = tt
+         }
+         return {
+           timeFraction: tt,
+           LL: this.createLerpMode(At),
+           pre: Lt,
+           post: Rt
```

#### 28. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L548-L563` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L283-L284) · [Before (L548-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L548-L563)

```diff
-   },
-   45003: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => Me,
-       f: () => Ye,
-       h: () => ne,
-       i: () => oe,
-       k: () => Re,
-       o: () => ae,
-       q: () => re,
-       s: () => Ke
-     });
-     var le = je(10462);
-     class Me {
-       constructor() {
-         this.fullTiltSinceMs = null
+       createLerpMode(tt) {
+         return null === tt ? Lt.g.Linear : kt.LERP_MODE_SCHEMA_MAPPING[tt]
```

#### 29. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L565-L571` → after: `L286-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L286-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L286-L304) · [Before (L565-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L565-L571)

```diff
-       update(ee, Qe, je) {
-         const Me = (0, le.k)(ee, Qe.lookDeadzone);
-         if (Math.hypot(Me.x, Me.y) < .9 || Math.abs(Me.x) < Math.abs(Me.y)) return this.fullTiltSinceMs = null, 1;
-         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = je);
-         const ae = (Re = Qe.lookSensitivityX, Math.min(1, 100 / Re));
-         var Re;
-         return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (je - this.fullTiltSinceMs - 250 * ae) / (200 * ae)))
+     }
+ 
+     function mt(tt) {
+       return Number.isFinite(tt.timeFraction) && Tt(tt.pre) && Tt(tt.post)
+     }
+ 
+     function Tt(tt) {
+       return Number.isFinite(tt[0]) && Number.isFinite(tt[1]) && Number.isFinite(tt[2])
+     }
+ 
+     function Ot(tt, pt, ht, Lt, Rt, At, bt, Ut) {
+       const Gt = At - pt,
+         et = At - Lt,
+         kt = Ut - Lt,
+         mt = [null, null, null];
+       for (let Tt = 0; Tt < mt.length; Tt++) mt[Tt] = rt(tt[Tt], ht[Tt], Rt[Tt], bt[Tt], Gt, kt);
+ ... (3 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L573-L574` → after: `L306-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L306-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L306-L312) · [Before (L573-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L573-L574)

```diff
-       reset() {
-         this.fullTiltSinceMs = null
+     }
+ 
+     function rt(tt, pt, ht, Lt, At, bt) {
+       return {
+         UL: Rt.d.computeShortestRotation(tt, ht) / At,
+         GL: Rt.d.computeShortestRotation(pt, Lt) / bt,
+         delta: Rt.d.computeShortestRotation(pt, ht)
```

#### 31. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L577-L686` → after: `L315-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L315-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L315-L328) · [Before (L577-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L577-L686)

```diff
-     const ae = (ee, Qe, je, Me, ae) => {
-         let Re = 1;
-         return "boost" === je.lookCurve ? Re = ee.update(Qe, je, ae) : ee.reset(),
-           function(ee, Qe) {
-             let {
-               yawBoost: je = 1,
-               aiming: Me = !1
-             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-             const ae = (0, le.i)((0, le.k)(ee, Qe.lookDeadzone), Qe.lookCurve),
-               Re = 220 * Math.PI / 180,
-               ne = Me ? Qe.aimLookSensitivity / 100 : 1,
-               Ye = Qe.lookSensitivityX / 100 * ne,
-               re = Qe.lookSensitivityY / 100 * ne;
-             return {
-               yawRadPerSec: ae.x * Re * Ye * je * (Qe.invertLookX ? -1 : 1),
-               pitchRadPerSec: ae.y * Re * .7 * re * (Qe.invertLookY ? -1 : 1)
- ... (94 more removed lines; see GitHub link above)
+ 
+     function ft(tt, pt, ht, Lt, Rt, At, bt, Ut) {
+       const Gt = At - pt,
+         et = At - Lt,
+         kt = Ut - Lt,
+         mt = [null, null, null];
+       for (let Tt = 0; Tt < mt.length; Tt++) mt[Tt] = {
+         UL: (Rt[Tt] - tt[Tt]) / Gt,
+         GL: (bt[Tt] - ht[Tt]) / kt,
+         delta: Rt[Tt] - ht[Tt]
+       };
+       return {
+         RL: et,
+         AL: mt
```

#### 32. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L689-L704` → after: `L352-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L352-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L352-L355) · [Before (L689-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L689-L704)

```diff
-     class Me {
-       constructor() {
-         this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
-       }
-       lostToPadScreen() {
-         this.regainPending = !0
-       }
-       filter(ee, Qe) {
-         this.regainPending && (this.regainPending = !1, this.regainedAtMs = Qe, this.graceEndsMs = Qe + 500);
-         const je = Qe < this.graceEndsMs;
-         return je && (ee.sneakPressed || ee.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, Qe + 300))), ee.sneakHeld ? je && ee.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
-           sneakHeld: ee.sneakHeld && !this.ignoringHeld,
-           sneakPressed: ee.sneakPressed && !this.ignoringHeld,
-           sneakTogglePressed: ee.sneakTogglePressed && !je
-         }
-       }
+     const It = 1 / 16;
+ 
+     function Qt(tt) {
+       return [-tt[0] * It, tt[1] * It, tt[2] * It]
```

#### 33. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L707-L710` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L372) · [Before (L707-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L707-L710)

```diff
-   44986: (ee, Qe, je) => {
-     je(11182)
-   },
-   44995: (ee, Qe, je) => {
+   40455: (tt, pt, ht) => {
```

#### 34. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L712` → after: `L374-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L374-L377) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L712)

```diff
-       b: () => pe
+       b: () => bt,
+       c: () => At,
+       g: () => Lt,
+       j: () => Rt
```

#### 35. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L714-L801` → after: `L379-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/292.js#L379-L390) · [Before (L714-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/292.js#L714-L801)

```diff
-     var le = je(28),
-       Me = je(11123),
-       ae = je(11139),
-       Re = je(10479),
-       ne = je(10508),
-       Ye = je(10487),
-       re = je(45003),
-       oe = je(45006),
-       Ke = je(10517),
-       ie = je(10462),
-       Ae = je(11028),
-       we = je(11150);
-     const fe = [{
-         isOpen: Me.g,
-         openButton: () => (0, Re.g)("emoteWheel"),
-         aim: ee => {
- ... (72 more removed lines; see GitHub link above)
+     let Lt = function(tt) {
+         return tt[tt.Linear = 0] = "Linear", tt[tt.CatmullRomSpline = 1] = "CatmullRomSpline", tt
+       }({}),
+       Rt = function(tt) {
+         return tt[tt.NoLoop = 0] = "NoLoop", tt[tt.LoopOnLastFrame = 1] = "LoopOnLastFrame", tt[tt.HoldOnLastFrame = 2] = "HoldOnLastFrame", tt
+       }({}),
+       At = function(tt) {
+         return tt[tt.Movement = 0] = "Movement", tt[tt.Action = 1] = "Action", tt[tt.Emote = 2] = "Emote", tt[tt.Custom = 3] = "Custom", tt
+       }({}),
+       bt = function(tt) {
+         return tt[tt.Start = 0] = "Start", tt[tt.Stop = 1] = "Stop", tt
+       }({})
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/293.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/293.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663)

#### 1. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/293.js#L4-L6) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/293.js#L4-L10)

```diff
-   44229: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       getBlockFaces: () => ie,
-       getIngameIconUrl: () => fe,
-       getItemIconUrl: () => we,
-       getItemTextureUrl: () => Ae,
-       getParticleTextureUrl: () => Ne
+   40476: (tt, pt, ht) => {
+     ht.d(pt, {
+       settleGuestBackupConflict: () => Ot
```

#### 2. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L12-L23` → after: `L8-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L8-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/293.js#L8-L57) · [Before (L12-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/293.js#L12-L23)

```diff
-     var le = je(6075),
-       Me = je(40840),
-       ae = je(11642),
-       Re = je(5315);
-     const ne = new Set,
-       Ye = new Set;
-     let re = null;
- 
-     function oe(ee) {
-       ne.has(ee) || (ne.add(ee), Ye.add(ee), re ??= setTimeout((() => {
-         console.warn(`Docs gallery: no default texture for ${Ye.size} names`, [...Ye]), Ye.clear(), re = null
-       }), 1e3))
+     var Lt = ht(1410),
+       Rt = ht(2311),
+       At = ht(1532),
+       bt = ht(2266),
+       Ut = ht(22),
+       Gt = ht(2646),
+       et = ht(1429),
+       kt = ht(1159),
+       mt = ht(1348),
+       Tt = ht(2667);
+     async function Ot() {
+       try {
+         await bt.d;
+         const pt = await mt.userContextManager.getCurrentUserContext(),
+           ht = kt.e.heldConflict();
+         if (null === ht) return;
+ ... (34 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L27-L31` → after: `L61-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/293.js#L61-L65) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/293.js#L27-L31)

```diff
-       try {
-         return (0, ae.getDefaultTexture)(ee, Qe).url
-       } catch {
-         return oe(ee), null
-       }
+       let {
+         whamm: ht,
+         type: At
+       } = tt;
+       return ht === pt.pageAccountId && null !== At && (At === Lt.d.ANONYMOUS || (0, Rt.d)(At)) && !(0, Ut.d)(Ut.b.get("gameState"))
```

#### 4. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L34-L236` → after: `L68-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/293.js#L68-L79) · [Before (L34-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/293.js#L34-L236)

```diff
-     function ie(ee) {
-       var Qe, je;
-       const ae = Me.m[ee];
-       if (!ae || ae.itemTexture || !ae.textureInfo) return null;
-       const {
-         textureInfo: ne,
-         texturePerSide: Ye
-       } = ae, re = ee => {
-         return "string" === typeof(Qe = Ye && Array.isArray(ne) ? ne[Ye[ee]] : ne) ? Ke(Qe, Re.k.BLOCK) : Qe && "object" === typeof Qe && "animTextures" in Qe ? Ke((0, le.l)(Qe), Re.k.BLOCK) : null;
-         var Qe
-       }, oe = re(2);
-       return oe ? {
-         top: oe,
-         left: null !== (Qe = re(4)) && void 0 !== Qe ? Qe : oe,
-         right: null !== (je = re(0)) && void 0 !== je ? je : oe
-       } : null
- ... (187 more removed lines; see GitHub link above)
+     function ft(tt, pt) {
+       let {
+         unread: ht,
+         pageAccountId: Lt,
+         backup: Rt
+       } = pt;
+       (0, At.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: tt,
+         unread: ht ? "1" : "0",
+         page: Lt,
+         backup: Rt.accountId
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/294.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/294.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b)

#### 1. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L4-L8` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/294.js#L4-L8) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/294.js#L4-L8)

```diff
-   40920: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => ae,
-       f: () => le,
-       g: () => Me
+   43588: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       reportShaderPackCouldntRun: () => mt,
+       reportShaderPackFailedInGame: () => Tt,
+       reportShaderPackSession: () => Ot
```

#### 2. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L10-L15` → after: `L10-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L10-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/294.js#L10-L18) · [Before (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/294.js#L10-L15)

```diff
-     const le = 1 / 2.2,
-       Me = 2.2;
-     Math.sqrt(5);
-     let ae = .001
-   },
-   40951: (ee, Qe, je) => {
+     var Lt = ht(707),
+       Rt = ht(856),
+       At = ht(1809),
+       bt = ht(2215),
+       Ut = ht(1823),
+       Gt = ht(40510),
+       et = ht(1036),
+       kt = ht(5186);
+ 
```

#### 3. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L17` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/294.js#L20) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/294.js#L17)

```diff
-       return parseInt(ee.toString().replace(/\W/g, ""))
+       (0, bt.reportClientError)("matchmake_failed", tt, Lt.k[Lt.k.SHADER_PACK])
```

#### 4. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L20-L22` → after: `L23-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L23-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/294.js#L23-L69) · [Before (L20-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/294.js#L20-L22)

```diff
-     function Me(ee, Qe) {
-       let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
-       return Math.abs(ee - Qe) <= je
+     function Tt() {
+       mt("shaderPack:failedToCompile"), kt.shaderPackPage.loadActive().then((async tt => {
+         if (null !== tt && void 0 !== tt && tt.presetCopy) {
+           const {
+             turnOffFailedPreset: pt
+           } = await ht.e(162).then((() => ht(9023)));
+           await pt(tt.presetCopy)
+         }
+       })).catch((tt => {
+         console.error("Failed to turn off the shader pack preset", tt)
+       }))
+     }
+     async function Ot(tt, pt) {
+       var ht;
+       const Lt = null === (ht = await kt.shaderPackPage.preload()) || void 0 === ht ? void 0 : ht.listing,
+         bt = (0, Gt.b)();
+ ... (31 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L25-L27` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/294.js#L72-L73) · [Before (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/294.js#L25-L27)

```diff
-     function ae(ee, Qe, je) {
-       let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
-       return ee < Qe - le || ee > je + le
+     function mt() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h).setItem(et, !0)
```

#### 6. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L30-L56` → after: `L76-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/294.js#L76-L78) · [Before (L30-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/294.js#L30-L56)

```diff
-     function Re(ee, Qe) {
-       return ee === Qe ? ee : Math.random() * (Qe - ee) + ee
-     }
- 
-     function ne(ee, Qe, je) {
-       return ee + (Qe - ee) * je
-     }
- 
-     function Ye(ee, Qe, je) {
-       let le = Ne(Qe - ee, 360);
-       return le > 180 && (le -= 360), ee + le * ie(je)
-     }
- 
-     function re(ee, Qe, je) {
-       let le;
-       return le = ee != Qe ? ie((je - ee) / (Qe - ee)) : 0, le
- ... (11 more removed lines; see GitHub link above)
+     function Tt() {
+       let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h;
+       return (0, At.e)(tt, Ut)
```

#### 7. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L60-L114` → after: `L82-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L82-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/294.js#L82-L90) · [Before (L60-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/294.js#L60-L114)

```diff
-       let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       return Math.min(je, Math.max(Qe, ee))
-     }
- 
-     function Ae(ee) {
-       return ee -= 2 * Math.PI * Math.floor((ee + Math.PI) / (2 * Math.PI))
-     }
- 
-     function we(ee) {
-       const Qe = ee.toString(16);
-       return ee <= 15 ? ("0" + Qe).toUpperCase() : Qe.toUpperCase()
-     }
- 
-     function fe(ee) {
-       if (Math.log2) return Math.floor(Math.log2(ee));
- ... (39 more removed lines; see GitHub link above)
+       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bt.h;
+       const ht = (0, At.e)(pt, Ut),
+         kt = function(tt) {
+           const pt = tt.getItem(Gt);
+           return "string" !== typeof pt ? null : pt
+         }(pt),
+         mt = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h).getItem(et)
+         }(pt);
```

#### 8. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L116-L227` → after: `L92-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L92-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/294.js#L92-L101) · [Before (L116-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/294.js#L116-L227)

```diff
-       return le = Math.abs(Qe - ee) <= je ? Qe : ee + Math.sign(Qe - ee) * je, le
-     }
- 
-     function he(ee, Qe, je) {
-       const le = pe(ee, Qe);
-       let Me;
-       return Me = -je < le && le < je ? Qe : Se(ee, Qe = ee + le, je), Me
-     }
- 
-     function Ge(ee, Qe, je) {
-       return (ee - Qe) / (je - Qe)
-     }
- 
-     function Fe(ee, Qe, je) {
-       return (je - Qe) * ee + Qe
-     }
- ... (96 more removed lines; see GitHub link above)
+       return Tt = null !== ht && null !== kt && (0, At.h)(pt, Ut) && function(tt, pt, ht) {
+           const Rt = (0, Lt.gc)(tt),
+             At = (0, Lt.gc)(pt),
+             bt = (0, Lt._b)(tt),
+             Ut = (0, Lt._b)(pt);
+           return !(Rt !== At || !ht) || Rt === At && bt === Ut
+         }(kt, tt, mt) ? ht : (0, Rt.c)(), (0, At.p)(pt, Ut, Tt), pt.setItem(Gt, tt),
+         function() {
+           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h).removeItem(et)
+         }(pt), Tt
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/295.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/295.js` (77 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617)

#### 1. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L3)

```diff
- export const ids = [295, 302];
+ export const ids = [295];
```

#### 2. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L5-L25` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L4-L6) · [Before (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L5-L25)

```diff
-   42170: ee => {
-     ee.exports = function(ee) {
-       return null != ee && null != ee.constructor && "function" === typeof ee.constructor.isBuffer && ee.constructor.isBuffer(ee)
-     }
-   },
-   42159: (ee, Qe, je) => {
-     var le = je(42165),
-       Me = je(42167),
-       ae = je(42170);
-     je.g.__TYPEDARRAY_POOL || (je.g.__TYPEDARRAY_POOL = {
-       UINT8: Me([32, 0]),
-       UINT16: Me([32, 0]),
-       UINT32: Me([32, 0]),
-       INT8: Me([32, 0]),
-       INT16: Me([32, 0]),
-       INT32: Me([32, 0]),
- ... (5 more removed lines; see GitHub link above)
+   45867: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       LobbyManageView: () => Ip
```

#### 3. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L27-L31` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L8-L14) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L27-L31)

```diff
-     var Re = "undefined" !== typeof Uint8ClampedArray,
-       ne = je.g.__TYPEDARRAY_POOL;
-     ne.UINT8C || (ne.UINT8C = Me([32, 0])), ne.BUFFER || (ne.BUFFER = Me([32, 0]));
-     var Ye = ne.DATA,
-       re = ne.BUFFER;
+     var Lt = ht(64),
+       Rt = ht(1797),
+       At = ht(41138),
+       bt = ht(3964),
+       Ut = ht(3973),
+       Gt = ht(3941),
+       et = ht(40610);
```

#### 4. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L33-L39` → after: `L16-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L16-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L16-L45) · [Before (L33-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L33-L39)

```diff
-     function oe(ee) {
-       if (ee) {
-         var Qe = ee.length || ee.byteLength,
-           je = le.log2(Qe);
-         Ye[je].push(ee)
-       }
-     }
+     function kt() {
+       const [tt, pt] = (0, Lt.useState)(new Map);
+       return {
+         get: pt => tt.get(pt),
+         hold: (0, Lt.useCallback)(((tt, ht, Lt) => {
+           pt((pt => new Map(pt).set(tt, ht))), Lt.then((() => {
+             pt((pt => {
+               const ht = new Map(pt);
+               return ht.delete(tt), ht
+             }))
+           }))
+         }), [])
+       }
+     }
+     var mt = ht(1330),
+       Tt = ht.n(mt),
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L41-L45` → after: `L47-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L47-L52) · [Before (L41-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L41-L45)

```diff
-     function Ke(ee) {
-       ee = le.nextPow2(ee);
-       var Qe = le.log2(ee),
-         je = Ye[Qe];
-       return je.length > 0 ? je.pop() : new ArrayBuffer(ee)
+     function jt(tt, pt, ht) {
+       return pt.map((pt => {
+         if ("string" === typeof pt) return pt;
+         const Lt = "str" in pt ? pt.str : pt;
+         return "string" === typeof Lt ? Lt : "entityName" in Lt ? Lt.entityName : "translationKey" in Lt ? tt(Lt.translationKey, (0, Ot.q)(Lt.params, ht)) : ""
+       })).join("")
```

#### 6. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L48-L49` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L55-L58) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L48-L49)

```diff
-     function ie(ee) {
-       return new Uint8Array(Ke(ee), 0, ee)
+     function lt(tt, pt, ht, Lt, Rt) {
+       return Rt - Lt < 6e4 ? tt(`${ht}JustNow`) : tt(ht, {
+         time: (0, Ct.ib)((0, Ot.p)(pt, ht), Lt, Rt)
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L53` → after: `L65-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L65-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L65-L75) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L53)

```diff
-       return new Uint16Array(Ke(2 * ee), 0, ee)
+       let {
+         status: pt
+       } = tt;
+       return (0, dt.jsx)("span", {
+         className: Tt()("LobbyManageStatus", {
+           LobbyManageStatusRefused: !pt.ok
+         }),
+         children: (0, dt.jsx)(Xt.c, {
+           text: pt.text
+         })
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L57` → after: `L79-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L79-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L79-L115) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L57)

```diff
-       return new Uint32Array(Ke(4 * ee), 0, ee)
+       let {
+         names: pt,
+         cap: ht,
+         filterFrom: Rt,
+         moreLabel: At,
+         reveal: bt = null,
+         renderRow: Ut
+       } = tt;
+       const {
+         t: Gt
+       } = (0, Ot.A)(), [et, kt] = (0, Lt.useState)(!1), [mt, Tt] = (0, Lt.useState)(""), ft = et || null !== bt && pt.indexOf(bt) >= ht, it = (ft || pt.length <= ht) && null !== Rt && pt.length > Rt, qt = mt.trim().toLowerCase();
+       let ot = ft ? pt : pt.slice(0, ht);
+       return it && "" !== qt && (ot = ot.filter((tt => tt.toLowerCase().includes(qt)))), (0, dt.jsxs)(dt.Fragment, {
+         children: [it && (0, dt.jsx)(st.b, {
+           className: "LobbyManageFilter",
+           placeholderText: Gt("lobbyManage:findName"),
+ ... (21 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L61-L62` → after: `L119-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L119-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L119-L173) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L61-L62)

```diff
-       return new Int8Array(Ke(ee), 0, ee)
-     }
+       let {
+         value: pt,
+         placeholder: ht,
+         ariaLabel: Rt,
+         maxLength: At,
+         wide: bt = !1,
+         onSave: Ut
+       } = tt;
+       const Gt = (0, Lt.useRef)(null),
+         [et, kt] = (0, Lt.useState)(0),
+         mt = (0, Lt.useRef)(!0),
+         Ot = (0, Lt.useRef)(null),
+         rt = (0, Lt.useRef)({
+           value: pt,
+           onSave: Ut
+         });
+ ... (39 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L65` → after: `L176-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L176-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L176-L383) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L65)

```diff
-       return new Int16Array(Ke(2 * ee), 0, ee)
+       var pt, ht, At;
+       let {
+         name: bt,
+         place: Ut,
+         openedIn: Gt,
+         isYou: et,
+         manage: mt,
+         hiddenNames: Tt,
+         zIndex: ft
+       } = tt;
+       const {
+         t: Kt,
+         selectedLanguage: it
+       } = (0, Ot.A)(), [qt, ot] = (0, Lt.useState)(null), {
+         state: Ct
+       } = mt, Xt = `player:${bt}`, st = (0, Qt.l)(Ut, null !== Ct.gamemodes), ut = mt.statusOf(Xt), Pt = mt.isPending(Xt), nt = kt(), vt = Date.now(), Zt = tt => {
+ ... (192 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L69-L70` → after: `L387-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L387-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L387-L519) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L69-L70)

```diff
-       return new Int32Array(Ke(4 * ee), 0, ee)
-     }
+       var pt, ht, Rt, At;
+       let {
+         manage: bt,
+         focusRequest: Ut,
+         onFocused: Gt
+       } = tt;
+       const {
+         t: et
+       } = (0, Ot.A)(), kt = (0, ot.i)("players"), mt = (0, ot.i)("hiddenPlayerNames"), Tt = (0, Lt.useRef)(null), {
+         state: ft
+       } = bt, it = null === kt.localId ? null : null !== (pt = null === (ht = kt.byId[kt.localId]) || void 0 === ht ? void 0 : ht.name) && void 0 !== pt ? pt : null, [qt] = (0, Lt.useState)((() => (0, Qt.x)(ft, it))), Yt = (0, Qt.r)(qt, ft, it), [Bt, Dt] = (0, Lt.useState)(!1), M … [truncated]
+       (0, Lt.useEffect)((() => {
+         var tt, pt;
+         if (null === Ut) return;
+         const ht = null === (tt = Tt.current) || void 0 === tt ? void 0 : tt.querySelector(`[data-lobby-manage-row="${CSS.escape(Ut.name)}"]`);
+         null === ht || void 0 === ht || ht.scrollIntoView({
+ ... (117 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L73` → after: `L522-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L522-L524) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L73)

```diff
-       return new Float32Array(Ke(4 * ee), 0, ee)
+       const pt = new Set;
+       for (const ht of tt) pt.add(ht.toLowerCase());
+       return pt
```

#### 13. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L77` → after: `L528-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L528-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L528-L638) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L77)

```diff
-       return new Float64Array(Ke(8 * ee), 0, ee)
+       var pt, ht;
+       let {
+         state: Rt,
+         lobbyName: At,
+         listed: bt,
+         isListed: Ut,
+         ZY: Gt,
+         rC: et,
+         statusOf: kt
+       } = tt;
+       const {
+         t: mt,
+         selectedLanguage: Tt
+       } = (0, Ot.A)(), rt = (0, yt.k)(), ft = (0, ot.i)("players"), it = null === ft.localId ? null : null !== (pt = null === (ht = ft.byId[ft.localId]) || void 0 === ht ? void 0 : ht.name) && void 0 !== pt ? pt : null, qt = (0, Lt.useMemo)((() => (0, Ht.f)(rt.friends, At, Rt.her … [truncated]
+         let {
+           refused: pt,
+ ... (95 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L81` → after: `L642-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L642-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L642-L702) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L81)

```diff
-       return Re ? new Uint8ClampedArray(Ke(ee), 0, ee) : ie(ee)
+       let {
+         manage: pt,
+         listing: ht
+       } = tt;
+       const {
+         t: Lt
+       } = (0, Ot.A)(), At = (tt, ht) => ((0, Rt.reportAnalyticsClick)({
+         id: "lobby_manage.set_listing",
+         value: tt
+       }), pt.send({
+         type: "setListing",
+         field: tt,
+         value: ht
+       }, `listing:${tt}`)), bt = tt => {
+         const ht = pt.statusOf(`listing:${tt}`);
+         return ht && !ht.ok && (0, dt.jsx)("div", {
+ ... (45 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L85-L220` → after: `L706-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L706-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L706-L733) · [Before (L85-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L85-L220)

```diff
-       return new DataView(Ke(ee), 0, ee)
-     }
-     Qe.free = function(ee) {
-       if (ae(ee)) re[le.log2(ee.length)].push(ee);
-       else {
-         if ("[object ArrayBuffer]" !== Object.prototype.toString.call(ee) && (ee = ee.buffer), !ee) return;
-         var Qe = ee.length || ee.byteLength,
-           je = 0 | le.log2(Qe);
-         Ye[je].push(ee)
-       }
-     }, Qe.freeUint8 = Qe.freeUint16 = Qe.freeUint32 = Qe.freeInt8 = Qe.freeInt16 = Qe.freeInt32 = Qe.freeFloat32 = Qe.freeFloat = Qe.freeFloat64 = Qe.freeDouble = Qe.freeUint8Clamped = Qe.freeDataView = function(ee) {
-       oe(ee.buffer)
-     }, Qe.freeArrayBuffer = oe, Qe.freeBuffer = function(ee) {
-       re[le.log2(ee.length)].push(ee)
-     }, Qe.malloc = function(ee, Qe) {
-       if (void 0 === Qe || "arraybuffer" === Qe) return Ke(ee);
- ... (120 more removed lines; see GitHub link above)
+       let {
+         value: pt,
+         ariaLabel: ht,
+         onSave: Rt
+       } = tt;
+       const At = (0, Lt.useRef)(null),
+         bt = (0, Lt.useRef)({
+           value: pt,
+           onSave: Rt
+         });
+       bt.current = {
+         value: pt,
+         onSave: Rt
+       };
+       const Ut = (0, Lt.useRef)(null),
+         Gt = (0, Lt.useRef)(!1),
+ ... (12 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L222-L243` → after: `L735-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L735-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L735-L745) · [Before (L222-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L222-L243)

```diff
-       }
-       return ae
-     }
- 
-     function re(ee, Qe, je, le) {
-       var ne = ee.length,
-         re = Qe.length;
-       if (!(ne <= 0 || re <= 0)) {
-         var oe = ee[0].length >>> 1;
-         if (!(oe <= 0)) {
-           var Ke, ie = Me.mallocDouble(2 * oe * ne),
-             Ae = Me.mallocInt32(ne);
-           if ((ne = Ye(ee, oe, ie, Ae)) > 0) {
-             if (1 === oe && le) ae.init(ne), Ke = ae.sweepComplete(oe, je, 0, ne, ie, Ae, 0, ne, ie, Ae);
-             else {
-               var we = Me.mallocDouble(2 * oe * re),
- ... (6 more removed lines; see GitHub link above)
+       }), []), (0, dt.jsx)("input", {
+         ref: At,
+         type: "color",
+         className: "LobbyManageColour",
+         defaultValue: pt,
+         "aria-label": ht,
+         onInput: () => {
+           Gt.current = !0
+         },
+         onBlur: tt => {
+           et(tt.currentTarget)
```

#### 17. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L245` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L747) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L245)

```diff
-       }
+       })
```

#### 18. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L248-L249` → after: `L750-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L750-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L750-L765) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L248-L249)

```diff
-     function oe(ee, Qe) {
-       le.push([ee, Qe])
+     function pp(tt) {
+       let {
+         manage: pt
+       } = tt;
+       const {
+         lobbyName: ht,
+         shownLobbyName: Lt
+       } = (0, ot.i)("connectedGame");
+       return pt.state.you.canSetVisibility && null !== ht ? (0, dt.jsx)(Lp, {
+         manage: pt,
+         lobbyName: ht,
+         worldCode: null !== Lt && void 0 !== Lt ? Lt : ht
+       }, ht) : (0, dt.jsx)(Rp, {
+         manage: pt,
+         lobbyName: null !== ht && void 0 !== ht ? ht : ""
+       })
```

#### 19. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L266-L270` → after: `L769-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L769-L770) · [Before (L266-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L266-L270)

```diff
-       var Qe = "bruteForce" + (ee ? "Full" : "Partial"),
-         le = [],
-         Re = ie.slice();
-       ee || Re.splice(3, 0, Me);
-       var ne = ["function " + Qe + "(" + Re.join() + "){"];
+       return tt.map((tt => tt.toLowerCase())).sort().join(",")
+     }
```

#### 20. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L272-L280` → after: `L772-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L772-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L772-L802) · [Before (L272-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L272-L280)

```diff
-       function Ye(Qe, Me) {
-         var Re = function(ee, Qe, le) {
-           var Me = "bruteForce" + (ee ? "Red" : "Blue") + (Qe ? "Flip" : "") + (le ? "Full" : ""),
-             Re = ["function ", Me, "(", ie.join(), "){", "var ", ae, "=2*", je, ";"],
-             ne = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
-             Ye = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (le ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
-           return ee ? Re.push(ne, "Q", ":", Ye) : Re.push(Ye, "Q", ":", ne), le ? Re.push("if(y1<x0||x1<y0)continue;") : Qe ? Re.push("if(y0<=x0||x1<y0)continue;") : Re.push("if(y0<x0||x1<y0)continue;"), Re.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b … [truncated]
-             name: Me,
-             code: Re.join("")
+     function Lp(tt) {
+       var pt;
+       let {
+         manage: ht,
+         lobbyName: At,
+         worldCode: bt
+       } = tt;
+       const {
+         t: Ut
+       } = (0, Ot.A)(), {
+         settings: Gt,
+         loading: et,
+         change: kt,
+         retry: mt,
+         refresh: Tt
+       } = (0, Nt.f)(At), rt = (0, yt.k)(), {
+ ... (15 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L282-L326` → after: `L804-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L804-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L804-L852) · [Before (L282-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L282-L326)

```diff
-         }(Qe, Me, ee);
-         le.push(Re.code), ne.push("return " + Re.name + "(" + ie.join() + ");")
-       }
-       ne.push("if(re-rs>be-bs){"), ee ? (Ye(!0, !1), ne.push("}else{"), Ye(!1, !1)) : (ne.push("if(fp){"), Ye(!0, !0), ne.push("}else{"), Ye(!0, !1), ne.push("}}else{if(fp){"), Ye(!1, !0), ne.push("}else{"), Ye(!1, !1), ne.push("}")), ne.push("}}return " + Qe);
-       var re = le.join("") + ne.join("");
-       return new Function(re)()
-     }
-     Qe.partial = Ae(!1), Qe.full = Ae(!0)
-   },
-   42192: (ee, Qe, je) => {
-     ee.exports = function(ee, Qe, je, ae, oe, te, Be, ze, Le) {
-       ! function(ee, Qe) {
-         var je = 8 * Me.log2(Qe + 1) * (ee + 1) | 0,
-           ae = Me.nextPow2(ce * je);
-         Se.length < ae && (le.free(Se), Se = le.mallocInt32(ae));
-         var Re = Me.nextPow2(ve * je);
- ... (29 more removed lines; see GitHub link above)
+         }), ht
+       }, Bt = (tt, pt) => {
+         null !== pt && "error" in pt && ht.showStatus(tt, {
+           ok: !1,
+           text: [Ut(pt.error)]
+         })
+       }, Dt = async tt => {
+         if (null === Gt || tt === Gt.visibility) return;
+         (0, Rt.reportAnalyticsClick)({
+           id: "lobby_manage.set_mode",
+           value: tt
+         });
+         const pt = "whitelist" === tt ? (0, Ht.e)((0, Ht.f)(rt.friends, At, it.here.map((tt => tt.name))), Vt.d.getRecentlyInvited(At), Gt.whitelist) : [],
+           ht = await Yt({
+             setVisibility: tt
+           }, (pt => ({
+ ... (33 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L328-L331` → after: `L854-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L854-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L854-L903) · [Before (L328-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L328-L331)

```diff
-           } else {
-             if (ee * Math.min(Ze, De) < Ke) {
-               if (void 0 !== (Te = Re(ee, We, Qe, Oe, Ce, ye, xe, Ee, Ie, He, Ve, ue))) return Te;
-               continue
+           }), Ct && (0, dt.jsx)("div", {
+             className: "LobbyManageFieldError",
+             children: (0, dt.jsx)(Wt, {
+               status: Ct
+             })
+           }), null !== Gt && "private" !== Gt.visibility && (0, dt.jsx)(xt.c, {
+             worldCode: bt,
+             message: null,
+             discordInvite: !1
+           })]
+         }), "whitelist" === (null === Gt || void 0 === Gt ? void 0 : Gt.visibility) && (0, dt.jsx)(St, {
+           state: it,
+           lobbyName: At,
+           listed: Mt,
+           isListed: tt => (0, Ht.j)(Gt.whitelist, tt),
+           ZY: (tt, pt) => {
+ ... (34 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L333-L335` → after: `L905-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L905-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L905-L974) · [Before (L333-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L333-L335)

```diff
-             if (ee * Ze * De < ie) {
-               if (void 0 !== (Te = Ye.scanBipartite(ee, We, Qe, Oe, Ce, ye, xe, Ee, Ie, He, Ve, ue))) return Te;
-               continue
+           },
+           statusOf: tt => ht.statusOf(`whitelist:${tt.toLowerCase()}`)
+         }), "public" === (null === Gt || void 0 === Gt ? void 0 : Gt.visibility) && null !== it.listing && (0, dt.jsx)(Jt, {
+           manage: ht,
+           listing: it.listing
+         })]
+       })
+     }
+ 
+     function Rp(tt) {
+       var pt;
+       let {
+         manage: ht,
+         lobbyName: Lt
+       } = tt;
+       const {
+ ... (54 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L337-L361` → after: `L976-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L976-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L976-L1050) · [Before (L337-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L337-L361)

```diff
-           }
-           var eQ = we(ee, We, Ce, ye, xe, Ee, de, ke);
-           if (Ce < eQ)
-             if (ee * (eQ - Ce) < Ke) {
-               if (void 0 !== (Te = ne(ee, We + 1, Qe, Ce, eQ, xe, Ee, Ie, He, Ve, ue))) return Te
-             } else if (We === ee - 2) {
-             if (void 0 !== (Te = Oe ? Ye.sweepBipartite(ee, Qe, Ie, He, Ve, ue, Ce, eQ, xe, Ee) : Ye.sweepBipartite(ee, Qe, Ce, eQ, xe, Ee, Ie, He, Ve, ue))) return Te
-           } else Ge(Ue++, We + 1, Ce, eQ, Ie, He, Oe, -1 / 0, 1 / 0), Ge(Ue++, We + 1, Ie, He, Ce, eQ, 1 ^ Oe, -1 / 0, 1 / 0);
-           if (eQ < ye) {
-             var QQ = re(ee, We, Ie, He, Ve, ue),
-               jQ = Ve[qe * QQ + We],
-               lQ = fe(ee, We, QQ, He, Ve, ue, jQ);
-             if (lQ < He && Ge(Ue++, We, eQ, ye, lQ, He, (4 | Oe) + (Xe ? 16 : 0), jQ, ke), Ie < QQ && Ge(Ue++, We, eQ, ye, Ie, QQ, (2 | Oe) + (Xe ? 16 : 0), de, jQ), QQ + 1 === lQ) {
-               if (void 0 !== (Te = Xe ? ge(ee, We, Qe, eQ, ye, xe, Ee, QQ, Ve, ue[QQ]) : Fe(ee, We, Qe, Oe, eQ, ye, xe, Ee, QQ, Ve, ue[QQ]))) return Te
-             } else if (QQ < lQ) {
-               var MQ;
- ... (9 more removed lines; see GitHub link above)
+           },
+           statusOf: tt => ht.statusOf(`whitelist:${tt.toLowerCase()}`)
+         }), "public" === bt.visibility && null !== bt.listing && (0, dt.jsx)(Jt, {
+           manage: ht,
+           listing: bt.listing
+         })]
+       })
+     }
+     var Ap = ht(7327),
+       bp = ht(1646);
+     const Up = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
+     const Gp = (0, Lt.memo)((function(tt) {
+       var pt;
+       let {
+         rule: ht,
+         value: Lt,
+ ... (59 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L364-L387` → after: `L1062-L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1062-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1062-L1096) · [Before (L364-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L364-L387)

```diff
-         }
-       }
-     };
-     var le = je(42159),
-       Me = je(42165),
-       ae = je(42196),
-       Re = ae.partial,
-       ne = ae.full,
-       Ye = je(42176),
-       re = je(42201),
-       oe = je(42203),
-       Ke = 128,
-       ie = 1 << 22,
-       Ae = 1 << 22,
-       we = oe("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
-       fe = oe("lo===p0", ["p0"]),
- ... (8 more removed lines; see GitHub link above)
+         }), "action" === ht.kind && (0, dt.jsxs)("div", {
+           className: "LobbyManageRuleInput",
+           children: [Kt.length > 3 && (0, dt.jsx)(Mt.c, {
+             options: Kt,
+             value: {
+               value: "",
+               label: null !== ft && void 0 !== ft ? ft : Tt
+             },
+             disabled: At,
+             revealOnOpen: !0,
+             onChange: tt => {
+               mt(tt.value)
+             }
+           }), Kt.length > 0 && Kt.length <= 3 && Kt.map((tt => (0, dt.jsx)(It.h, {
+             className: "SmallTextLight",
+             disabled: At,
+ ... (19 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L389-L394` → after: `L1098-L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1098-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1098-L1156) · [Before (L389-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L389-L394)

```diff
-     function Ge(ee, Qe, je, le, Me, ae, Re, ne, Ye) {
-       var re = ce * ee;
-       Se[re] = Qe, Se[re + 1] = je, Se[re + 2] = le, Se[re + 3] = Me, Se[re + 4] = ae, Se[re + 5] = Re;
-       var oe = ve * ee;
-       he[oe] = ne, he[oe + 1] = Ye
-     }
+     function ep(tt) {
+       let {
+         names: pt,
+         pending: ht,
+         onAction: Rt
+       } = tt;
+       const {
+         t: At
+       } = (0, Ot.A)(), bt = (0, Lt.useRef)(null), [Ut, Gt] = (0, Lt.useState)(""), et = () => {
+         const tt = Ut.trim();
+         "" !== tt && (Rt(tt, "add"), bt.current && (bt.current.value = ""), Gt(""))
+       };
+       return (0, dt.jsxs)("div", {
+         className: "LobbyManageNames",
+         children: [pt.map((tt => (0, dt.jsxs)("div", {
+           className: "LobbyManageName",
+ ... (43 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L396-L408` → after: `L1158-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1158-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1158-L1168) · [Before (L396-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L396-L408)

```diff
-     function Fe(ee, Qe, je, le, Me, ae, Re, ne, Ye, re, oe) {
-       var Ke = 2 * ee,
-         ie = Ye * Ke,
-         Ae = re[ie + Qe];
-       ee: for (var we = Me, fe = Me * Ke; we < ae; ++we, fe += Ke) {
-         var Ne = Re[fe + Qe],
-           Pe = Re[fe + Qe + ee];
-         if (!(Ae < Ne || Pe < Ae) && (!le || Ae !== Ne)) {
-           for (var me, pe = ne[we], ce = Qe + 1; ce < ee; ++ce) {
-             Ne = Re[fe + ce], Pe = Re[fe + ce + ee];
-             var ve = re[ie + ce],
-               Se = re[ie + ce + ee];
-             if (Pe < ve || Se < Ne) continue ee
+     function mp(tt, pt) {
+       return kp.map((ht => {
+         let {
+           group: Lt,
+           title: Rt
+         } = ht;
+         const At = tt.filter((tt => tt.group === Lt && void 0 === tt.parent)).map((ht => {
+           const Lt = !0 === pt(ht) ? tt.filter((tt => tt.parent === ht.key)) : [];
+           return {
+             rule: ht,
+             children: Lt
```

#### 28. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L410` → after: `L1170-L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1170-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1170-L1174) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L410)

```diff
-           if (void 0 !== (me = le ? je(oe, pe) : je(pe, oe))) return me
+         }));
+         return {
+           group: Lt,
+           title: Rt,
+           items: At
```

#### 29. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L412` → after: `L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1176) · [Before (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L412)

```diff
-       }
+       }))
```

#### 30. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L415-L435` → after: `L1179-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1179-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1179-L1191) · [Before (L415-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L415-L435)

```diff
-     function ge(ee, Qe, je, le, Me, ae, Re, ne, Ye, re) {
-       var oe = 2 * ee,
-         Ke = ne * oe,
-         ie = Ye[Ke + Qe];
-       ee: for (var Ae = le, we = le * oe; Ae < Me; ++Ae, we += oe) {
-         var fe = Re[Ae];
-         if (fe !== re) {
-           var Ne = ae[we + Qe],
-             Pe = ae[we + Qe + ee];
-           if (!(ie < Ne || Pe < ie)) {
-             for (var me = Qe + 1; me < ee; ++me) {
-               Ne = ae[we + me], Pe = ae[we + me + ee];
-               var pe = Ye[Ke + me],
-                 ce = Ye[Ke + me + ee];
-               if (Pe < pe || ce < Ne) continue ee
-             }
- ... (5 more removed lines; see GitHub link above)
+     function Tp(tt) {
+       return tt.flatMap((tt => {
+         let {
+           items: pt
+         } = tt;
+         return pt.flatMap((tt => {
+           let {
+             rule: pt,
+             children: ht
+           } = tt;
+           return [pt, ...ht]
+         }))
+       }))
```

#### 31. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L484-L489` → after: `L1194-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1194-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1194-L1230) · [Before (L484-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L484-L489)

```diff
-     function ae(ee, Qe, je, le, Me, ae) {
-       for (var Re = 2 * ee, ne = Re * (je + 1) + Qe, Ye = je + 1; Ye < le; ++Ye, ne += Re)
-         for (var re = Me[ne], oe = Ye, Ke = Re * (Ye - 1); oe > je && Me[Ke + Qe] > re; --oe, Ke -= Re) {
-           for (var ie = Ke, Ae = Ke + Re, we = 0; we < Re; ++we, ++ie, ++Ae) {
-             var fe = Me[ie];
-             Me[ie] = Me[Ae], Me[Ae] = fe
+     function Op(tt) {
+       let {
+         manage: pt,
+         rowsShown: ht
+       } = tt;
+       const {
+         t: At
+       } = (0, Ot.A)(), bt = (0, ot.i)("hiddenPlayerNames"), {
+         rules: Ut
+       } = pt.state, Gt = kt(), et = tt => {
+         const pt = Gt.get(tt.key);
+         return void 0 === pt ? tt.value : pt
+       }, mt = mp(Ut, et), [Tt] = (0, Lt.useState)((() => Tp(mt).map((tt => tt.key)))), rt = ht === 1 / 0 ? null : new Set(Tt.slice(0, ht)), ft = tt => null === rt || rt.has(tt.key), {
+         hold: it
+       } = Gt, qt = (0, Lt.useCallback)(((tt, ht) => {
+         (0, Rt.reportAnalyticsClick)({
+ ... (21 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L491-L519` → after: `L1232-L1291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1232-L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1232-L1291) · [Before (L491-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L491-L519)

```diff
-           var Ne = ae[oe];
-           ae[oe] = ae[oe - 1], ae[oe - 1] = Ne
-         }
-     }
-   },
-   42203: ee => {
-     ee.exports = function(ee, je) {
-       var le = "abcdef".split("").concat(je),
-         Me = [];
-       ee.indexOf("lo") >= 0 && Me.push("lo=e[k+n]");
-       ee.indexOf("hi") >= 0 && Me.push("hi=e[k+o]");
-       return le.push(Qe.replace("_", Me.join()).replace("$", ee)), Function.apply(void 0, le)
-     };
-     var Qe = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
-   },
-   42183: ee => {
- ... (13 more removed lines; see GitHub link above)
+         }, `rule:${tt.key}`, void 0 === Lt ? At("lobbyManage:setJustNow") : void 0)
+       }), [pt, At]), Qt = tt => {
+         const ht = `rule:${tt.key}`;
+         return (0, dt.jsx)(Gp, {
+           rule: tt,
+           value: et(tt),
+           status: pt.statusOf(ht),
+           pending: pt.isPending(ht),
+           hiddenNames: bt,
+           Wy: qt,
+           onAction: It
+         }, tt.key)
+       };
+       return (0, dt.jsx)("div", {
+         className: "LobbyManagePage LobbyManageRules",
+         children: mt.map((tt => {
+ ... (44 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L521-L552` → after: `L1293-L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1293-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1293-L1320) · [Before (L521-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L521-L552)

```diff
-         je[Ye] = ae, je[Ye + 1] = Re
-       }
-     }
- 
-     function le(ee, Qe, je) {
-       Qe *= 2;
-       var le = je[ee *= 2],
-         Me = je[ee + 1];
-       je[ee] = je[Qe], je[ee + 1] = je[Qe + 1], je[Qe] = le, je[Qe + 1] = Me
-     }
- 
-     function Me(ee, Qe, je) {
-       Qe *= 2, je[ee *= 2] = je[Qe], je[ee + 1] = je[Qe + 1]
-     }
- 
-     function ae(ee, Qe, je, le) {
- ... (16 more removed lines; see GitHub link above)
+       },
+       fp = 5,
+       Kp = (0, Lt.memo)((function(tt) {
+         let {
+           page: pt,
+           manage: ht,
+           leaderboard: Rt,
+           focusRequest: At,
+           onFocused: bt,
+           ruleRowsShown: Ut
+         } = tt;
+         return "leaderboard" === pt ? (0, dt.jsx)(Lt.Suspense, {
+           fallback: (0, dt.jsx)("div", {
+             className: "LobbyManageLoading",
+             children: (0, dt.jsx)(ft.b, {})
+           }),
+ ... (12 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L554-L556` → after: `L1322-L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1322-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1322-L1336) · [Before (L554-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L554-L556)

```diff
-     function Ye(ee, Qe, je, le) {
-       var Me = le[ee *= 2];
-       return Me < Qe || Me === Qe && le[ee + 1] < je
+     function ip(tt) {
+       let {
+         page: pt
+       } = tt;
+       const {
+         t: ht
+       } = (0, Ot.A)(), Lt = rp[pt];
+       return (0, dt.jsxs)(dt.Fragment, {
+         children: [(0, dt.jsx)(rt.e, {
+           name: Lt.icon
+         }), " ", (0, dt.jsx)("span", {
+           className: "LobbyManagePageTitle",
+           children: ht(Lt.title)
+         })]
+       })
```

#### 35. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L559-L588` → after: `L1339-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1339-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1339-L1357) · [Before (L559-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L559-L588)

```diff
-     function re(ee, oe, Ke) {
-       var ie = (oe - ee + 1) / 6 | 0,
-         Ae = ee + ie,
-         we = oe - ie,
-         fe = ee + oe >> 1,
-         Ne = fe - ie,
-         Pe = fe + ie,
-         me = Ae,
-         pe = Ne,
-         ce = fe,
-         ve = Pe,
-         Se = we,
-         he = ee + 1,
-         Ge = oe - 1,
-         Fe = 0;
-       ne(me, pe, Ke) && (Fe = me, me = pe, pe = Fe), ne(ve, Se, Ke) && (Fe = ve, ve = Se, Se = Fe), ne(me, ce, Ke) && (Fe = me, me = ce, ce = Fe), ne(pe, ce, Ke) && (Fe = pe, pe = ce, ce = Fe), ne(me, ve, Ke) && (Fe = me, me = ve, ve = Fe), ne(ce, ve, Ke) && (Fe = ce, ce = ve, ve … [truncated]
- ... (14 more removed lines; see GitHub link above)
+     function qp(tt) {
+       var pt;
+       const {
+         t: ht
+       } = (0, Ot.A)(), {
+         pages: At,
+         landing: bt
+       } = tt, Gt = (0, Lt.useRef)(null), et = (0, Lt.useRef)(null), kt = (0, Lt.useRef)(null), mt = (0, Lt.useRef)(new Map), [rt, ft] = (0, Lt.useState)(null), ot = (0, Lt.useRef)(rt), It = (0, Lt.useRef)(0), [Qt, Yt] = (0, Lt.useState)(At[0]), Bt = null !== rt && void 0 !== rt ? … [truncated]
+         const pt = Tp(mp(tt.manage.state.rules, (tt => tt.value)));
+         return Math.max(1, Math.ceil(pt.length / fp))
+       })), jt = Mt.flatMap((tt => "rules" === tt ? Array(Ct).fill(tt) : [tt])), lt = function(tt, pt) {
+         const [ht, Rt] = (0, Lt.useState)(tt), At = ht >= pt;
+         return At && ht !== 1 / 0 && Rt(1 / 0), (0, Lt.useLayoutEffect)((() => {
+           if (At) return;
+           let tt = !0;
+           return (0, qt.g)().then((() => {
+ ... (3 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L590` → after: `L1359-L1420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1359-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1359-L1420) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L590)

```diff
-           if (--Ge < se) break
+         }), [ht, At]), At ? 1 / 0 : ht
+       }(1, jt.length), Xt = jt.slice(0, lt), st = new Set(Xt), Wt = lt < jt.length, ut = Wt ? Xt.filter((tt => "rules" === tt)).length * fp : 1 / 0, Pt = (0, Lt.useRef)(tt.focusRequest);
+       Pt.current = tt.focusRequest;
+       const gt = tt => {
+           ot.current = tt, ft(tt)
+         },
+         Ft = () => {
+           var tt, pt;
+           Gt.current.style.scrollPaddingTop = `${null!==(tt=null===(pt=kt.current)||void 0===pt?void 0:pt.offsetHeight)&&void 0!==tt?tt:0}px`
+         },
+         nt = tt => {
+           const pt = Gt.current,
+             ht = mt.current.get(tt);
+           if (void 0 === ht) return;
+           const Lt = document.activeElement,
+             Rt = Pt.current,
+ ... (46 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L592` → after: `L1422-L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1422-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1422-L1492) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L592)

```diff
-       Re(ee, he - 1, ge, te, Ke), Re(oe, Ge + 1, Be, ze, Ke), he - 2 - ee <= Qe ? je(ee, he - 2, Ke) : re(ee, he - 2, Ke), oe - (Ge + 2) <= Qe ? je(Ge + 2, oe, Ke) : re(Ge + 2, oe, Ke), Ge - he <= Qe ? je(he, Ge, Ke) : re(he, Ge, Ke)
+       }), []), (0, Lt.useLayoutEffect)((() => {
+         const tt = kt.current,
+           pt = null === tt || void 0 === tt ? void 0 : tt.querySelector(".SegmentedToggleOptionSelected");
+         pt && (tt.scrollLeft = Math.min(pt.offsetLeft, Math.max(tt.scrollLeft, pt.offsetLeft + pt.offsetWidth - tt.clientWidth)))
+       }), [Bt]);
+       return (0, dt.jsxs)("div", {
+         ref: Gt,
+         className: "MenuBody LobbyManageBody",
+         onScroll: () => {
+           null === ot.current ? Zt() : Math.abs(Gt.current.scrollTop - It.current) > 1 && yt()
+         },
+         onClick: tt => {
+           var pt;
+           null !== (pt = kt.current) && void 0 !== pt && pt.contains(tt.target) || yt()
+         },
+         onFocus: tt => {
+ ... (55 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L786-L789` → after: `L1495-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1495-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1495-L1499) · [Before (L786-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L786-L789)

```diff
-     function fe(ee, Qe, je, le) {
-       var Me = Qe[le],
-         ae = ee[je - 1];
-       ee[Me] = ae, Qe[ae] = Me
+     function op(tt) {
+       return void 0 === (null === tt || void 0 === tt ? void 0 : tt.page) ? null : {
+         page: tt.page,
+         seq: tt.seq
+       }
```

#### 39. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L792-L819` → after: `L1502-L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1502-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1502-L1556) · [Before (L792-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L792-L819)

```diff
-     function Ne(ee, Qe, je, le) {
-       ee[je] = le, Qe[le] = je
-     }
-   },
-   42167: ee => {
-     function Qe(ee, je, le) {
-       var Me = 0 | ee[le];
-       if (Me <= 0) return [];
-       var ae, Re = new Array(Me);
-       if (le === ee.length - 1)
-         for (ae = 0; ae < Me; ++ae) Re[ae] = je;
-       else
-         for (ae = 0; ae < Me; ++ae) Re[ae] = Qe(ee, je, le + 1);
-       return Re
-     }
-     ee.exports = function(ee, je) {
- ... (12 more removed lines; see GitHub link above)
+     function Ip(tt) {
+       let {
+         leaderboard: pt
+       } = tt;
+       const ht = function() {
+           const tt = (0, Gt.j)("lobbyManage"),
+             [pt, ht] = (0, Lt.useReducer)((tt => tt + 1), 0),
+             [Rt] = (0, Lt.useState)((() => new et.e(ht)));
+           return (0, Lt.useEffect)((() => {
+             const tt = Rt.nextDeadline();
+             if (null === tt) return;
+             const pt = setTimeout((() => {
+               Rt.expire(Date.now()), ht()
+             }), Math.max(0, tt - Date.now()));
+             return () => {
+               clearTimeout(pt)
+ ... (39 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L822-L852` → after: `L1559-L1568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1559-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1559-L1568) · [Before (L822-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L822-L852)

```diff
-   42106: (ee, Qe, je) => {
-     ee.exports = function() {
-       var ee = this;
-       this.components = {}, this.comps = this.components;
-       var Qe = this.components,
-         je = 1,
-         Me = {},
-         ae = [],
-         Re = [],
-         ne = {
-           timeout: !1,
-           removals: [],
-           multiComps: []
-         };
- 
-       function Ye(ee, je) {
- ... (15 more removed lines; see GitHub link above)
+   40610: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => kt,
+       h: () => Gt
+     });
+     var Lt = ht(1797),
+       Rt = ht(2419),
+       At = ht(2391);
+     const bt = 1e4;
+     let Ut = 0;
```

#### 41. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L854-L971` → after: `L1570-L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1570-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1570-L1635) · [Before (L854-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L854-L971)

```diff
-       function Ke() {
-         ne.multiComps.length && function(ee) {
-           for (var Qe = 0; Qe < ee.length; Qe++) {
-             var {
-               entID: je,
-               data: le
-             } = ee[Qe], Me = le.hash[je];
-             if (Me) {
-               for (var ae = 0; ae < Me.length; ae++) Me[ae] || (Me.splice(ae, 1), ae--);
-               0 === Me.length && (le.remove(je), ne.removals.push(le))
-             }
-           }
-           ee.length = 0
-         }(ne.multiComps), ne.removals.length && function(ee) {
-           for (var Qe = 0; Qe < ee.length; Qe++) {
-             ee[Qe].flush()
- ... (102 more removed lines; see GitHub link above)
+     function Gt(tt) {
+       const pt = ++Ut;
+       return new Promise((ht => {
+         const Ut = pt => {
+             Gt(), clearTimeout(et), !1 === (null === pt || void 0 === pt ? void 0 : pt.ok) && (0, Lt.reportAnalyticsClick)({
+               id: "lobby_manage.refused",
+               value: tt.type
+             }), ht(pt)
+           },
+           Gt = Rt.d.subscribe("lobbyManage", (tt => {
+             const ht = function(tt, pt) {
+               var ht;
+               return null !== (ht = null === tt || void 0 === tt ? void 0 : tt.results.find((tt => tt.requestId === pt))) && void 0 !== ht ? ht : null
+             }(tt, pt);
+             null !== ht && Ut(ht)
+           })),
+ ... (50 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1014-L1024` → after: `L1639-L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1639-L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1639-L1643) · [Before (L1014-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1014-L1024)

```diff
-       remove(ee) {
-         var Qe = this._map[ee];
-         this.hash[ee] = null, this.list[Qe] = null, this._pendingRemovals.push(ee)
-       }
-       dispose() {
-         this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
-       }
-       flush() {
-         for (var ee = 0; ee < this._pendingRemovals.length; ee++) {
-           var je = this._pendingRemovals[ee];
-           null === this.hash[je] && Qe(this, je)
+       statusOf(tt, pt) {
+         const ht = this.statuses.get(tt);
+         return !ht || ht.until <= pt ? null : {
+           ok: ht.ok,
+           text: ht.text
```

#### 43. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1026` → after: `L1645-L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1645-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1645-L1647) · [Before (L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1026)

```diff
-         this._pendingRemovals.length = 0
+       }
+       isPending(tt) {
+         return this.pending.has(tt)
```

#### 44. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1030-L1069` → after: `L1651-L1661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1651-L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1651-L1661) · [Before (L1030-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1030-L1069)

```diff
-   41912: (ee, Qe, je) => {
-     ee = je.nmd(ee);
-     var le = "__lodash_hash_undefined__",
-       Me = 9007199254740991,
-       ae = "[object Arguments]",
-       Re = "[object Boolean]",
-       ne = "[object Date]",
-       Ye = "[object Function]",
-       re = "[object GeneratorFunction]",
-       oe = "[object Map]",
-       Ke = "[object Number]",
-       ie = "[object Object]",
-       Ae = "[object Promise]",
-       we = "[object RegExp]",
-       fe = "[object Set]",
-       Ne = "[object String]",
- ... (24 more removed lines; see GitHub link above)
+   40616: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Ut,
+       h: () => mt,
+       l: () => kt,
+       p: () => et,
+       r: () => bt,
+       u: () => Lt,
+       x: () => At
+     });
+     const Lt = 2;
```

#### 45. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1071-L1072` → after: `L1663-L1667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1663-L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1663-L1667) · [Before (L1071-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1071-L1072)

```diff
-     function se(ee, Qe) {
-       return ee.set(Qe[0], Qe[1]), ee
+     function Rt(tt, pt, ht) {
+       const Lt = tt.filter((tt => tt.name !== pt)),
+         Rt = Lt.filter((tt => "none" === tt.role)).sort(((tt, pt) => pt.at - tt.at)),
+         At = Lt.filter((tt => "none" !== tt.role)).sort(((tt, pt) => ht.indexOf(tt.role) - ht.indexOf(pt.role) || pt.at - tt.at));
+       return [...tt.some((tt => tt.name === pt)) && null !== pt ? [pt] : [], ...[...Rt, ...At].map((tt => tt.name))]
```

#### 46. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1076` → after: `L1671-L1677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1671-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1671-L1677) · [Before (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1076)

```diff
-       return ee.add(Qe), ee
+       const ht = tt.banned.map((tt => tt.name)),
+         Lt = new Set(ht);
+       return {
+         here: Rt(tt.here, pt, tt.roles.map((tt => tt.role))),
+         away: tt.away.filter((tt => !Lt.has(tt.name))).map((tt => tt.name)),
+         banned: ht
+       }
```

#### 47. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1079-L1083` → after: `L1680-L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1680-L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1680-L1692) · [Before (L1079-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1079-L1083)

```diff
-     function de(ee, Qe, je, le) {
-       var Me = -1,
-         ae = ee ? ee.length : 0;
-       for (le && ae && (je = ee[++Me]); ++Me < ae;) je = Qe(je, ee[Me], Me, ee);
-       return je
+     function bt(tt, pt, ht) {
+       const Lt = new Set([...tt.here, ...tt.away, ...tt.banned]),
+         Rt = At(pt, ht),
+         bt = pt => {
+           const ht = Rt[pt].filter((tt => !Lt.has(tt)));
+           for (const tt of ht) Lt.add(tt);
+           return [...tt[pt], ...ht]
+         };
+       return {
+         here: bt("here"),
+         away: bt("away"),
+         banned: bt("banned")
+       }
```

#### 48. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1086-L1092` → after: `L1695-L1721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1695-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1695-L1721) · [Before (L1086-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1086-L1092)

```diff
-     function ke(ee) {
-       var Qe = !1;
-       if (null != ee && "function" != typeof ee.toString) try {
-         Qe = !!(ee + "")
-       } catch (je) {}
-       return Qe
-     }
+     function Ut(tt, pt) {
+       const ht = tt.here.find((tt => tt.name === pt));
+       if (ht) return {
+         section: "here",
+         player: ht
+       };
+       const Lt = tt.banned.find((tt => tt.name === pt));
+       if (Lt) return {
+         section: "banned",
+         bannedAt: Lt.at
+       };
+       const Rt = tt.away.find((tt => tt.name === pt));
+       return Rt ? {
+         section: "away",
+         player: Rt
+       } : {
+ ... (11 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1095-L1099` → after: `L1724-L1725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1724-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1724-L1725) · [Before (L1095-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1095-L1099)

```diff
-       var Qe = -1,
-         je = Array(ee.size);
-       return ee.forEach((function(ee, le) {
-         je[++Qe] = [le, ee]
-       })), je
+       const pt = tt.can.roles.filter((pt => "none" !== pt || "none" !== tt.role));
+       return pt.some((pt => pt !== tt.role)) ? pt : []
```

#### 50. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1103-L1104` → after: `L1729-L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1729-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1729-L1743) · [Before (L1103-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1103-L1104)

```diff
-       return function(je) {
-         return ee(Qe(je))
+       if ("banned" === tt.section) return {
+         ...Gt,
+         unban: !0
+       };
+       if ("gone" === tt.section) return Gt;
+       const {
+         player: ht
+       } = tt, Lt = "here" === tt.section, Rt = et(ht), At = Lt && pt && null !== ht.gamemode && ht.can.gamemode;
+       return {
+         gamemode: At,
+         roles: Rt,
+         fixedRole: 0 !== Rt.length || "none" === ht.role && !At ? null : ht.role,
+         kick: Lt && ht.can.kick,
+         ban: ht.can.ban,
+         unban: !1
```

#### 51. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1108-L1113` → after: `L1747-L1748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1747-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1747-L1748) · [Before (L1108-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1108-L1113)

```diff
-     function xe(ee) {
-       var Qe = -1,
-         je = Array(ee.size);
-       return ee.forEach((function(ee) {
-         je[++Qe] = ee
-       })), je
+     function mt(tt, pt) {
+       return tt.here.filter((tt => tt.name !== pt && "none" === tt.role && tt.can.kick)).length
```

#### 52. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1115-L1149` → after: `L1750-L1762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1750-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1750-L1762) · [Before (L1115-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1115-L1149)

```diff
-     var Ee = Array.prototype,
-       Ve = Function.prototype,
-       ue = Object.prototype,
-       Ze = Ce["__core-js_shared__"],
-       De = function() {
-         var ee = /[^.]+$/.exec(Ze && Ze.keys && Ze.keys.IE_PROTO || "");
-         return ee ? "Symbol(src)_1." + ee : ""
-       }(),
-       eQ = Ve.toString,
-       QQ = ue.hasOwnProperty,
-       jQ = ue.toString,
-       lQ = RegExp("^" + eQ.call(QQ).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
-       MQ = He ? Ce.AK : void 0,
-       aQ = Ce.Symbol,
-       RQ = Ce.Uint8Array,
-       nQ = Xe(Object.getPrototypeOf, Object),
- ... (19 more removed lines; see GitHub link above)
+   },
+   40896: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => mt
+     });
+     var Lt = ht(64),
+       Rt = ht(1330),
+       At = ht.n(Rt),
+       bt = ht(2084),
+       Ut = ht(1762),
+       Gt = ht(1771),
+       et = ht(1679),
+       kt = ht(1504);
```

#### 53. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1152-L1157` → after: `L1765-L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1765-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1765-L1822) · [Before (L1152-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1152-L1157)

```diff
-       var Qe = -1,
-         je = ee ? ee.length : 0;
-       for (this.clear(); ++Qe < je;) {
-         var le = ee[Qe];
-         this.set(le[0], le[1])
-       }
+       let {
+         label: pt,
+         icon: ht,
+         placeholder: Rt,
+         onSubmit: mt
+       } = tt;
+       const Tt = (0, Lt.useRef)(null),
+         [Ot, rt] = (0, Lt.useState)(""),
+         [ft, Kt] = (0, Lt.useState)("Enter"),
+         [it, qt] = (0, Lt.useState)(null);
+       (0, Lt.useEffect)((() => {
+         if ("Success" !== ft && "Error" !== ft) return;
+         const tt = setTimeout((() => {
+           "Success" === ft && Tt.current && (Tt.current.value = "", rt("")), Kt("Enter")
+         }), "Success" === ft ? 1e3 : 4e3);
+         return () => {
+ ... (42 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1161-L1166` → after: `L1844-L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1844-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1844-L1894) · [Before (L1161-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1161-L1166)

```diff
-       var Qe = -1,
-         je = ee ? ee.length : 0;
-       for (this.clear(); ++Qe < je;) {
-         var le = ee[Qe];
-         this.set(le[0], le[1])
-       }
+       let {
+         visibility: pt,
+         onPick: ht
+       } = tt;
+       const {
+         t: Rt
+       } = (0, bt.A)(), mt = (0, Lt.useRef)([]);
+       return (0, Gt.jsx)("div", {
+         className: "WorldSocialTiles",
+         role: "group",
+         "aria-label": Rt("worldSocial:whoCanJoin"),
+         children: kt.map(((tt, Lt) => {
+           const bt = tt === pt;
+           return (0, Gt.jsxs)("button", {
+             ref: tt => {
+               mt.current[Lt] = tt
+ ... (35 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1170-L1175` → after: `L1907-L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1907-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1907-L1943) · [Before (L1170-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1170-L1175)

```diff
-       var Qe = -1,
-         je = ee ? ee.length : 0;
-       for (this.clear(); ++Qe < je;) {
-         var le = ee[Qe];
-         this.set(le[0], le[1])
-       }
+       let {
+         Pm: pt,
+         children: ht,
+         ...Ut
+       } = tt;
+       const {
+         t: Gt
+       } = (0, Lt.A)();
+       return (0, bt.jsx)("div", {
+         className: "WhitelistTickRow",
+         onClick: () => {
+           pt.onChange(!pt.on)
+         },
+         children: (0, bt.jsx)(Rt.g, {
+           ...Ut,
+           opensProfileCard: !1,
+ ... (21 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1179-L1201` → after: `L1964-L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1964-L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L1964-L2028) · [Before (L1179-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1179-L1201)

```diff
-       this.__data__ = new BQ(ee)
-     }
- 
-     function TQ(ee, Qe) {
-       var je = xQ(ee) || function(ee) {
-           return function(ee) {
-             return function(ee) {
-               return !!ee && "object" == typeof ee
-             }(ee) && EQ(ee)
-           }(ee) && QQ.call(ee, "callee") && (!rQ.call(ee, "callee") || jQ.call(ee) == ae)
-         }(ee) ? function(ee, Qe) {
-           for (var je = -1, le = Array(ee); ++je < ee;) le[je] = Qe(je);
-           return le
-         }(ee.length, String) : [],
-         le = je.length,
-         Me = !!le;
- ... (7 more removed lines; see GitHub link above)
+       let {
+         worldCode: pt,
+         message: ht,
+         discordInvite: ft
+       } = tt;
+       const {
+         t: Kt
+       } = (0, Rt.A)(), {
+         isTouchScreen: it
+       } = (0, Ut.l)(["isTouchScreen"]), qt = bt.featureFlags.canUseInviteLinks, ot = (0, mt.h)(qt && null === ht), [It, Qt] = (0, et.h)(), Yt = (0, Lt.useRef)(null);
+       if (null !== ht) return (0, rt.jsxs)("div", {
+         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
+         children: [(0, rt.jsx)(Ot.e, {
+           name: "lock"
+         }), (0, rt.jsx)("span", {
+           children: ht
+ ... (49 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1212-L1296` → after: `L2048-L2055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2048-L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L2048-L2055) · [Before (L1212-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1212-L1296)

```diff
-       if (le && (Te = Ae ? le(ee, Me, Ae, me) : le(ee)), void 0 !== Te) return Te;
-       if (!ZQ(ee)) return ee;
-       var Ue = xQ(ee);
-       if (Ue) {
-         if (Te = function(ee) {
-             var Qe = ee.length,
-               je = ee.constructor(Qe);
-             Qe && "string" == typeof ee[0] && QQ.call(ee, "index") && (je.index = ee.index, je.input = ee.input);
-             return je
-           }(ee), !Qe) return function(ee, Qe) {
-           var je = -1,
-             le = ee.length;
-           Qe || (Qe = Array(le));
-           for (; ++je < le;) Qe[je] = ee[je];
-           return Qe
-         }(ee, Te)
- ... (69 more removed lines; see GitHub link above)
+       return {
+         isError: !1,
+         name: tt,
+         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
+         cosmetics: null !== pt && void 0 !== pt ? pt : {},
+         nameColour: null !== (ht = null === pt || void 0 === pt ? void 0 : pt.nameColour) && void 0 !== ht ? ht : Lt.e,
+         location: {
+           status: "offline"
```

#### 58. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1319-L1320` → after: `L2061-L2103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2061-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L2061-L2103) · [Before (L1319-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1319-L1320)

```diff
-       return !(!ZQ(ee) || (Qe = ee, De && De in Qe)) && (uQ(ee) || ke(ee) ? lQ : Te).test(OQ(ee));
-       var Qe
+       let {
+         player: pt,
+         isFriend: ht = !1,
+         status: Lt,
+         showLocation: Gt = void 0 === Lt,
+         Pm: mt,
+         onSendFriendRequest: Tt,
+         actions: Ot,
+         zIndex: rt
+       } = tt;
+       const {
+         t: ft
+       } = (0, Rt.A)();
+       let Kt = Lt;
+       null !== mt && void 0 !== mt && mt.on && (Kt = (0, kt.jsxs)(kt.Fragment, {
+         children: [null !== Lt && void 0 !== Lt ? Lt : (0, kt.jsx)(Ut.b, {
+ ... (27 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1324-L1343` → after: `L2107-L2132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2107-L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L2107-L2132) · [Before (L1324-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1324-L1343)

```diff
-       var Qe = new ee.constructor(ee.byteLength);
-       return new RQ(Qe).set(new RQ(ee)), Qe
-     }
- 
-     function yQ(ee, Qe, je, le) {
-       je || (je = {});
-       for (var Me = -1, ae = Qe.length; ++Me < ae;) {
-         var Re = Qe[Me],
-           ne = le ? le(je[Re], ee[Re], Re, je, ee) : void 0;
-         UQ(je, Re, void 0 === ne ? ee[Re] : ne)
-       }
-       return je
-     }
- 
-     function IQ(ee, Qe) {
-       var je = ee.__data__;
- ... (4 more removed lines; see GitHub link above)
+       let {
+         row: pt,
+         Pm: ht,
+         canInvite: Lt,
+         invited: At,
+         onInvite: bt,
+         zIndex: Ut
+       } = tt;
+       const {
+         t: et
+       } = (0, Rt.A)(), mt = "online" === pt.place ? Gt.e : Gt.h;
+       return (0, kt.jsx)(Tt, {
+         player: pt.friend,
+         isFriend: !0,
+         status: "here" === pt.place ? et("worldSocial:inThisWorld") : void 0,
+         showLocation: !0,
+ ... (10 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1346-L1419` → after: `L2145-L2149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2145-L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L2145-L2149) · [Before (L1346-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1346-L1419)

```diff
-     function HQ(ee, Qe) {
-       var je = function(ee, Qe) {
-         return null == ee ? void 0 : ee[Qe]
-       }(ee, Qe);
-       return WQ(je) ? je : void 0
-     }
-     tQ.prototype.clear = function() {
-       this.__data__ = pQ ? pQ(null) : {}
-     }, tQ.prototype.delete = function(ee) {
-       return this.has(ee) && delete this.__data__[ee]
-     }, tQ.prototype.get = function(ee) {
-       var Qe = this.__data__;
-       if (pQ) {
-         var je = Qe[ee];
-         return je === le ? void 0 : je
-       }
- ... (58 more removed lines; see GitHub link above)
+     function bt(tt) {
+       const pt = {
+         lobbyName: tt,
+         answer: null,
+         response: Rt.c.getSocialSettings(tt)
```

#### 61. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1421-L1423` → after: `L2151-L2153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2151-L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L2151-L2153) · [Before (L1421-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1421-L1423)

```diff
- 
-     function dQ(ee, Qe) {
-       return !!(Qe = null == Qe ? Me : Qe) && ("number" == typeof ee || Ue.test(ee)) && ee > -1 && ee % 1 == 0 && ee < Qe
+       return pt.response.then((tt => {
+         pt.answer = tt
+       })), pt
```

#### 62. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1427-L1428` → after: `L2158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L2158) · [Before (L1427-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1427-L1428)

```diff
-       var Qe = ee && ee.constructor;
-       return ee === ("function" == typeof Qe && Qe.prototype || ue)
+       Ut.set(tt.lobbyName, tt)
```

#### 63. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1432-L1438` → after: `L2162-L2221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2162-L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L2162-L2221) · [Before (L1432-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1432-L1438)

```diff
-       if (null != ee) {
-         try {
-           return eQ.call(ee)
-         } catch (Qe) {}
-         try {
-           return ee + ""
-         } catch (Qe) {}
+       const [pt] = (0, Lt.useState)((() => function(tt) {
+         var pt;
+         const ht = null !== (pt = Ut.get(tt)) && void 0 !== pt ? pt : null;
+         return null !== ht && void 0 !== ht && ht.answer && "error" in ht.answer ? null : ht
+       }(tt))), [ht, bt] = (0, Lt.useState)((() => null !== pt && void 0 !== pt && pt.answer && "settings" in pt.answer ? pt.answer.settings : null)), [Gt, et] = (0, Lt.useState)(!0), [kt, mt] = (0, Lt.useState)(null !== ht), Tt = (0, Lt.useRef)(ht);
+       Tt.current = ht;
+       const Ot = (0, Lt.useRef)(0),
+         rt = (0, Lt.useRef)(0),
+         ft = (0, Lt.useRef)(!1),
+         Kt = (0, Lt.useRef)(!0),
+         it = (0, Lt.useCallback)((async pt => {
+           const ht = ++Ot.current,
+             Lt = await (null !== pt && void 0 !== pt ? pt : Rt.c.getSocialSettings(tt));
+           Kt.current && ht === Ot.current && (mt(!0), et(!1), "error" in Lt || bt(Lt.settings))
+         }), [tt]),
+         qt = (0, Lt.useCallback)((() => {
+ ... (44 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1442` → after: `L2224-L2225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2224-L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L2224-L2225) · [Before (L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1442)

```diff
- 
+   },
+   40870: (tt, pt, ht) => {
```

#### 65. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1444-L1463` → after: `L2227-L2231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2227-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L2227-L2231) · [Before (L1444-L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1444-L1463)

```diff
-       return ee === Qe || ee !== ee && Qe !== Qe
-     }(wQ && bQ(new wQ(new ArrayBuffer(1))) != ce || fQ && bQ(new fQ) != oe || NQ && bQ(NQ.resolve()) != Ae || PQ && bQ(new PQ) != fe || mQ && bQ(new mQ) != me) && (bQ = function(ee) {
-       var Qe = jQ.call(ee),
-         je = Qe == ie ? ee.constructor : void 0,
-         le = je ? OQ(je) : void 0;
-       if (le) switch (le) {
-         case cQ:
-           return ce;
-         case vQ:
-           return oe;
-         case SQ:
-           return Ae;
-         case hQ:
-           return fe;
-         case GQ:
-           return me
- ... (4 more removed lines; see GitHub link above)
+       const ht = pt.toLowerCase();
+       for (const Lt of tt)
+         if (Lt.toLowerCase() === ht) return !0;
+       return !1
+     }
```

#### 66. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1465-L1468` → after: `L2233-L2247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2233-L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L2233-L2247) · [Before (L1465-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1465-L1468)

```diff
-     function EQ(ee) {
-       return null != ee && function(ee) {
-         return "number" == typeof ee && ee > -1 && ee % 1 == 0 && ee <= Me
-       }(ee.length) && !uQ(ee)
+     function Rt(tt, pt, ht) {
+       const Rt = [],
+         At = [],
+         bt = [];
+       for (const Ut of tt) !Ut.isError && Ut.name && ("inGame" === Ut.location.status && Ut.location.inLobbyName === pt || Lt(ht, Ut.name) ? At.push({
+         friend: Ut,
+         place: "here"
+       }) : "offline" === Ut.location.status ? bt.push({
+         friend: Ut,
+         place: "offline"
+       }) : Rt.push({
+         friend: Ut,
+         place: "online"
+       }));
+       return [...Rt, ...At, ...bt]
```

#### 67. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1474-L1476` → after: `L2250-L2254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2250-L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L2250-L2254) · [Before (L1474-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1474-L1476)

```diff
-     function uQ(ee) {
-       var Qe = ZQ(ee) ? jQ.call(ee) : "";
-       return Qe == Ye || Qe == re
+     function At(tt, pt, ht) {
+       const Rt = [],
+         At = tt.flatMap((tt => "here" === tt.place ? [tt.friend.name] : []));
+       for (const bt of [...At, ...pt]) Lt(Rt, bt) || Lt(ht, bt) || Rt.push(bt);
+       return Rt
```

#### 68. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1479-L1481` → after: `L2257-L2258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2257-L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L2257-L2258) · [Before (L1479-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1479-L1481)

```diff
-     function ZQ(ee) {
-       var Qe = typeof ee;
-       return !!ee && ("object" == Qe || "function" == Qe)
+     function bt(tt, pt) {
+       return null === tt || void 0 === tt || !tt.canManage || Lt(tt.whitelist, pt) ? "none" : "whitelist" === tt.visibility ? "required" : "quiet"
```

#### 69. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1485-L1493` → after: `L2262-L2266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2262-L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L2262-L2266) · [Before (L1485-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1485-L1493)

```diff
-       return EQ(ee) ? TQ(ee) : function(ee) {
-         if (!kQ(ee)) return AQ(ee);
-         var Qe = [];
-         for (var je in Object(ee)) QQ.call(ee, je) && "constructor" != je && Qe.push(je);
-         return Qe
-       }(ee)
-     }
-     ee.exports = function(ee) {
-       return JQ(ee, !0, !0)
+       if (null === tt) return !0;
+       const {
+         visibility: pt
+       } = tt;
+       return "public" === pt || "unlisted" === pt || "whitelist" === pt && tt.canManage
```

#### 70. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1495-L1496` → after: `L2268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L2268) · [Before (L1495-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1495-L1496)

```diff
-   },
-   42330: ee => {
+ 
```

#### 71. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1498-L1503` → after: `L2270-L2274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2270-L2274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L2270-L2274) · [Before (L1498-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1498-L1503)

```diff
-       for (var le = ee.length, Me = -1 / 0, ae = 1 / 0, Re = 0; Re < le; Re++) {
-         var ne = (je[0][Re] - ee[Re]) / Qe[Re],
-           Ye = (je[1][Re] - ee[Re]) / Qe[Re];
-         if (ne > Ye) {
-           var re = ne;
-           ne = Ye, Ye = re
+       if (ht) {
+         const ht = pt.filter((pt => !Lt(tt.whitelist, pt)));
+         return {
+           ...tt,
+           whitelist: [...tt.whitelist, ...ht]
```

#### 72. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1508-L1515` → after: `L2277-L2279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2277-L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L2277-L2279) · [Before (L1508-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1508-L1515)

```diff
-       return Me > ae ? 1 / 0 : Me
-     }
-     ee.exports = function(ee, je, le, Me) {
-       var ae = Qe(je, le, Me);
-       if (ae === 1 / 0) ee = null;
-       else {
-         ee = ee || [];
-         for (var Re = 0; Re < je.length; Re++) ee[Re] = je[Re] + le[Re] * ae
+       return {
+         ...tt,
+         whitelist: tt.whitelist.filter((tt => !Lt(pt, tt)))
```

#### 73. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1530-L1549` → after: `L2282-L2285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2282-L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L2282-L2285) · [Before (L1530-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1530-L1549)

```diff
-     Qe.size = Me, Qe.encode = function(ee, Qe) {
-       Qe || (Qe = new Uint8Array(Me(ee)));
-       for (var je, le, ae = 0, Re = Qe.length, ne = 0; ne < ee.length;) {
-         for (je = ee[ne], le = 0; ne < ee.length && ee[ne] === je;) ++ne, ++le;
-         for (; ae < Re && le >= 128;) Qe[ae++] = 128 + (127 & le), le >>>= 7;
-         if (ae >= Re) throw new Error("RLE buffer overflow");
-         for (Qe[ae++] = le, je >>>= 0; ae < Re && je >= 128;) Qe[ae++] = 128 + (127 & je), je >>>= 7;
-         if (ae >= Re) throw new Error("RLE buffer overflow");
-         Qe[ae++] = je
-       }
-       return Qe
-     }, Qe.decode = function(ee, Qe) {
-       for (var je, le, Me, ae, Re = Qe.length, ne = ee.length, Ye = 0, re = 0; re < ne;) {
-         for (je = 0, le = 0; re < ne && ee[re] >= 128;) je += (127 & ee[re++]) << le, le += 7;
-         if (je += ee[re++] << le, re >= ne) throw new Error("RLE buffer underrun");
-         if (Ye + je > Re) throw new Error("Chunk buffer overflow");
- ... (4 more removed lines; see GitHub link above)
+ 
+     function et(tt, pt) {
+       const ht = [];
+       for (let Lt = 0; Lt < tt.length; Lt += pt) ht.push(tt.slice(Lt, Lt + pt));
```

#### 74. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1609-L1613` → after: `L2289-L2296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2289-L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L2289-L2296) · [Before (L1609-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1609-L1613)

```diff
-       Color3: () => le.d,
-       e: () => le.h
-     });
-     var le = je(41046);
-     (0, le.j)()
+       c: () => Ut,
+       e: () => At,
+       f: () => Rt,
+       j: () => Lt,
+       l: () => et,
+       n: () => bt,
+       o: () => Gt
+     })
```

#### 75. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1615` → after: `L2298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L2298) · [Before (L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1615)

```diff
-   41610: (ee, Qe, je) => {
+   41138: (tt, pt, ht) => {
```

#### 76. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1619-L1777` → after: `L2302-L2304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2302-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L2302-L2304) · [Before (L1619-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1619-L1777)

```diff
-     var le = je(41618);
-     class Me {
-       static GetPlanes(ee) {
-         const Qe = [];
-         for (let je = 0; je < 6; je++) Qe.push(new le.c(0, 0, 0, 0));
-         return Me.GetPlanesToRef(ee, Qe), Qe
-       }
-       static GetNearPlaneToRef(ee, Qe) {
-         const je = ee.m;
-         Qe.normal.x = je[3] + je[2], Qe.normal.y = je[7] + je[6], Qe.normal.z = je[11] + je[10], Qe.d = je[15] + je[14], Qe.normalize()
-       }
-       static GetFarPlaneToRef(ee, Qe) {
-         const je = ee.m;
-         Qe.normal.x = je[3] - je[2], Qe.normal.y = je[7] - je[6], Qe.normal.z = je[11] - je[10], Qe.d = je[15] - je[14], Qe.normalize()
-       }
-       static GetLeftPlaneToRef(ee, Qe) {
- ... (143 more removed lines; see GitHub link above)
+     var Lt = ht(64),
+       Rt = ht(3941);
+ 
```

#### 77. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1779-L1782` → after: `L2306-L2318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2306-L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/295.js#L2306-L2318) · [Before (L1779-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/295.js#L1779-L1782)

```diff
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ee => {
-         const Qe = 16 * Math.random() | 0;
-         return ("x" === ee ? Qe : 3 & Qe | 8).toString(16)
-       }))
+       const tt = (0, Rt.j)("lobbyLeaderboardInfo");
+       return (0, Lt.useMemo)((() => function(tt) {
+         if (null === tt) return null;
+         const pt = Object.entries(tt),
+           ht = pt.filter((tt => {
+             let [, pt] = tt;
+             return void 0 !== pt
+           }));
+         if (ht.length === pt.length) return tt;
+         const Lt = Object.fromEntries(ht),
+           Rt = Object.keys(tt).filter((tt => !Object.hasOwn(Lt, tt)));
+         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Rt.join(", ")}`), Lt
+       }(tt)), [tt])
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/296.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/296.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486)

#### 1. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L2)

```diff
- export const ids = [296, 302, 306];
+ export const ids = [296];
```

#### 2. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L4-L7)

```diff
-   44665: (ee, Qe, je) => {
-     je.d(Qe, {
-       b: () => Re,
-       e: () => ne
+   44663: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       default: () => ct
```

#### 3. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L9-L90` → after: `L8-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L8-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L8-L101) · [Before (L9-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L9-L90)

```diff
-     var le = je(42668),
-       Me = je(44441),
-       ae = je(44635),
-       Re = {};
-     class ne {
-       constructor(ee) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = ee, this.checkInputs = () => {}
-       }
-       add(ee) {
-         const Qe = ee.getSimpleName();
-         this.attached[Qe] ? le.d.Warn("camera input of type " + Qe + " already exists on camera") : (this.attached[Qe] = ee, ee.camera = this.camera, ee.checkInputs && (this.checkInputs = this._addCheckInputs(ee.checkInputs.bind(ee))), this.attachedToElement && ee.attachControl(t … [truncated]
-       }
-       remove(ee) {
-         for (const Qe in this.attached) {
-           const je = this.attached[Qe];
-           if (je === ee) return je.detachControl(), je.camera = null, delete this.attached[Qe], void this.rebuildInputCheck()
- ... (66 more removed lines; see GitHub link above)
+     ht(8822);
+     var Lt = ht(64),
+       Rt = ht(44670),
+       At = ht(44918),
+       bt = ht(45033),
+       Ut = ht(45076),
+       Gt = ht(45088),
+       et = ht(41327),
+       kt = ht(41223),
+       mt = ht(45238),
+       Tt = ht(45300),
+       Ot = (ht(45324), ht(417)),
+       rt = ht(864),
+       ft = ht(1418),
+       Kt = ht(22),
+       it = ht(5143),
+ ... (78 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L93-L127` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L104-L107) · [Before (L93-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L93-L127)

```diff
-       }
-     }
-   },
-   44667: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => le.c
-     });
-     var le = je(44675);
-     (0, le.e)()
-   },
-   44675: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => oe,
-       e: () => ie
-     });
-     var le = je(44416),
- ... (19 more removed lines; see GitHub link above)
+           return {
+             positions: Int32Array.from(ht),
+             values: Float64Array.from(Lt),
+             count: Lt.length
```

#### 5. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L129-L130` → after: `L109-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L109-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L109-L115) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L129-L130)

```diff
-           getClassName() {
-             return "HemisphericLight"
+         }(pt, Xp)), [pt, Xp]),
+         gp = Mt * bp.cameraFOV / 100,
+         Fp = Tp.height > 0 ? Tp.width / Tp.height : 1,
+         np = (0, Lt.useMemo)((() => function(tt, pt) {
+           return {
+             min: [tt.min[0] - pt[0], tt.min[1] - pt[1], tt.min[2] - pt[2]],
+             max: [tt.max[0] - pt[0] + 1, tt.max[1] - pt[1] + 1, tt.max[2] - pt[2] + 1]
```

#### 6. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L132-L140` → after: `L117-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L117-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L117-L172) · [Before (L132-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L132-L140)

```diff
-           setDirectionToTarget(ee) {
-             return this.direction = ae.q.Normalize(ee.subtract(ae.q.Zero())), this.direction
-           }
-           getShadowGenerator() {
-             return null
-           }
-           transferToEffect(ee, Qe) {
-             const je = ae.q.Normalize(this.direction);
-             return this._uniformBuffer.updateFloat4("vLightData", je.x, je.y, je.z, 0, Qe), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), Qe), this
+         }(vt, Xp)), [vt, Xp]),
+         vp = Lp(np, Fp, gp),
+         Zp = null !== jp && void 0 !== jp ? jp : vp,
+         yp = (0, Lt.useRef)({
+           fittedView: vp,
+           fieldOfView: gp,
+           mouseSensitivity: bp.mouseSensitivity,
+           canLock: ip
+         });
+       yp.current = {
+         fittedView: vp,
+         fieldOfView: gp,
+         mouseSensitivity: bp.mouseSensitivity,
+         canLock: ip
+       };
+       const Np = (0, Lt.useMemo)((() => {
+ ... (40 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L142-L144` → after: `L174-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L174-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L174-L300) · [Before (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L142-L144)

```diff
-           transferToNodeMaterialEffect(ee, Qe) {
-             const je = ae.q.Normalize(this.direction);
-             return ee.setFloat3(Qe, je.x, je.y, je.z), this
+         }), [Yp, pt, Xp, Zp, Wp, ht, Wt]),
+         {
+           keyHandlers: wp
+         } = (0, Qt.e)({
+           isEnabled: Yp,
+           claimedKeyCodes: st,
+           xT: tt => {
+             lp((pt => function(tt, pt) {
+               const ht = [Math.sin(tt.heading), 0, Math.cos(tt.heading)],
+                 Lt = Up(Up(Gp(ht, pt.forward), Gp(hp(tt.heading), pt.right)), [0, pt.up, 0]);
+               return {
+                 ...tt,
+                 position: Up(tt.position, Lt)
+               }
+             }(null !== pt && void 0 !== pt ? pt : yp.current.fittedView, tt)))
+           },
+ ... (111 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L146-L147` → after: `L302-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L302-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L302-L327) · [Before (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L146-L147)

```diff
-           computeWorldMatrix() {
-             return this._worldMatrix || (this._worldMatrix = ae.b.Identity()), this._worldMatrix
+           St(tt.cells, Float32Array.from(Rt), Float32Array.from(At), At.length / 4), tt.translucent = {
+             IK: Float32Array.from(bt),
+             colours: Float32Array.from(Ut),
+             count: Ut.length / 4
+           }, tt.translucentSortedFrom = null, Jt(tt), tt.needsRender = !0
+         }(tt, Pp, ht, Wt)
+       }), [Pp, ht, Wt]), (0, Lt.useEffect)((() => {
+         const tt = mp.current;
+         null !== tt && function(tt, pt) {
+           tt.chunkGridOrigin = pt, tt.chunkGridCentre = null, Et(tt)
+         }(tt, nt.min)
+       }), [nt]), (0, Lt.useEffect)((() => {
+         const tt = mp.current;
+         null !== tt && function(tt, pt, ht) {
+           const Lt = [],
+             Rt = [];
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L149-L150` → after: `L329-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L329-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L329-L387) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L149-L150)

```diff
-           getTypeID() {
-             return ne.b.LIGHTTYPEID_HEMISPHERICLIGHT
+           St(tt.schematicBlocks, Float32Array.from(Lt), Float32Array.from(Rt), Rt.length / 4), tt.needsRender = !0
+         }(tt, Zt, nt)
+       }), [Zt, nt]), (0, Lt.useEffect)((() => {
+         const tt = mp.current;
+         null !== tt && null !== tt.chunkGrid && (tt.chunkGrid.isVisible = Mp, tt.needsRender = !0)
+       }), [Mp, nt]), (0, Lt.useEffect)((() => {
+         const tt = mp.current;
+         null !== tt && function(tt, pt, ht) {
+           const {
+             camera: Lt
+           } = tt;
+           Lt.position.set(pt.position[0], pt.position[1], pt.position[2]), Lt.rotation.set(pt.pitch, pt.heading, 0);
+           const Rt = (ut + 1) * rt.e.Bm * Math.sqrt(3);
+           Lt.maxZ = Math.max(Rt, Math.hypot(...Up(pt.position, Gp(Ap({
+             min: [0, 0, 0],
+             max: ht
+ ... (43 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L152-L153` → after: `L389-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L389-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L389-L425) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L152-L153)

```diff
-           prepareLightSpecificDefines(ee, Qe) {
-             ee["HEMILIGHT" + Qe] = !0
+         }), Op && (0, Dt.jsx)("div", {
+           className: "StudioHeatmap3DUnavailable SmallTextLight",
+           children: ct("3D view isn't available in this browser.")
+         }), Yp && (0, Dt.jsx)("div", {
+           className: "StudioHeatmap3DCrosshair"
+         }), (0, Dt.jsx)("div", {
+           className: "StudioHeatmap3DCoordinates SmallTextLight",
+           children: Zp.position.map(((tt, pt) => (tt + Xp[pt]).toFixed(2))).join(" ")
+         }), Mp && (0, Dt.jsx)(zt, {
+           heading: Zp.heading,
+           pitch: Zp.pitch,
+           onViewFrom: tt => {
+             const pt = Gp(tt, -1),
+               ht = 0 === pt[1] ? {
+                 heading: Math.atan2(pt[0], pt[2]),
+                 pitch: 0
+ ... (21 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L155-L167` → after: `L427-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L427-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L427-L440) · [Before (L155-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L155-L167)

```diff
-         }, (() => {
-           const ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ye[Symbol.metadata] ?? null) : void 0;
-           Qe = [(0, Me.l)()], je = [(0, Me.G)()], (0, le.h)(null, null, Qe, {
-             kind: "field",
-             name: "groundColor",
-             static: !1,
-             private: !1,
-             access: {
-               has: ee => "groundColor" in ee,
-               get: ee => ee.groundColor,
-               set: (ee, Qe) => {
-                 ee.groundColor = Qe
-               }
+         }), null !== Np && (0, Dt.jsx)("div", {
+           className: "StudioHeatmapMapReadout SmallTextLight",
+           children: null === Vt ? ct("studio:heatmapBlockReadout", {
+             x: Np.x,
+             y: Np.y,
+             z: Np.z,
+             count: (0, Ot.N)(Np.value)
+           }) : Vt(Np.x, Np.y, Np.z, Np.value)
+         }), (0, Dt.jsxs)("div", {
+           className: "StudioHeatmapMapControls",
+           children: [yt, (0, Dt.jsx)(qt.S, {
+             active: null === jp,
+             onClick: () => {
+               lp(null)
```

#### 12. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L169-L191` → after: `L442-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L442-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L442-L448) · [Before (L169-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L169-L191)

```diff
-             metadata: ae
-           }, re, oe), (0, le.h)(null, null, je, {
-             kind: "field",
-             name: "direction",
-             static: !1,
-             private: !1,
-             access: {
-               has: ee => "direction" in ee,
-               get: ee => ee.direction,
-               set: (ee, Qe) => {
-                 ee.direction = Qe
-               }
-             },
-             metadata: ae
-           }, Ke, ie), ae && Object.defineProperty(ee, Symbol.metadata, {
-             enumerable: !0,
- ... (7 more removed lines; see GitHub link above)
+             children: (0, Dt.jsx)(ot.e, {
+               name: "eye"
+             })
+           })]
+         })]
+       })
+     }
```

#### 13. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L193-L194` → after: `L450-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L450-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L450-L556) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L193-L194)

```diff
-     function ie() {
-       Ke || (Ke = !0, Ye.b.AddNodeConstructor("Light_Type_3", ((ee, Qe) => () => new oe(ee, ae.q.Zero(), Qe))), (0, re.e)("BABYLON.HemisphericLight", oe))
+     function zt(tt) {
+       let {
+         heading: pt,
+         pitch: ht,
+         onViewFrom: Rt,
+         onTurn: At,
+         onFlip: bt
+       } = tt;
+       const {
+         t: Ut
+       } = (0, ft.A)(), Gt = (0, Lt.useRef)(null), et = pp({
+         heading: pt,
+         pitch: ht
+       }), kt = hp(pt), mt = kp(et, kt), Tt = Nt + wt + 2, Ot = yt.flatMap((tt => [1, -1].map((pt => {
+         const ht = Gp(tt.direction, pt);
+         return {
+ ... (91 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L196-L211` → after: `L558-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L558-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L558-L572) · [Before (L196-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L196-L211)

```diff
-   },
-   41040: (ee, Qe, je) => {
-     je.d(Qe, {
-       Color3: () => le.d,
-       e: () => le.h
-     });
-     var le = je(41046);
-     (0, le.j)()
-   },
-   41610: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => Me
-     });
-     var le = je(41618);
-     class Me {
-       static GetPlanes(ee) {
+ 
+     function Et(tt) {
+       var pt, ht, Lt;
+       const {
+         chunkGridOrigin: Rt,
+         camera: At
+       } = tt;
+       if (null === Rt) return;
+       const bt = [At.position.x, At.position.y, At.position.z],
+         Ut = [0, 2].map((tt => Math.floor((bt[tt] + Rt[tt]) / rt.e.Bm))),
+         Gt = tt.chunkGridCentre;
+       if (null !== Gt && Gt.every(((tt, pt) => tt === Ut[pt]))) return;
+       const mt = null === (pt = null === (ht = tt.chunkGrid) || void 0 === ht ? void 0 : ht.isVisible) || void 0 === pt || pt;
+       null === (Lt = tt.chunkGrid) || void 0 === Lt || Lt.dispose();
+       const [Ot, ft] = [0, 2].map(((tt, pt) => {
```

#### 15. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L213-L331` → after: `L574-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L574-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L574-L582) · [Before (L213-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L213-L331)

```diff
-         for (let je = 0; je < 6; je++) Qe.push(new le.c(0, 0, 0, 0));
-         return Me.GetPlanesToRef(ee, Qe), Qe
-       }
-       static GetNearPlaneToRef(ee, Qe) {
-         const je = ee.m;
-         Qe.normal.x = je[3] + je[2], Qe.normal.y = je[7] + je[6], Qe.normal.z = je[11] + je[10], Qe.d = je[15] + je[14], Qe.normalize()
-       }
-       static GetFarPlaneToRef(ee, Qe) {
-         const je = ee.m;
-         Qe.normal.x = je[3] - je[2], Qe.normal.y = je[7] - je[6], Qe.normal.z = je[11] - je[10], Qe.d = je[15] - je[14], Qe.normalize()
-       }
-       static GetLeftPlaneToRef(ee, Qe) {
-         const je = ee.m;
-         Qe.normal.x = je[3] + je[0], Qe.normal.y = je[7] + je[4], Qe.normal.z = je[11] + je[8], Qe.d = je[15] + je[12], Qe.normalize()
-       }
-       static GetRightPlaneToRef(ee, Qe) {
- ... (103 more removed lines; see GitHub link above)
+         for (let Lt = Ut[pt] - ut; Lt <= Ut[pt] + ut + 1; Lt++) ht.push(Lt * rt.e.Bm - Rt[tt]);
+         return ht
+       })), Kt = -Rt[1], it = [];
+       for (const et of ft) it.push([new kt.ar(Ot[0], Kt, et), new kt.ar(Ot[Ot.length - 1], Kt, et)]);
+       for (const et of Ot) it.push([new kt.ar(et, Kt, ft[0]), new kt.ar(et, Kt, ft[ft.length - 1])]);
+       const qt = (0, Tt.b)("Heatmap3DChunkGrid", {
+         lines: it
+       }, tt.bK);
+       qt.color = new et.Color3(.45, .6, .78), qt.GK = !1, qt.isVisible = mt, tt.chunkGrid = qt, tt.chunkGridCentre = Ut, tt.needsRender = !0
```

#### 16. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L333-L364` → after: `L584-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L584-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L584-L593) · [Before (L333-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L333-L364)

```diff
-     Me._TmpMatrix = le.b.Identity()
-   },
-   40907: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       Matrix: () => le.b,
-       Quaternion: () => le.f,
-       RegisterMathVector: () => le.j,
-       TmpVectors: () => le.m,
-       Vector2: () => le.o,
-       Qf: () => le.q,
-       Vector4: () => le.u
-     });
-     var le = je(40916);
-     (0, le.j)()
-   },
-   41958: (ee, Qe, je) => {
- ... (16 more removed lines; see GitHub link above)
+ 
+     function St(tt, pt, ht, Lt) {
+       tt.qLt("matrix", function(tt, pt) {
+         const ht = new Float32Array(16 * pt);
+         for (let Lt = 0; Lt < pt; Lt++) {
+           const pt = 16 * Lt;
+           ht[pt] = 1, ht[pt + 5] = 1, ht[pt + 10] = 1, ht[pt + 12] = tt[3 * Lt], ht[pt + 13] = tt[3 * Lt + 1], ht[pt + 14] = tt[3 * Lt + 2], ht[pt + 15] = 1
+         }
+         return ht
+       }(pt, Lt), 16, !0), tt.qLt("color", ht, 4, !0), tt.isVisible = Lt > 0
```

#### 17. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L378-L415` → after: `L597-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L597-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L597-L620) · [Before (L378-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L378-L415)

```diff
-       let Qe = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
-       const je = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
-         ae = [],
-         Ye = ee.width || ee.size || 1,
-         re = ee.height || ee.size || 1,
-         oe = ee.depth || ee.size || 1,
-         Ke = ee.wrap || !1;
-       let ie = void 0 === ee.topBaseAt ? 1 : ee.topBaseAt,
-         Ae = void 0 === ee.bottomBaseAt ? 0 : ee.bottomBaseAt;
-       ie = (ie + 4) % 4, Ae = (Ae + 4) % 4;
-       let we = [2, 0, 3, 1][ie],
-         fe = [2, 0, 1, 3][Ae],
-         Ne = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
-       if (Ke) {
-         Qe = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], Ne = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
-         let ee = [
- ... (22 more removed lines; see GitHub link above)
+       const {
+         camera: pt,
+         translucent: ht
+       } = tt, Lt = [pt.position.x, pt.position.y, pt.position.z], Rt = tt.translucentSortedFrom;
+       if (null !== Rt && Math.hypot(Lt[0] - Rt[0], Lt[1] - Rt[1], Lt[2] - Rt[2]) < Wt) return;
+       tt.translucentSortedFrom = Lt;
+       const At = new Float64Array(ht.count),
+         bt = new Uint32Array(ht.count);
+       for (let et = 0; et < ht.count; et++) {
+         const tt = ht.IK[3 * et] - Lt[0],
+           pt = ht.IK[3 * et + 1] - Lt[1],
+           Rt = ht.IK[3 * et + 2] - Lt[2];
+         At[et] = tt * tt + pt * pt + Rt * Rt, bt[et] = et
+       }
+       bt.sort(((tt, pt) => At[pt] - At[tt]));
+       const Ut = new Float32Array(3 * ht.count),
+ ... (8 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L417-L426` → after: `L622-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L622-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L622-L623) · [Before (L417-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L417-L426)

```diff
-       for (let Re = 0; Re < 6; Re++) void 0 === ce[Re] && (ce[Re] = new le.u(0, 0, 1, 1)), ve && void 0 === ve[Re] && (ve[Re] = new Me.h(1, 1, 1, 1));
-       for (let le = 0; le < 6; le++)
-         if (ae.push(ce[le].z, ne.e ? 1 - ce[le].w : ce[le].w), ae.push(ce[le].x, ne.e ? 1 - ce[le].w : ce[le].w), ae.push(ce[le].x, ne.e ? 1 - ce[le].y : ce[le].y), ae.push(ce[le].z, ne.e ? 1 - ce[le].y : ce[le].y), ve)
-           for (let ee = 0; ee < 4; ee++) Se.push(ve[le].r, ve[le].g, ve[le].b, ve[le].a);
-       Re.b._ComputeSides(pe, me, Qe, je, ae, ee.frontUVs, ee.backUVs);
-       const he = new Re.b;
-       if (he.indices = Qe, he.positions = me, he.normals = je, he.uvs = ae, ve) {
-         const ee = pe === Re.b.DOUBLESIDE ? Se.concat(Se) : Se;
-         he.colors = ee
-       }
+       for (const Rt of [0, 1])
+         for (const tt of [0, 1]) Lt.push([ht(0, Rt, tt), ht(1, Rt, tt)], [ht(Rt, 0, tt), ht(Rt, 1, tt)], [ht(Rt, tt, 0), ht(Rt, tt, 1)]);
```

#### 19. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L431-L435` → after: `L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L628) · [Before (L431-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L431-L435)

```diff
-       let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const le = new ae.b(ee, je);
-       Qe.sideOrientation = ae.b._GetDefaultSideOrientation(Qe.sideOrientation), le._originalBuilderSideOrientation = Qe.sideOrientation;
-       return Ye(Qe).applyToMesh(le, Qe.updatable), le
+       return [Math.sin(tt.heading) * Math.cos(tt.pitch), -Math.sin(tt.pitch), Math.cos(tt.heading) * Math.cos(tt.pitch)]
```

#### 20. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L458-L480` → after: `L632-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L632-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L632-L652) · [Before (L458-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L458-L480)

```diff
-       const Qe = [],
-         je = [],
-         le = ee.lines,
-         Me = ee.colors,
-         Re = [];
-       let ne = 0;
-       for (let ae = 0; ae < le.length; ae++) {
-         const ee = le[ae];
-         for (let le = 0; le < ee.length; le++) {
-           const {
-             x: Ye,
-             y: re,
-             z: oe
-           } = ee[le];
-           if (je.push(Ye, re, oe), Me) {
-             const ee = Me[ae],
- ... (7 more removed lines; see GitHub link above)
+       return [Math.cos(tt), 0, -Math.sin(tt)]
+     }
+ 
+     function Lp(tt, pt, ht) {
+       let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
+         heading: nt,
+         pitch: vt
+       };
+       const Rt = [tt.max[0] - tt.min[0], tt.max[1] - tt.min[1], tt.max[2] - tt.min[2]],
+         At = pp(Lt),
+         bt = hp(Lt.heading),
+         Ut = kp(At, bt),
+         Gt = Math.tan(ht / 2),
+         et = Gt * pt;
+       let kt = 1;
+       for (const mt of [-Rt[0] / 2, Rt[0] / 2])
+ ... (5 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L482-L483` → after: `L654-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L654-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L654-L657) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L482-L483)

```diff
-           le > 0 && (Qe.push(ne - 1), Qe.push(ne)), ne++
-         }
+       return {
+         position: Up([tt.min[0] + Rt[0] / 2, tt.min[1] + Rt[1] / 2, tt.min[2] + Rt[2] / 2], Gp(At, -kt * Zt)),
+         heading: Lt.heading,
+         pitch: Lt.pitch
```

#### 22. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L489-L504` → after: `L661-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L661-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L661-L669) · [Before (L489-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L489-L504)

```diff
-     function oe(ee) {
-       const Qe = ee.dashSize || 3,
-         je = ee.gapSize || 1,
-         Me = ee.dashNb || 200,
-         Re = ee.points,
-         ne = [],
-         Ye = [],
-         re = le.q.Zero();
-       let oe, Ke, ie, Ae = 0,
-         we = 0;
-       for (ie = 0; ie < Re.length - 1; ie++) Re[ie + 1].subtractToRef(Re[ie], re), Ae += re.length();
-       const fe = Ae / Me,
-         Ne = Qe * fe / (Qe + je);
-       for (ie = 0; ie < Re.length - 1; ie++) {
-         Re[ie + 1].subtractToRef(Re[ie], re), oe = Math.floor(re.length() / fe), re.normalize();
-         for (let ee = 0; ee < oe; ee++) Ke = fe * ee, ne.push(Re[ie].x + Ke * re.x, Re[ie].y + Ke * re.y, Re[ie].z + Ke * re.z), ne.push(Re[ie].x + (Ke + Ne) * re.x, Re[ie].y + (Ke + Ne) * re.y, Re[ie].z + (Ke + Ne) * re.z), Ye.push(we, we + 1), we += 2
+     function Rp(tt, pt, ht) {
+       const Lt = bp(tt),
+         Rt = bp(ht),
+         At = Up(tt.position, Gp(pt, -1)),
+         bt = [0, 1, 2].reduce(((tt, pt) => Up(tt, Gp(Rt[pt], ep(At, Lt[pt])))), [0, 0, 0]);
+       return {
+         position: Up(pt, bt),
+         heading: ht.heading,
+         pitch: ht.pitch
```

#### 23. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L506-L507` → after: `L671-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L671-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L671-L680) · [Before (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L506-L507)

```diff
-       const Pe = new ae.b;
-       return Pe.positions = ne, Pe.indices = Ye, Pe
+     }
+ 
+     function Ap(tt) {
+       return Gp(Up(tt.min, tt.max), .5)
+     }
+ 
+     function bp(tt) {
+       const pt = pp(tt),
+         ht = hp(tt.heading);
+       return [pt, ht, kp(pt, ht)]
```

#### 24. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L511-L529` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L684) · [Before (L511-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L511-L529)

```diff
-       let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const le = Qe.instance,
-         Me = Qe.lines,
-         ae = Qe.colors;
-       if (le) {
-         const ee = le.getVerticesData(ne.m.PositionKind);
-         let Qe, je;
-         ae && (Qe = le.getVerticesData(ne.m.ColorKind));
-         let Re = 0,
-           Ye = 0;
-         for (let le = 0; le < Me.length; le++) {
-           const ne = Me[le];
-           for (let Me = 0; Me < ne.length; Me++) ee[Re] = ne[Me].x, ee[Re + 1] = ne[Me].y, ee[Re + 2] = ne[Me].z, ae && Qe && (je = ae[le], Qe[Ye] = je[Me].r, Qe[Ye + 1] = je[Me].g, Qe[Ye + 2] = je[Me].b, Qe[Ye + 3] = je[Me].a, Ye += 4), Re += 3
-         }
-         return le.updateVerticesData(ne.m.PositionKind, ee, !1, !1), ae && Qe && le.updateVerticesData(ne.m.ColorKind, Qe, !1, !1), le.refreshBoundingInfo(), le
-       }
- ... (3 more removed lines; see GitHub link above)
+       return [tt[0] + pt[0], tt[1] + pt[1], tt[2] + pt[2]]
```

#### 25. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L533-L542` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L688) · [Before (L533-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L533-L542)

```diff
-       let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const le = Qe.colors ? [Qe.colors] : null;
-       return Ke(ee, {
-         lines: [Qe.points],
-         updatable: Qe.updatable,
-         instance: Qe.instance,
-         colors: le,
-         useVertexAlpha: Qe.useVertexAlpha,
-         material: Qe.material
-       }, je)
+       return [tt[0] * pt, tt[1] * pt, tt[2] * pt]
```

#### 26. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L546-L568` → after: `L692-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L692-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L692-L696) · [Before (L546-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L546-L568)

```diff
-       let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const ae = Qe.points,
-         ne = Qe.instance,
-         re = Qe.gapSize || 1,
-         Ke = Qe.dashSize || 3;
-       if (ne) {
-         const ee = ee => {
-           const Qe = le.q.Zero(),
-             je = ee.length / 6;
-           let Me, Re, Ye, re, oe = 0,
-             Ke = 0;
-           for (Ye = 0; Ye < ae.length - 1; Ye++) ae[Ye + 1].subtractToRef(ae[Ye], Qe), oe += Qe.length();
-           const ie = oe / je,
-             Ae = ne._creationDataStorage.dashSize,
-             we = Ae * ie / (Ae + ne._creationDataStorage.gapSize);
-           for (Ye = 0; Ye < ae.length - 1; Ye++)
- ... (7 more removed lines; see GitHub link above)
+       return tt[0] * pt[0] + tt[1] * pt[1] + tt[2] * pt[2]
+     }
+ 
+     function kp(tt, pt) {
+       return [tt[1] * pt[2] - tt[2] * pt[1], tt[2] * pt[0] - tt[0] * pt[2], tt[0] * pt[1] - tt[1] * pt[0]]
```

#### 27. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L588` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L699) · [Before (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L588)

```diff
-   44899: (ee, Qe, je) => {
+   40837: (tt, pt, ht) => {
```

#### 28. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L590-L591` → after: `L701-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L701-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L701-L712) · [Before (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L590-L591)

```diff
-       e: () => ie,
-       i: () => fe
+       C: () => Gt,
+       D: () => mt,
+       c: () => Lt,
+       d: () => Rt,
+       h: () => rt,
+       j: () => Ot,
+       m: () => Ut,
+       p: () => Kt,
+       s: () => Tt,
+       t: () => et,
+       v: () => it,
+       y: () => kt
```

#### 29. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L593-L691` → after: `L714-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L714-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L714-L720) · [Before (L593-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L593-L691)

```diff
-     var le, Me, ae = je(41046),
-       Re = je(44558),
-       ne = je(44840),
-       Ye = je(44902),
-       re = je(44709),
-       oe = je(44909),
-       Ke = je(44307);
-     class ie extends ne.b {
-       _isShaderMaterial(ee) {
-         return !!ee && "ShaderMaterial" === ee.getClassName()
-       }
-       constructor(ee) {
-         let Qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           le = arguments.length > 5 ? arguments[5] : void 0,
-           Me = arguments.length > 6 ? arguments[6] : void 0,
-           ne = arguments.length > 7 ? arguments[7] : void 0;
- ... (83 more removed lines; see GitHub link above)
+     const Lt = Math.PI / 2 - .001,
+       Rt = .0066 * Math.PI / 180,
+       At = 2 * Math.PI,
+       bt = 1e-9;
+ 
+     function Ut(tt, pt) {
+       pt.heading = tt.heading, pt.pitch = tt.pitch
```

#### 30. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L693-L700` → after: `L722-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L722-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L722-L725) · [Before (L693-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L693-L700)

```diff
-     ie.ForceGLSL = !1;
-     class Ae extends Ye.d {
-       constructor(ee, Qe) {
-         super(ee, Qe), this.intersectionThreshold = Qe.intersectionThreshold
-       }
-       getClassName() {
-         return "InstancedLinesMesh"
-       }
+ 
+     function Gt(tt, pt) {
+       const ht = pt - tt;
+       return ht - At * Math.floor((ht + Math.PI) / At)
```

#### 31. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L704-L748` → after: `L728-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L728-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L728-L729) · [Before (L704-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L704-L748)

```diff
-     function fe() {
-       we || (we = !0, ne.b._LinesMeshParser = (ee, Qe) => ie.Parse(ee, Qe))
-     }(le = ie.prototype).enableEdgesRendering ?? (le.enableEdgesRendering = (0, Ke.k)("LinesMesh", "enableEdgesRendering")), (Me = Ae.prototype).enableEdgesRendering ?? (Me.enableEdgesRendering = (0, Ke.k)("InstancedLinesMesh", "enableEdgesRendering"))
-   },
-   42664: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => ae
-     });
-     var le = je(42668);
-     const Me = (ee, Qe, je) => ee ? ee.getClassName && "Mesh" === ee.getClassName() ? null : !ee.getClassName || "SubMesh" !== ee.getClassName() && "PhysicsBody" !== ee.getClassName() ? ee.clone ? ee.clone() : Array.isArray(ee) ? ee.slice() : je && "object" === typeof ee ? {
-       ...ee
-     } : null : ee.clone(Qe) : null;
-     class ae {
-       static DeepCopy(ee, Qe, je, ae) {
-         let Re = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const ne = function(ee) {
- ... (29 more removed lines; see GitHub link above)
+     function et(tt, pt, ht) {
+       return tt + Gt(tt, pt) * ht
```

#### 32. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L750-L756` → after: `L731-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L731-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L731-L735) · [Before (L750-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L750-L756)

```diff
-   },
-   41789: (ee, Qe, je) => {
-     function le() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ee => {
-         const Qe = 16 * Math.random() | 0;
-         return ("x" === ee ? Qe : 3 & Qe | 8).toString(16)
-       }))
+ 
+     function kt(tt) {
+       if (!Number.isFinite(tt)) return tt;
+       const pt = tt - At * Math.floor(tt / At);
+       return pt < At ? pt : 0
```

#### 33. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L758-L817` → after: `L737-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L737-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/296.js#L737-L765) · [Before (L758-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/296.js#L758-L817)

```diff
-     je.d(Qe, {
-       d: () => le
-     })
-   },
-   42668: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => le
-     });
-     class le {
-       static _CheckLimit(ee, Qe) {
-         let je = le._LogLimitOutputs[ee];
-         return je ? je.current++ : (je = {
-           limit: Qe,
-           current: 1
-         }, le._LogLimitOutputs[ee] = je), je.current <= je.limit
-       }
- ... (44 more removed lines; see GitHub link above)
+ 
+     function mt(tt, pt) {
+       return tt + Gt(tt, pt)
+     }
+ 
+     function Tt(tt) {
+       return tt < .5 ? 4 * tt * tt * tt : 1 - (-2 * tt + 2) ** 3 / 2
+     }
+ 
+     function Ot(tt) {
+       return Math.max(-Lt, Math.min(Lt, tt))
+     }
+ 
+     function rt(tt, pt, ht) {
+       const Lt = Math.cos(pt);
+       return ht[0] = Lt * Math.sin(tt), ht[1] = -Math.sin(pt), ht[2] = Lt * Math.cos(tt), ht
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/297.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/297.js` (62 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3)

#### 1. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L2)

```diff
- export const ids = [297, 302];
+ export const ids = [297];
```

#### 2. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L4)

```diff
-   57638: (ee, Qe, je) => {
+   45770: (tt, pt, ht) => {
```

#### 3. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L6-L13365` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L6-L12) · [Before (L6-L13365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L6-L13365)

```diff
-       b: () => Re
-     });
-     var le = je(57578),
-       Me = je(44410);
-     let ae = !1;
- 
-     function Re() {
-       ae || (ae = !0, Me.c.prototype._sphericalPolynomialTargetSize = 0, Me.c.prototype.forceSphericalPolynomialsRecompute = function() {
-         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
-       }, Object.defineProperty(Me.c.prototype, "sphericalPolynomial", {
-         get: function() {
-           if (this._texture) {
-             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
-             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = le.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
-               this._texture._sphericalPolynomial = ee, this._texture._sphericalPolynomialComputed = !0
-             }))), null
- ... (13344 more removed lines; see GitHub link above)
+       b: () => Gt,
+       e: () => Ut
+     });
+     var Lt = ht(4137),
+       Rt = ht(1418),
+       At = ht(40239),
+       bt = ht(1504);
```

#### 4. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L13367-L13386` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L14-L15) · [Before (L13367-L13386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L13367-L13386)

```diff
-     function ca() {
-       pa || (pa = !0, ql.RegisterExtension(Pa, (ee => new ma(ee))))
-     }
-     ca();
-     var va = je(44690);
-     const Sa = "KHR_materials_unlit";
-     class ha {
-       constructor() {
-         this.name = Sa, this.enabled = !0, this.required = !1, this._wasUsed = !1
-       }
-       get wasUsed() {
-         return this._wasUsed
-       }
-       dispose() {}
-       postExportMaterialAsync(ee, Qe, je) {
-         return new Promise((ee => {
- ... (4 more removed lines; see GitHub link above)
+     function Ut(tt) {
+       return `AchievementDifficulty-${tt}`
```

#### 5. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L13390-L13475` → after: `L18-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L18-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L18-L38) · [Before (L13390-L13475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L13390-L13475)

```diff
-     function Fa() {
-       Ga || (Ga = !0, ql.RegisterExtension(Sa, (() => new ha)))
-     }
-     Fa();
-     const ga = "KHR_materials_volume";
-     class ta {
-       constructor(ee) {
-         this.name = ga, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ee
-       }
-       dispose() {}
-       get wasUsed() {
-         return this._wasUsed
-       }
-       async postExportMaterialAdditionalTexturesAsync(ee, Qe, je) {
-         const le = [];
-         if (je instanceof JM) {
- ... (70 more removed lines; see GitHub link above)
+     function Gt(tt) {
+       let {
+         difficulty: pt,
+         labelShown: ht = !0
+       } = tt;
+       const {
+         t: Gt
+       } = (0, Rt.A)(), et = Lt.g.indexOf(pt) + 1;
+       return (0, bt.jsxs)("span", {
+         className: `AchievementDifficultyPips ${Ut(pt)}`,
+         children: [(0, bt.jsx)("span", {
+           className: "AchievementDifficultyPipRow",
+           "aria-hidden": !0,
+           children: Lt.g.map(((tt, pt) => (0, bt.jsx)("span", {
+             className: pt < et ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
+           }, tt)))
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L13477` → after: `L40-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L40-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L40-L48) · [Before (L13477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L13477)

```diff
-     let Ba = !1;
+   },
+   45788: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Ut
+     });
+     var Lt = ht(1330),
+       Rt = ht.n(Lt),
+       At = ht(1418),
+       bt = ht(1504);
```

#### 7. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L13479-L13537` → after: `L50-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L50-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L50-L77) · [Before (L13479-L13537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L13479-L13537)

```diff
-     function za() {
-       Ba || (Ba = !0, ql.RegisterExtension(ga, (ee => new ta(ee))))
-     }
-     za();
-     const La = "KHR_materials_volume_scatter";
-     class Ta {
-       constructor(ee) {
-         this.name = La, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ee
-       }
-       dispose() {}
-       get wasUsed() {
-         return this._wasUsed
-       }
-       async postExportMaterialAdditionalTexturesAsync(ee, Qe, je) {
-         const le = [];
-         return je instanceof ZQ && (je.transmissionWeight > 0 && je.transmissionScatterTexture && le.push(je.transmissionScatterTexture), je.subsurfaceWeight > 0 && je.subsurfaceColorTexture && le.push(je.subsurfaceColorTexture)), le
- ... (43 more removed lines; see GitHub link above)
+     function Ut(tt) {
+       let {
+         value: pt,
+         target: ht,
+         compact: Lt = !1
+       } = tt;
+       const {
+         t: Ut,
+         selectedLanguage: Gt
+       } = (0, At.A)(), et = Ut("achievements:progress", {
+         value: pt.toLocaleString(Gt.code),
+         target: ht.toLocaleString(Gt.code)
+       });
+       return (0, bt.jsxs)("div", {
+         className: Rt()("AchievementProgress", {
+           Compact: Lt
+ ... (12 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L13539-L13605` → after: `L79-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L79-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L79-L84) · [Before (L13539-L13605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L13539-L13605)

```diff
-             Qe.extensions = Qe.extensions || {}, Qe.extensions[La] = Ke
-           }
-           ee(Qe)
-         }))
-       }
-     }
-     let Ua = !1;
- 
-     function qa() {
-       Ua || (Ua = !0, ql.RegisterExtension(La, (ee => new Ta(ee)), 101))
-     }
-     qa();
-     const Ja = "KHR_materials_diffuse_roughness";
-     class Wa {
-       constructor(ee) {
-         this.name = Ja, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ee
- ... (51 more removed lines; see GitHub link above)
+           })
+         }), (0, bt.jsx)("span", {
+           className: "AchievementProgressLabel",
+           children: et
+         })]
+       })
```

#### 9. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L13607-L13640` → after: `L86-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L86-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L86-L112) · [Before (L13607-L13640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L13607-L13640)

```diff
-     ba();
-     const da = "KHR_texture_transform";
-     class ka {
-       constructor() {
-         this.name = da, this.enabled = !0, this.required = !1, this._wasUsed = !1
-       }
-       dispose() {}
-       get wasUsed() {
-         return this._wasUsed
-       }
-       postExportTexture(ee, Qe, je) {
-         if (je.yE() || GQ.f.Warn(`${ee}: "scene" is not defined for Babylon texture ${je.name}!`), (0 !== je.uAng || 0 !== je.vAng) && (GQ.f.Warn(`${ee}: Texture ${je.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== je.uRotationCenter || 0 !== je.vRotatio … [truncated]
-         const le = {};
-         let Me = !1;
-         if (0 === je.uOffset && 0 === je.vOffset || (le.offset = [je.uOffset, je.vOffset], Me = !0), 1 === je.uScale && 1 === je.vScale || (le.scale = [je.uScale, je.vScale], Me = !0), 0 !== je.wAng) {
-           if (0 !== je.uRotationCenter || 0 !== je.vRotationCenter) {
- ... (18 more removed lines; see GitHub link above)
+   },
+   45796: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => et
+     });
+     var Lt = ht(1330),
+       Rt = ht.n(Lt),
+       At = ht(1418),
+       bt = ht(1679),
+       Ut = ht(40239),
+       Gt = ht(1504);
+ 
+     function et(tt) {
+       let {
+         rarity: pt,
+         className: ht
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L13642` → after: `L114-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L114-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L114-L131) · [Before (L13642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L13642)

```diff
-     let Oa = !1;
+   },
+   45752: (tt, pt, ht) => {
+     ht.d(pt, {
+       C: () => kt,
+       d: () => Ot,
+       e: () => mt,
+       h: () => Kt,
+       j: () => Ut,
+       k: () => Tt,
+       o: () => it,
+       p: () => qt,
+       t: () => ft,
+       v: () => et,
+       z: () => rt
+     });
+     var Lt = ht(4137),
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L13644-L13665` → after: `L133-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L133-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L133-L144) · [Before (L13644-L13665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L13644-L13665)

```diff
-     function Xa() {
-       Oa || (Oa = !0, ql.RegisterExtension(da, (() => new ka)))
-     }
-     Xa();
-     var xa = je(44462);
-     const Ea = "KHR_texture_basisu";
-     class Va {
-       get wasUsed() {
-         return this._wasUsed
-       }
-       constructor(ee) {
-         this.name = Ea, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ee
-       }
-       dispose() {}
-       postExportTexture(ee, Qe) {
-         const je = this._exporter._textures[Qe.index],
- ... (6 more removed lines; see GitHub link above)
+     function bt(tt) {
+       var pt, ht;
+       const Lt = tt.filter((tt => null !== tt.unlockedAt)),
+         Rt = null !== (pt = Lt.at(-1)) && void 0 !== pt ? pt : tt[0],
+         At = null !== (ht = tt.slice(null === Rt.unlockedAt ? 0 : tt.indexOf(Rt) + 1).find((tt => null === tt.unlockedAt))) && void 0 !== ht ? ht : null,
+         bt = Lt.filter((tt => tt.toClaim));
+       return {
+         key: tt[0].key,
+         tiers: tt,
+         face: Rt,
+         next: At,
+         toClaim: bt
```

#### 12. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L13670-L13690` → after: `L148-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L148-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L148-L158) · [Before (L13670-L13690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L13670-L13690)

```diff
-     function Za() {
-       ua || (ua = !0, ql.RegisterExtension(Ea, (ee => new Va(ee))))
-     }
-     Za();
-     const Da = "EXT_texture_webp";
-     class eR {
-       get wasUsed() {
-         return this._wasUsed
-       }
-       constructor(ee) {
-         this.name = Da, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ee
-       }
-       dispose() {}
-       postExportTexture(ee, Qe) {
-         const je = this._exporter._textures[Qe.index],
-           le = je.source;
- ... (5 more removed lines; see GitHub link above)
+     function Ut(tt) {
+       if (0 === tt.toClaim.length) return null;
+       const pt = tt.toClaim.filter((tt => tt.claimableHere)),
+         ht = pt.length > 0 ? pt : tt.toClaim;
+       let Lt = 0;
+       for (const Rt of ht) Lt += Rt.xp;
+       return {
+         keys: pt.map((tt => tt.key)),
+         xp: Lt,
+         rewards: (0, Rt.i)(ht.map((tt => tt.reward))),
+         here: pt.length > 0
```

#### 13. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L13695-L13716` → after: `L162-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L162-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L162-L165) · [Before (L13695-L13716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L13695-L13716)

```diff
-     function jR() {
-       QR || (QR = !0, ql.RegisterExtension(Da, (ee => new eR(ee))))
-     }
-     jR();
-     const lR = "EXT_texture_avif";
-     class MR {
-       get wasUsed() {
-         return this._wasUsed
-       }
-       constructor(ee) {
-         this.name = lR, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ee
-       }
-       dispose() {}
-       postExportTexture(ee, Qe) {
-         const je = this._exporter._textures[Qe.index],
-           le = je.source;
- ... (6 more removed lines; see GitHub link above)
+     function Gt(tt) {
+       let pt = null;
+       for (const ht of tt.toClaim) ht.claimableHere && (null === pt || ht.unlockedAt > pt) && (pt = ht.unlockedAt);
+       return pt
```

#### 14. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L13720-L13792` → after: `L168-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L168-L170) · [Before (L13720-L13792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L13720-L13792)

```diff
-     function RR() {
-       aR || (aR = !0, ql.RegisterExtension(lR, (ee => new MR(ee))))
-     }
-     RR();
-     class nR {
-       static CreateSTL(ee) {
-         let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
-           Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           ae = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-           Re = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           ne = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           Ye = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-         const re = function(ee, Qe, je) {
-             const Me = [3 * ee[je], 3 * ee[je + 1], 3 * ee[je + 2]],
-               ae = [new le.Qf(Qe[Me[0]], Qe[Me[0] + 2], Qe[Me[0] + 1]), new le.Qf(Qe[Me[1]], Qe[Me[1] + 2], Qe[Me[1] + 1]), new le.Qf(Qe[Me[2]], Qe[Me[2] + 2], Qe[Me[2] + 1])],
- ... (57 more removed lines; see GitHub link above)
+     function et(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       return mt((0, At.n)(tt, pt, ht).filter((tt => !(0, Lt.gb)(tt.definition, ht))), (0, Lt.$)(pt))
```

#### 15. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L13796-L13805` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L174) · [Before (L13796-L13805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L13796-L13805)

```diff
-       let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
-         le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const Me = [];
-       for (let ae = 0; ae < ee.length / je; ae++) {
-         const Re = ee[ae * je] * (le ? -1 : 1),
-           ne = ee[ae * je + 1],
-           Ye = ee[ae * je + 2];
-         Me.push(`(${Re.toPrecision(Qe.precision)}, ${ne.toPrecision(Qe.precision)}, ${Ye.toPrecision(Qe.precision)})`)
-       }
-       return Me.join(", ")
+       return (0, Lt.cb)(tt, pt).length > 0
```

#### 16. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L13810-L13813` → after: `L188-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L188-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L188-L190) · [Before (L13810-L13813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L13810-L13813)

```diff
-       for (let le = 0; le < ee.length / 2; le++) {
-         const Me = ee[2 * le],
-           ae = ee[2 * le + 1];
-         je.push(`(${Me.toPrecision(Qe.precision)}, ${(1-ae).toPrecision(Qe.precision)})`)
+       for (const At of tt) {
+         const tt = Lt.get(At.id);
+         tt ? tt[0] === At && Rt.push(bt(tt)) : Rt.push(bt([At]))
```

#### 17. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L13815-L13834` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L192) · [Before (L13815-L13834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L13815-L13834)

```diff
-       return je.join(", ")
-     }
- 
-     function oR(ee, Qe, je, le) {
-       const Me = ee.getVerticesData(oe.d.PositionKind),
-         ae = ee.getVerticesData(oe.d.NormalKind);
-       if (Me && ae) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${je}"\n\t\tint[] faceVertexCounts = [${function(ee){const Qe=ee.xRe()?.length?ee.getTotalIndices():ee.getTotalVertices();return Array(Qe/3).fill(3).join(", ")}(ee)}]\n\t\tint[] faceVer … [truncated]
-       n\ tcolor3f[] primvars: displayColor = [$ {
-         YR(le, Qe, le.length / ee.getTotalVertices())
-       }](\n\ t\ tinterpolation = "vertex"\
-         n\ t\ t)`),je}(ee,Qe)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
-     }
- 
-     function KR(ee, Qe, je, le) {
-       return `\n        def "Geometry"\n        {\n        ${oR(ee,Qe,je,le)}\n        }\n        `
-     }
- ... (4 more removed lines; see GitHub link above)
+       return Rt
```

#### 18. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L13838-L13839` → after: `L196-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L196-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L196-L203) · [Before (L13838-L13839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L13838-L13839)

```diff
-       const Qe = ee.m;
-       return `( ${wR(Qe,0)}, ${wR(Qe,4)}, ${wR(Qe,8)}, ${wR(Qe,12)} )`
+       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       const ht = tt.scopes.filter((tt => tt !== Lt.db)),
+         Rt = tt => {
+           if (tt.scope === Lt.db) return ht.length;
+           const pt = ht.indexOf(tt.scope);
+           return -1 === pt ? ht.length + 1 : pt
+         };
+       return tt.shown.sets.filter((tt => kt(tt, pt))).sort(((tt, pt) => Rt(tt) - Rt(pt)))
```

#### 19. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L13843` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L207) · [Before (L13843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L13843)

```diff
-       return `(${ee[Qe+0]}, ${ee[Qe+1]}, ${ee[Qe+2]}, ${ee[Qe+3]})`
+       return tt.tiers.some((tt => tt.key === pt))
```

#### 20. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L13847-L13861` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L211-L212) · [Before (L13847-L13861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L13847-L13861)

```diff
-       const je = "Object_" + ee.uniqueId,
-         le = AR(Qe);
-       return `def Xform "${je}" (\n\tprepend references = @./geometries/Geometry_${ee.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${le}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    re … [truncated]
-     }
- 
-     function NR(ee) {
-       switch (ee) {
-         case he.c.TEXTURE_CLAMP_ADDRESSMODE:
-           return "clamp";
-         case he.c.TEXTURE_MIRROR_ADDRESSMODE:
-           return "mirror";
-         case he.c.TEXTURE_WRAP_ADDRESSMODE:
-         default:
-           return "repeat"
-       }
+       var ht;
+       return null !== (ht = tt.tiers.find((tt => tt.key === pt))) && void 0 !== ht ? ht : tt.face
```

#### 21. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L13864-L13865` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L215-L216) · [Before (L13864-L13865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L13864-L13865)

```diff
-     function PR(ee) {
-       return `(${ee.x}, ${ee.y})`
+     function ft(tt, pt) {
+       return tt.tiers.filter((tt => tt !== pt))
```

#### 22. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L13868-L13869` → after: `L219-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L219-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L219-L221) · [Before (L13868-L13869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L13868-L13869)

```diff
-     function mR(ee) {
-       return `(${ee.r}, ${ee.g}, ${ee.b})`
+     function Kt(tt, pt) {
+       var ht;
+       return null !== (ht = tt.find((tt => Ot(tt, pt)))) && void 0 !== ht ? ht : null
```

#### 23. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L13873-L13982` → after: `L225-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L225-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L225-L236) · [Before (L13873-L13982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L13873-L13982)

```diff
-       return "image/jpeg" === ee || "image/png" === ee
-     }
- 
-     function cR(ee, Qe, je, Me, ae, Re) {
-       const ne = ee.getInternalTexture().uniqueId + "_" + ee.invertY,
-         re = ee.mimeType || (0, Ye.c)(ee.getInternalTexture()?.url ?? ""),
-         oe = pR(re) ? re : "image/png",
-         Ke = "image/jpeg" === oe ? "jpg" : "png";
-       ae[ne] = {
-         texture: ee,
-         mimeType: oe,
-         ext: Ke
-       };
-       const ie = ee.coordinatesIndex > 0 ? "st" + ee.coordinatesIndex : "st",
-         Ae = new le.Vector2(ee.uScale, ee.vScale),
-         we = new le.Vector2(ee.uOffset, ee.vOffset),
- ... (94 more removed lines; see GitHub link above)
+       var pt, ht;
+       let Lt = null;
+       for (const bt of tt) {
+         var Rt;
+         const {
+           next: tt
+         } = bt;
+         if (!tt || !(0, At.s)(tt)) continue;
+         const pt = null === (Rt = Lt) || void 0 === Rt ? void 0 : Rt.next;
+         (!pt || (0, At.f)(tt, pt) < 0) && (Lt = bt)
+       }
+       return null !== (pt = null === (ht = Lt) || void 0 === ht ? void 0 : ht.key) && void 0 !== pt ? pt : null
```

#### 24. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L13985-L14002` → after: `L239-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L239-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L239-L247) · [Before (L13985-L14002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L13985-L14002)

```diff
-     function SR(ee) {
-       ee.computeWorldMatrix(!0);
-       const Qe = ee.getWorldMatrix().clone(),
-         je = ee.yE().useRightHandedSystem;
-       let le = ee.material?._getEffectiveOrientation(ee) ?? ee.sideOrientation,
-         Re = !je,
-         ne = ee.parent;
-       for (; ne;) {
-         if (Jj(ne, je) && null === ne.parent) {
-           je || (Qe.multiplyToRef(ne.getWorldMatrix().invert(), Qe), le = le === ae.b.ClockWiseSideOrientation ? ae.b.CounterClockWiseSideOrientation : ae.b.ClockWiseSideOrientation), Re = !1;
-           break
-         }
-         ne = ne.parent
-       }
-       return Qe.determinant() < 0 && Me.Tools.Warn(`Mesh ${ee.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
-         matrix: Qe,
- ... (2 more removed lines; see GitHub link above)
+     function qt(tt, pt) {
+       var ht, Lt, Rt, bt, Ut;
+       let et = null;
+       for (const At of pt) {
+         const tt = Gt(At);
+         null !== tt && (null === et || tt > et.at) && (et = {
+           key: At.key,
+           at: tt
+         })
```

#### 25. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14005-L14096` → after: `L271-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L271-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L271-L304) · [Before (L14005-L14096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L14005-L14096)

```diff
-     async function hR(ee, Qe, je) {
-       const ae = {
-         fflateUrl: "https://unpkg.com/fflate@0.8.2",
-         includeAnchoringProperties: !0,
-         anchoringType: "plane",
-         planeAnchoringAlignment: "horizontal",
-         modelFileName: "model.usda",
-         precision: 5,
-         exportCamera: !1,
-         cameraSensorWidth: 35,
-         ...Qe
-       };
-       "undefined" === typeof fflate && await Me.Tools.LoadScriptAsync(ae.fflateUrl);
-       const Re = {};
-       Re[ae.modelFileName] = null;
-       let ne = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
- ... (76 more removed lines; see GitHub link above)
+   },
+   45745: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => mt,
+       h: () => et,
+       i: () => Ot
+     });
+     var Lt = ht(64),
+       Rt = ht(45720);
+ 
+     function At(tt) {
+       let {
+         achRarities: pt
+       } = tt;
+       return new Map(Object.entries(pt).map((tt => {
+         let [pt, {
+ ... (18 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14098-L14165` → after: `L306-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L306-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L306-L309) · [Before (L14098-L14165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L14098-L14165)

```diff
-     var GR = je(45518);
-     class FR {
-       static Export(ee) {
-         let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
-           je = arguments.length > 2 ? arguments[2] : void 0;
-         if (!ee || 0 === ee.bones.length) throw new Error("Invalid or empty skeleton provided");
-         let le = Qe;
-         Qe && 0 !== Qe.length || (le = ee.animations.map((ee => ee.name)));
-         let Me = null;
-         for (const re of le) {
-           const Qe = ee.getAnimationRange(re);
-           Qe && (Me = Me ? new GR.e("animation-range", Math.min(Me.from, Qe.from), Math.max(Me.to, Qe.to)) : Qe)
-         }
-         if (!Me && (ee.animations.length > 0 && (Me = ee.getAnimationRange(ee.animations[0].name)), !Me)) throw new Error("No animation range found in skeleton");
-         const ae = je || 1 / (ee.animations[0]?.framePerSecond || 30),
-           Re = this._BuildBoneHierarchy(ee, le);
- ... (52 more removed lines; see GitHub link above)
+     const kt = new class {
+       constructor(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
+         this.fetchRarities = tt, this.now = pt, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
```

#### 27. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14167-L14173` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L311-L312) · [Before (L14167-L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L14167-L14173)

```diff
-       static _GetBoneOffset(ee) {
-         try {
-           if (!ee.getParent()) return ee.getRestMatrix().getTranslation();
-           return ee.getLocalMatrix().getTranslation()
-         } catch (Qe) {
-           return le.Qf.Zero()
-         }
+       get() {
+         return this.rarities
```

#### 28. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14175-L14179` → after: `L314-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L314-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L314-L316) · [Before (L14175-L14179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L14175-L14179)

```diff
-       static _ExportMotionData(ee, Qe, je, le) {
-         let Me = "";
-         for (let ae = 0; ae < Qe; ae++) {
-           const Qe = [];
-           this._CollectFrameValues(ee, ae + je, Qe, le), Me += Qe.map((ee => ee.toFixed(6))).join(" ") + "\n"
+       subscribe(tt) {
+         return this.listeners.add(tt), () => {
+           this.listeners.delete(tt)
```

#### 29. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14183-L14196` → after: `L319-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L319-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L319-L327) · [Before (L14183-L14196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L14183-L14196)

```diff
-       static _CollectFrameValues(ee, Qe, je, le) {
-         for (const Me of ee)
-           if (!this._IsEndSite(Me)) {
-             if (Me.hasPositionChannels) {
-               const ee = this._GetPositionAtFrameIndex(Me.positionKeys, Qe);
-               je.push(ee.x, ee.y, ee.z)
-             }
-             if (Me.hasRotationChannels) {
-               const ee = this._GetRotationAtFrameIndex(Me.rotationKeys, Qe),
-                 le = this._QuaternionToEuler(ee);
-               je.push(le.z, le.x, le.y)
-             }
-             Me.children.length > 0 && this._CollectFrameValues(Me.children, Qe, je, le)
-           }
+       load() {
+         const tt = this.now();
+         this.mocked || this.fetching || null !== this.fetchedAtMs && tt - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = tt, this.fetchRarities().then((tt => {
+           this.mocked || this.set(At(tt))
+         }), (tt => {
+           console.error("Failed to load achievement rarities", tt)
+         })).finally((() => {
+           this.fetching = !1
+         })))
```

#### 30. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14198-L14200` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L329-L330) · [Before (L14198-L14200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L14198-L14200)

```diff
-       static _GetPositionAtFrameIndex(ee, Qe) {
-         if (0 === ee.length) return le.Qf.Zero();
-         return ee[Math.max(0, Math.min(Qe, ee.length - 1))].value.clone()
+       setMock(tt) {
+         this.mocked = !0, this.set(At(tt))
```

#### 31. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14202-L14204` → after: `L332-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L332-L334) · [Before (L14202-L14204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L14202-L14204)

```diff
-       static _GetRotationAtFrameIndex(ee, Qe) {
-         if (0 === ee.length) return le.Quaternion.Identity();
-         return ee[Math.max(0, Math.min(Qe, ee.length - 1))].value.clone()
+       set(tt) {
+         this.rarities = tt;
+         for (const pt of this.listeners) pt()
```

#### 32. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14206-L14212` → after: `L336-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L336-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L336-L386) · [Before (L14206-L14212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L14206-L14212)

```diff
-       static _QuaternionToEuler(ee) {
-         const Qe = new le.Matrix;
-         ee.toRotationMatrix(Qe);
-         const je = Qe.m;
-         let ae, Re, ne;
-         const Ye = Math.sqrt(je[0] * je[0] + je[1] * je[1]);
-         return Ye > Uj.c ? (ae = Math.atan2(je[6], je[10]), Re = Math.atan2(-je[2], Ye), ne = Math.atan2(je[1], je[0])) : (ae = Math.atan2(-je[9], je[5]), Re = Math.atan2(-je[2], Ye), ne = 0), new le.Qf(Me.Tools.ToDegrees(ae), Me.Tools.ToDegrees(Re), Me.Tools.ToDegrees(ne))
+     }((async () => bt.d.makeSocialApiRequest("/social/get-achievement-rarity", await Ut.userContextManager.getCurrentUserContext())));
+ 
+     function mt() {
+       const [tt, pt] = (0, Lt.useState)((() => kt.get()));
+       return (0, Lt.useEffect)((() => (kt.load(), pt(kt.get()), kt.subscribe((() => {
+         pt(kt.get())
+       })))), []), tt
+     }
+     const Tt = (0, Lt.createContext)(null);
+ 
+     function Ot() {
+       const tt = (0, Lt.useContext)(Tt),
+         {
+           gameState: pt
+         } = (0, Gt.l)(["gameState"]),
+         {
+ ... (35 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14217` → after: `L391-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L391-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L391-L398) · [Before (L14217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L14217)

```diff
-       return "string" === typeof ee?.name
+       let {
+         retiresAt: pt
+       } = tt;
+       return void 0 === pt ? null : Date.parse(pt)
+     }
+ 
+     function Ot(tt) {
+       return tt.hidesCountdown ? null : Tt(tt)
```

#### 34. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14223` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L402) · [Before (L14223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L14223)

```diff
-       Object.prototype.hasOwnProperty.call(ee.metadata, tR) || (ee.metadata[tR] = []), ee.metadata[tR].push(Qe)
+       return (0, Rt.gb)(tt, pt) ? null : Ot(tt)
```

#### 35. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14226-L14228` → after: `L405-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L405-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L405-L409) · [Before (L14226-L14228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L14226-L14228)

```diff
-     function LR(ee) {
-       return (Qe, je) => {
-         Qe[BR] = ee
+     function ft(tt, pt) {
+       let ht = null;
+       for (const Lt of tt.tiers) {
+         const tt = null === Lt.unlockedAt ? rt(Lt.definition, pt) : null;
+         null !== tt && (null === ht || tt < ht) && (ht = tt)
```

#### 36. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14232-L14237` → after: `L414-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L414-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L414-L419) · [Before (L14232-L14237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L14232-L14237)

```diff
-     function TR() {
-       return (ee, Qe) => zR(Qe, {
-         kind: "none",
-         prop: String(Qe.name),
-         ignore: !0
-       })
+     function Kt(tt) {
+       const pt = Object.values(tt.achievements).map((tt => {
+         var pt;
+         return null !== (pt = Ot(tt)) && void 0 !== pt ? pt : Number.NaN
+       }));
+       return pt.length > 0 && !Number.isNaN(pt[0]) && pt.every((tt => tt === pt[0])) ? pt[0] : null
```

#### 37. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14241-L14245` → after: `L423-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L423-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L423-L425) · [Before (L14241-L14245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L14241-L14245)

```diff
-       return (Qe, je) => zR(je, {
-         kind: "attr",
-         prop: String(je.name),
-         ...ee
-       })
+       if (void 0 === tt.retiresAt) return null;
+       const pt = void 0 === tt.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(tt.addedAt);
+       return Math.max(pt, Date.parse(tt.retiresAt) - kt)
```

#### 38. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14248-L14252` → after: `L428-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L428-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L428-L439) · [Before (L14248-L14252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L14248-L14252)

```diff
-     function qR(ee) {
-       return (Qe, je) => zR(je, {
-         kind: "elem",
-         prop: String(je.name),
-         ...ee
+     function qt(tt, pt, ht, Lt) {
+       let {
+         definition: At,
+         unlockedAt: Ut
+       } = ht;
+       const Gt = null === Ut ? rt(At, Lt) : null,
+         et = null === Gt ? null : mt(Gt, Lt);
+       if (null !== et) return (0, bt.m)(tt, pt, et);
+       if (!(0, Rt.gb)(At, Lt)) return null;
+       const kt = it(At);
+       return null === kt ? tt("achievements:limitedTime") : tt("achievements:limitedTimeOn", {
+         date: (0, bt.g)(pt, kt)
```

#### 39. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14256-L14263` → after: `L443-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L443-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L443-L449) · [Before (L14256-L14263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L14256-L14263)

```diff
-     function JR(ee) {
-       const Qe = "function" === typeof ee ? ee : ee?.constructor,
-         je = Qe?.[Symbol.metadata];
-       if (!je) return [];
-       const le = [];
-       let Me = je;
-       for (; Me;) Object.prototype.hasOwnProperty.call(Me, tR) && le.push(...Me[tR]), Me = Object.getPrototypeOf(Me);
-       return le
+     function ot(tt, pt, ht) {
+       const Lt = Object.keys(pt.achievements).filter((tt => (0, Rt.gb)(pt.achievements[tt], ht))).map((ht => (0, Ut.j)(tt, pt, ht))).filter((tt => null !== tt.unlockedAt)),
+         bt = Object.keys(pt.counters).map((tt => ({
+           counter: tt,
+           ids: (0, Rt.M)(pt, tt)
+         })));
+       return (0, At.e)(Lt, bt)
```

#### 40. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14266-L14268` → after: `L452-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L452-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L452-L465) · [Before (L14266-L14268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L14266-L14268)

```diff
-     function WR(ee) {
-       const Qe = ee?.constructor?.[BR];
-       return Qe || void 0
+     function It(tt, pt) {
+       const ht = [],
+         Lt = [];
+       for (const Rt of tt.shown.sets) {
+         const bt = ot(tt, Rt, pt);
+         0 !== bt.length && ((0, At.C)(Rt, pt) ? ht.push(...bt) : Lt.push({
+           set: Rt,
+           badges: bt
+         }))
+       }
+       return ht.length > 0 ? [{
+         set: null,
+         badges: ht
+       }, ...Lt] : Lt
```

#### 41. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14272` → after: `L469-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L469-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L469-L484) · [Before (L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L14272)

```diff
-       return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(ee)
+       const [pt, ht] = (0, Lt.useState)(Date.now);
+       let At = Number.POSITIVE_INFINITY;
+       for (const Lt of tt)
+         for (const tt of Object.values(Lt.achievements)) {
+           const ht = (0, Rt.gb)(tt, pt) ? null : Tt(tt);
+           At = Math.min(At, null !== ht && void 0 !== ht ? ht : Number.POSITIVE_INFINITY)
+         }
+       return (0, Lt.useEffect)((() => {
+         if (At === Number.POSITIVE_INFINITY) return;
+         const tt = setTimeout((() => {
+           ht(Date.now())
+         }), Math.min(Gt, At - pt));
+         return () => {
+           clearTimeout(tt)
+         }
+       }), [pt, At]), pt
```

#### 42. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14276-L14294` → after: `L510-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L510-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L510-L519) · [Before (L14276-L14294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L14276-L14294)

```diff
-       if (gR(ee)) return ee;
-       const Qe = (ee ?? "").trim();
-       if (!Qe) return {
-         name: ""
-       };
-       const je = Qe.indexOf(":");
-       if (-1 === je) return {
-         name: Qe
-       };
-       if (-1 !== Qe.indexOf(":", je + 1)) return {
-         name: Qe
-       };
-       const le = Qe.slice(0, je),
-         Me = Qe.slice(je + 1);
-       return CR(le) && CR(Me) ? {
-         ns: le,
- ... (3 more removed lines; see GitHub link above)
+       let pt = kt.get(tt);
+       if (!pt) {
+         pt = new Map;
+         for (const ht of (0, Rt.$)(tt)) ht.ids.forEach(((tt, Lt) => {
+           pt.set(tt, {
+             index: Lt + 1,
+             count: ht.ids.length
+           })
+         }));
+         kt.set(tt, pt)
```

#### 43. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14299` → after: `L525-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L525-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L525-L527) · [Before (L14299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L14299)

```diff
-       return Qe ? `${Qe}:${ee}` : ee
+       var ht;
+       const Lt = null === (ht = pt.progress) || void 0 === ht ? void 0 : ht.counter;
+       return tt.scope === Rt.db && void 0 !== Lt && Rt.z.includes(Lt)
```

#### 44. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14312-L14313` → after: `L530-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L530-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L530-L540) · [Before (L14312-L14313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L14312-L14313)

```diff
-     function bR(ee) {
-       const Qe = ee?.eps ?? HR.eps;
+     function Ot(tt, pt, ht) {
+       var Ut, Gt, et, kt;
+       const Ot = pt.achievements[ht],
+         rt = (0, At.i)(pt.scope, ht),
+         ft = Object.hasOwn(tt.unlocks, rt) ? tt.unlocks[rt] : null,
+         Kt = null !== ft && !Object.hasOwn(tt.claims, rt),
+         it = null !== (Ut = null === (Gt = Ot.progress) || void 0 === Gt ? void 0 : Gt.target) && void 0 !== Ut ? Ut : 0,
+         qt = Ot.progress && (0, At.i)(pt.scope, Ot.progress.counter),
+         ot = qt && Object.hasOwn(tt.counters, qt) ? tt.counters[qt] : 0,
+         It = void 0 !== tt.otherPlayer,
+         Qt = !It && null === ft && void 0 !== Ot.progress && it > 1;
```

#### 45. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14315-L14322` → after: `L542-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L542-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L542-L563) · [Before (L14315-L14322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L14315-L14322)

```diff
-         eps: Qe,
-         maxDecimalsCap: ee?.maxDecimalsCap ?? HR.maxDecimalsCap,
-         trimTrailingZeros: ee?.trimTrailingZeros ?? HR.trimTrailingZeros,
-         fixedDecimals: ee?.fixedDecimals,
-         allowScientific: ee?.allowScientific ?? HR.allowScientific,
-         snapNearZero: ee?.snapNearZero ?? HR.snapNearZero,
-         zeroThreshold: ee?.zeroThreshold ?? Qe,
-         perAttributeEps: ee?.perAttributeEps
+         key: rt,
+         scope: pt.scope,
+         id: ht,
+         definition: Ot,
+         difficulty: (0, Rt.L)(Ot),
+         xp: (0, Rt.ab)(Ot),
+         unlockedAt: ft,
+         undated: It && null !== ft,
+         toClaim: Kt,
+         claimableHere: Kt && bt.g.isClaimableIn(rt, tt.rewardScopes),
+         reward: bt.g.getReward(rt),
+         progress: Qt ? {
+           value: Math.min(ot, it),
+           target: it
+         } : null,
+         tier: null !== (et = mt(pt).get(ht)) && void 0 !== et ? et : null,
+ ... (6 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14326` → after: `L567-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L567-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L567-L570) · [Before (L14326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L14326)

```diff
-     function dR(ee) {
+     function rt(tt, pt, ht) {
+       var Rt, At;
+       const et = (0, Lt.g)();
+       for (const Lt of pt.achUnlocked) et[Lt] = 0;
```

#### 47. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14328-L14350` → after: `L572-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L572-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L572-L590) · [Before (L14328-L14350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L14328-L14350)

```diff
-         number: bR(ee?.number)
-       }
-     }
-     class kR {
-       constructor(ee) {
-         if (this.o = ee, this._o = ee.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
-       }
-       toString(ee) {
-         if (!Number.isFinite(ee)) throw new Error(`Cannot format non-finite number: ${ee}`);
-         const Qe = this._o,
-           je = this._clampInt(Qe.maxDecimalsCap ?? 15, 0, 20),
-           le = Qe.trimTrailingZeros ?? !0,
-           Me = Qe.snapNearZero ?? !0,
-           ae = Qe.zeroThreshold ?? Qe.eps,
-           Re = 1 / Qe.eps;
-         let ne, Ye = Math.round(ee * Re) / Re;
- ... (7 more removed lines; see GitHub link above)
+         hasRecord: !0,
+         releasedScopes: ht,
+         shown: (0, Ut.c)(bt.g, ht).shown,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: et,
+         claims: et,
+         counters: (0, Lt.g)(),
+         xp: null !== (Rt = tt.achXp) && void 0 !== Rt ? Rt : 0,
+         level: (0, Gt.g)(null !== (At = tt.achXp) && void 0 !== At ? At : 0),
+         unclaimed: [],
+         claimable: [],
+         showcase: tt.achShowcase,
+         creatorGames: [],
+         creatorSet: null,
+         companions: (0, Lt.g)(),
+ ... (3 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14354-L14363` → after: `L594-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L594-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L594-L596) · [Before (L14354-L14363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L14354-L14363)

```diff
-     function OR(ee) {
-       return ee instanceof Date
-     }
- 
-     function XR(ee) {
-       return "string" === typeof ee
-     }
- 
-     function xR(ee) {
-       return "string" === typeof ee || "number" === typeof ee || "boolean" === typeof ee || "bigint" === typeof ee || OR(ee)
+     function ft(tt, pt) {
+       var ht, Rt, At;
+       return null !== (ht = (0, Lt.b)(null !== (Rt = null === (At = tt.otherPlayer) || void 0 === At ? void 0 : At.secrets) && void 0 !== Rt ? Rt : {}, pt)) && void 0 !== ht ? ht : 0
```

#### 49. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14367-L14590` → after: `L600-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L600-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L600-L602) · [Before (L14367-L14590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L14367-L14590)

```diff
-       return "number" === typeof ee || "boolean" === typeof ee || "bigint" === typeof ee || OR(ee)
-     }
-     class VR {
-       constructor(ee, Qe) {
-         this._ns = new Map, this._prefixCount = 0, this._builder = ee, this._format = dR(Qe), this._nFmt = new kR(this._format)
-       }
-       withNamespace() {
-         for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
-         for (const le of Qe) this._assignNamespace(le);
-         return this
-       }
-       serialize(ee, Qe) {
-         if (!(Qe = Qe ?? WR(ee))) throw new Error("can not find name for given object");
-         const je = yR(Qe);
-         je.ns && this._assignNamespace(je.ns, "xmlns"), this._gatherNamespaces(ee, new WeakSet);
-         const le = this._builder.ele(null, je.name);
- ... (208 more removed lines; see GitHub link above)
+       const pt = new Map;
+       for (const {
+           definition: Lt
```

#### 50. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14593-L14902` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L608) · [Before (L14593-L14902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L14593-L14902)

```diff
-       _ensurePrefixDeclared(ee, Qe) {
-         const je = this._lookupPrefix(Qe);
-         if (je) return je;
-         if (ee.closed) throw new Error(`can not declare namespace after start tag closed for <${ee.name}>`);
-         const le = this._allocPrefix(ee);
-         return this._writeAttStr(`${uR.Xmlns}:${le}`, Qe), this._registerNamespace(ee, le, Qe), le
-       }
-       _closeOpenTagIfNeeded(ee) {
-         ee.closed || (this._w.write(uR.CloseTag), ee.closed = !0)
-       }
-     }
-     DR.Context = class {
-       constructor(ee, Qe) {
-         this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = ee, this.depth = Qe
-       }
-     };
- ... (294 more removed lines; see GitHub link above)
+       return [...pt]
```

#### 51. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14904-L15888` → after: `L610-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L610-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L610-L614) · [Before (L14904-L15888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L14904-L15888)

```diff
-     let Fn = (() => {
-         let ee, Qe, je, le, Me, ae = [LR({
-             ns: jn,
-             name: "model"
-           })],
-           Re = [],
-           ne = [],
-           Ye = [],
-           re = [],
-           oe = [],
-           Ke = [],
-           ie = [];
-         Qe = class {
-           constructor() {
-             this.unit = (0, Fe.k)(this, ne, an.millimeter), this.requiredextensions = ((0, Fe.k)(this, Ye), (0, Fe.k)(this, re, void 0)), this.recommendedextensions = ((0, Fe.k)(this, oe), (0, Fe.k)(this, Ke, void 0)), this.metadata = (0, Fe.k)(this, ie)
-           }
- ... (969 more removed lines; see GitHub link above)
+ 
+     function it(tt, pt) {
+       const ht = (0, At.k)(pt),
+         Lt = ht && tt.shown.getAchievementSet(ht.scope);
+       return Lt && Object.hasOwn(Lt.achievements, ht.name) ? Ot(tt, Lt, ht.name) : null
```

#### 52. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L15890-L15896` → after: `L616-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L616-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L616-L618) · [Before (L15890-L15896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L15890-L15896)

```diff
-     class dn extends bn {
-       constructor(ee) {
-         super(ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rn.model), this._object.content = new Wn
-       }
-       withComponent(ee, Qe) {
-         return this._object.content.component.push(new Cn(ee, Qe)), this
-       }
+ 
+     function qt(tt, pt) {
+       return (0, et.f)(pt) || Object.hasOwn(tt.unlocks, pt)
```

#### 53. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L15898-L15939` → after: `L620-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L620-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L620-L623) · [Before (L15898-L15939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L15898-L15939)

```diff
-     class kn extends bn {
-       constructor(ee) {
-         super(ee, Rn.model)
-       }
-       withPostProcessHandlers(ee, Qe) {
-         return this._vh = ee, this._th = Qe, this
-       }
-       withData(ee) {
-         return this._object.content = this._buildMesh(ee), this
-       }
-       withMaterial(ee, Qe) {
-         return this._object.pid = ee, this._object.pindex = Qe, this
-       }
-       _buildMesh(ee) {
-         const Qe = this._buildVertices(ee.positions),
-           je = this._buildTriangle(ee.indices);
- ... (26 more removed lines; see GitHub link above)
+ 
+     function ot(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       return Object.keys(pt.achievements).map((ht => Ot(tt, pt, ht))).filter((pt => qt(tt, pt.key) && (!(0, Rt.gb)(pt.definition, ht) || null !== pt.unlockedAt)))
```

#### 54. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L15941-L15951` → after: `L625-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L625-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L625-L637) · [Before (L15941-L15951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L15941-L15951)

```diff
-     class On {
-       constructor(ee) {
-         this._m = new yn(ee)
-       }
-       withColor(ee, Qe) {
-         this._m.base = this._m.base ?? [];
-         let je = this._m.base.find((Qe => Qe.name.toLowerCase() === ee.toLowerCase()));
-         return je ? (je.displaycolor = this._rgbaToHex(Qe), this) : (je = new In(ee, this._rgbaToHex(Qe)), this._m.base.push(je), this)
-       }
-       build() {
-         return this._m
+ 
+     function It(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
+         Lt = 0,
+         bt = 0,
+         Ut = 0;
+       const Gt = [];
+       for (const et of (0, Rt.cb)(pt, ht)) {
+         const ht = (0, At.i)(pt.scope, et);
+         if (!qt(tt, ht)) continue;
+         Gt.push(et);
+         const kt = (0, Rt.ab)(pt.achievements[et]);
+         Ut += kt, Object.hasOwn(tt.unlocks, ht) && (Lt++, bt += Object.hasOwn(tt.claims, ht) ? kt : 0)
```

#### 55. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L15953-L15961` → after: `L639-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L639-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L639-L650) · [Before (L15953-L15961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L15953-L15961)

```diff
-       _rgbaToHex(ee) {
-         const Qe = ee => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(ee, 1 / 2.2)))),
-           je = Qe(ee.r).toString(16).padStart(2, "0").toUpperCase(),
-           le = Qe(ee.g).toString(16).padStart(2, "0").toUpperCase(),
-           Me = Qe(ee.b).toString(16).padStart(2, "0").toUpperCase();
-         if ("number" === typeof ee.a) {
-           return `#${je}${le}${Me}${Math.round(Math.min(255,Math.max(0,255*ee.a))).toString(16).padStart(2,"0").toUpperCase()}`
-         }
-         return `#${je}${le}${Me}`
+       return Lt = Math.min(Gt.length, Lt + ft(tt, pt.scope)), {
+         scope: pt.scope,
+         unlocked: Lt,
+         total: Gt.length,
+         toClaim: tt.unclaimed.filter((tt => {
+           const ht = (0, At.k)(tt);
+           return (null === ht || void 0 === ht ? void 0 : ht.scope) === pt.scope && Gt.includes(ht.name)
+         })).length,
+         earnedXp: bt,
+         totalXp: Ut,
+         fraction: 0 === Gt.length ? 0 : Lt / Gt.length,
+         mastered: Gt.length > 0 && Lt === Gt.length
```

#### 56. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L15964-L15993` → after: `L653-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L653-L655) · [Before (L15964-L15993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L15964-L15993)

```diff
-     class Xn {
-       constructor() {
-         this._model = new Fn, this._objects = new Map
-       }
-       withMetaData(ee, Qe, je, le) {
-         return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new gn(ee, Qe, je, le)), this
-       }
-       withMaterial(ee) {
-         return ee instanceof On && (ee = ee.build()), ee && (this._model.resources = this._model.resources ?? new Bn, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(ee)), this
-       }
-       withMesh(ee) {
-         return ee instanceof kn && (ee = ee.build()), this._model.resources = this._model.resources ?? new Bn, this._model.resources.object.push(ee), this
-       }
-       withComponents(ee) {
-         return ee instanceof dn && (ee = ee.build()), this._model.resources = this._model.resources ?? new Bn, this._model.resources.object.push(ee), this
-       }
- ... (14 more removed lines; see GitHub link above)
+ 
+     function Qt(tt) {
+       return null === tt.progress ? 0 : tt.progress.value / tt.progress.target
```

#### 57. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L15995-L16018` → after: `L657-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L657-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L657-L659) · [Before (L15995-L16018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L15995-L16018)

```diff
-     Xn.KnownMetaSet = new Set(Fn.KnownMeta.map((ee => ee.toLowerCase())));
-     class xn {
-       withContentType(ee) {
-         this._cts || (this._cts = new mn);
-         const Qe = this._cts.items;
-         return Qe.some((Qe => Qe.ext === ee.ext && Qe.ct === ee.ct)) || Qe.push(ee), this
-       }
-       withRelationship(ee) {
-         this._rs || (this._rs = new cn);
-         const Qe = this._rs.items;
-         return Qe.some((Qe => Qe.id === ee.id)) || Qe.push(ee), this.withContentType(new pn("rels", rn.Relationships)), this
-       }
-       withModel(ee) {
-         return ee instanceof Xn && (ee = ee.build()), this._m = ee, this.withContentType(new pn("model", rn.Model)), this
-       }
-       build() {
- ... (8 more removed lines; see GitHub link above)
+ 
+     function Yt(tt) {
+       return null === tt.unlockedAt && !tt.hidden && !(0, Rt.gb)(tt.definition) && null !== tt.progress && tt.progress.value > 0
```

#### 58. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L16020-L16059` → after: `L661-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L661-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L661-L663) · [Before (L16020-L16059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L16020-L16059)

```diff
-     class En {
-       constructor(ee) {
-         this._o = ee
-       }
-       get options() {
-         return this._o
-       }
-       async serializeAsync(ee) {
-         const Qe = await this.ensureZipLibReadyAsync();
-         if (!Qe) return;
-         const je = Qe.Zip,
-           le = Qe.ZipDeflate;
-         if (!je || !le) throw new Error("fflate Zip / ZipDeflate not available");
-         const Me = function(ee, Qe, je) {
-           const Me = new le(Qe, {
-             level: 6
- ... (24 more removed lines; see GitHub link above)
+ 
+     function Bt(tt, pt) {
+       return Qt(pt) - Qt(tt) || tt.xp - pt.xp
```

#### 59. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L16061-L16073` → after: `L665-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L665-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L665-L678) · [Before (L16061-L16073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L16061-L16073)

```diff
-     class Vn {
-       static async SerializeToMemoryAsync(ee) {
-         const Qe = new Array;
-         let je = 0;
-         for (var le = arguments.length, Me = new Array(le > 1 ? le - 1 : 0), ae = 1; ae < le; ae++) Me[ae - 1] = arguments[ae];
-         if (await ee.serializeAsync((function(ee, le, Me) {
-             Qe.push(le), je += le.length
-           }), ...Me), !je) return;
-         const Re = new Uint8Array(je);
-         let ne = 0;
-         for (const Ye of Qe) Re.set(Ye, ne), ne += Ye.length;
-         return Re
-       }
+     const Dt = [
+       [10, "X"],
+       [9, "IX"],
+       [5, "V"],
+       [4, "IV"],
+       [1, "I"]
+     ];
+ 
+     function Mt(tt) {
+       let pt = tt,
+         ht = "";
+       for (const [Lt, Rt] of Dt)
+         for (; pt >= Lt;) ht += Rt, pt -= Lt;
+       return ht
```

#### 60. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L16075-L16091` → after: `L680-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L680-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L680-L692) · [Before (L16075-L16091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L16075-L16091)

```diff
-     class un {}
-     un.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
-     class Zn {
-       constructor() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
-           je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-         this._from = ee, this._to = Qe, this._step = je, this._i = ee
-       }
-       next() {
-         if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
-         const ee = this._i;
-         return this._i += this._step, ee
-       }
-       reset() {
-         return this._i = this._from, this
- ... (1 more removed lines; see GitHub link above)
+   },
+   40956: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Rt,
+       e: () => Lt,
+       f: () => Ut
+     });
+     const Lt = "Plugin|Achievements",
+       Rt = 8,
+       At = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
+ 
+     function bt(tt) {
+       return "object" === typeof tt && null !== tt && !Array.isArray(tt)
```

#### 61. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L16093-L16192` → after: `L694-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L694-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L694-L696) · [Before (L16093-L16192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L16093-L16192)

```diff
-     class Dn extends En {
-       constructor() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         super({
-           ...Dn.DefaultOptions,
-           ...ee
-         })
-       }
-       toModel(ee) {
-         for (var Qe = arguments.length, je = new Array(Qe > 1 ? Qe - 1 : 0), le = 1; le < Qe; le++) je[le - 1] = arguments[le];
-         je = je.filter((ee => ee instanceof rl.e || ee instanceof Ae.c));
-         const Me = new Zn,
-           ae = ee,
-           Re = new Map,
-           ne = this.options.exportInstances ? [] : null;
-         for (let Ye = 0; Ye < je.length; Ye++) {
- ... (84 more removed lines; see GitHub link above)
+ 
+     function Ut(tt) {
+       return bt(tt) && At.includes(tt.achKind) ? tt : (console.warn("Ignored a malformed achievements message"), null)
```

#### 62. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L16194-L16198` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/297.js#L698-L699) · [Before (L16194-L16198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/297.js#L16194-L16198)

```diff
-     Dn.DefaultOptions = {
-       unit: an.meter,
-       exportInstances: !1
-     }, Dn._PositionKind = "position", Dn._R_BJS_TO_3MF = ye.b.RotationX(Math.PI / 2).multiply(ye.b.Scaling(1, -1, 1))
-   }
+   },
+   45809: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/298.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/298.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89)

#### 1. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L4)

```diff
-   40933: (ee, Qe, je) => {
+   41063: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L6-L1905` → after: `L6-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L6-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L6-L35) · [Before (L6-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L6-L1905)

```diff
-       b: () => Me
-     });
-     var le = je(40942);
-     class Me {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
-       }
-     }
-     Me.Instances = [], Me.OnEnginesDisposedObservable = new le.e, Me._LastCreatedScene = null, Me.UseFallbackTexture = !0, Me.FallbackTexture = ""
-   },
-   40930: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => le
- ... (1884 more removed lines; see GitHub link above)
+       b: () => Qt,
+       e: () => It
+     });
+     var Lt = ht(3705),
+       Rt = ht(1760),
+       At = ht(64),
+       bt = ht(8831),
+       Ut = ht(3667),
+       Gt = ht(1516),
+       et = ht(2391),
+       kt = ht(2353),
+       mt = ht(1762),
+       Tt = ht(1418),
+       Ot = ht(41068),
+       rt = ht(1330),
+       ft = ht.n(rt),
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1908` → after: `L141-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L141-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L141-L187) · [Before (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L1908)

```diff
-     we._V8PerformanceHack = new we(.5, .5, .5, .5);
+     const Yt = (0, At.memo)((function(tt) {
+       let {
+         children: pt,
+         restedEffect: ht,
+         nk: Lt,
+         setChosenRestedEffect: Rt
+       } = tt;
+       return ht === Lt ? (0, ot.jsx)(mt.m, {
+         onClick: tt => {
+           tt.stopPropagation()
+         },
+         children: pt
+       }) : (0, ot.jsx)(mt.h, {
+         onClick: tt => {
+           Rt(ht), tt.stopPropagation()
+         },
+ ... (31 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1926-L1964` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L190) · [Before (L1926-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L1926-L1964)

```diff
-         this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, ae.e.MatrixTrackPrecisionChange && ae.e.MatrixTrackedMatrices.push(this), this._m = new ae.e.MatrixCurrentType(16), this.markAsUpdated()
-       }
-       isIdentity() {
-         if (this._isIdentityDirty) {
-           this._isIdentityDirty = !1;
-           const ee = this._m;
-           this._isIdentity = 1 === ee[0] && 0 === ee[1] && 0 === ee[2] && 0 === ee[3] && 0 === ee[4] && 1 === ee[5] && 0 === ee[6] && 0 === ee[7] && 0 === ee[8] && 0 === ee[9] && 1 === ee[10] && 0 === ee[11] && 0 === ee[12] && 0 === ee[13] && 0 === ee[14] && 1 === ee[15]
-         }
-         return this._isIdentity
-       }
-       isIdentityAs3x2() {
-         return this._isIdentity3x2Dirty && (this._isIdentity3x2Dirty = !1, 1 !== this._m[0] || 1 !== this._m[5] || 1 !== this._m[15] || 0 !== this._m[1] || 0 !== this._m[2] || 0 !== this._m[3] || 0 !== this._m[4] || 0 !== this._m[6] || 0 !== this._m[7] || 0 !== this._m[8] || 0 != … [truncated]
-       }
-       determinant() {
-         if (!0 === this._isIdentity) return 1;
-         const ee = this._m,
- ... (23 more removed lines; see GitHub link above)
+         this.lostAtMs = null
```

#### 5. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1966-L1999` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L192-L193) · [Before (L1966-L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L1966-L1999)

```diff
-       toString() {
-         return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
-       }
-       toArray() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         if (!ee) return this._m;
-         const je = this._m;
-         for (let le = 0; le < 16; le++) ee[Qe + le] = je[le];
-         return this
-       }
-       XRe() {
-         return this._m
-       }
-       wK(ee) {
-         let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
- ... (18 more removed lines; see GitHub link above)
+       update(tt, pt) {
+         return tt ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= pt, pt - this.lostAtMs >= 250)
```

#### 6. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2002-L2052` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L196) · [Before (L2002-L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2002-L2052)

```diff
-         return fe.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
-       }
-       add(ee) {
-         const Qe = new fe;
-         return this.addToRef(ee, Qe), Qe
-       }
-       addToRef(ee, Qe) {
-         const je = this._m,
-           le = Qe._m,
-           Me = ee.m;
-         for (let ae = 0; ae < 16; ae++) le[ae] = je[ae] + Me[ae];
-         return Qe.markAsUpdated(), Qe
-       }
-       addToSelf(ee) {
-         const Qe = this._m,
-           je = ee.m;
- ... (35 more removed lines; see GitHub link above)
+         this.lostAtMs = null
```

#### 7. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2054-L2224` → after: `L198-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L198-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L198-L201) · [Before (L2054-L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2054-L2224)

```diff
-       subtractFromFloatsToRef() {
-         for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
-         const le = Qe.pop(),
-           Me = this._m,
-           ae = le._m,
-           Re = Qe;
-         for (let ne = 0; ne < 16; ne++) ae[ne] = Me[ne] - Re[ne];
-         return le.markAsUpdated(), le
-       }
-       invertToRef(ee) {
-         return !0 === this._isIdentity ? (fe.IdentityToRef(ee), ee) : ((0, Ye.h)(this, ee.XRe()) ? ee.markAsUpdated() : ee.fC(this), ee)
-       }
-       addAtIndex(ee, Qe) {
-         return this._m[ee] += Qe, this.markAsUpdated(), this
-       }
-       multiplyAtIndex(ee, Qe) {
- ... (155 more removed lines; see GitHub link above)
+     }
+     class jt {
+       constructor(tt, pt) {
+         this.press = tt, this.release = pt, this.downAtMs = null, this.token = null, this.latched = !1
```

#### 8. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2226-L2227` → after: `L203-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L203-L205) · [Before (L2226-L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2226-L2227)

```diff
-       getClassName() {
-         return "Matrix"
+       update(tt, pt, ht, Lt) {
+         if (tt && null === this.downAtMs) return this.downAtMs = ht, this.latched = Lt, void(this.token = this.press(Lt));
+         null !== this.downAtMs && (this.latched ? tt && this.end() : !pt && ht - this.downAtMs >= 40 && this.end())
```

#### 9. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2229-L2232` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L207-L208) · [Before (L2229-L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2229-L2232)

```diff
-       getHashCode() {
-         let ee = oe(this._m[0]);
-         for (let Qe = 1; Qe < 16; Qe++) ee = 397 * ee ^ oe(this._m[Qe]);
-         return ee
+       isLatched() {
+         return null !== this.downAtMs && this.latched
```

#### 10. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2234-L2235` → after: `L210-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L210-L211) · [Before (L2234-L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2234-L2235)

```diff
-       decomposeToTransformNode(ee) {
-         return ee.rotationQuaternion = ee.rotationQuaternion || new we, this.decompose(ee.JK, ee.rotationQuaternion, ee.position)
+       unlatch() {
+         this.latched = !1
```

#### 11. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2237-L2254` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L213-L214) · [Before (L2237-L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2237-L2254)

```diff
-       decompose(ee, Qe, je, le) {
-         let Me = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-         if (this._isIdentity) return je && je.yje(0), ee && ee.yje(1), Qe && Qe.fle(0, 0, 0, 1), !0;
-         const ae = this._m;
-         if (je && je.fle(ae[12], ae[13], ae[14]), (ee = ee || Ne.Qf[0]).x = Math.sqrt(ae[0] * ae[0] + ae[1] * ae[1] + ae[2] * ae[2]), ee.y = Math.sqrt(ae[4] * ae[4] + ae[5] * ae[5] + ae[6] * ae[6]), ee.z = Math.sqrt(ae[8] * ae[8] + ae[9] * ae[9] + ae[10] * ae[10]), le) {
-           const Qe = (Me ? le.absoluteScaling.x : le.JK.x) < 0 ? -1 : 1,
-             je = (Me ? le.absoluteScaling.y : le.JK.y) < 0 ? -1 : 1,
-             ae = (Me ? le.absoluteScaling.z : le.JK.z) < 0 ? -1 : 1;
-           ee.x *= Qe, ee.y *= je, ee.z *= ae
-         } else this.determinant() <= 0 && (ee.y *= -1);
-         if (0 === ee._x || 0 === ee._y || 0 === ee._z) return Qe && Qe.fle(0, 0, 0, 1), !1;
-         if (Qe) {
-           const je = 1 / ee._x,
-             le = 1 / ee._y,
-             Me = 1 / ee._z;
-           fe.FromValuesToRef(ae[0] * je, ae[1] * je, ae[2] * je, 0, ae[4] * le, ae[5] * le, ae[6] * le, 0, ae[8] * Me, ae[9] * Me, ae[10] * Me, 0, 0, 0, 0, 1, Ne.Matrix[0]), we.FromRotationMatrixToRef(Ne.Matrix[0], Qe)
- ... (2 more removed lines; see GitHub link above)
+       cancel() {
+         null !== this.downAtMs && this.end()
```

#### 12. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2256-L2259` → after: `L216-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L216-L218) · [Before (L2256-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2256-L2259)

```diff
-       getRow(ee) {
-         if (ee < 0 || ee > 3) return null;
-         const Qe = 4 * ee;
-         return new Ae(this._m[Qe + 0], this._m[Qe + 1], this._m[Qe + 2], this._m[Qe + 3])
+       end() {
+         const tt = this.token;
+         this.downAtMs = null, this.token = null, this.latched = !1, this.release(tt)
```

#### 13. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2261-L2264` → after: `L220-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L220-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L220-L287) · [Before (L2261-L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2261-L2264)

```diff
-       getRowToRef(ee, Qe) {
-         if (ee >= 0 && ee <= 3) {
-           const je = 4 * ee;
-           Qe.x = this._m[je + 0], Qe.y = this._m[je + 1], Qe.z = this._m[je + 2], Qe.w = this._m[je + 3]
+     }
+     const lt = {
+         kind: "specialAction",
+         action: "SpecialAction2"
+       },
+       Xt = tt => {
+         let pt = null;
+         const ht = new Mt.e,
+           Lt = () => {
+             pt && (((tt, pt, ht) => {
+               switch (ht.kind) {
+                 case "reload":
+                   return void pt.specialActionUp("SpecialAction1");
+                 case "specialAction":
+                   return void pt.specialActionUp(ht.action);
+                 case "customButton":
+ ... (52 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2266-L2416` → after: `L289-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L289-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L289-L305) · [Before (L2266-L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2266-L2416)

```diff
-         return Qe
-       }
-       setRow(ee, Qe) {
-         return this.setRowFromFloats(ee, Qe.x, Qe.y, Qe.z, Qe.w)
-       }
-       transpose() {
-         const ee = new fe;
-         return fe.TransposeToRef(this, ee), ee
-       }
-       transposeToRef(ee) {
-         return fe.TransposeToRef(this, ee), ee
-       }
-       setRowFromFloats(ee, Qe, je, le, Me) {
-         if (ee < 0 || ee > 3) return this;
-         const ae = 4 * ee;
-         return this._m[ae + 0] = Qe, this._m[ae + 1] = je, this._m[ae + 2] = le, this._m[ae + 3] = Me, this.markAsUpdated(), this
- ... (135 more removed lines; see GitHub link above)
+       };
+     var st = ht(10769);
+     var dt = ht(45415),
+       Wt = ht(11360),
+       ut = ht(3981),
+       Pt = ht(10815),
+       gt = ht(11479);
+     var Ft = ht(45406),
+       nt = ht(11483),
+       vt = ht(45423),
+       Zt = ht(11461),
+       yt = ht(11363),
+       Nt = ht(11371),
+       wt = ht(11378);
+     class xt {
+       constructor(tt) {
+ ... (1 more added lines; see GitHub link above)
```
