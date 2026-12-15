# Changed — Bundle Modifications Report (Part 012 / 077)

- **Updated at**: `2026-12-16T01:21 JST`
- **Part**: `12 / 77` (**298** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 011](part-011.md) · [Part 013 →](part-013.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/270.js` (bgtm8b.a4ed267c → f5x29.8b65fa83 · continued)

- **File**: `bundles/bloxd.io/chunks/js/270.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3)

#### 37. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L561-L563` → after: `L838-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L838-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L838-L906) · [Before (L561-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L561-L563)

```diff
-     function sy() {
-       const OO = null === cy ? null : Jy();
-       return null !== OO && OO > my()
+     function yJ(DD) {
+       let {
+         race: JD,
+         lists: FD
+       } = DD;
+       const {
+         t: kD
+       } = (0, xD.I)(), [dD, uD] = (0, UD.useState)(JD.own.team), [pD, zD] = uJ(JD, JD.own.team), [jD, tD] = (0, UD.useState)({
+         sun: null,
+         moon: null
+       }), eD = (DD, JD) => {
+         tD((FD => ({
+           ...FD,
+           [DD]: JD
+         })))
+       }, yD = (0, UD.useRef)({
+ ... (53 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L566-L567` → after: `L911-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L911-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L911-L914) · [Before (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L566-L567)

```diff
-     function oy() {
-       Zy(), Yy("chosen", Iy())
+     function GJ(DD) {
+       (0, UD.useEffect)((() => {
+         DD && uD.soundManager.play("exp_levelup", .6)
+       }), [DD])
```

#### 39. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L571-L573` → after: `L918-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L918-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L918-L925) · [Before (L571-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L571-L573)

```diff
-       return Gy.add(OO), () => {
-         Gy.delete(OO)
-       }
+       let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       dD.NotificationProvider.showCustomPopup({
+         body: DD,
+         middleScreenPopupClassName: sD()("PremiumCurrencyPurchasePopup TeamRacePopup", {
+           TeamRacePopupWide: JD
+         }),
+         unlockPointerKey: "teamRace"
+       })
```

#### 40. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L576-L589` → after: `L928-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L928-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L928-L932) · [Before (L576-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L576-L589)

```diff
-     function ly(OO, yO, EO) {
-       var LO;
-       if (null !== cy || Fy || (0, PO.o)()) return;
-       const zO = (0, CO.c)(OO, yO, EO);
-       null !== zO && ((0, PO.p)(zO.vendor), "" !== zO.renderer && (0, kO.v)(zO.vendor, zO.renderer)), fy = `${OO}:${(null===zO||void 0===zO?void 0:zO.renderer)||(null===zO||void 0===zO?void 0:zO.vendor)||""}`, (null === (LO = ny()) || void 0 === LO ? void 0 : LO.gpu) !== fy && (V … [truncated]
-         gpu: fy
-       }), wy = null), qy(), Ny.start(), document.addEventListener("visibilitychange", (() => {
-         if (document.hidden) try {
-           var OO;
-           null === (OO = cy) || void 0 === OO || OO.hidden()
-         } catch (yO) {
-           ey(), console.error("The quality steps stopped", yO)
-         }
-       }))
+     function LJ(DD, JD) {
+       null !== DD.result ? ((0, hJ.i)("result", DD.raceId, JD), SJ(DD, DD.result, !0)) : (0, hJ.e)("intro", DD.raceId, JD) ? fJ(DD) : ((0, hJ.i)("intro", DD.raceId, JD), BJ((JD => (0, ZD.jsx)(qJ, {
+         race: DD,
+         close: JD
+       }))))
```

#### 41. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L594-L670` → after: `L935-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L935-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L935-L942) · [Before (L594-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L594-L670)

```diff
-     function qy() {
-       var OO;
-       const yO = null !== (OO = ny()) && void 0 !== OO ? OO : {
-           gpu: fy
-         },
-         EO = yy();
-       Ty = Oy();
-       const kO = Dy();
-       uy = EO[0] === (0, BO.n)(Ty)[0] && null === (0, hO.j)(), cy = new lO({
-           changed: (OO, yO) => {
-             Zy(), Yy(yO.why, {
-               fps: "left" === yO.why ? null : yO.fps,
-               targetFps: yO.targetFps
-             })
-           },
-           hh: () => {
- ... (61 more removed lines; see GitHub link above)
+     function SJ(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       BJ((kD => (0, ZD.jsx)(VJ, {
+         race: DD,
+         result: JD,
+         close: kD,
+         sting: FD
+       })))
```

#### 42. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L673-L677` → after: `L945-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L945-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L945-L949) · [Before (L673-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L673-L677)

```diff
-     function xy() {
-       if (null !== cy && Oy() !== Ty) {
-         const OO = Iy();
-         wy = null, qy(), Yy("target", OO)
-       }
+     function fJ(DD) {
+       BJ((JD => (0, ZD.jsx)(CJ, {
+         opened: DD,
+         close: JD
+       })))
```

#### 43. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L784-L789` → after: `L952-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L952-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L952-L961) · [Before (L784-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L784-L789)

```diff
-     function Iy() {
-       var OO, yO, EO, kO, LO;
-       return {
-         fps: null !== (OO = null === (yO = cy) || void 0 === yO || null === (EO = yO.windows.at(-1)) || void 0 === EO ? void 0 : EO.fps) && void 0 !== OO ? OO : null,
-         targetFps: null !== (kO = null === (LO = cy) || void 0 === LO ? void 0 : LO.lastTarget()) && void 0 !== kO ? kO : null
-       }
+     function nJ(DD) {
+       let {
+         opened: JD
+       } = DD;
+       const FD = (0, rJ.e)(!0, !0),
+         kD = "loaded" === FD.status && FD.race.raceId === JD.raceId;
+       return (0, ZD.jsx)(yJ, {
+         race: kD ? FD.race : JD,
+         lists: kD ? "loaded" : "loading" === FD.status ? "loading" : "error"
+       })
```

#### 44. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L792-L793` → after: `L964-L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L964-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L964-L1023) · [Before (L792-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L792-L793)

```diff
-     function Yy(OO, yO) {
-       null !== cy && Oy() !== Ty || Ny.note(OO, yO)
+     function qJ(DD) {
+       let {
+         race: JD,
+         close: FD
+       } = DD;
+       const {
+         t: kD,
+         selectedLanguage: UD
+       } = (0, xD.I)(), dD = JD.own.team, uD = VD(kD, dD), [pD, zD] = uJ(JD, dD);
+       if (GJ(!0), null !== pD) return pD;
+       const jD = DD => (0, xD.i)(UD.code, "teamRace:dates", DD, {
+         day: "numeric",
+         month: "short"
+       });
+       return (0, ZD.jsxs)("div", {
+         className: "PremiumCurrencyPurchase TeamRace",
+ ... (44 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L797-L800` → after: `L1027-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1027-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L1027-L1051) · [Before (L797-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L797-L800)

```diff
-       VO.i.setItem(zy(), {
-         ...ny(),
-         ...OO,
-         gpu: fy
+       let {
+         race: JD,
+         close: FD,
+         from: kD
+       } = DD;
+       const {
+         t: sD
+       } = (0, xD.I)();
+       return (0, ZD.jsxs)(tD.X, {
+         className: "TeamRaceLeaderboardLink",
+         analyticsClick: {
+           id: "team_race.leaderboard",
+           value: kD
+         },
+         onClick: () => {
+           FD(),
+ ... (9 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L808-L809` → after: `L1055-L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1055-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L1055-L1094) · [Before (L808-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L808-L809)

```diff
-     function Wy() {
-       ay++
+     function cJ(DD) {
+       let {
+         race: JD,
+         close: FD
+       } = DD;
+       const {
+         t: kD
+       } = (0, xD.I)(), {
+         team: UD,
+         superGems: dD,
+         place: uD
+       } = JD.own, pD = VD(kD, UD);
+       return (0, ZD.jsxs)("div", {
+         className: sD()("TeamRaceYou SmallTextBold", bD(UD)),
+         children: [(0, ZD.jsxs)("span", {
+           className: "TeamRaceYouScore",
+ ... (24 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L812-L818` → after: `L1097-L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1097-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L1097-L1148) · [Before (L812-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L812-L818)

```diff
-     function Ay(OO, yO, EO) {
-       let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       if (xy(), null === cy) return;
-       OO - Py >= 1e3 && (ry = ay - Cy > HO.d.sceneChange.meshesPerSecond, Cy = ay, Py = OO);
-       const LO = ty(),
-         zO = Ny.lastAuto();
-       null !== zO && LO !== zO && Yy("chosen", Iy()), WO.b.isHeld() || rO.b.isHeld() ? cy.paused(OO) : cy.frame(OO, yO, EO && !document.hidden && LO, ry || kO > 0 || (0, nO.o)())
+     function CJ(DD) {
+       let {
+         opened: JD,
+         close: FD
+       } = DD;
+       const {
+         t: kD
+       } = (0, xD.I)(), sD = function(DD) {
+         const JD = (0, rJ.e)(!0);
+         return "loaded" === JD.status && JD.race.raceId === DD.raceId ? JD.race : DD
+       }(JD), [UD, dD] = uJ(sD, sD.own.team);
+       return null !== UD ? UD : (0, ZD.jsxs)("div", {
+         className: "PremiumCurrencyPurchase TeamRace",
+         children: [(0, ZD.jsxs)("div", {
+           className: "TeamRaceHead",
+           children: [(0, ZD.jsx)("div", {
+ ... (36 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L821-L833` → after: `L1151-L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1151-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L1151-L1176) · [Before (L821-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L821-L833)

```diff
-     function ey() {
-       if (Fy) return;
-       Fy = !0;
-       const OO = Iy();
-       null !== cy && (cy = null, uy && Xy({
-         noGain: void 0
-       }));
-       try {
-         Zy()
-       } catch (yO) {
-         console.error("The quality steps' resize to the player's n failed", yO)
-       }
-       Yy("stopped", OO)
+     function ZJ(DD) {
+       let {
+         race: JD,
+         result: FD,
+         className: kD
+       } = DD;
+       const {
+         t: UD
+       } = (0, xD.I)(), {
+         team: dD,
+         superGems: uD,
+         place: pD
+       } = JD.own, zD = FD.winningTeam === dD && "top" !== FD.ownPrize && "skin" !== FD.ownPrize && null !== pD && pD <= JD.prizePlaces, jD = null !== pD && !zD;
+       return (0, ZD.jsxs)("span", {
+         className: sD()("TeamRaceFinalScore", kD, bD(dD)),
+         children: [(0, ZD.jsx)(WD, {
+ ... (10 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L836-L838` → after: `L1179-L1285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1179-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L1179-L1285) · [Before (L836-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L836-L838)

```diff
-     function Sy() {
-       var OO;
-       null === (OO = cy) || void 0 === OO || OO.resized(performance.now())
+     function VJ(DD) {
+       let {
+         race: JD,
+         result: FD,
+         close: kD,
+         sting: UD
+       } = DD;
+       const {
+         t: dD
+       } = (0, xD.I)(), {
+         winningTeam: uD,
+         ownPrize: jD,
+         restPrizeTo: eD
+       } = FD, {
+         team: yD,
+         superGems: hD
+ ... (91 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L841` → after: `L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L1288) · [Before (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L841)

```diff
-   37913: (OO, yO, EO) => {
+   38043: (DD, JD, FD) => {
```

#### 51. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L843` → after: `L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L1290) · [Before (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L843)

```diff
-       c: () => zO
+       b: () => sD
```

#### 52. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L845-L846` → after: `L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L1292) · [Before (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L845-L846)

```diff
-     var kO = EO(92),
-       LO = EO(733);
+     var kD = FD(3278);
```

#### 53. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L848-L865` → after: `L1294-L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1294-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L1294-L1416) · [Before (L848-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L848-L865)

```diff
-     function zO(OO, yO, EO) {
-       if ("webgpu" === OO) return EO ? ((0, kO.seedGpuVendor)(EO), {
-         vendor: EO,
-         renderer: ""
-       }) : null;
-       try {
-         const EO = function(OO, yO) {
-           if ("transferControlToOffscreen" in yO) return "webgl" === OO ? yO.getContext("webgl2") : yO.getContext("webgl");
-           return yO.getContext("webgl2")
-         }(OO, yO);
-         "webgl" === OO && EO && (0, LO.F)(EO);
-         const zO = null === EO || void 0 === EO ? void 0 : EO.getExtension("WEBGL_debug_renderer_info");
-         if (EO && zO) {
-           const OO = String(EO.getParameter(zO.UNMASKED_VENDOR_WEBGL)),
-             yO = String(EO.getParameter(zO.UNMASKED_RENDERER_WEBGL));
-           return (0, kO.seedGpuVendor)(OO), (0, LO.L)(OO, yO), {
- ... (2 more removed lines; see GitHub link above)
+     function sD(DD) {
+       return DD === (0, kD.e)().XE ? (0, kD.e)().pY : DD
+     }
+   },
+   38034: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       soundManager: () => ZD,
+       soundVolumes: () => ID
+     });
+     var kD = FD(12619),
+       sD = FD(870),
+       UD = FD(7616),
+       xD = FD(12612),
+       dD = FD(38040),
+       uD = FD(38095),
+       pD = FD(38043),
+ ... (107 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L868-L870` → after: `L1514-L1562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1514-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L1514-L1562) · [Before (L868-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L868-L870)

```diff
-         EO && (0, LO.L)(String(EO.getParameter(EO.VENDOR)), String(EO.getParameter(EO.RENDERER)))
-       } catch {}
-       return null
+         return nD = GD.play(zD), nD.setRelativeVolume(JD), nD.setPannerAttr({
+           refDistance: uD
+         }), nD.setPosition([LD[0], LD[1] + sD.g.ke * sD.g.playerEyeToHeightRatio, LD[2]]), !zD && (0, fD.k)() && (0, fD.h)(hD, DD, LD[0] - SD[0], LD[2] - SD[2]), nD
+       }
+       preload(DD) {
+         const JD = (0, kD.v)(DD) ? [DD] : (0, kD.A)(DD);
+         if (0 === JD.length) throw new Error(`Invalid sound name ${DD} (no sound has it or starts with it)`);
+         for (const FD of JD) this.loadSound(this.stereoSounds, FD)
+       }
+       preloadAtIdle(DD) {
+         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LD.d;
+         const FD = DD.filter((DD => !this.idlePreloads.has(DD)));
+         for (const sD of FD) this.idlePreloads.add(sD);
+         const kD = this.idlePreloadGeneration;
+         (0, BD.b)(FD, {
+           ...JD,
+ ... (33 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/271.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/271.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c)

#### 1. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L4)

```diff
-   40661: (OO, yO, EO) => {
+   38097: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L6-L7)

```diff
-       c: () => kO,
-       e: () => LO
+       encode: () => ED
```

#### 3. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L9-L104` → after: `L8-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L8-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L8-L54) · [Before (L9-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L9-L104)

```diff
-     const kO = "renderer",
-       LO = "bloxdRenderer"
-   },
-   40656: (OO, yO, EO) => {
-     EO.d(yO, {
-       C: () => uy,
-       Db: () => IO,
-       Eb: () => xy,
-       F: () => qy,
-       G: () => ay,
-       Hb: () => MO,
-       Ib: () => ky,
-       J: () => Xy,
-       L: () => ey,
-       M: () => Fy,
-       Mb: () => Yy,
- ... (80 more removed lines; see GitHub link above)
+     var kD = (DD => (DD[DD.Border = -1] = "Border", DD[DD.Data = 0] = "Data", DD[DD.Function = 1] = "Function", DD[DD.Position = 2] = "Position", DD[DD.Timing = 3] = "Timing", DD[DD.Alignment = 4] = "Alignment", DD))(kD || {});
+     const sD = [1, 0],
+       UD = [2, 3],
+       xD = [3, 2],
+       dD = {
+         L: [0, 1],
+         M: sD,
+         Q: UD,
+         H: xD
+       },
+       uD = /^\d*$/,
+       pD = /^[A-Z0-9 $%*+./:-]*$/,
+       zD = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
+       jD = 1,
+       tD = 40,
+       eD = [
+ ... (31 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L106-L116` → after: `L56-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L56-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L56-L61) · [Before (L106-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L106-L116)

```diff
-       return yO
-     }
- 
-     function XO(OO) {
-       let yO;
-       try {
-         yO = OO.getContext("webgl", {
-           powerPreference: ZO.c
-         })
-       } catch {
-         yO = null
+       size;
+       mask;
+       modules = [];
+       types = [];
+       getModule(DD, JD) {
+         return DD >= 0 && DD < this.size && JD >= 0 && JD < this.size && this.modules[JD][DD]
```

#### 5. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L118-L124` → after: `L63-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L63-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L63-L70) · [Before (L118-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L118-L124)

```diff
-       if (null === yO) return null;
-       let EO = null;
-       try {
-         const OO = yO.getParameter(yO.MAX_TEXTURE_SIZE);
-         EO = "number" === typeof OO && OO > 0 ? OO : null
-       } catch {
-         EO = null
+       drawFunctionPatterns() {
+         for (let FD = 0; FD < this.size; FD++) this.setFunctionModule(6, FD, FD % 2 === 0, kD.Timing), this.setFunctionModule(FD, 6, FD % 2 === 0, kD.Timing);
+         this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
+         const DD = this.getAlignmentPatternPositions(),
+           JD = DD.length;
+         for (let FD = 0; FD < JD; FD++)
+           for (let kD = 0; kD < JD; kD++) 0 === FD && 0 === kD || 0 === FD && kD === JD - 1 || FD === JD - 1 && 0 === kD || this.drawAlignmentPattern(DD[FD], DD[kD]);
+         this.drawFormatBits(0), this.drawVersion()
```

#### 6. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L126-L296` → after: `L72-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L72-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L72-L82) · [Before (L126-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L126-L296)

```diff
-       try {
-         var kO;
-         null === (kO = yO.getExtension("WEBGL_lose_context")) || void 0 === kO || kO.loseContext()
-       } catch {}
-       return EO
-     }
-     const aO = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
-       CO = "mali_valhall",
-       PO = "mali_bifrost",
-       rO = "adreno_6",
-       WO = new Map([
-         ["intel_gen11", "gen11_low_webgl2"],
-         ["intel_xe_lp", "n100_webgl2"]
-       ]);
-     const AO = new Set(["nvidia_pre_turing"]),
-       eO = new Set(["intel_gen7_8"]),
- ... (155 more removed lines; see GitHub link above)
+       drawFormatBits(DD) {
+         const JD = this.ecc[1] << 3 | DD;
+         let FD = JD;
+         for (let sD = 0; sD < 10; sD++) FD = FD << 1 ^ 1335 * (FD >>> 9);
+         const kD = 21522 ^ (JD << 10 | FD);
+         for (let sD = 0; sD <= 5; sD++) this.setFunctionModule(8, sD, GD(kD, sD));
+         this.setFunctionModule(8, 7, GD(kD, 6)), this.setFunctionModule(8, 8, GD(kD, 7)), this.setFunctionModule(7, 8, GD(kD, 8));
+         for (let sD = 9; sD < 15; sD++) this.setFunctionModule(14 - sD, 8, GD(kD, sD));
+         for (let sD = 0; sD < 8; sD++) this.setFunctionModule(this.size - 1 - sD, 8, GD(kD, sD));
+         for (let sD = 8; sD < 15; sD++) this.setFunctionModule(8, this.size - 15 + sD, GD(kD, sD));
+         this.setFunctionModule(8, this.size - 8, !0)
```

#### 7. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L298-L331` → after: `L84-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L84-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L84-L93) · [Before (L298-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L298-L331)

```diff
-     }
- 
-     function Hy() {
-       var OO, yO;
-       return null !== (OO = null === (yO = Vy(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === yO ? void 0 : yO.asked) && void 0 !== OO ? OO : null
-     }
-     let Qy = null;
- 
-     function hy() {
-       return Qy
-     }
- 
-     function Vy() {
-       let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       if ((0, BO.n)("render") && "webgl1" === (0, BO.m)("renderer")) return {
-         asked: "webgl1",
- ... (18 more removed lines; see GitHub link above)
+       drawVersion() {
+         if (this.version < 7) return;
+         let DD = this.version;
+         for (let FD = 0; FD < 12; FD++) DD = DD << 1 ^ 7973 * (DD >>> 11);
+         const JD = this.version << 12 | DD;
+         for (let FD = 0; FD < 18; FD++) {
+           const DD = GD(JD, FD),
+             kD = this.size - 11 + FD % 3,
+             sD = Math.floor(FD / 3);
+           this.setFunctionModule(kD, sD, DD), this.setFunctionModule(sD, kD, DD)
```

#### 8. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L334-L341` → after: `L96-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L96-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L96-L103) · [Before (L334-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L334-L341)

```diff
-       return null
-     }
- 
-     function ty(OO) {
-       try {
-         return OO()
-       } catch {
-         return null
+       drawFinderPattern(DD, JD) {
+         for (let FD = -4; FD <= 4; FD++)
+           for (let sD = -4; sD <= 4; sD++) {
+             const UD = Math.max(Math.abs(sD), Math.abs(FD)),
+               xD = DD + sD,
+               dD = JD + FD;
+             xD >= 0 && xD < this.size && dD >= 0 && dD < this.size && this.setFunctionModule(xD, dD, 2 !== UD && 4 !== UD, kD.Position)
+           }
```

#### 9. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L343-L349` → after: `L105-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L105-L107) · [Before (L343-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L343-L349)

```diff
-     }
- 
-     function gy(OO) {
-       try {
-         return OO()
-       } catch {
-         return !1
+       drawAlignmentPattern(DD, JD) {
+         for (let FD = -2; FD <= 2; FD++)
+           for (let sD = -2; sD <= 2; sD++) this.setFunctionModule(DD + sD, JD + FD, 1 !== Math.max(Math.abs(sD), Math.abs(FD)), kD.Alignment)
```

#### 10. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L351-L369` → after: `L109-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L109-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L109-L122) · [Before (L351-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L351-L369)

```diff
-     }
- 
-     function wy(OO) {
-       return "lite" === OO ? "webgpu" : "webgl2" === OO || "babylon" === OO ? "webgl" : null
-     }
- 
-     function by(OO) {
-       return "none" === OO || "compatibility_mode" === OO
-     }
-     async function Dy() {
-       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : By();
-       const yO = await async function(OO) {
-         var yO, EO, kO;
-         const LO = Ky(OO),
-           {
-             source: zO
- ... (3 more removed lines; see GitHub link above)
+       setFunctionModule(DD, JD, FD) {
+         let sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kD.Function;
+         this.modules[JD][DD] = FD, this.types[JD][DD] = sD
+       }
+       addEccAndInterleave(DD) {
+         const JD = this.version,
+           FD = this.ecc;
+         if (DD.length !== iD(JD, FD)) throw new RangeError("Invalid argument");
+         const kD = yD[FD[0]][JD],
+           sD = eD[FD[0]][JD],
+           UD = Math.floor(TD(JD) / 8),
+           xD = kD - UD % kD,
+           dD = Math.floor(UD / kD),
+           uD = [],
```

#### 11. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L371-L379` → after: `L124-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L124-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L124-L131) · [Before (L371-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L371-L379)

```diff
-             let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-             return BO && !by(OO) ? {
-               reason: "webgl_holdback",
-               adapter: null,
-               source: zO
-             } : {
-               reason: OO,
-               adapter: yO,
-               source: zO
+             if (DD < 1 || DD > 255) throw new RangeError("Degree out of range");
+             const JD = [];
+             for (let kD = 0; kD < DD - 1; kD++) JD.push(0);
+             JD.push(1);
+             let FD = 1;
+             for (let kD = 0; kD < DD; kD++) {
+               for (let DD = 0; DD < JD.length; DD++) JD[DD] = KD(JD[DD], FD), DD + 1 < JD.length && (JD[DD] ^= JD[DD + 1]);
+               FD = KD(FD, 2)
```

#### 12. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L381-L389` → after: `L133-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L133-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L133-L139) · [Before (L381-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L381-L389)

```diff
-           };
-         if (!("gpu" in LO)) return HO(LO.refused);
-         let QO;
-         try {
-           QO = await (0, mO.l)((0, vO.s)(LO.gpu, {
-             compatibility: Ry(OO, LO)
-           }), Wy, `requestAdapter didn't settle in ${Wy/1e3} s`)
-         } catch {
-           return HO("adapter_error")
+             return JD
+           }(sD);
+         for (let jD = 0, tD = 0; jD < kD; jD++) {
+           const JD = DD.slice(tD, tD + dD - sD + (jD < xD ? 0 : 1));
+           tD += JD.length;
+           const FD = mD(JD, pD);
+           jD < xD && JD.push(0), uD.push(JD.concat(FD))
```

#### 13. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L391-L413` → after: `L141-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L141-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L141-L157) · [Before (L391-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L391-L413)

```diff
-         if ("string" === typeof QO) return HO(QO);
-         const {
-           adapter: hO,
-           compatibility: VO
-         } = QO, tO = (0, vO.d)(hO);
-         if ((0, vO.l)(hO)) return HO("software_adapter", tO);
-         const gO = OO.windows() && Ly((0, nO.g)(tO.vendor, tO.architecture));
-         if (OO.storeHoldbackSpared(gO), BO && !gO) return HO("webgl_holdback");
-         const wO = OO.intelGen9(hO);
-         OO.storeIntelGen9Verdict(wO);
-         const bO = wO ? null : OO.gpuClassWebGlArm(hO);
-         OO.storeGpuClassVerdict(null !== bO && void 0 !== bO && bO);
-         const DO = OO.webGlDefaultFamily(tO);
-         if (OO.storeWebGlDefaultFamilyVerdict(DO), dO && OO.oldIntelDriver(hO)) return HO("old_intel_driver", tO);
-         const UO = HO(null !== (yO = Uy(zO, {
-             intelGen9: wO,
- ... (7 more removed lines; see GitHub link above)
+         const zD = [];
+         for (let jD = 0; jD < uD[0].length; jD++) uD.forEach(((DD, JD) => {
+           (jD !== dD - sD || JD >= xD) && zD.push(DD[jD])
+         }));
+         return zD
+       }
+       drawCodewords(DD) {
+         if (DD.length !== Math.floor(TD(this.version) / 8)) throw new RangeError("Invalid argument");
+         let JD = 0;
+         for (let FD = this.size - 1; FD >= 1; FD -= 2) {
+           6 === FD && (FD = 5);
+           for (let kD = 0; kD < this.size; kD++)
+             for (let sD = 0; sD < 2; sD++) {
+               const UD = FD - sD,
+                 xD = 0 === (FD + 1 & 2) ? this.size - 1 - kD : kD;
+               !this.types[xD][UD] && JD < 8 * DD.length && (this.modules[xD][UD] = GD(DD[JD >>> 3], 7 - (7 & JD)), JD++)
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L437-L493` → after: `L160-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L160-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L160-L193) · [Before (L437-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L437-L493)

```diff
-     }
- 
-     function Uy(OO, yO, EO) {
-       let {
-         intelGen9: kO,
-         webGlArm: LO,
-         webGlDefaultFamily: zO
-       } = yO;
-       return "default" !== OO ? null : kO && EO.intelGen9OnWebGl() ? "intel_gen9" : null !== LO && EO.gpuClassOnWebGl(LO) ? "gpu_class_webgl" : zO ? "gpu_wasm_arm" : null
-     }
- 
-     function Ry(OO, yO) {
-       let {
-         source: EO
-       } = yO;
-       return "pack" === EO || "claim" === EO ? void 0 : (0, lO.f)(EO, OO.defaultCompatibility)
- ... (41 more removed lines; see GitHub link above)
+       applyMask(DD) {
+         if (DD < 0 || DD > 7) throw new RangeError("Mask value out of range");
+         for (let JD = 0; JD < this.size; JD++)
+           for (let FD = 0; FD < this.size; FD++) {
+             let kD;
+             switch (DD) {
+               case 0:
+                 kD = (FD + JD) % 2 === 0;
+                 break;
+               case 1:
+                 kD = JD % 2 === 0;
+                 break;
+               case 2:
+                 kD = FD % 3 === 0;
+                 break;
+               case 3:
+ ... (18 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L495-L503` → after: `L195-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L195-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L195-L219) · [Before (L495-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L495-L503)

```diff
-     }
-     let cy = !1;
-     async function Fy(OO) {
-       let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : By();
-       if (null === OO) return null;
-       const EO = await Dy(yO);
-       return cy = !("missing" in EO) && "webgpu" === EO.backend && "claim" === EO.source, "missing" in EO ? EO : {
-         ...EO,
-         load: OO[EO.backend]
+       getPenaltyScore() {
+         let DD = 0;
+         for (let kD = 0; kD < this.size; kD++) {
+           let JD = !1,
+             FD = 0;
+           const sD = [0, 0, 0, 0, 0, 0, 0];
+           for (let UD = 0; UD < this.size; UD++) this.modules[kD][UD] === JD ? (FD++, 5 === FD ? DD += 3 : FD > 5 && DD++) : (this.finderPenaltyAddHistory(FD, sD), JD || (DD += 40 * this.finderPenaltyCountPatterns(sD)), JD = this.modules[kD][UD], FD = 1);
+           DD += 40 * this.finderPenaltyTerminateAndCount(JD, FD, sD)
+         }
+         for (let kD = 0; kD < this.size; kD++) {
+           let JD = !1,
+             FD = 0;
+           const sD = [0, 0, 0, 0, 0, 0, 0];
+           for (let UD = 0; UD < this.size; UD++) this.modules[UD][kD] === JD ? (FD++, 5 === FD ? DD += 3 : FD > 5 && DD++) : (this.finderPenaltyAddHistory(FD, sD), JD || (DD += 40 * this.finderPenaltyCountPatterns(sD)), JD = this.modules[UD][kD], FD = 1);
+           DD += 40 * this.finderPenaltyTerminateAndCount(JD, FD, sD)
+         }
+ ... (9 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L505-L522` → after: `L221-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L221-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L221-L240) · [Before (L505-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L505-L522)

```diff
-     }
-     async function fy(OO, yO) {
-       let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : By().gpu,
-         kO = arguments.length > 3 ? arguments[3] : void 0;
-       if ("webgpu" !== OO.backend) return !1;
-       const LO = Ty(OO, yO, "indirectDraws", "off", "on");
-       if (null !== LO) return LO;
-       if ("vega_webgpu_no_indirect" === OO.vegaArm) return !0;
-       if (null !== OO.adapter && (0, RO.p)(OO.adapter, kO)) return !0;
-       if (null === EO) return !1;
-       try {
-         var zO;
-         const OO = await (0, mO.l)(EO.requestAdapter({
-           powerPreference: "low-power"
-         }).then((async OO => (null !== OO && await (0, vO.h)(OO), OO))), Wy, `the low-power requestAdapter didn't settle in ${Wy/1e3} s`);
-         return (0, RO.p)(null !== (zO = null === OO || void 0 === OO ? void 0 : OO.info) && void 0 !== zO ? zO : {}, kO)
- ... (2 more removed lines; see GitHub link above)
+       getAlignmentPatternPositions() {
+         if (1 === this.version) return [];
+         {
+           const DD = Math.floor(this.version / 7) + 2,
+             JD = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * DD - 2)),
+             FD = [6];
+           for (let kD = this.size - 7; FD.length < DD; kD -= JD) FD.splice(1, 0, kD);
+           return FD
+         }
+       }
+       finderPenaltyCountPatterns(DD) {
+         const JD = DD[1],
+           FD = JD > 0 && DD[2] === JD && DD[3] === 3 * JD && DD[4] === JD && DD[5] === JD;
+         return (FD && DD[0] >= 4 * JD && DD[6] >= JD ? 1 : 0) + (FD && DD[6] >= 4 * JD && DD[0] >= JD ? 1 : 0)
+       }
+       finderPenaltyTerminateAndCount(DD, JD, FD) {
+ ... (4 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L527-L554` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L245-L246) · [Before (L527-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L527-L554)

```diff
-       let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, tO.pageOperatingSystem)();
-       if ("webgpu" !== OO.backend) return !1;
-       const LO = Ty(OO, yO, "terrainFetch", "texture", "storage");
-       return null !== LO ? LO : null !== OO.adapter && ((0, RO.l)(OO.adapter, EO) || (0, RO.h)(OO.adapter, kO))
-     }
- 
-     function Zy(OO, yO) {
-       if ("webgpu" !== OO.backend) return !1;
-       const EO = Ty(OO, yO, "skyOrder", "early", "last");
-       return null !== EO ? EO : null !== OO.adapter && (0, nO.g)(OO.adapter.vendor, OO.adapter.architecture) === CO
-     }
-     const vy = new Set(["android", "chrome_os", "linux"]);
- 
-     function Jy(OO, yO) {
-       let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, tO.pageOperatingSystem)();
-       if ("webgpu" !== OO.backend) return !1;
- ... (12 more removed lines; see GitHub link above)
+       if (JD < 0 || JD > 31 || DD >>> JD !== 0) throw new RangeError("Value out of range");
+       for (let kD = JD - 1; kD >= 0; kD--) FD.push(DD >>> kD & 1)
```

#### 18. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L558` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L250) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L558)

```diff
-       return "webgl" === OO.backend ? Ty(OO, yO, "lifeformFold", "1", "0") : null
+       return 0 !== (DD >>> JD & 1)
```

#### 19. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L560-L565` → after: `L252-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L252-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L252-L255) · [Before (L560-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L560-L565)

```diff
- 
-     function sy(OO, yO) {
-       if ("webgl" === OO.backend) {
-         const EO = !0 === Ty(OO, yO, "glFenceTrim", "on", "off"),
-           kO = !0 === Ty(OO, yO, "constantArrays", "on", "off");
-         return (EO ? iO.f : 0) | (kO ? iO.b : 0)
+     class BD {
+       constructor(DD, JD, FD) {
+         if (this.mode = DD, this.numChars = JD, this.bitData = FD, JD < 0) throw new RangeError("Invalid argument");
+         this.bitData = FD.slice()
```

#### 20. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L567-L568` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L257-L258) · [Before (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L567-L568)

```diff
-       if ("webgpu" === OO.backend) {
-         return (!0 === Ty(OO, yO, "gpuWorkDoneTrim", "on", "off") ? iO.h : 0) | ("vega_webgpu_pacing" === OO.vegaArm ? iO.l : 0)
+       getData() {
+         return this.bitData.slice()
```

#### 21. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L574-L598` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L266) · [Before (L574-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L574-L598)

```diff
-       let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, tO.pageOperatingSystem)();
-       if ("webgl" !== OO.backend) return 0;
-       const kO = Ty(OO, yO, "vaoPool", "1", "0");
-       if (!(null !== kO && void 0 !== kO ? kO : "ios" === EO)) return 0;
-       const LO = !0 === Ty(OO, yO, "vaoPoolSize", "256", "64");
-       return iO.r | (LO ? iO.o : 0)
-     }
- 
-     function iy(OO, yO) {
-       return "webgpu" !== OO.backend || yO && (null === OO.adapter || !(0, UO.K)(OO.adapter))
-     }
- 
-     function ly(OO, yO, EO, kO) {
-       const LO = new URLSearchParams(yO).get(EO),
-         zO = null !== LO && void 0 !== LO ? LO : null === OO ? null : (0, HO.d)(EO);
-       return null !== zO && kO(zO) ? (cy ||= null === LO && "webgpu" === (null === OO || void 0 === OO ? void 0 : OO.backend), zO) : null
- ... (9 more removed lines; see GitHub link above)
+       return DD[Math.floor((JD + 7) / 17) + 1]
```

#### 22. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L602` → after: `L270-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L270-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L270-L272) · [Before (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L602)

```diff
-       return 1 === OO.missing.length && OO.missing[0] === xO
+       const JD = [];
+       for (const FD of DD) rD(FD, 8, JD);
+       return new BD(fD, DD.length, JD)
```

#### 23. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L606-L636` → after: `L276-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L276-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L276-L280) · [Before (L606-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L606-L636)

```diff
-       let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !Yy(),
-         EO = arguments.length > 2 ? arguments[2] : void 0;
-       return yO ? function(OO) {
-         let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dO.e,
-           EO = arguments.length > 2 ? arguments[2] : void 0;
-         try {
-           const kO = "start_failed" === OO || "pipeline_failed" === OO,
-             LO = (0, uO.h)(OO, EO),
-             zO = yO.turnOffWebGpuAfterDeviceLoss(kO ? "visible" : (0, UO.m)((0, bO.h)()), kO, LO);
-           return cy && (0, HO.q)("webgpuLoss"), yO.isWebGpuOffAfterLoss() && "webgpu" === wy(DO.i.getItem(hO.e)) && DO.i.removeItem(hO.e), (0, BO.n)("webgpuloss") && (0, QO.c)((yO => {
-             var EO;
-             yO.noteWebGpuLoss("wasm", zO ? OO : `${OO}, which storage didn't keep`, null !== (EO = LO.message) && void 0 !== EO ? EO : null)
-           })), zO
-         } catch {
-           return !1
-         }
- ... (15 more removed lines; see GitHub link above)
+       if (!CD(DD)) throw new RangeError("String contains non-numeric characters");
+       const JD = [];
+       for (let FD = 0; FD < DD.length;) {
+         const kD = Math.min(DD.length - FD, 3);
+         rD(Number.parseInt(DD.substring(FD, FD + kD), 10), 3 * kD + 1, JD), FD += kD
```

#### 24. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L641-L765` → after: `L286-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L286-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L286-L291) · [Before (L641-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L641-L765)

```diff
-       return !!ay(OO) || OO instanceof Error && !(OO instanceof WebAssembly.RuntimeError) && OO.message.startsWith(`${JO.m.RenderSurfaceUnusable}:`)
-     }
- 
-     function ay(OO) {
-       const {
-         name: yO,
-         message: EO
-       } = null !== OO && void 0 !== OO ? OO : {};
-       return "InvalidStateError" === yO && "string" === typeof EO && EO.startsWith("GPUDevice.")
-     }
- 
-     function Cy(OO) {
-       const yO = OO;
-       return "function" === typeof yO.i9 && "function" === typeof yO.o4 ? yO : null
-     }
- 
- ... (109 more removed lines; see GitHub link above)
+       if (!ZD(DD)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
+       const JD = [];
+       let FD;
+       for (FD = 0; FD + 2 <= DD.length; FD += 2) {
+         let kD = 45 * zD.indexOf(DD.charAt(FD));
+         kD += zD.indexOf(DD.charAt(FD + 1)), rD(kD, 11, JD)
```

#### 25. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L767-L793` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L293) · [Before (L767-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L767-L793)

```diff
-     }
-   },
-   40676: (OO, yO, EO) => {
-     EO.d(yO, {
-       b: () => QO,
-       f: () => BO,
-       h: () => HO,
-       l: () => tO,
-       o: () => VO,
-       r: () => hO,
-       v: () => wO,
-       y: () => gO
-     });
-     var kO = EO(860),
-       LO = EO(92);
-     const zO = 1,
- ... (11 more removed lines; see GitHub link above)
+       return FD < DD.length && rD(zD.indexOf(DD.charAt(FD)), 6, JD), new BD(SD, DD.length, JD)
```

#### 26. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L797-L803` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L297) · [Before (L797-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L797-L803)

```diff
-       var yO;
-       const EO = (0, LO.pageOperatingSystem)();
-       return null !== (yO = function(OO, yO, EO, kO) {
-         if ("android" === yO && !EO) return "flush" === kO ? "webgl" === OO ? zO : void 0 : "pause_compiles" !== kO || "webgl" !== OO && "webgpu" !== OO ? void 0 : nO
-       }(OO, EO, (0, LO.isMobileApp)(), kO.c.android_held_frames_v1)) && void 0 !== yO ? yO : function(OO, yO, EO) {
-         return "windows" !== yO || "webgl" !== OO && "webgpu" !== OO || "capped" !== EO ? void 0 : dO
-       }(OO, EO, kO.c.cpu_warm_links_v1)
+       return uD.test(DD)
```

#### 27. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L853-L894` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L301) · [Before (L853-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L853-L894)

```diff
-       return function(OO, yO, EO, kO) {
-         if ("webgl" !== OO || "windows" !== yO) return;
-         const LO = kO();
-         return null !== LO && (KO.has(LO) || cO.has(LO) && "capped" === EO) ? RO : void 0
-       }(OO.backend, (0, nO.pageOperatingSystem)(), DO.c.khr_warm_links_v1, (() => (0, UO.e)(OO)))
-     }
- 
-     function GO(OO) {
-       return function(OO, yO, EO) {
-         if ("android" === yO) return !1;
-         if ("webgl" !== OO || "windows" !== yO) return;
-         const kO = EO();
-         return (null === kO || !FO.has(kO)) && void 0
-       }(OO.backend, (0, nO.pageOperatingSystem)(), (() => (0, UO.e)(OO)))
-     }
-     var ZO = EO(40727),
- ... (26 more removed lines; see GitHub link above)
+       return pD.test(DD)
```

#### 28. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L925-L937` → after: `L305-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L305-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L305-L309) · [Before (L925-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L925-L937)

```diff
-       let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-       switch (OO) {
-         case "override":
-           return `override:${null!==yO&&void 0!==yO?yO:"unknown"}`;
-         case "setting":
-           return `setting:${(0,uO.h)(!1,EO)}`;
-         case "claim":
-           return "claim:diag";
-         case "pack":
-         case "default":
-           return OO;
-         default:
-           return OO
+       let FD = 0;
+       for (const kD of DD) {
+         const DD = nD(kD.mode, JD);
+         if (kD.numChars >= 1 << DD) return Number.POSITIVE_INFINITY;
+         FD += 4 + DD + kD.bitData.length
```

#### 29. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L974-L990` → after: `L315-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L315-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L315-L317) · [Before (L974-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L974-L990)

```diff
-       MO = OO, (0, HO.d)(OO), hO.b.noteOpened()
-     }
-     const yy = "wasmClientRenderLost";
- 
-     function Ey() {
-       QO.k.setItem(yy, !0)
-     }
- 
-     function ky() {
-       return !0 === QO.k.getItem(yy)
-     }
- 
-     function Ly() {
-       MO = null
-     }
- 
- ... (1 more removed lines; see GitHub link above)
+       DD = encodeURI(DD);
+       const JD = [];
+       for (let FD = 0; FD < DD.length; FD++) "%" !== DD.charAt(FD) ? JD.push(DD.charCodeAt(FD)) : (JD.push(Number.parseInt(DD.substring(FD + 1, FD + 3), 16)), FD += 2);
```

#### 30. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L994-L1008` → after: `L321-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L321-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L321-L326) · [Before (L994-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L994-L1008)

```diff
-     function ny() {
-       if (null === IO) {
-         QO.i.removeItem("wasmLastPick"), QO.i.removeItem("wasmGuessVerdict");
-         try {
-           localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
-         } catch {}(0, HO.i)(), IO = (0, VO.l)().then((() => (0, tO.M)(ZO.e))).then((OO => (hO.b.notePick(OO, (0, nO.pageOperatingSystem)()), function(OO) {
-           if (null !== OO && !("missing" in OO) && "not_requested" === OO.reason) try {
-             (0, TO.g)({
-               id: "device.webgpu_not_requested",
-               value: qO(OO.source, (0, tO.U)())
-             })
-           } catch (yO) {
-             console.error("Failed to report device.webgpu_not_requested", yO)
-           }
-         }(OO), null === OO || (0, tO.C)(OO) || (YO = vO.b[OO.backend], LO.e.followGameGpu("webgpu" === OO.backend ? OO.adapter : null), "webgpu" === OO.backend && (0, lO.g)()), OO)))
+     function TD(DD) {
+       if (DD < jD || DD > tD) throw new RangeError("Version number out of range");
+       let JD = (16 * DD + 128) * DD + 64;
+       if (DD >= 2) {
+         const FD = Math.floor(DD / 7) + 2;
+         JD -= (25 * FD - 10) * FD - 55, DD >= 7 && (JD -= 36)
```

#### 31. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L1033-L1055` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L332) · [Before (L1033-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L1033-L1055)

```diff
-       const EO = QO.i.getItem(NO);
-       return null === EO ? function(OO) {
-         if (!1 === (0, dO.u)()) return "webgl1";
-         if (void 0 !== (0, kO.e)(OO, "webgpu") && iO()) return "webgpu";
-         return function() {
-           try {
-             return (0, tO.Ib)((0, nO.getOperatingSystem)(), dO.q)
-           } catch (OO) {
-             return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", OO), !1
-           }
-         }() ? "webgl1" : "webgl"
-       }(OO) : "none" === EO ? null : "string" === typeof EO && void 0 !== (0, kO.e)(OO, EO) ? EO : (yO && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(EO)}, is none of this client's: guessing WebGL2's`), "webgl")
-     }
-     async function Vy() {
-       if (null === ZO.e) return By(null);
-       const OO = hy(ZO.e, !0);
- ... (7 more removed lines; see GitHub link above)
+       return Math.floor(TD(DD) / 8) - eD[JD[0]][DD] * yD[JD[0]][DD]
```

#### 32. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L1061-L1094` → after: `L335-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L335-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L335-L340) · [Before (L1061-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L1061-L1094)

```diff
-     function Dy() {
-       return gy ??= ny().then((async OO => {
-         const yO = null !== OO && !(0, tO.C)(OO),
-           EO = yO ? fO(OO) : void 0,
-           kO = {
-             indirectHangs: yO && await (0, tO.eb)(OO, window.location.search),
-             storagePullBreaks: yO && (0, tO.rb)(OO, window.location.search),
-             splitPassBreaks: yO && (0, tO.qb)(OO, window.location.search),
-             earlySky: yO && (0, tO.ab)(OO, window.location.search),
-             instancedTerrain: yO ? (0, tO.ib)(OO, window.location.search) : null,
-             cellLight: yO && await (0, zO.k)("cellLight"),
-             framesAhead: (0, tO.q)(window.location.search, yO ? OO : null),
-             webGpuRestores: !yO || (0, tO.zb)(OO, (0, wO.b)()),
-             bufferCopiesCrash: yO && (0, tO._)(OO, window.location.search),
-             firstVertex: yO ? (0, gO.f)(OO.backend, window.location.search) : void 0,
-             khrWarmLinks: EO,
- ... (18 more removed lines; see GitHub link above)
+     function mD(DD, JD) {
+       const FD = JD.map((DD => 0));
+       for (const kD of DD) {
+         const DD = kD ^ FD.shift();
+         FD.push(0), JD.forEach(((JD, kD) => FD[kD] ^= KD(JD, DD)))
+       }
```

#### 33. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L1111-L1113` → after: `L345-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L345-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L345-L348) · [Before (L1111-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L1111-L1113)

```diff
-       if ("webgl" !== OO) return;
-       const EO = new URLSearchParams(yO).get(LO);
-       return "first" === EO || "last" !== EO && null
+       if (DD >>> 8 !== 0 || JD >>> 8 !== 0) throw new RangeError("Byte out of range");
+       let FD = 0;
+       for (let kD = 7; kD >= 0; kD--) FD = FD << 1 ^ 285 * (FD >>> 7), FD ^= (JD >>> kD & 1) * DD;
+       return FD
```

#### 34. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L1118-L1167` → after: `L352-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L352-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L352-L359) · [Before (L1118-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L1118-L1167)

```diff
-       var EO, LO;
-       let zO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (EO = null === (LO = globalThis.navigator) || void 0 === LO ? void 0 : LO.userAgent) && void 0 !== EO ? EO : "";
-       try {
-         !1 === yO || nO.has(OO) || (nO.add(OO), OO.addEventListener("webglcontextrestored", (() => {
-           dO(OO, yO, zO)
-         })));
-         const EO = OO.getContext("webgl2");
-         if (null === EO || EO.isContextLost()) return !1;
-         if (!(null !== yO && void 0 !== yO ? yO : function(OO, yO) {
-             var EO, LO;
-             const zO = OO.getExtension("WEBGL_debug_renderer_info");
-             if (null === zO) return !1;
-             return function(OO, yO, EO) {
-               return EO.includes("Windows") && "adreno_6" === (0, kO.k)(OO, yO)
-             }(String(null !== (EO = OO.getParameter(zO.UNMASKED_VENDOR_WEBGL)) && void 0 !== EO ? EO : ""), String(null !== (LO = OO.getParameter(zO.UNMASKED_RENDERER_WEBGL)) && void 0 !== LO ? LO : ""), yO)
-           }(EO, zO))) return !1;
- ... (34 more removed lines; see GitHub link above)
+       const {
+         ecc: FD = "L",
+         boostEcc: uD = !1,
+         minVersion: pD = 1,
+         maxVersion: zD = 40,
+         maskPattern: eD = -1,
+         border: yD = 1
+       } = JD || {}, GD = "string" === typeof DD ? "" === (BD = DD) ? [] : CD(BD) ? [ID(BD)] : ZD(BD) ? [cD(BD)] : [qD(bD(BD))] : Array.isArray(DD) ? [qD(DD)] : void 0;
```

#### 35. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L1169-L1209` → after: `L361-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L361-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L361-L375) · [Before (L1169-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L1169-L1209)

```diff
-       const EO = null === OO || void 0 === OO || null === (yO = OO.N7) || void 0 === yO ? void 0 : yO.call(OO),
-         kO = null === OO || void 0 === OO ? void 0 : OO.R7();
-       if (void 0 === kO) return;
-       const LO = new Error(kO);
-       return void 0 !== EO && (LO.reason = EO), LO
-     }
- 
-     function HO(OO) {
-       return OO instanceof Error ? OO : void 0
-     }
- 
-     function QO(OO, yO) {
-       return "lost" !== OO && "frames_refused" !== OO ? {} : (0, kO.m)("frames_refused" === OO ? OO : null === yO || void 0 === yO ? void 0 : yO.reason, null === yO || void 0 === yO ? void 0 : yO.message)
-     }
-   },
-   40727: (OO, yO, EO) => {
- ... (25 more removed lines; see GitHub link above)
+       if (!GD) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof DD);
+       const LD = function(DD, JD) {
+           let FD, kD, dD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+             uD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
+             pD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
+             zD = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+           if (!(jD <= dD && dD <= uD && uD <= tD) || pD < -1 || pD > 7) throw new RangeError("Invalid value");
+           for (FD = dD;; FD++) {
+             const sD = 8 * iD(FD, JD),
+               UD = VD(DD, FD);
+             if (UD <= sD) {
+               kD = UD;
+               break
+             }
+             if (FD >= uD) throw new RangeError("Data too long")
```

#### 36. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L1211-L1335` → after: `L377-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L377-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/271.js#L377-L422) · [Before (L1211-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/271.js#L1211-L1335)

```diff
-         }(), (await EO.e(8).then((() => EO(45121)))).bloxdWasmWebgpu),
-         webgl: async () => (await EO.e(6).then((() => EO(45132)))).bloxdWasmWebgl,
-         webgl1: async () => (await EO.e(7).then((() => EO(45148)))).bloxdWasmWebgl1
-       },
-       nO = async () => (await EO.e(5).then((() => EO(45156)))).compileAnimationPackInWasm
-   },
-   40720: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => HO
-     });
-     var kO = EO(849),
-       LO = EO(92),
-       zO = EO(733);
-     const nO = new Set(["android", "ios"]);
-     let dO = null;
- 
- ... (109 more removed lines; see GitHub link above)
+           for (const jD of [sD, UD, xD]) zD && kD <= 8 * iD(FD, jD) && (JD = jD);
+           const eD = [];
+           for (const sD of DD) {
+             rD(sD.mode[0], 4, eD), rD(sD.numChars, nD(sD.mode, FD), eD);
+             for (const DD of sD.getData()) eD.push(DD)
+           }
+           const yD = 8 * iD(FD, JD);
+           rD(0, Math.min(4, yD - eD.length), eD), rD(0, (8 - eD.length % 8) % 8, eD);
+           for (let sD = 236; eD.length < yD; sD ^= 253) rD(sD, 8, eD);
+           const GD = Array.from({
+             length: Math.ceil(eD.length / 8)
+           }, (() => 0));
+           return eD.forEach(((DD, JD) => GD[JD >>> 3] |= DD << 7 - (7 & JD))), new hD(FD, JD, GD, pD)
+         }(GD, dD[FD], pD, zD, eD, uD),
+         SD = function(DD) {
+           let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+ ... (30 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/272.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/272.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf)

#### 1. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/272.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/272.js#L2)

```diff
- export const ids = [272];
+ export const ids = [271, 272];
```

#### 2. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/272.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/272.js#L4)

```diff
-   38069: (OO, yO, EO) => {
+   38478: (DD, JD, FD) => {
```

#### 3. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L8-L9` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/272.js#L8-L12) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/272.js#L8-L9)

```diff
-     var kO = EO(6510),
-       LO = EO(6496);
+     var kD = FD(5199),
+       sD = FD(1447),
+       UD = FD(5229),
+       xD = FD(1862),
+       dD = FD(1349);
```

#### 4. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L13-L18` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/272.js#L16-L17) · [Before (L13-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/272.js#L13-L18)

```diff
-         children: yO,
-         showing: EO,
-         globallyUniqueKey: zO,
-         alwaysMountChildren: nO = !1,
-         doGameplayStartStopOnShow: dO = !0,
-         keepsMovement: BO = !1
+         text: JD,
+         shareLabel: FD
```

#### 5. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L20-L184` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/272.js#L19-L21) · [Before (L20-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/272.js#L20-L184)

```diff
-       return (0, LO.b)(!0, EO, zO, BO), (0, kO.c)(dO, EO), EO || nO ? yO : null
-     }
-   },
-   38415: (OO, yO, EO) => {
-     EO.d(yO, {
-       A: () => cO,
-       B: () => VO,
-       F: () => ZO,
-       d: () => UO,
-       e: () => DO,
-       h: () => wO,
-       k: () => bO,
-       n: () => BO,
-       r: () => HO,
-       s: () => QO,
-       t: () => hO,
- ... (149 more removed lines; see GitHub link above)
+       const {
+         t: uD
+       } = (0, sD.I)(), [pD, zD] = (0, UD.g)(), jD = void 0 !== FD && (0, UD.c)();
```

#### 6. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L186-L187` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/272.js#L23) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/272.js#L186-L187)

```diff
-         className: "DamageFeedback",
-         ref: yO.bindElement,
+         className: "CopyTextRow",
```

#### 7. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L189-L194` → after: `L25-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L25-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/272.js#L25-L40) · [Before (L189-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/272.js#L189-L194)

```diff
-           className: "DamageFeedbackLow",
-           children: (0, LO.jsx)("div", {
-             className: "DamageFeedbackShade"
-           })
-         }), (0, LO.jsx)("div", {
-           className: "DamageFeedbackArcs"
+           className: "CopyTextRowText",
+           children: JD
+         }), (0, dD.jsx)(xD.h, {
+           className: "CopyTextRowButton",
+           onClick: () => {
+             jD ? (0, UD.f)(JD, {
+               useShareSheet: !0,
+               onOutcome: DD => {
+                 "copied" === DD && zD()
+               }
+             }) : ((0, kD.j)(JD).catch((DD => {
+               console.error("Failed to copy text:", DD)
+             })), zD())
+           },
+           disabled: pD,
+           children: pD ? uD("general:copied") : jD ? FD : uD("general:copy")
```

#### 8. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L197` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/272.js#L43) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/272.js#L197)

```diff
-     }))
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L199` → after: `L45-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L45-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/272.js#L45-L164) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/272.js#L199)

```diff
-   65538: (OO, yO, EO) => {
+   39080: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       DevPhoneTestOverlay: () => rD
+     });
+     var kD = FD(66),
+       sD = FD(38097),
+       UD = FD(837),
+       xD = FD(378),
+       dD = FD(38478),
+       uD = FD(5868),
+       pD = FD(1564),
+       zD = FD(5891),
+       jD = FD(5898),
+       tD = FD(1349);
+     const eD = "DevPhoneTest";
+ 
+ ... (104 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L201` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/272.js#L166) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/272.js#L201)

```diff
-       c: () => BO
+       encode: () => ED
```

#### 11. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L203-L207` → after: `L168-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L168-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/272.js#L168-L194) · [Before (L203-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/272.js#L203-L207)

```diff
-     var kO = EO(4087),
-       LO = EO(24);
-     const zO = "DamageFeedbackArcsShown",
-       nO = .45,
-       dO = .2;
+     var kD = (DD => (DD[DD.Border = -1] = "Border", DD[DD.Data = 0] = "Data", DD[DD.Function = 1] = "Function", DD[DD.Position = 2] = "Position", DD[DD.Timing = 3] = "Timing", DD[DD.Alignment = 4] = "Alignment", DD))(kD || {});
+     const sD = [1, 0],
+       UD = [2, 3],
+       xD = [3, 2],
+       dD = {
+         L: [0, 1],
+         M: sD,
+         Q: UD,
+         H: xD
+       },
+       uD = /^\d*$/,
+       pD = /^[A-Z0-9 $%*+./:-]*$/,
+       zD = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
+       jD = 1,
+       tD = 40,
+       eD = [
+ ... (11 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L209-L454` → after: `L196-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L196-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/272.js#L196-L582) · [Before (L209-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/272.js#L209-L454)

```diff
-       constructor(OO, yO) {
-         let {
-           arcs: EO = !0,
-           edgeGlow: kO = !0,
-           lowHealthShade: zO = !0,
-           enabled: nO = !0
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.api = OO, this.localPlayerId = yO, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
-           frac: 0,
-           at: -1 / 0
-         }, this.maxHealth = null, this.iy = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = OO => {
-           var yO, EO;
-           this.clearHits(), this.root = OO, this.lowLayer = null !== (yO = null === OO || void 0 === OO ? void 0 : OO.querySelector(".DamageFeedbackLow")) && void 0 !== yO ? yO : null, this.arcLayer = null !== (EO = null === OO || void 0 === OO ? void 0 : OO.querySelector(".Damag … [truncated]
-         }, this.parts = {
-           arcs: EO,
-           edgeGlow: kO,
- ... (230 more removed lines; see GitHub link above)
+       constructor(DD, JD, FD, kD) {
+         if (this.version = DD, this.ecc = JD, DD < jD || DD > tD) throw new RangeError("Version value out of range");
+         if (kD < -1 || kD > 7) throw new RangeError("Mask value out of range");
+         this.size = 4 * DD + 17;
+         const sD = Array.from({
+           length: this.size
+         }).fill(!1);
+         for (let xD = 0; xD < this.size; xD++) this.modules.push(sD.slice()), this.types.push(sD.map((() => 0)));
+         this.drawFunctionPatterns();
+         const UD = this.addEccAndInterleave(FD);
+         if (this.drawCodewords(UD), -1 === kD) {
+           let DD = 1e9;
+           for (let JD = 0; JD < 8; JD++) {
+             this.applyMask(JD), this.drawFormatBits(JD);
+             const FD = this.getPenaltyScore();
+             FD < DD && (kD = JD, DD = FD), this.applyMask(JD)
+ ... (371 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/273.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/273.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325)

#### 1. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L4-L232` → after: `L4-L9825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L4-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/273.js#L4-L9825) · [Before (L4-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/273.js#L4-L232)

```diff
-   38100: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       MAX_BLOCK_ID: () => kO,
-       armourReductionOf: () => YO,
-       clipSizeOf: () => IO,
-       creativeAltNames: () => By,
-       creativeCategoryOf: () => Oy,
-       creativeItemCategories: () => dO,
-       creativeItemCategoryIcons: () => BO,
-       creativeItemIds: () => MO,
-       dashImpulseOf: () => XO,
-       descriptionOf: () => qO,
-       displayNameOf: () => uO,
-       dropsNothing: () => PO,
-       enchantmentPerksOf: () => eO,
-       gunTypeOf: () => CO,
- ... (213 more removed lines; see GitHub link above)
+   38100: function(DD) {
+     var JD;
+     "undefined" !== typeof self && self, JD = function() {
+       return function(DD) {
+         var JD = {};
+ 
+         function FD(kD) {
+           if (JD[kD]) return JD[kD].exports;
+           var sD = JD[kD] = {
+             i: kD,
+             l: !1,
+             exports: {}
+           };
+           return DD[kD].call(sD.exports, sD, sD.exports, FD), sD.l = !0, sD.exports
+         }
+         return FD.m = DD, FD.c = JD, FD.d = function(DD, JD, kD) {
+ ... (9806 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/274.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/274.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3)

#### 1. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L4-L232` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/274.js#L4-L6) · [Before (L4-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/274.js#L4-L232)

```diff
-   40483: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => fO,
-       i: () => GO,
-       m: () => vO
-     });
-     var kO = EO(40471),
-       LO = EO(5993),
-       zO = EO(40492),
-       nO = EO(6004);
-     const dO = new(EO(40500).b)(new URL(EO.p + EO.u(44), EO.b), {
-       name: "figurePictureWorker",
-       type: "module"
-     });
-     var BO = EO(1056),
-       HO = EO(92);
- ... (213 more removed lines; see GitHub link above)
+   38112: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       PRESET_SOURCES: () => kD
```

#### 2. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L235-L238` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/274.js#L9-L15) · [Before (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/274.js#L235-L238)

```diff
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
+       low: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
+         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
```

#### 3. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L240-L243` → after: `L17-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L17-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/274.js#L17-L26) · [Before (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/274.js#L240-L243)

```diff
-       LO = {
-         ...kO,
-         radius: 33,
-         target: [0, 3.9, 0]
+       high: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// High: shade under cover, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real shadows, not shade under\n                        … [truncated]
+         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
+         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L245-L598` → after: `L28-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L28-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/274.js#L28-L37) · [Before (L245-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/274.js#L245-L598)

```diff
-       zO = {
-         player: kO,
-         store: LO,
-         showcase: {
-           ...LO,
-           target: [0, 1.9, 0]
-         }
-       }
-   },
-   38230: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => zO,
-       g: () => HO
-     });
-     var kO = EO(1877),
-       LO = EO(38235);
- ... (338 more removed lines; see GitHub link above)
+       ultra: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Ultra Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Ultra: real shadows, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SHADOWS                             // Real shadows, not shade under\n                            … [truncated]
+         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
+         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/275.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/275.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a)

#### 1. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/275.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/275.js#L4-L6)

```diff
-   41097: (OO, yO, EO) => {
-     EO.d(yO, {
-       b: () => zO
+   38119: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       harnessPackFiles: () => xD,
+       harnessPresetPack: () => dD
```

#### 2. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L8-L26` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/275.js#L9-L14) · [Before (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/275.js#L8-L26)

```diff
-     var kO = EO(58),
-       LO = EO(5309);
- 
-     function zO(OO, yO, EO) {
-       const zO = (0, kO.useRef)(null),
-         {
-           width: nO,
-           height: dO
-         } = (0, LO.b)(OO);
-       (0, kO.useEffect)((() => {
-         const EO = yO(OO.current);
-         return zO.current = EO, () => {
-           EO.close(), zO.current = null
-         }
-       }), [OO, yO]), (0, kO.useEffect)((() => {
-         nO <= 0 || dO <= 0 || zO.current.resize(nO, dO)
- ... (3 more removed lines; see GitHub link above)
+     const kD = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
+     async function sD(DD) {
+       return [{
+         path: "pack.wgsl",
+         source: (await DD).default
+       }]
```

#### 3. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L28-L78` → after: `L16-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L16-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/275.js#L16-L50) · [Before (L28-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/275.js#L28-L78)

```diff
-   },
-   41068: (OO, yO, EO) => {
-     EO.d(yO, {
-       c: () => VO,
-       d: () => hO,
-       h: () => BO
-     });
-     var kO = EO(41084),
-       LO = EO(41077);
- 
-     function zO(OO, yO) {
-       let [EO, kO, LO] = OO;
-       return [0, .5, 1].map((OO => ({
-         timeFraction: OO,
-         rotation: {
-           Wz: "catmull-rom-spline",
- ... (35 more removed lines; see GitHub link above)
+     const UD = {
+       water: () => sD(Promise.resolve().then((function() {
+         var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
+         throw DD.code = "MODULE_NOT_FOUND", DD
+       }))),
+       sway: () => sD(Promise.resolve().then((function() {
+         var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
+         throw DD.code = "MODULE_NOT_FOUND", DD
+       }))),
+       crack: () => sD(Promise.resolve().then((function() {
+         var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
+         throw DD.code = "MODULE_NOT_FOUND", DD
+       }))),
+       vivid: () => sD(Promise.resolve().then((function() {
+         var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
+         throw DD.code = "MODULE_NOT_FOUND", DD
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L80-L121` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/275.js#L52) · [Before (L80-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/275.js#L80-L121)

```diff
-     }
-     const dO = nO([0, 0, 0], [0, 0, 0], .07),
-       BO = (0, LO.e)((0, kO.c)(dO), "mobIdle"),
-       HO = nO([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       QO = nO([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       hO = (0, LO.e)((0, kO.c)(HO), "gunReady"),
-       VO = (0, LO.e)((0, kO.c)(QO), "gunAimed")
-   },
-   38235: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => zO
-     });
-     const kO = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
- ... (26 more removed lines; see GitHub link above)
+     };
```

#### 5. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L124-L125` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/275.js#L55-L58) · [Before (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/275.js#L124-L125)

```diff
-       var yO;
-       return null !== (yO = kO.get(OO)) && void 0 !== yO ? yO : null
+       return "swizzle" === DD ? Promise.resolve([{
+         path: "surface.wgsl",
+         source: kD
+       }]) : UD[DD]()
```

#### 6. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L127-L141` → after: `L60-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/275.js#L60-L67) · [Before (L127-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/275.js#L127-L141)

```diff
-   },
-   38230: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => zO,
-       g: () => HO
-     });
-     var kO = EO(1877),
-       LO = EO(38235);
- 
-     function zO(OO) {
-       var yO;
-       return {
-         ...LO.d.store,
-         yaw: LO.d.store.yaw + (null !== (yO = kO.b[OO].previewYaw) && void 0 !== yO ? yO : 0)
-       }
+     async function dD() {
+       const [{
+         checkShaderPackPreset: DD
+       }, {
+         loadShaderPackPreset: JD,
+         toStoredPreset: kD
+       }] = await Promise.all([FD.e(276).then((() => FD(38128))), FD.e(181).then((() => FD(9509)))]);
+       return DD(new URLSearchParams(location.search)), kD(await JD("low"), null, "low")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/276.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/276.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6)

#### 1. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/276.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/276.js#L4)

```diff
-   67693: (OO, yO, EO) => {
+   38128: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/276.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/276.js#L6)

```diff
-       MobPreview: () => hO
+       RENDERER_STORAGE_KEY: () => uD,
+       checkShaderPackPreset: () => yD,
+       parseHarnessParams: () => zD,
+       parseShaderPack: () => rD,
+       sceneWithWorldParams: () => LD
```

#### 3. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8-L14` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L12-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/276.js#L12-L24) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/276.js#L8-L14)

```diff
-     var kO = EO(58),
-       LO = EO(1230),
-       zO = EO.n(LO),
-       nO = EO(41097),
-       dO = EO(38226),
-       BO = EO(41068),
-       HO = EO(1265);
+     const kD = 72e4,
+       sD = {
+         dawn: 675,
+         sunrise: 697.5,
+         day: 0,
+         midday: 195,
+         afternoon: 195,
+         evening: 390,
+         sunset: 412.5,
+         dusk: 390,
+         night: 435,
+         midnight: 555
+       };
```

#### 4. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L17-L80` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/276.js#L27-L33) · [Before (L17-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/276.js#L17-L80)

```diff
-       return dO.h.openMob(OO)
-     }
-     const hO = (0, kO.memo)((function(OO) {
-       let {
-         mobType: yO,
-         variation: EO = null,
-         animation: LO = BO.h,
-         className: dO
-       } = OO;
-       const hO = (0, kO.useRef)(null),
-         VO = (0, kO.useMemo)((() => ({
-           mobType: yO,
-           variation: EO,
-           animation: LO
-         })), [yO, EO, LO]);
-       return (0, nO.b)(hO, QO, VO), (0, HO.jsx)("div", {
- ... (48 more removed lines; see GitHub link above)
+       if (null === DD) return null;
+       const JD = DD.trim().toLowerCase();
+       if (Object.hasOwn(sD, JD)) return sD[JD];
+       const FD = Number(JD);
+       if ("" === JD || !Number.isFinite(FD)) throw new Error(`Expected skyTime= as seconds from the start of day or one of ${Object.keys(sD).join(", ")}, got "${DD}"`);
+       const UD = kD / 1e3;
+       return (FD % UD + UD) % UD
```

#### 5. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L83-L113` → after: `L36-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L36-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/276.js#L36-L43) · [Before (L83-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/276.js#L83-L113)

```diff
-     function nO(OO, yO, EO) {
-       return {
-         Xz: 3200,
-         loop: !0,
-         Cz: {
-           Root: {
-             timeline: [0, .5, 1].map((OO => ({
-               timeFraction: OO,
-               position: {
-                 Wz: "catmull-rom-spline",
-                 point: [0, .5 === OO ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((OO => ({
- ... (15 more removed lines; see GitHub link above)
+     function xD(DD) {
+       const JD = DD.get("skyTimePerFrame");
+       if (null === JD) return null;
+       const FD = Number(JD);
+       if ("" === JD || !Number.isFinite(FD) || FD <= 0) throw new Error(`Expected skyTimePerFrame= in seconds, above 0, got "${JD}"`);
+       if (!DD.has("skyTime")) throw new Error("skyTimePerFrame= needs skyTime=, the time it starts from");
+       if (DD.has("sunDegreesPerFrame")) throw new Error("skyTimePerFrame= and sunDegreesPerFrame= both move the sky: use one");
+       return FD
```

#### 6. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L115-L152` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/276.js#L45-L46) · [Before (L115-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/276.js#L115-L152)

```diff
-     const dO = nO([0, 0, 0], [0, 0, 0], .07),
-       BO = (0, LO.e)((0, kO.c)(dO), "mobIdle"),
-       HO = nO([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       QO = nO([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       hO = (0, LO.e)((0, kO.c)(HO), "gunReady"),
-       VO = (0, LO.e)((0, kO.c)(QO), "gunAimed")
-   },
-   38235: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => zO
-     });
-     const kO = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
- ... (22 more removed lines; see GitHub link above)
+     var dD = FD(5555);
+     const uD = "bloxdRenderer";
```

#### 7. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L155-L159` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/276.js#L49) · [Before (L155-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/276.js#L155-L159)

```diff
-       var yO;
-       return {
-         ...LO.d.store,
-         yaw: LO.d.store.yaw + (null !== (yO = kO.b[OO].previewYaw) && void 0 !== yO ? yO : 0)
-       }
+       return "babylon" !== DD
```

#### 8. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L162-L196` → after: `L52-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L52-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/276.js#L52-L70) · [Before (L162-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/276.js#L162-L196)

```diff
-     function nO(OO, yO) {
-       OO instanceof Promise ? OO.then(yO).catch((OO => {
-         console.error("Couldn't open the preview", OO)
-       })) : yO(OO)
-     }
-     class dO {
-       constructor(OO) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, nO(OO, (OO => {
-           this.closed ? OO.close() : (this.opened = OO, null !== this.size && OO.resize(this.size.width, this.size.height), null !== this.view && OO.show(this.view))
-         }))
-       }
-       show(OO) {
-         var yO;
-         this.view = OO, null === (yO = this.opened) || void 0 === yO || yO.show(OO)
-       }
-       resize(OO, yO) {
- ... (19 more removed lines; see GitHub link above)
+     function zD(DD) {
+       var JD, FD, kD, sD, dD, zD;
+       const yD = new URLSearchParams(DD);
+       if (yD.has("layers")) throw new Error("layers= is not supported: this build has no render-layer mask");
+       const hD = yD.get("renderer"),
+         GD = null !== hD && void 0 !== hD ? hD : "babylon";
+       if ("babylon" !== GD && "lite" !== GD) throw new Error(`Unknown renderer "${GD}" - use babylon or lite`);
+       const BD = null !== (JD = yD.get("backend")) && void 0 !== JD ? JD : pD(GD) ? "webgpu" : "webgl";
+       if ("webgl" !== BD && "webgpu" !== BD) throw new Error(`Unknown backend "${BD}" - use webgl or webgpu`);
+       if (pD(GD) && "webgpu" !== BD) throw new Error(`renderer=${GD} is WebGPU only: drop backend=${BD} or use backend=webgpu`);
+       if ("babylon" === GD && "webgl" !== BD) throw new Error(`Babylon draws only on WebGL: drop backend=${BD}, or use renderer=lite for WebGPU`);
+       const LD = {};
+       for (const [UD, xD] of yD)
+         if (UD.startsWith("ls.")) {
+           if (UD.slice(3) === uD) throw new Error(`ls.${uD} is not allowed: use renderer=babylon|lite`);
+           try {
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L198-L324` → after: `L72-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L72-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/276.js#L72-L92) · [Before (L198-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/276.js#L198-L324)

```diff
-         }))
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var OO, yO;
-         return null !== (OO = null === (yO = this.opened) || void 0 === yO ? void 0 : yO.isReady()) && void 0 !== OO && OO
-       }
-       setCosmetic(OO, yO) {
-         var EO;
-         this.cosmetics.set(OO, yO), null === (EO = this.opened) || void 0 === EO || EO.setCosmetic(OO, yO)
-       }
-       setNametag(OO) {
-         var yO;
-         null === (yO = this.opened) || void 0 === yO || yO.setNametag(OO)
- ... (111 more removed lines; see GitHub link above)
+         } return {
+         OF: null !== (FD = yD.get("OF")) && void 0 !== FD ? FD : "smoke",
+         backend: BD,
+         renderer: GD,
+         width: SD(yD.get("w")),
+         height: SD(yD.get("h")),
+         EY: qD(yD.get("aa")),
+         freeRun: null !== (kD = qD(yD.get("freeRun"))) && void 0 !== kD && kD,
+         rigOverlay: null !== (sD = qD(yD.get("rigOverlay"))) && void 0 !== sD && sD,
+         meshWorkers: null !== (dD = SD(yD.get("meshWorkers"))) && void 0 !== dD ? dD : 1,
+         worldSeed: yD.get("worldSeed"),
+         worldCenter: fD(yD.get("worldCenter")),
+         worldDistance: nD(yD.get("worldDistance")),
+         storageOverrides: LD,
+         Ct: rD(yD),
+         packSeconds: tD(yD, "packSeconds", GD),
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L329` → after: `L97-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/276.js#L97-L100) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/276.js#L329)

```diff
-       return kO.g.openMobLineup(OO)
+       if (null === DD) return null;
+       const JD = Number(DD);
+       if ("" === DD || !Number.isFinite(JD) || JD <= 0 || JD > 90) throw new Error(`Expected sunDegreesPerFrame= in degrees, above 0 and at most 90, got "${DD}"`);
+       return JD
```

#### 11. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L331` → after: `L102-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L102-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/276.js#L102-L195) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/276.js#L331)

```diff
-     kO.g.setDefaultHost((() => new zO))
+ 
+     function tD(DD, JD, FD) {
+       const kD = DD.get(JD);
+       if (null === kD) return null;
+       if ("lite" !== FD) throw new Error(`${JD}= needs renderer=lite: shader packs run on Lite only`);
+       const sD = Number(kD);
+       if ("" === kD || !Number.isFinite(sD) || sD < 0) throw new Error(`Expected ${JD}= in seconds, 0 or more, got "${kD}"`);
+       return sD
+     }
+ 
+     function eD(DD, JD) {
+       const FD = tD(DD, "packSecondsPerFrame", JD);
+       if (null !== FD && !DD.has("packSeconds")) throw new Error("packSecondsPerFrame= needs packSeconds=, the time it starts from");
+       return FD
+     }
+ 
+ ... (78 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/277.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/277.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410)

#### 1. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/277.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/277.js#L2)

```diff
- export const ids = [277];
+ export const ids = [277, 278];
```

#### 2. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/277.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/277.js#L4)

```diff
-   54379: (OO, yO, EO) => {
+   38151: (DD, JD, FD) => {
```

#### 3. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/277.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/277.js#L6)

```diff
-       CharacterPreview: () => DO
+       reportJsMainStall: () => dD,
+       resetJsMainStallReport: () => uD
```

#### 4. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L8-L17` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/277.js#L9-L12) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/277.js#L8-L17)

```diff
-     var kO = EO(58),
-       LO = EO(5309),
-       zO = EO(709),
-       nO = EO(4308),
-       dO = EO(38235),
-       BO = EO(38226),
-       HO = EO(5274),
-       QO = EO(4524),
-       hO = EO(1484),
-       VO = EO(1265);
+     var kD = FD(38157),
+       sD = FD(2522),
+       UD = FD(38162);
+     let xD = !1;
```

#### 5. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L19-L34` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/277.js#L14-L15) · [Before (L19-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/277.js#L19-L34)

```diff
-     function tO(OO, yO, EO) {
-       let {
-         framing: kO,
-         owner: LO
-       } = EO;
-       try {
-         (0, hO.logClientErrorFromEveryPage)(yO, {
-           site: "characterPreview",
-           step: OO,
-           framing: kO,
-           owner: LO,
-           client: BO.h.client()
-         })
-       } catch (zO) {
-         console.warn("Failed to log the character preview's failure", zO)
-       }
+     function dD(DD, JD, FD, dD) {
+       xD || (xD = !0, (0, sD.reportClientError)("wasm_load", (0, UD.b)(DD, JD, FD, dD, (0, UD.d)()), "JS-mainStall", !0, kD.CAPPED_COUNTS_VISIT_CAP))
```

#### 6. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L36-L256` → after: `L17-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/277.js#L17-L20) · [Before (L36-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/277.js#L36-L256)

```diff
-     let gO = null;
-     const wO = [],
-       bO = .6 * Math.PI,
-       DO = (0, kO.memo)((0, kO.forwardRef)((function(OO, yO) {
-         let {
-           onReady: EO,
-           onDrawn: hO,
-           onSetupFailed: DO,
-           owner: UO = "other",
-           framing: RO = "player",
-           forcedCosmetics: KO,
-           Fd: cO,
-           emotePlaySeq: FO,
-           turntableFromYaw: fO = null,
-           nametag: GO,
-           zoom: ZO,
- ... (205 more removed lines; see GitHub link above)
+ 
+     function uD() {
+       xD = !1
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L258` → after: `L22-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L22-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/277.js#L22-L76) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/277.js#L258)

```diff
-   38235: (OO, yO, EO) => {
+   38162: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => xD,
+       d: () => UD
+     });
+     var kD = FD(905),
+       sD = FD(38170);
+ 
+     function UD() {
+       var DD;
+       return null !== (DD = (0, kD.v)()) && void 0 !== DD ? DD : "unknown"
+     }
+ 
+     function xD(DD, JD, FD, kD, UD) {
+       const xD = null === JD ? "untimed" : `${Math.round(JD)} ms`;
+       return `frames stalled, ${FD}, gpu ${(0,sD.d)(UD)}, blocking ${xD}, drawn ${Math.round(DD)} ms apart, timers ${kD.timers}, timer gap ${Math.round(kD.longestGapMs)} ms`
+ ... (39 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L261-L467` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/277.js#L79) · [Before (L261-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/277.js#L261-L467)

```diff
-     });
-     const kO = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       LO = {
-         ...kO,
-         radius: 33,
-         target: [0, 3.9, 0]
-       },
-       zO = {
-         player: kO,
-         store: LO,
-         showcase: {
- ... (191 more removed lines; see GitHub link above)
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/278.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/278.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0)

#### 1. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/278.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/278.js#L4)

```diff
-   41019: (OO, yO, EO) => {
+   38157: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/278.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/278.js#L6)

```diff
-       default: () => Ly
+       CAPPED_COUNTS_VISIT_CAP: () => UD,
+       reportCappedWasmFailure: () => uD,
+       reportUncappedWasmFailure: () => dD,
+       reportWasmCrash: () => sD,
+       reportWasmFailure: () => xD
```

#### 3. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L8-L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/278.js#L12) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/278.js#L8-L12)

```diff
-     var kO = EO(58);
-     const LO = "newPlayerDeal",
-       zO = 36e5,
-       nO = [4, 12, 20, 20, 30];
-     const dO = 12 * zO;
+     var kD = FD(2522);
```

#### 4. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/278.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/278.js#L15)

```diff
-       return OO - dO
+       (0, kD.reportClientError)("wasm_load", DD.message, DD.code)
```

#### 5. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L18-L128` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/278.js#L19-L21) · [Before (L18-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/278.js#L18-L128)

```diff
-     function HO(OO, yO, EO) {
-       const kO = BO(EO);
-       return yO >= kO && yO < EO && (null === OO.lastShownAt || OO.lastShownAt < kO)
-     }
- 
-     function QO(OO, yO) {
-       const {
-         arrival: EO,
-         now: kO,
-         endsAt: LO,
-         playedOnDevice: dO
-       } = yO;
-       return !(kO >= LO || !dO) && (!(!HO(OO, kO, LO) && 0 !== OO.shownCount && null !== OO.lastShownAt) || "open" === EO && kO - OO.lastShownAt >= (BO = OO.shownCount, nO[Math.min(Math.max(BO, 1), nO.length) - 1] * zO));
-       var BO
-     }
-     var hO = EO(399),
- ... (95 more removed lines; see GitHub link above)
+     function xD(DD, JD, FD, sD) {
+       (0, kD.reportClientError)(DD, JD, FD, !1, kD.MAX_ERRORS_PER_VISIT, {
+         context: sD
```

#### 6. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L132-L430` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/278.js#L25-L27) · [Before (L132-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/278.js#L132-L430)

```diff
-     function YO(OO) {
-       let {
-         arm: yO,
-         children: EO
-       } = OO;
-       return (0, kO.useEffect)((() => {
-         (0, jO.K)(!0)
-       }), []), (0, jO.Q)(yO, "popup"), EO
-     }
- 
-     function XO(OO) {
-       let yO = null;
-       const EO = {
-         current: 1 / 0
-       };
-       let kO = () => {};
- ... (283 more removed lines; see GitHub link above)
+     function dD(DD, JD, FD, sD) {
+       (0, kD.reportClientError)(DD, JD, FD, !1, 1 / 0, {
+         context: sD
```

#### 7. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L434-L505` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/278.js#L31-L33) · [Before (L434-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/278.js#L434-L505)

```diff
-     function bO(OO) {
-       let {
-         offered: yO,
-         needsLogin: EO,
-         busy: kO,
-         highlight: LO,
-         lit: HO,
-         onBuy: QO
-       } = OO;
-       const {
-         t: wO
-       } = (0, nO.B)(), {
-         pack: bO
-       } = yO, DO = (0, VO.e)(yO.package), UO = wO("newPlayerDeal:split", {
-         usual: bO.usualGems.toLocaleString(),
-         bonus: (bO.gems - bO.usualGems).toLocaleString()
- ... (56 more removed lines; see GitHub link above)
+     function uD(DD, JD, FD, sD) {
+       (0, kD.reportClientError)(DD, JD, FD, !1, UD, {
+         context: sD
```

#### 8. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L508-L682` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/278.js#L36) · [Before (L508-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/278.js#L508-L682)

```diff
- 
-     function DO(OO) {
-       let {
-         view: yO,
-         needsLogin: EO,
-         busy: LO,
-         highlight: BO,
-         lit: HO = !1,
-         limitBelow: QO = !0,
-         onBuy: hO
-       } = OO;
-       const {
-         t: VO
-       } = (0, nO.B)();
-       return (0, gO.jsxs)("div", {
-         className: zO()("NewPlayerDealPacks", yO.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
- ... (159 more removed lines; see GitHub link above)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/279.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/279.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae)

#### 1. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/279.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/279.js#L2)

```diff
- export const ids = [279];
+ export const ids = [279, 293];
```

#### 2. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L4` → after: `L4-L2499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L4-L2499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/279.js#L4-L2499) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/279.js#L4)

```diff
-   38300: (OO, yO, EO) => {
+   38891: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => zD
+     });
+     var kD = FD(953),
+       sD = FD(2235),
+       UD = FD(2227),
+       xD = FD(1447),
+       dD = FD(4639),
+       uD = FD(1349);
+ 
+     function pD() {
+       return (0, dD.d)(kD.F, null !== sD.appBridge.appHello && null === (0, UD.appHelloStore)())
+     }
+ 
+     function zD() {
+ ... (2480 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L9` → after: `L11823-L11869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR11823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L11823-L11869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/279.js#L11823-L11869) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/279.js#L9)

```diff
-   }
+   },
+   38263: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => kD,
+       e: () => sD,
+       h: () => dD,
+       j: () => UD,
+       m: () => xD
+     });
+     const kD = 4194304,
+       sD = 16777216,
+       UD = 25,
+       xD = 4096,
+       dD = 8192
+   },
+   38259: (DD, JD, FD) => {
+ ... (31 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/280.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/280.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db)

#### 1. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/280.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/280.js#L2)

```diff
- export const ids = [279, 280];
+ export const ids = [280];
```

#### 2. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L4-L8` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/280.js#L4-L7) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/280.js#L4-L8)

```diff
-   40932: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => bO,
-       i: () => tO,
-       m: () => wO
+   38320: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       coreDevTools: () => sD,
+       devTools: () => UD
```

#### 3. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L10-L216` → after: `L9-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L9-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/280.js#L9-L22) · [Before (L10-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/280.js#L10-L216)

```diff
-     var kO = EO(1230),
-       LO = EO.n(kO),
-       zO = EO(4226),
-       nO = EO(40942),
-       dO = EO(40964),
-       BO = EO(1358),
-       HO = EO(40940),
-       QO = EO(40957),
-       hO = EO(1265);
- 
-     function VO(OO) {
-       let {
-         achievementKey: yO,
-         unlockedAt: EO
-       } = OO;
-       const {
- ... (191 more removed lines; see GitHub link above)
+     var kD = FD(1578);
+     const sD = {
+       tools: FD(38322).b,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
```

#### 4. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L218-L224` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/280.js#L24-L27) · [Before (L218-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/280.js#L218-L224)

```diff
-       if (0 === EO.length && 0 === nO.length) return null;
-       const BO = new Set(nO);
-       return {
-         keys: EO,
-         xp: dO,
-         inGames: nO.length,
-         inGameScope: 1 === BO.size ? [...BO][0] : null
+     };
+     const UD = new class {
+       constructor() {
+         this.host = sD
```

#### 5. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L226-L245` → after: `L29-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L29-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/280.js#L29-L50) · [Before (L226-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/280.js#L226-L245)

```diff
-     }
- 
-     function HO(OO) {
-       return OO.achSets.filter((OO => OO.achScope !== LO.ib && OO.achUnlocked > 0)).sort(((OO, yO) => yO.achUnlocked - OO.achUnlocked || yO.achUnlocked / yO.achTotal - OO.achUnlocked / OO.achTotal))
-     }
-     const QO = 4;
- 
-     function hO(OO) {
-       return OO > QO + 1 ? QO : OO
-     }
- 
-     function VO(OO) {
-       return OO.achRecent.filter((yO => null === yO.achKey || !OO.achShowcase.includes(yO.achKey)))
-     }
-   },
-   38300: (OO, yO, EO) => {
- ... (4 more removed lines; see GitHub link above)
+       setHost(DD) {
+         this.host = null !== DD && void 0 !== DD ? DD : sD
+       }
+       supports(DD) {
+         return this.host.tools.has(DD)
+       }
+       downloadScene(DD, JD) {
+         return this.host.downloadScene(DD, JD)
+       }
+       setAmbientLightIntensity(DD) {
+         return this.host.setAmbientLightIntensity(DD)
+       }
+       capturePhoto(DD, JD, FD) {
+         return this.host.capturePhoto(DD, JD, FD)
+       }
+       snapshotNextFrame() {
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/281.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/281.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696)

#### 1. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/281.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/281.js#L2)

```diff
- export const ids = [279, 281];
+ export const ids = [280, 281];
```

#### 2. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L4-L303` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/281.js#L4) · [Before (L4-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/281.js#L4-L303)

```diff
-   43341: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => wO,
-       f: () => tO
-     });
-     EO(43346);
-     var kO = EO(58),
-       LO = EO(1230),
-       zO = EO.n(LO),
-       nO = EO(1358),
-       dO = EO(1431),
-       BO = EO(40940),
-       HO = EO(43330),
-       QO = EO(40957),
-       hO = EO(43355),
-       VO = EO(1265);
- ... (284 more removed lines; see GitHub link above)
+   38322: (DD, JD, FD) => {
```

#### 3. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L307-L347` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/281.js#L8) · [Before (L307-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/281.js#L307-L347)

```diff
-     var kO = EO(1230),
-       LO = EO.n(kO),
-       zO = EO(1358),
-       nO = EO(1265);
- 
-     function dO(OO) {
-       let {
-         value: yO,
-         target: EO,
-         compact: kO = !1
-       } = OO;
-       const {
-         t: dO,
-         selectedLanguage: BO
-       } = (0, zO.B)(), HO = dO("achievements:progress", {
-         value: yO.toLocaleString(BO.code),
- ... (25 more removed lines; see GitHub link above)
+     const kD = new Set(["chunkBorders"])
```

#### 4. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L349` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/281.js#L10) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/281.js#L349)

```diff
-   54411: (OO, yO, EO) => {
+   38320: (DD, JD, FD) => {
```

#### 5. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L351` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/281.js#L12-L13) · [Before (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/281.js#L351)

```diff
-       default: () => IO
+       coreDevTools: () => sD,
+       devTools: () => UD
```

#### 6. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L353-L371` → after: `L15-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L15-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/281.js#L15-L28) · [Before (L353-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/281.js#L353-L371)

```diff
-     var kO = EO(58),
-       LO = EO(399),
-       zO = EO(21),
-       nO = EO(1235),
-       dO = EO(1245),
-       BO = EO(43237),
-       HO = EO(1986),
-       QO = EO(43243);
- 
-     function hO(OO) {
-       switch (OO.kind) {
-         case "unlock":
-           return [OO.event.key];
-         case "moreUnlocks":
-           return OO.events.map((OO => OO.key));
-         case "backfill":
- ... (3 more removed lines; see GitHub link above)
+     var kD = FD(1578);
+     const sD = {
+       tools: FD(38322).b,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
```

#### 7. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L373-L427` → after: `L30-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L30-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/281.js#L30-L33) · [Before (L373-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/281.js#L373-L427)

```diff
-     }
- 
-     function VO(OO, yO) {
-       return "moreUnlocks" === OO.kind && "moreUnlocks" === yO.kind ? {
-         kind: "moreUnlocks",
-         events: [...OO.events, ...yO.events]
-       } : "claimed" === OO.kind && "claimed" === yO.kind ? {
-         kind: "claimed",
-         claimed: (0, QO.h)(OO.claimed, yO.claimed)
-       } : null
-     }
-     var tO = EO(2003),
-       gO = (EO(40928), EO(1230)),
-       wO = EO.n(gO),
-       bO = EO(118),
-       DO = EO(4226),
- ... (39 more removed lines; see GitHub link above)
+     };
+     const UD = new class {
+       constructor() {
+         this.host = sD
```

#### 8. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L429-L470` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/281.js#L35-L36) · [Before (L429-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/281.js#L429-L470)

```diff
-       const zO = (0, DO.e)(OO),
-         nO = UO.f.getDefinition(OO);
-       return zO && nO ? {
-         key: OO,
-         scope: zO.scope,
-         id: zO.name,
-         title: nO.title,
-         description: nO.description,
-         difficulty: (0, RO.N)(nO),
-         claimXp: (0, RO.eb)(nO),
-         reward: UO.f.getReward(OO),
-         creatorGameName: null,
-         companion: kO
-       } : (console.warn(`No achievement ${OO} to announce`), null)
-     }
- 
- ... (26 more removed lines; see GitHub link above)
+       setHost(DD) {
+         this.host = null !== DD && void 0 !== DD ? DD : sD
```

#### 9. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L472-L514` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/281.js#L38-L39) · [Before (L472-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/281.js#L472-L514)

```diff
-       const dO = function(OO, yO, EO, kO) {
-           const LO = EO.filter((OO => kO.unclaimed.includes(OO.key)));
-           let zO = 0;
-           for (const HO of LO) zO += HO.claimXp;
-           const nO = OO => kO.rewardScopes.includes(OO.scope),
-             [dO] = LO;
-           if (1 === LO.length && dO.reward && !nO(dO)) return (0, pO.R)(OO, yO, zO, [dO.reward], dO.scope);
-           const BO = (0, QO.i)(LO.map((OO => nO(OO) ? OO.reward : null)));
-           return (0, pO.R)(OO, yO, zO, BO, null)
-         }(OO, yO, kO, LO),
-         BO = zO && null !== dO ? OO("achievements:toastToClaim", {
-           what: dO
-         }) : dO;
-       if ("backfill" === EO.kind) return {
-         name: (0, pO.L)(OO, yO, EO.backfill.scope, EO.backfill.keys),
-         happened: null,
- ... (27 more removed lines; see GitHub link above)
+       supports(DD) {
+         return this.host.tools.has(DD)
```

#### 10. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L516-L522` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/281.js#L41-L42) · [Before (L516-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/281.js#L516-L522)

```diff
-       return {
-         name: OO("achievements:toastMoreUnlocked", {
-           count: nO
-         }),
-         happened: null,
-         gains: BO,
-         description: null
+       downloadScene(DD, JD) {
+         return this.host.downloadScene(DD, JD)
```

#### 11. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L524-L612` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/281.js#L44-L45) · [Before (L524-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/281.js#L524-L612)

```diff
-     }
- 
-     function uO(OO, yO) {
-       return "claimed" !== OO.kind && hO(OO).some((OO => yO.claimable.includes(OO)))
-     }
- 
-     function qO(OO) {
-       const yO = function(OO, yO) {
-         const EO = hO(OO).flatMap((OO => {
-           var EO;
-           return yO.claimable.includes(OO) && null !== (EO = oO(OO, yO)) && void 0 !== EO ? EO : []
-         }));
-         return EO.length > 0 ? iO(EO).key : null
-       }(OO, BO.achievementClientState.getSnapshot());
-       null !== yO && (0, GO.i)(yO), nO.c.openPage(LO.u)
-     }
- ... (73 more removed lines; see GitHub link above)
+       setAmbientLightIntensity(DD) {
+         return this.host.setAmbientLightIntensity(DD)
```

#### 12. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L614-L629` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/281.js#L47-L48) · [Before (L614-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/281.js#L614-L629)

```diff
-       attach(OO) {
-         const yO = [OO.onUnlock((OO => {
-           this.push(OO)
-         })), OO.onBackfill((OO => {
-           this.pushBackfill(OO)
-         })), OO.onClaimed((OO => {
-           this.pushClaimed(OO)
-         })), OO.subscribe((() => {
-           !0 === OO.getSnapshot().hidden && this.clear()
-         })), HO.k.addListener((() => {
-           this.scheduleFeed()
-         }))];
-         return () => {
-           for (const OO of yO) OO();
-           this.clear()
-         }
+       capturePhoto(DD, JD, FD) {
+         return this.host.capturePhoto(DD, JD, FD)
```

#### 13. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L631-L632` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/281.js#L50-L51) · [Before (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/281.js#L631-L632)

```diff
-       setHeld(OO) {
-         this.isHeld = OO, this.feed()
+       snapshotNextFrame() {
+         return this.host.snapshotNextFrame()
```

#### 14. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L843-L1088` → after: `L54-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/281.js#L54-L57) · [Before (L843-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/281.js#L843-L1088)

```diff
- 
-     function BO(OO, yO, EO) {
-       let LO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       const zO = OO(dO[yO], {
-         game: nO(OO, EO),
-         minutes: kO.j
-       });
-       return null === LO ? zO : OO("achievements:countsInWithMaxPerMinute", {
-         where: zO,
-         max: LO
-       })
-     }
- 
-     function HO(OO, yO, EO, zO) {
-       const dO = zO.filter((OO => {
-         var yO;
- ... (230 more removed lines; see GitHub link above)
+     (0, kD.U)((() => {
+       UD.setHost(sD)
+     }))
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/282.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/282.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8)

#### 1. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/282.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/282.js#L2)

```diff
- export const ids = [279, 282];
+ export const ids = [282];
```

#### 2. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/282.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/282.js#L4)

```diff
-   54022: (OO, yO, EO) => {
+   41720: (DD, JD, FD) => {
```

#### 3. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/282.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/282.js#L6-L7)

```diff
-       GameAchievementsPanel: () => jO,
-       default: () => mO
+       isMoreOptionsInFooter: () => OD,
+       isOnboardingShort: () => QD,
+       showOnboardingPopup: () => XD
```

#### 4. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L9-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/282.js#L10-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/282.js#L9-L11)

```diff
-     EO(40928);
-     var kO = EO(58),
-       LO = EO(1230),
+     var kD = FD(66),
+       sD = FD(1319),
```

#### 5. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L13-L29` → after: `L13-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L13-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/282.js#L13-L32) · [Before (L13-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/282.js#L13-L29)

```diff
-       nO = EO(1213),
-       dO = EO(40942),
-       BO = EO(43261),
-       HO = EO(1358),
-       QO = EO(43247),
-       hO = EO(1431),
-       VO = EO(1768),
-       tO = EO(1674),
-       gO = EO(43279),
-       wO = EO(43330),
-       bO = (EO(43346), EO(4230)),
-       DO = EO(40940),
-       UO = EO(43301),
-       RO = EO(43321),
-       KO = EO(43339),
-       cO = EO(40957),
- ... (1 more removed lines; see GitHub link above)
+       xD = FD(1447),
+       dD = FD(1545),
+       uD = FD(1748),
+       pD = FD(2974),
+       zD = FD(1862),
+       jD = FD(1558),
+       tD = FD(1127),
+       eD = FD(6501),
+       yD = FD(1984),
+       hD = FD(424),
+       rD = FD(1978),
+       GD = FD(2428),
+       BD = FD(1393),
+       LD = FD(38963),
+       SD = FD(4108),
+       fD = FD(3016),
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L33-L34` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/282.js#L36-L37) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/282.js#L33-L34)

```diff
-         view: yO,
-         className: EO
+         open: JD,
+         onToggle: FD
```

#### 7. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L38-L45` → after: `L41-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L41-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/282.js#L41-L85) · [Before (L38-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/282.js#L38-L45)

```diff
-       } = (0, HO.B)(), LO = (0, cO.r)(kO, yO);
-       return null !== LO && (0, FO.jsx)("span", {
-         className: zO()("AchievementProgressNote", EO),
-         title: kO("achievements:progressLimitDetail"),
-         children: LO
-       })
-     }
-     var GO = EO(43291);
+       } = (0, xD.I)();
+       return (0, ID.jsxs)("button", {
+         type: "button",
+         className: "OnboardingMoreOptions",
+         "aria-expanded": JD,
+         "aria-controls": JD ? cD : void 0,
+         onClick: () => {
+           JD || (0, eD.j)("more"), FD()
+         },
+         children: [kD("homePage:onboardingMoreOptions"), (0, ID.jsx)(qD.e, {
+           name: JD ? "caret-up" : "caret-down"
+         })]
+       })
+     }
+     const ZD = Object.entries(yD.d).filter((DD => {
+       let [, JD] = DD;
+ ... (29 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L49-L50` → after: `L89-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/282.js#L89-L92) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/282.js#L49-L50)

```diff
-         view: yO,
-         context: EO
+         label: JD,
+         colours: FD,
+         picked: kD,
+         onPick: sD
```

#### 9. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L53-L91` → after: `L95-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L95-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/282.js#L95-L248) · [Before (L53-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/282.js#L53-L91)

```diff
-         t: kO,
-         selectedLanguage: LO
-       } = (0, HO.B)(), nO = null === yO.unlockedAt, dO = (0, cO.l)(kO, yO), BO = nO || yO.toClaim ? (0, cO.V)(kO, LO.code, yO.xp) : null, QO = EO.rarities.get(yO.key), VO = (0, RO.m)(kO, LO.code, yO, Date.now()), gO = null === EO.claims && yO.scope !== bO.ib ? kO("achievements:cl … [truncated]
-         game: (0, cO.x)(kO, yO.scope)
-       }) : kO("achievements:toClaimTag");
-       return (0, FO.jsxs)(hO.b, {
-         level: 2,
-         surface: nO ? "panel" : "card",
-         className: zO()("AchievementRow", (0, UO.i)(yO.difficulty), {
-           Locked: nO
-         }),
-         children: [(0, FO.jsx)(DO.d, {
-           className: "AchievementRowIcon",
-           scope: yO.scope,
-           id: yO.id,
-           locked: nO,
- ... (23 more removed lines; see GitHub link above)
+         t: dD
+       } = (0, xD.I)();
+       return (0, ID.jsxs)("div", {
+         className: "OnboardingColours",
+         children: [(0, ID.jsx)("div", {
+           className: "OnboardingColoursLabel",
+           children: JD
+         }), (0, ID.jsx)("div", {
+           className: "OnboardingSwatches",
+           role: "radiogroup",
+           "aria-label": JD,
+           children: FD.map(((DD, JD) => {
+             let {
+               rbg: FD,
+               index: xD
+             } = DD;
+ ... (138 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L93-L114` → after: `L250-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L250-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/282.js#L250-L269) · [Before (L93-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/282.js#L93-L114)

```diff
-             className: "AchievementRowMeta",
-             children: [yO.progress && (0, FO.jsx)(wO.b, {
-               value: yO.progress.value,
-               target: yO.progress.target
-             }), !nO && (0, FO.jsx)("span", {
-               children: kO("achievements:unlockedOn", {
-                 date: (0, cO.d)(LO.code, yO.unlockedAt)
-               })
-             }), yO.toClaim && (0, FO.jsx)("span", {
-               className: "AchievementRowToClaim",
-               children: gO
-             }), null !== VO && (0, FO.jsx)("span", {
-               children: VO
-             }), QO && (0, FO.jsx)(KO.b, {
-               rarity: QO
-             }), null !== yO.companion && (0, FO.jsxs)("span", {
- ... (6 more removed lines; see GitHub link above)
+             className: "OnboardingMoreColours",
+             children: [(0, ID.jsx)(KD, {
+               label: dD("homePage:onboardingEyeColour"),
+               colours: bD,
+               picked: null === MD || void 0 === MD ? void 0 : MD[1],
+               onPick: DD => {
+                 var JD;
+                 (0, eD.j)("eyes"), jD.current.eyes = DD, ED({
+                   eyes: mD("eyes", null !== (JD = null === MD || void 0 === MD ? void 0 : MD[0]) && void 0 !== JD ? JD : "0", DD)
+                 })
+               }
+             }), (0, ID.jsx)(KD, {
+               label: dD("homePage:onboardingSkinColour"),
+               colours: TD,
+               picked: null === ND || void 0 === ND ? void 0 : ND[1],
+               onPick: DD => {
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L123` → after: `L281-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/282.js#L281-L284) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/282.js#L123)

```diff
-         secrets: yO
+         disabled: JD,
+         loading: FD,
+         onPress: kD,
+         withIcon: sD
```

#### 12. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L126-L138` → after: `L287-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L287-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/282.js#L287-L308) · [Before (L126-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/282.js#L126-L138)

```diff
-         t: EO,
-         selectedLanguage: kO
-       } = (0, HO.B)();
-       return (0, FO.jsxs)(hO.b, {
-         level: 2,
-         surface: "panel",
-         className: "AchievementRow Locked AchievementSecretsRow",
-         children: [(0, FO.jsx)(DO.d, {
-           className: "AchievementRowIcon",
-           scope: yO[0].scope,
-           id: yO[0].id,
-           locked: !0,
-           hidden: !0
+         t: UD
+       } = (0, xD.I)();
+       return (0, ID.jsxs)(zD.h, {
+         className: "OnboardingSignInButton",
+         disabled: JD,
+         loading: FD,
+         onClick: kD,
+         children: [sD && (0, ID.jsx)(qD.e, {
+           name: "user"
+         }), UD("appPrompts:signInAction")]
+       })
+     }
+ 
+     function RD(DD) {
+       const {
+         t: JD
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L140` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/282.js#L310) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/282.js#L140)

```diff
-           className: "AchievementRowBody",
+           className: "OnboardingSignInText",
```

#### 14. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L142-L144` → after: `L312-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L312-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/282.js#L312-L389) · [Before (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/282.js#L142-L144)

```diff
-             className: "AchievementRowTitle",
-             children: 1 === yO.length ? EO("achievements:secretCountOne") : EO("achievements:secretCountMany", {
-               count: yO.length.toLocaleString(kO.code)
+             children: JD("appPrompts:signInTitle")
+           }), (0, ID.jsx)("span", {
+             className: "OnboardingSignInOptional",
+             children: JD("appPrompts:optional")
+           })]
+         }), (0, ID.jsx)(aD, {
+           ...DD,
+           withIcon: !1
+         })]
+       })
+     }
+     var HD = FD(1517),
+       oD = FD(18),
+       gD = FD(38343),
+       vD = FD(1875),
+       PD = FD(2204);
+ ... (62 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L146-L154` → after: `L391-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L391-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/282.js#L391-L460) · [Before (L146-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/282.js#L146-L154)

```diff
-           }), (0, GO.n)(yO).map((OO => {
-             let [yO, LO] = OO;
-             return (0, FO.jsx)("span", {
-               className: "AchievementRowDescription",
-               children: 1 === LO ? EO("achievements:secretHint", {
-                 hint: yO
-               }) : EO("achievements:secretHintShared", {
-                 hint: yO,
-                 count: LO.toLocaleString(kO.code)
+           })) : KD()
+         };
+       (0, kD.useEffect)((() => {
+         if (!rD || null !== UD || !cD.current) return;
+         const DD = setTimeout((() => {
+           cD.current = !1, GD(!1), ED(ZD, {
+             kind: "noAccount"
+           })
+         }), 2e4);
+         return () => {
+           clearTimeout(DD)
+         }
+       }), [rD, UD]), (0, kD.useEffect)((() => {
+         if (null === UD) return;
+         const DD = SD.current && "ej" === BD.current && FD.isLoggedIn();
+         SD.current = !1, CD.current = null, "noAccount" === (null === jD || void 0 === jD ? void 0 : jD.kind) && tD(null), DD && bD(UD), cD.current && (cD.current = !1, GD(!1), ND(DD ? UD : ZD))
+ ... (54 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L156-L165` → after: `L462-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L462-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/282.js#L462-L526) · [Before (L156-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/282.js#L156-L165)

```diff
-             }, yO)
-           }))]
-         })]
-       })
-     }
-     var JO = EO(40967);
-     const pO = 6;
- 
-     function mO(OO) {
-       var yO;
+             })]
+           }), "suffixed" === (null === jD || void 0 === jD ? void 0 : jD.kind) && (0, ID.jsx)("div", {
+             className: "OnboardingNameNote",
+             children: JD("homePage:onboardingNameSuffixed", {
+               taken: jD.taken,
+               name: jD.name
+             })
+           }), null !== aD && (0, ID.jsx)("div", {
+             className: "OnboardingNameNote OnboardingNameError",
+             children: aD
+           })]
+         }),
+         submit: () => {
+           if (!rD && null !== ZD) {
+             if (null === UD) {
+               if (MD(ZD)) return;
+ ... (49 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L167-L189` → after: `L528-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/282.js#L528-L529) · [Before (L167-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/282.js#L167-L189)

```diff
-         gameNameWithVariation: EO,
-         inEventPanel: kO
-       } = OO;
-       const LO = function(OO) {
-           var yO;
-           return null !== (yO = dO.f.getAchievementSetsForGame((0, nO.f)(OO, !0))[0]) && void 0 !== yO ? yO : null
-         }(EO),
-         zO = (0, JO.f)(LO && {
-           achScope: LO.scope
-         }),
-         HO = "loaded" === zO.status ? zO.response : null;
-       return LO && null !== (null === HO || void 0 === HO ? void 0 : HO.achView) && (0, BO.i)(null !== (yO = null === HO || void 0 === HO ? void 0 : HO.achReleasedScopes) && void 0 !== yO ? yO : BO.e.releasedSets, LO.scope) ? (0, FO.jsx)(jO, {
-         set: LO,
-         response: HO,
-         inEventPanel: kO
-       }) : null
- ... (7 more removed lines; see GitHub link above)
+         onFinish: JD,
+         doneRef: FD
```

#### 18. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L192-L207` → after: `L532-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L532-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/282.js#L532-L698) · [Before (L192-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/282.js#L192-L207)

```diff
-         t: nO,
-         selectedLanguage: dO
-       } = (0, HO.B)(), [bO, DO] = (0, kO.useState)(!1), UO = (0, kO.useMemo)((() => function(OO) {
-         var yO, EO, kO, LO, zO, nO, dO, HO;
-         return (0, QO.e)({
-           hasRecord: null !== OO,
-           releasedScopes: null !== (yO = null === OO || void 0 === OO ? void 0 : OO.achReleasedScopes) && void 0 !== yO ? yO : BO.e.releasedSets,
-           scopes: [],
-           rewardScopes: [],
-           unlocks: null !== (EO = null === OO || void 0 === OO || null === (kO = OO.achOwnSet) || void 0 === kO ? void 0 : kO.achUnlocks) && void 0 !== EO ? EO : {},
-           claims: null !== (LO = null === OO || void 0 === OO || null === (zO = OO.achOwnSet) || void 0 === zO ? void 0 : zO.achClaims) && void 0 !== LO ? LO : {},
-           counters: null !== (nO = null === OO || void 0 === OO || null === (dO = OO.achOwnSet) || void 0 === dO ? void 0 : dO.achCounters) && void 0 !== nO ? nO : {},
-           showcase: null !== (HO = null === OO || void 0 === OO ? void 0 : OO.achView.achShowcase) && void 0 !== HO ? HO : [],
-           creatorGames: [],
-           creatorSet: null,
-           companions: {}
+         t: sD
+       } = (0, xD.I)(), [uD, pD] = (0, kD.useState)(!1), yD = (0, kD.useRef)(!1), hD = lD((() => {
+         JD(yD.current)
+       })), rD = DD => {
+         yD.current = DD, pD(DD), hD.submit()
+       };
+       (0, kD.useEffect)((() => {
+         !hD.busy && uD && pD(!1)
+       }), [hD.busy, uD]);
+       const GD = hD.busy ? uD ? "signIn" : "done" : null,
+         BD = DD => ({
+           loading: GD === DD,
+           disabled: !hD.ready || null !== GD && GD !== DD
+         }),
+         LD = hD.ready && !hD.busy ? () => {
+           rD(!1)
+ ... (151 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L262` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/282.js#L702) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/282.js#L262)

```diff
-   38300: (OO, yO, EO) => {
+   38343: (DD, JD, FD) => {
```

#### 20. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L264` → after: `L704-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L704-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/282.js#L704-L707) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/282.js#L264)

```diff
-       d: () => kO
+       c: () => BD,
+       f: () => pD,
+       h: () => hD,
+       k: () => yD
```

#### 21. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L266` → after: `L709-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L709-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/282.js#L709-L785) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/282.js#L266)

```diff
-     const kO = 10
+     var kD = FD(708),
+       sD = FD(1517),
+       UD = FD(1455),
+       xD = FD(1393),
+       dD = FD(2475);
+     const uD = {
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+       server: "homePage:changeNameFailed"
+     };
+ 
+     function pD(DD) {
+       return uD[DD]
+     }
+ 
+ ... (61 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/283.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/283.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e)

#### 1. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/283.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/283.js#L4)

```diff
-   38318: (OO, yO, EO) => {
+   38424: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/283.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/283.js#L6-L8)

```diff
-       e: () => KO,
-       g: () => cO,
-       i: () => RO
+       c: () => mD
```

#### 3. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10-L30` → after: `L8-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/283.js#L8-L115) · [Before (L10-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/283.js#L10-L30)

```diff
-     var kO = EO(1230),
-       LO = EO.n(kO),
-       zO = EO(1885),
-       nO = EO(672),
-       dO = EO(3998),
-       BO = EO(1358),
-       HO = EO(2531),
-       QO = EO(1768),
-       hO = EO(2593),
-       VO = EO(2992),
-       tO = EO(3104),
-       gO = EO(4407),
-       wO = EO(3811),
-       bO = EO(4592),
-       DO = EO(4945),
-       UO = EO(1265);
- ... (5 more removed lines; see GitHub link above)
+     var kD = FD(66),
+       sD = FD(38446),
+       UD = FD(18),
+       xD = FD(1447),
+       dD = FD(2326),
+       uD = FD(6962),
+       pD = FD(1870),
+       zD = FD(2980),
+       jD = FD(1875),
+       tD = FD(2449),
+       eD = FD(1862),
+       yD = FD(1558),
+       hD = FD(2204),
+       rD = FD(2983),
+       GD = FD(3016),
+       BD = FD(1385),
+ ... (92 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L35-L37` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/283.js#L120-L121) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/283.js#L35-L37)

```diff
-         waitingCount: yO,
-         hasHyperRank: EO,
-         accruing: kO
+         initialCode: JD,
+         onSpend: FD
```

#### 5. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L41-L51` → after: `L125-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L125-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/283.js#L125-L211) · [Before (L41-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/283.js#L41-L51)

```diff
-       } = (0, BO.B)(), VO = RO(EO, kO), wO = kO && (0, zO.e)(nO.g.id, Date.now()), bO = (0, DO.i)(VO && wO);
-       if (!VO) return null;
-       const KO = () => {
-           (0, gO.e)({
-             productId: dO.p.id,
-             start: "ask",
-             source: "seasonPassGift"
-           })
-         },
-         FO = LO()("SeasonPassHyperUpsell", {
-           SeasonPassHyperUpsellWithTierGift: bO
+       } = (0, xD.I)(), qD = function() {
+         const DD = (0, CD.c)(),
+           [JD, FD] = (0, kD.useState)(!1);
+         return (0, kD.useEffect)((() => {
+           if (null !== DD) return;
+           const JD = setTimeout((() => {
+             FD(!0)
+           }), TD);
+           return () => {
+             clearTimeout(JD)
+           }
+         }), [DD]), null !== DD && void 0 !== DD ? DD : JD ? "on" : null
+       }(), {
+         userContext: ID,
+         isUserContextUpdating: mD
+       } = (0, BD.b)(), {
+ ... (71 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L53-L56` → after: `L213-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L213-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/283.js#L213-L239) · [Before (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/283.js#L53-L56)

```diff
-       return EO ? (0, UO.jsxs)("div", {
-         className: FO,
-         children: [(0, UO.jsxs)(QO.r, {
-           className: "SeasonPassHyperUpsellButton",
+       if ("done" === ND.kind) return (0, VD.jsxs)("div", {
+         className: "GiftCardRedeemStep GiftCardRedeemDone",
+         children: [(0, VD.jsx)(pD.c, {
+           showSignal: lD
+         }), ND.alreadyRedeemed ? (0, VD.jsxs)(VD.Fragment, {
+           children: [(0, VD.jsx)(yD.c, {
+             children: nD("giftCardRedeem:title")
+           }), (0, VD.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: nD("giftCardRedeem:alreadyRedeemed")
+           })]
+         }) : (0, VD.jsxs)(VD.Fragment, {
+           children: [(0, VD.jsx)(yD.c, {
+             children: nD("giftCardRedeem:doneTitle")
+           }), (0, VD.jsxs)("div", {
+             className: "GiftCardRedeemAdded",
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L58-L61` → after: `L241-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L241-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/283.js#L241-L248) · [Before (L58-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/283.js#L58-L61)

```diff
-           children: [tO.c, " ", HO("homePage:giftHyperRank")]
-         }), bO && (0, UO.jsx)(DO.e, {
-           className: "SeasonPassHyperUpsellButtonTierGift",
-           source: "seasonPassTierGift"
+           children: nD("giftCardRedeem:spend")
+         }), (0, VD.jsx)(rD.c, {
+           onClick: () => {
+             MD(""), aD({
+               kind: "enter"
+             })
+           },
+           children: nD("giftCardRedeem:another")
```

#### 8. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L63-L80` → after: `L250-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L250-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/283.js#L250-L260) · [Before (L63-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/283.js#L63-L80)

```diff
-       }) : (0, UO.jsxs)("div", {
-         className: FO,
-         children: [yO > 0 && (0, UO.jsx)("span", {
-           className: "SeasonPassHyperUpsellText",
-           children: 1 === yO ? HO("seasonPass:hyperRewardWaiting") : HO("seasonPass:hyperRewardsWaiting", {
-             count: yO
-           })
-         }), (0, UO.jsxs)("span", {
-           className: "SeasonPassHyperUpsellButtonWrapper",
-           children: [(0, UO.jsxs)(QO.r, {
-             className: "SeasonPassHyperUpsellButton",
-             onClick: () => {
-               cO("seasonPass")
-             },
-             children: [(0, UO.jsx)(hO.b, {}), " ", HO("homePage:getHyperRank")]
-           }), yO > 0 && (0, UO.jsx)("span", {
- ... (2 more removed lines; see GitHub link above)
+       });
+       if ("confirm" === ND.kind && (mD || !WD)) return (0, VD.jsxs)("div", {
+         className: "GiftCardRedeemStep",
+         children: [(0, VD.jsx)(yD.c, {
+           children: nD("giftCardRedeem:loginTitle")
+         }), mD ? (0, VD.jsx)(jD.c, {}) : (0, VD.jsxs)(VD.Fragment, {
+           children: [(0, VD.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: nD("giftCardRedeem:loginText")
+           }), (0, VD.jsx)(zD.c, {
+             showProgressUpdateMessage: !1
```

#### 9. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L82-L230` → after: `L262-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L262-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/283.js#L262-L279) · [Before (L82-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/283.js#L82-L230)

```diff
-         }), wO && (0, UO.jsxs)("span", {
-           className: "SeasonPassHyperUpsellGifts",
-           children: [(0, UO.jsxs)(QO.X, {
-             className: "SeasonPassHyperUpsellGift",
-             ariaLabel: HO("homePage:giftHyperRank"),
-             onClick: KO,
-             children: [tO.c, bO ? (0, UO.jsxs)(UO.Fragment, {
-               children: [(0, UO.jsxs)("span", {
-                 className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
-                 children: [" ", HO("homePage:giftHyperRank")]
-               }), (0, UO.jsxs)("span", {
-                 className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
-                 children: [" ", HO("general:gift")]
-               })]
-             }) : (0, UO.jsxs)("span", {
-               className: "SeasonPassHyperUpsellGiftText",
- ... (133 more removed lines; see GitHub link above)
+         }), FJ]
+       });
+       if ("confirm" === ND.kind && null !== wD) {
+         const DD = ID.getPlayerName();
+         return (0, VD.jsxs)("div", {
+           className: "GiftCardRedeemStep",
+           children: [(0, VD.jsx)(yD.c, {
+             children: nD("giftCardRedeem:title")
+           }), (0, VD.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: nD("giftCardRedeem:confirmTo", {
+               name: DD
+             })
+           }), (0, VD.jsx)("div", {
+             className: "GiftCardRedeemCode",
+             children: (0, sD.i)(wD)
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L234` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/283.js#L283) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/283.js#L234)

```diff
-               hO(QO ? "use" : void 0)
+               DJ()
```

#### 11. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L236-L271` → after: `L285-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L285-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/283.js#L285-L296) · [Before (L236-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/283.js#L236-L271)

```diff
-             children: gO(QO ? "seasonPass:useNow" : "seasonPass:claimShort")
-           }), (null !== dO || UO) && (0, lO.jsx)(JO.j, {
-             className: "SeasonPassRewardPreviewSkip",
-             loading: UO,
-             padDefaultFocus: !0,
-             onClick: () => {
-               null !== dO && (async OO => {
-                 VO();
-                 const EO = await (0, uO.e)(gO, bO.code, yO, oO, OO);
-                 tO(EO ? OO : null)
-               })(dO)
-             },
-             analyticsClick: {
-               id: "season_pass.skip",
-               value: `${oO}:${dO}`
-             },
- ... (20 more removed lines; see GitHub link above)
+             children: nD("giftCardRedeem:redeem")
+           }), (0, VD.jsxs)("div", {
+             className: "GiftCardRedeemLinks",
+             children: [FJ, !(0, UD.i)(KD) && (0, VD.jsx)(rD.c, {
+               disabled: RD,
+               onClick: () => {
+                 (0, uD.h)(ID.whamm)
+               },
+               children: nD("giftCardRedeem:switchAccount", {
+                 name: DD
+               })
+             })]
```

#### 12. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L273-L281` → after: `L298-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L298-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/283.js#L298-L322) · [Before (L273-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/283.js#L273-L281)

```diff
-         }), "claimable" === LO && QO && (0, lO.jsxs)(pO.e, {
-           className: "SeasonPassRewardPreviewSaveForLater",
-           disabled: zO,
-           onClick: () => {
-             const OO = EO;
-             hO("save").then((yO => {
-               const EO = sO.current;
-               yO && jO.current && EO.tier === OO.tier && EO.track === OO.track && VO()
-             }))
+         })
+       }
+       const kJ = null !== wD && wD !== vD,
+         sJ = () => {
+           kJ && (gD(null), aD({
+             kind: "confirm"
+           }))
+         };
+       return (0, VD.jsxs)("div", {
+         className: "GiftCardRedeemStep",
+         "data-replay-mask-input": !0,
+         children: [(0, VD.jsx)(yD.c, {
+           children: nD("giftCardRedeem:title")
+         }), (0, VD.jsx)(hD.b, {
+           className: "GiftCardRedeemInput",
+           domRef: QD,
+ ... (9 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L283-L288` → after: `L324-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L324-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/283.js#L324-L332) · [Before (L283-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/283.js#L283-L288)

```diff
-           children: [(0, lO.jsx)(mO.d, {}), gO("seasonPass:saveForLater")]
-         }), null !== KO && (0, lO.jsxs)("div", {
-           className: "SeasonPassRewardPreviewError SmallTextBold",
-           children: [(0, lO.jsx)(wO.c, {
-             name: "triangle-exclamation"
-           }), " ", gO(KO)]
+           onEnter: sJ
+         }), JJ, null === oD && iD(YD) && (0, VD.jsx)("div", {
+           className: "GiftCardRedeemError SmallTextBold",
+           children: nD("giftCardRedeem:codeShape")
+         }), (0, VD.jsx)(eD.q, {
+           className: "GiftCardRedeemPrimary",
+           disabled: !kJ,
+           onClick: sJ,
+           children: nD("general:continue")
```

#### 14. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L292-L294` → after: `L336-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L336-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/283.js#L336-L375) · [Before (L292-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/283.js#L292-L294)

```diff
-     var IO = EO(4976),
-       YO = EO(4567);
-     let XO = null;
+   },
+   38413: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => UD,
+       f: () => xD
+     });
+     var kD = FD(105),
+       sD = FD(5060);
+ 
+     function UD() {
+       const DD = kD.featureFlags.isOwnTopLevelSite,
+         JD = sD.d.useAnswer(DD);
+       return DD ? null === JD ? null : JD ? "on" : "off" : "offSite"
+     }
+ 
+     function xD() {
+ ... (24 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L297-L316` → after: `L378-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L378-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/283.js#L378-L418) · [Before (L297-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/283.js#L297-L316)

```diff
-       let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       CO((0, lO.jsx)(WO, {
-         reward: OO,
-         rewardKey: yO,
-         confirmedSkipPrice: EO
-       }))
-     }
- 
-     function CO(OO) {
-       const yO = QO.NotificationProvider.showCustomPopup({
-         body: OO
-       });
-       XO = yO, yO.getResult().finally((() => {
-         XO === yO && (XO = null)
-       }))
-     }
- ... (4 more removed lines; see GitHub link above)
+       switch (JD.reason) {
+         case "notYetRedeemable":
+           return DD("giftCardRedeem:notYetRedeemable", {
+             time: sD(JD.redeemableAt)
+           });
+         case "verifyHuman":
+           return DD("accountRecovery:verifyHuman");
+         case "tooFast":
+           return DD(kD.g);
+         case "rateLimited":
+         case "dailyLimit":
+           return DD(`giftCardRedeem:${JD.reason}`, {
+             time: UD(JD.retryAt)
+           });
+         case "invalid":
+         case "loginRequired":
+ ... (25 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L319-L477` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/283.js#L421) · [Before (L319-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/283.js#L319-L477)

```diff
-       held: "gift",
-       claimed: "check",
-       claimable: "gift",
-       needsHyper: "lock",
-       locked: "lock"
-     };
- 
-     function WO(OO) {
-       var yO;
-       let {
-         reward: EO,
-         rewardKey: LO,
-         confirmedSkipPrice: dO
-       } = OO;
-       const {
-         t: BO,
- ... (143 more removed lines; see GitHub link above)
+       cancellationWaiver: "1"
```

#### 17. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L480` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/283.js#L424) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/283.js#L480)

```diff
-   38316: (OO, yO, EO) => {
+   38446: (DD, JD, FD) => {
```

#### 18. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L483` → after: `L427-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/283.js#L427-L428) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/283.js#L483)

```diff
-       f: () => hO
+       i: () => dD,
+       k: () => xD
```

#### 19. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L485-L573` → after: `L430-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L430-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/283.js#L430-L447) · [Before (L485-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/283.js#L485-L573)

```diff
-     EO(4953);
-     var kO = EO(1787),
-       LO = EO(4374),
-       zO = EO(4794),
-       nO = EO(4978),
-       dO = EO(4455),
-       BO = EO(4849),
-       HO = EO(1265);
- 
-     function QO(OO, yO, EO, kO, LO) {
-       const nO = (0, HO.jsxs)(HO.Fragment, {
-         children: [(0, HO.jsx)("div", {
-           className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
-           children: (0, HO.jsx)(BO.b, {
-             reward: EO
-           })
- ... (73 more removed lines; see GitHub link above)
+     const kD = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
+       sD = 16,
+       UD = 4;
+ 
+     function xD(DD) {
+       const JD = DD.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (JD.length !== sD) return null;
+       for (const FD of JD)
+         if (!kD.includes(FD)) return null;
+       return JD
+     }
+ 
+     function dD(DD) {
+       const JD = [];
+       for (let FD = 0; FD < DD.length; FD += UD) JD.push(DD.slice(FD, FD + UD));
+       return JD.join("-")
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/284.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/284.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887)

#### 1. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4-L6` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L4-L16) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L4-L6)

```diff
-   54370: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       CharacterCustomisationUI: () => Uy
+   38553: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => zJ,
+       e: () => mJ,
+       g: () => XJ,
+       k: () => QJ,
+       l: () => WJ,
+       m: () => ZJ,
+       p: () => TJ,
+       q: () => iJ,
+       t: () => EJ,
+       x: () => wJ,
+       B: () => KJ
```

#### 2. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L8-L44` → after: `L18-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L18-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L18-L35) · [Before (L8-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L8-L44)

```diff
-     var kO = EO(58),
-       LO = EO(3806),
-       zO = EO(6024),
-       nO = EO(5996),
-       dO = EO(1284),
-       BO = EO(1286),
-       HO = EO(1230),
-       QO = EO.n(HO),
-       hO = EO(709),
-       VO = EO(681),
-       tO = EO(672),
-       gO = EO(399),
-       wO = EO(1358),
-       bO = EO(3080),
-       DO = EO(1877),
-       UO = EO(4308),
- ... (21 more removed lines; see GitHub link above)
+     var kD = FD(905),
+       sD = FD(18),
+       UD = FD(105),
+       xD = FD(2088),
+       dD = FD(6695),
+       uD = FD(5689),
+       pD = FD(5692),
+       zD = FD(5823),
+       jD = FD(5819),
+       tD = FD(27);
+     const {
+       windows: eD,
+       target: yD,
+       stepDown: hD,
+       stepUp: rD,
+       noGain: GD,
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L47-L50` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L38) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L47-L50)

```diff
-         this.slots = new Map, this.before = new Map, this.accountId = null
-       }
-       moveTo(OO) {
-         null !== OO && OO !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = OO)
+         this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
```

#### 4. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L52-L53` → after: `L40-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L40-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L40-L49) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L52-L53)

```diff
-       isFor(OO) {
-         return null === this.accountId || this.accountId === OO
+       frame(DD, JD) {
+         const FD = DD - this.lastMs;
+         this.lastMs = DD;
+         const kD = function(DD) {
+           if (DD <= 0 || DD > 100) return -1;
+           if (DD <= LD) return 0;
+           if (DD >= SD && DD <= fD) return 1;
+           return DD >= nD && DD <= qD ? 2 : -1
+         }(FD);
+         0 === kD && 2 === this.runBand && JD && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), kD !== this.runBand && (this.runBand = kD, this.runLength = 0), kD < 0 || ++this.runLength < 3 || (0 === … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L55-L60` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L51-L52) · [Before (L55-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L55-L60)

```diff
-       overlay(OO) {
-         let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
-         return OO.map(((OO, EO) => {
-           var kO, LO;
-           return null !== (kO = null !== (LO = this.slots.get(EO)) && void 0 !== LO ? LO : yO.get(EO)) && void 0 !== kO ? kO : OO
-         }))
+       hz() {
+         return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
```

#### 6. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L63-L71` → after: `L55-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L55-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L55-L88) · [Before (L63-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L63-L71)

```diff
-     class xO extends lO.c {
-       constructor() {
-         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new qO;
-         super("saved outfits", (async yO => {
-           const EO = OO.isFor(yO.whamm),
-             kO = new Map(OO.slots),
-             LO = await TO.d.getSavedOutfits(yO);
-           return EO ? OO.overlay(LO, kO) : LO
-         })), this.unsaved = OO, this.started = !1, this.sending = !1
+ 
+     function cD(DD, JD, FD) {
+       const {
+         fast: kD,
+         masked: sD,
+         longFrame: UD,
+         paced: xD
+       } = DD;
+       return !UD && (kD && !xD || JD) ? sD && !FD ? "hold" : "rise" : sD ? DD.dropping ? "break" : "hold" : (UD ? kD || JD : kD && !FD) ? "hold" : "break"
+     }
+     const CD = eD.windowMs,
+       ZD = eD.settleMs,
+       VD = eD.graceMs,
+       bD = eD.minIntervals,
+       TD = 1e3 * bD / CD,
+       iD = Math.floor(1e4 / CD),
+ ... (18 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L73-L77` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L90-L91) · [Before (L73-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L73-L77)

```diff
-       ensureLoaded() {
-         if (this.started) {
-           if (!this.getState().failed) return
-         } else this.started = !0, this.watchAccount();
-         this.refresh()
+       currentStep() {
+         return this.step
```

#### 8. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L79-L82` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L93-L94) · [Before (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L79-L82)

```diff
-       save(OO, yO) {
-         var EO, kO;
-         (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(OO)) || this.unsaved.before.set(OO, null !== (EO = null === (kO = this.getState().data) || void 0 === kO ? void 0 : kO[OO]) && void 0 !== EO ? EO : {});
-         this.unsaved.slots.set(OO, yO), this.update((EO => EO.map(((EO, kO) => kO === OO ? yO : EO)))), this.sending || this.sendUnsaved()
+       lastTarget() {
+         return this.lastTargetFps
```

#### 9. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L84-L85` → after: `L96-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L96-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L96-L102) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L84-L85)

```diff
-       clear(OO) {
-         this.save(OO, {})
+       frame(DD, JD, FD) {
+         let kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this.refresh.frame(DD, FD && !kD), !FD) return void this.leave(DD);
+         const sD = DD - this.lastFrameMs,
+           UD = this.resizeStall(DD);
+         if (sD > 2e3 && !UD && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = DD, this.quietUntilMs = Math.max(this.quietUntilMs, DD + VD), this.graceUntilMs = DD + VD, this.windowStartMs = -1, void(this.slowStartMs = -1);
+         sD > 500 && (this.hitch(DD), UD && (this.slowStartMs = -1)), this.lastFrameMs = DD, DD >= this.quietUntilMs && this.countWindow(DD, JD, kD) || JD && DD >= this.graceUntilMs && this.countSlow(DD, kD)
```

#### 10. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L87-L121` → after: `L104-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L104-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L104-L214) · [Before (L87-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L87-L121)

```diff
-       async sendUnsaved() {
-         this.sending = !0;
-         let OO = !1;
-         for (; this.unsaved.slots.size > 0;) {
-           const EO = new Map(this.unsaved.slots);
-           let kO = this.getState().accountId;
-           try {
-             const OO = await BO.userContextManager.getCurrentUserContext();
-             if (kO = OO.whamm, this.unsaved.moveTo(OO.whamm), 0 === this.unsaved.slots.size) {
-               this.refresh();
-               break
-             }
-             const {
-               accountId: yO,
-               data: LO
-             } = this.getState();
- ... (19 more removed lines; see GitHub link above)
+       countWindow(DD, JD, FD) {
+         if (this.windowStartMs < 0) return !!JD && (this.windowStartMs = DD, this.lastDrawnMs = DD, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = FD, !1);
+         if (this.windowMasked ||= FD, !JD) return this.windowHeld++, !1;
+         this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, DD - this.lastDrawnMs), this.lastDrawnMs = DD;
+         const kD = DD - this.windowStartMs;
+         if (kD < CD) return !1;
+         const sD = this.windowIntervals,
+           UD = 1e3 * sD / kD,
+           xD = this.windowHeld,
+           dD = this.windowMaxIntervalMs,
+           uD = this.windowMasked;
+         if (this.windowStartMs = -1, sD < bD) return !1;
+         this.slowStartMs = -1;
+         const pD = this.targetFps();
+         return this.decide(UD, 1, {
+           fast: UD >= pD * yD.cleanShare,
+ ... (95 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L135-L136` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L349-L350) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L135-L136)

```diff
-         wornOutfit: yO,
-         onApply: EO
+         fps: JD,
+         targetFps: FD
```

#### 12. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L139-L145` → after: `L354-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L354-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L354-L358) · [Before (L139-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L139-L145)

```diff
-         t: LO
-       } = (0, wO.B)(), {
-         accountId: zO,
-         data: nO
-       } = (0, lO.g)(NO, !1), {
-         userContext: BO
-       } = (0, dO.d)();
+         cleanShare: kD,
+         dropShare: sD
+       } = pD.b.target;
+       return JD >= FD * kD ? "fps at target" : JD < FD * sD ? "fps dropping" : "fps near target"
+     }
```

#### 13. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L147-L151` → after: `L360-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L360-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L360-L376) · [Before (L147-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L147-L151)

```diff
-       function HO(OO) {
-         var EO;
-         (0, RO.d)(null !== (EO = NO.getState().data) && void 0 !== EO ? EO : [], yO, OO) ? uO.k.showMessage({
-           translationKey: "homePage:outfitAlreadySaved"
-         }): NO.save(OO, yO)
+     function oD(DD) {
+       let {
+         dpr: JD,
+         displayScale: FD
+       } = DD;
+       return null === FD ? "display scale none" : Math.abs(JD - FD) < .001 ? "display scale same" : "display scale zoomed"
+     }
+ 
+     function gD() {
+       var DD, JD;
+       if ("undefined" === typeof document) return !1;
+       const FD = document;
+       return null !== (null !== (DD = null !== (JD = FD.fullscreenElement) && void 0 !== JD ? JD : FD.webkitFullscreenElement) && void 0 !== DD ? DD : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
+     }
+     const vD = new class {
+       constructor() {
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L153-L226` → after: `L378-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L378-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L378-L393) · [Before (L153-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L153-L226)

```diff
-       return (0, kO.useEffect)((() => {
-         NO.ensureLoaded()
-       }), []), null === nO || zO !== BO.whamm ? null : (0, YO.jsxs)("div", {
-         className: "CharCustomisationGroup SavedOutfits",
-         children: [(0, YO.jsx)("div", {
-           className: "CharCustomisationGroupLabel",
-           children: LO("homePage:myOutfits")
-         }), (0, YO.jsx)("div", {
-           className: "CharacterPresetsGrid SavedOutfitsGrid",
-           children: nO.map(((OO, kO) => {
-             const nO = (0, RO.k)(OO);
-             return (0, YO.jsxs)("div", {
-               className: QO()("SavedOutfitSlot", {
-                 SavedOutfitSlotFilled: !nO
-               }),
-               children: [(0, YO.jsxs)("div", {
- ... (58 more removed lines; see GitHub link above)
+       take(DD) {
+         const JD = !ND.includes(DD);
+         return !(this.sent.has(DD) || JD && this.governorSent >= 3) && (this.sent.add(DD), JD && this.governorSent++, !0)
+       }
+     };
+     var PD = FD(38557),
+       lD = FD(3132),
+       OD = FD(5873),
+       QD = FD(6674);
+     const XD = "autoGraphics",
+       wD = "autoGraphicsProbe",
+       WD = 6048e5,
+       AD = "startScale";
+ 
+     function DJ() {
+       return (0, uD.F)(sD.e.get("clientEscMenuOptions").pixelScale) * (0, uD.C)()
```

#### 15. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L233-L237` → after: `L397-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L397-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L397-L402) · [Before (L233-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L233-L237)

```diff
-       (0, PO.r)({
-         mode: "self",
-         source: "characterCustomisation",
-         openItem: "superRank"
-       })
+       const DD = DJ(),
+         JD = (0, uD.m)(DD);
+       return (0, jD.c)() ? function(DD, JD) {
+         const FD = BJ(DD, JD) + 1;
+         return DD.slice(FD < DD.length ? FD : 0)
+       }(JD, DD) : null === (0, jD.g)() ? JD : JD.slice(BJ(JD, DD))
```

#### 16. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L240-L273` → after: `L406-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L406-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L406-L415) · [Before (L240-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L240-L273)

```diff
-     function WO(OO) {
-       let {
-         nk: yO,
-         dk: EO,
-         missingRanks: kO,
-         playerRanks: LO,
-         canBuy: zO,
-         closePopup: nO
-       } = OO;
-       const {
-         t: dO
-       } = (0, wO.B)(), BO = (0, fO.s)(Date.now()), HO = tO.q.find((OO => LO.includes(OO.rank))), QO = dO((void 0 === HO ? BO : (0, fO.o)(HO.id)).nameKey), {
-         title: hO,
-         subtitle: gO,
-         textOpts: bO,
-         soldRankUnlocks: DO
- ... (18 more removed lines; see GitHub link above)
+     function kJ() {
+       if (null === FJ) {
+         const DD = new URLSearchParams(window.location.search).get("stepProbe"),
+           {
+             keepShare: JD,
+             weakKeepShare: FD
+           } = pD.b.probe;
+         if (null === DD) FJ = {
+           share: (0, zD.g)() ? FD : 0,
+           byUrl: !1
```

#### 17. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L275-L296` → after: `L417-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L417-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L417-L422) · [Before (L275-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L275-L296)

```diff
-         return {
-           title: "homePage:creatorCape",
-           subtitle: yO.some(VO.q) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
-           textOpts: {
-             title: zO,
-             subtitle: {
-               ...zO,
-               tierRank: kO
-             }
-           },
-           soldRankUnlocks: !1
-         }
-       }(kO, LO, BO, QO), UO = zO && DO;
-       return (0, YO.jsx)(CO.g, {
-         className: "RankLockedCosmeticPopup",
-         title: hO,
- ... (6 more removed lines; see GitHub link above)
+         else {
+           const kD = Number(DD),
+             sD = 1 === kD ? (0, lD.h)() ? FD : JD : kD > .5 && kD < 1 ? kD : 0;
+           0 !== kD && 0 === sD && console.warn(`?stepProbe=${DD} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), FJ = {
+             share: sD,
+             byUrl: sD > 0
```

#### 18. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L298-L313` → after: `L424-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L424-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L424-L426) · [Before (L298-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L298-L313)

```diff
-         } : {
-           text: "general:ok",
-           onClick: nO
-         },
-         cancel: UO ? {
-           text: "general:cancel",
-           onClick: nO
-         } : void 0,
-         children: (0, YO.jsx)("div", {
-           className: "RankLockedCosmeticPicture",
-           children: (0, YO.jsx)(oO.d, {
-             nk: yO,
-             dk: EO
-           })
-         })
-       })
+         }
+       }
+       return FJ
```

#### 19. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L318-L320` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L429-L430) · [Before (L318-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L318-L320)

```diff
-     function SO(OO, yO) {
-       const EO = (0, bO.j)(OO, yO);
-       return void 0 === (null === EO || void 0 === EO ? void 0 : EO.colourGroup) ? null : `${EO.cosmeticPack}_${OO}_${EO.colourGroup}`
+     function sJ() {
+       return kJ().share
```

#### 20. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L323-L329` → after: `L433-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L433-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L433-L462) · [Before (L323-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L323-L329)

```diff
-     function MO(OO, yO) {
-       const EO = new Set,
-         kO = new Set,
-         LO = new Set;
-       for (const zO of Object.keys(bO.e[OO])) {
-         const nO = SO(OO, zO);
-         null !== nO && ((0, eO.w)(OO, zO, yO) ? (kO.add(nO), (0, eO.C)((0, bO.j)(OO, zO).cosmeticPack, yO) || LO.add(nO)) : EO.add(nO))
+     function UJ() {
+       return kJ().byUrl ? wD : XD
+     }
+ 
+     function xJ() {
+       const DD = tD.h.getItem(UJ());
+       return "object" !== typeof DD || null === DD || "string" !== typeof DD.gpu ? null : DD
+     }
+ 
+     function dJ(DD) {
+       return {
+         untilEpochMs: Date.now() + (DD.untilMs - performance.now()),
+         backoffMs: DD.backoffMs,
+         fps: DD.fps
+       }
+     }
+ ... (14 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L335-L340` → after: `L467-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L467-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L467-L469) · [Before (L335-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L335-L340)

```diff
-     function Oy(OO, yO, EO) {
-       var kO;
-       const LO = (0, bO.j)(OO, yO);
-       if (void 0 === (null === LO || void 0 === LO ? void 0 : LO.colourGroup)) return null;
-       const zO = null === (kO = vO.b[LO.cosmeticPack].colourGroups) || void 0 === kO ? void 0 : kO[LO.colourGroup];
-       return !0 !== (null === zO || void 0 === zO ? void 0 : zO.showSwatchSelector) || EO.has(SO(OO, yO)) ? null : zO
+     function jJ(DD) {
+       const JD = "number" === typeof DD ? Date.now() - DD : -1;
+       return JD >= 0 && JD < WD
```

#### 22. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L343-L344` → after: `L473-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L473-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L473-L479) · [Before (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L343-L344)

```diff
-     function yy(OO, yO, EO, kO) {
-       return !(0, eO.w)(OO, yO, EO) || kO && null !== (0, eO.p)(OO, yO, EO)
+     function eJ() {
+       return tJ ??= (0, UD.getDeviceDefaultPixelScale)(), yJ(tJ)
+     }
+ 
+     function yJ(DD) {
+       const JD = sD.e.get("clientEscMenuOptions");
+       return JD.pixelSmoothing && !(0, dD.e)("pixelScale") && JD.pixelScale === DD
```

#### 23. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L347-L354` → after: `L484-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L484-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L484-L485) · [Before (L347-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L347-L354)

```diff
-     function Ey(OO, yO, EO, kO) {
-       const LO = MO(OO, yO),
-         zO = [],
-         nO = Object.keys(bO.e[OO]).sort(((yO, EO) => {
-           var kO, LO, zO, nO;
-           return (null !== (kO = null === (LO = (0, bO.j)(OO, yO)) || void 0 === LO ? void 0 : LO.clientIdx) && void 0 !== kO ? kO : 0) - (null !== (zO = null === (nO = (0, bO.j)(OO, EO)) || void 0 === nO ? void 0 : nO.clientIdx) && void 0 !== zO ? zO : 0)
-         }));
-       for (const BO of nO) {
+     function GJ() {
+       if (null === hJ || rJ !== DJ()) {
```

#### 24. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L356-L364` → after: `L487-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L487-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L487-L495) · [Before (L356-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L356-L364)

```diff
-         if (!yy(OO, BO, yO, EO)) continue;
-         const nO = Oy(OO, BO, LO),
-           HO = (0, bO.h)(BO);
-         if (null === nO || !HO) {
-           zO.push({
-             dk: BO,
-             hasColours: !1
-           });
-           continue
+         rJ = DJ();
+         const JD = Number(null !== (DD = new URLSearchParams(window.location.search).get(AD)) && void 0 !== DD ? DD : ""),
+           FD = JJ();
+         if (JD > 0 && JD <= 1) hJ = (0, uD.z)(FD, FD[0] / JD);
+         else {
+           const DD = xJ(),
+             JD = BJ(FD, DJ()),
+             kD = !(0, lD.q)() && jJ(null === DD || void 0 === DD ? void 0 : DD.heldAt) && (null === DD || void 0 === DD ? void 0 : DD.heldTarget) === DJ() ? null === DD || void 0 === DD ? void 0 : DD.heldN : void 0;
+           hJ = "number" === typeof kD ? Math.min(JD, (0, uD.z)(FD, kD)) : JD
```

#### 25. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L377-L382` → after: `L501-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L501-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L501-L503) · [Before (L377-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L377-L382)

```diff
-     function Ly(OO, yO, EO) {
-       const LO = (0, kO.useRef)(null),
-         zO = (0, kO.useRef)(new Map),
-         nO = (0, kO.useRef)(null),
-         dO = (0, kO.useRef)(null),
-         [BO, HO] = (0, kO.useState)(new Set);
+     function BJ(DD, JD) {
+       return (0, uD.z)(DD, (0, uD.A)(JD))
+     }
```

#### 26. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L384-L385` → after: `L505-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L505-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L505-L512) · [Before (L384-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L384-L385)

```diff
-       function QO() {
-         null !== dO.current && (cancelAnimationFrame(dO.current), dO.current = null)
+     function LJ(DD, JD, FD) {
+       const kD = DD.length - 1,
+         sD = BJ(DD, JD);
+       if (!(0, UD.isMobile)()) {
+         const JD = DD[sD] * pD.b.pixels.desktopCeilingRatio - 1e-9;
+         let UD = sD;
+         for (; UD < kD && DD[UD + 1] < JD;) UD++;
+         return Math.max(FD, UD)
```

#### 27. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L388-L447` → after: `L517-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L517-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L517-L523) · [Before (L388-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L388-L447)

```diff
-       function hO(OO, yO, EO) {
-         if (0 === EO) return void(dO.current = null);
-         const kO = LO.current,
-           zO = kO.scrollTop;
-         kO.scrollTop += OO.getBoundingClientRect().top - kO.getBoundingClientRect().top;
-         const nO = kO.scrollTop === zO ? yO + 1 : 0;
-         dO.current = nO > 2 ? null : requestAnimationFrame((() => {
-           hO(OO, nO, EO - 1)
-         }))
-       }
-       return (0, kO.useEffect)((() => {
-         if (ky) return;
-         const OO = new Map;
-         for (const [EO, kO] of zO.current) OO.set(kO, EO);
-         const yO = new IntersectionObserver((yO => {
-           const EO = yO.filter((OO => OO.isIntersecting));
- ... (44 more removed lines; see GitHub link above)
+     function SJ(DD, JD) {
+       var FD;
+       const kD = JD.indexOf(null !== (FD = DD.failedUpN) && void 0 !== FD ? FD : -1);
+       return kD >= 0 && jJ(DD.failedUpAt) ? {
+         step: kD,
+         untilMs: performance.now() + pD.b.stepUp.failWaitsMs[0]
+       } : null
```

#### 28. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L449-L451` → after: `L525-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L525-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L525-L528) · [Before (L449-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L449-L451)

```diff
-     var zy = EO(3088),
-       ny = EO(4684),
-       dy = EO(1643);
+     let fJ = null,
+       nJ = !1,
+       qJ = "";
+     const IJ = new Set;
```

#### 29. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L453-L543` → after: `L530-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L530-L531) · [Before (L453-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L453-L543)

```diff
-     function By(OO) {
-       let {
-         emotes: yO,
-         equippedEmoteIds: EO,
-         ownedPacks: kO,
-         onUpdateLoadout: LO,
-         onEmoteSelected: zO,
-         onEquipPreviewSkin: nO
-       } = OO;
-       const {
-         t: dO
-       } = (0, wO.B)(), BO = new Set(EO), HO = EO.length >= hO.k;
-       return (0, YO.jsxs)(YO.Fragment, {
-         children: [!1, (0, YO.jsxs)("div", {
-           className: "EmoteLoadoutSummary",
-           children: [(0, YO.jsx)("span", {
- ... (75 more removed lines; see GitHub link above)
+     function cJ() {
+       for (const DD of IJ) DD()
```

#### 30. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L547-L591` → after: `L534-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L534-L535) · [Before (L547-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L547-L591)

```diff
-     function Qy(OO) {
-       var yO;
-       let {
-         nk: EO,
-         dk: kO,
-         colourGroup: LO,
-         onPickColour: zO
-       } = OO;
-       const nO = null === (yO = (0, bO.h)(kO)) || void 0 === yO ? void 0 : yO[1].toString(),
-         dO = LO.colours.map(((OO, yO) => ({
-           colour: OO,
-           index: yO
-         }))).sort(((OO, yO) => OO.colour.order - yO.colour.order));
-       return (0, YO.jsxs)(Hy.b, {
-         level: 3,
-         size: "medium",
- ... (29 more removed lines; see GitHub link above)
+     function CJ() {
+       return nJ ? null : (aJ(), null === fJ ? (null !== tJ || null !== (0, UD.peekGpuVendor)() ? eJ() : yJ(1)) ? GJ() : null : eJ() ? fJ.currentStep() : null)
```

#### 31. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L615-L635` → after: `L538-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L538-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L538-L543) · [Before (L615-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L615-L635)

```diff
-     function gy(OO) {
-       let {
-         get: {
-           kind: yO,
-           pack: EO
-         }
-       } = OO;
-       const {
-         t: kO
-       } = (0, wO.B)();
-       return (0, YO.jsxs)(FO.L, {
-         className: "CharCustomisationGet",
-         onClick: () => {
-           (0, hy.d)(EO, "triedOnGet")
-         },
-         children: [(0, YO.jsx)(jO.c, {
- ... (5 more removed lines; see GitHub link above)
+     function ZJ() {
+       const DD = CJ();
+       if (null === DD) return null;
+       const JD = JJ(),
+         FD = JD[Math.min(DD, JD.length - 1)];
+       return FD === VJ() ? null : FD
```

#### 32. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L639-L646` → after: `L546-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L546-L547) · [Before (L639-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L639-L646)

```diff
-     function by(OO) {
-       let {
-         locked: yO,
-         children: EO
-       } = OO;
-       return yO ? (0, YO.jsx)(Dy, {
-         children: EO
-       }) : EO
+     function VJ() {
+       return (0, uD.s)(sD.e.get("clientEscMenuOptions").pixelScale, (0, uD.C)())
```

#### 33. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L649-L664` → after: `L550-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L550-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L550-L553) · [Before (L649-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L649-L664)

```diff
-     function Dy(OO) {
-       var yO;
-       let {
-         children: EO
-       } = OO;
-       const {
-         t: kO
-       } = (0, wO.B)(), {
-         userContext: LO
-       } = (0, dO.d)(), zO = null !== (yO = LO.dailyDrop) && void 0 !== yO && yO.hidden ? kO("dailyDrop:lockedFromHidden") : kO("dailyDrop:lockedFrom");
-       return (0, YO.jsx)(dy.g, {
-         tooltipInner: (0, YO.jsx)(YO.Fragment, {
-           children: zO
-         }),
-         children: EO
-       })
+     function bJ() {
+       if (!(0, jD.c)()) return VJ();
+       const DD = JJ();
+       return DD[BJ(DD, DJ())]
```

#### 34. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L695-L701` → after: `L556-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L556-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L556-L559) · [Before (L695-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L695-L701)

```diff
-       function py() {
-         null !== vy.current && (clearTimeout(vy.current), vy.current = null);
-         const OO = Jy.current;
-         null !== OO && (Jy.current = null, (0, AO.b)(qO, [
-           ["emote", OO]
-         ]))
-       }
+     function TJ() {
+       const DD = null === fJ ? null : ZJ();
+       return null !== DD && DD !== bJ()
+     }
```

#### 35. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L703-L717` → after: `L561-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L561-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L561-L564) · [Before (L703-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L703-L717)

```diff
-       function my(OO, yO, EO) {
-         var kO;
-         ty.current = {
-           ...ty.current,
-           [OO]: yO
-         }, NO(), EO && (0, AO.b)(qO, [
-           [OO, yO]
-         ]);
-         const LO = (0, bO.h)(yO),
-           zO = SO(OO, yO);
-         LO && null !== zO && ny((OO => ({
-           ...OO,
-           [zO]: parseInt(LO[1])
-         }))), null !== (kO = Uy.current) && void 0 !== kO && kO.isReady() && Uy.current.updateCosmetic(OO, yO)
-       }
+     function iJ() {
+       const DD = null === fJ ? null : ZJ();
+       return null !== DD && DD > bJ()
+     }
```

#### 36. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L719-L725` → after: `L566-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L566-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L566-L572) · [Before (L719-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L719-L725)

```diff
-       function jy(OO) {
-         yy((yO => {
-           const EO = {
-             ...yO
-           };
-           return delete EO[OO], EO
-         }))
+     function mJ() {
+       cJ(), oJ("chosen", HJ())
+     }
+ 
+     function KJ(DD) {
+       return IJ.add(DD), () => {
+         IJ.delete(DD)
```

#### 37. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L728-L748` → after: `L576-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L576-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L576-L587) · [Before (L728-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L728-L748)

```diff
-       function sy(OO) {
-         Object.keys(PO).length > 0 && yy({});
-         const yO = (0, eO.o)(OO, ty.current, oy, ly);
-         for (const [EO, kO] of yO) my(EO, kO, !1);
-         yO.length > 0 && (0, AO.b)(qO, yO)
-       }(0, cO.c)("cosmeticsUpdated", (OO => {
-         let yO = !1;
-         for (const {
-             local: EO,
-             nk: kO,
-             dk: LO
-           }
-           of OO) {
-           if (!EO) return;
-           yO = !0, Dy.current || my(kO, LO, !1), NO()
-         }
- ... (5 more removed lines; see GitHub link above)
+     function EJ(DD, JD, FD) {
+       var sD;
+       if (null !== fJ || nJ || (0, lD.q)()) return;
+       const UD = (0, PD.e)(DD, JD, FD);
+       null !== UD && ((0, lD.u)(UD.vendor), "" !== UD.renderer && (0, kD.y)(UD.vendor, UD.renderer)), qJ = `${DD}:${(null===UD||void 0===UD?void 0:UD.renderer)||(null===UD||void 0===UD?void 0:UD.vendor)||""}`, (null === (sD = xJ()) || void 0 === sD ? void 0 : sD.gpu) !== qJ && (t … [truncated]
+         gpu: qJ
+       }), hJ = null), NJ(), RJ.start(), document.addEventListener("visibilitychange", (() => {
+         if (document.hidden) try {
+           var DD;
+           null === (DD = fJ) || void 0 === DD || DD.hidden()
+         } catch (JD) {
+           wJ(), console.error("The quality steps stopped", JD)
```

#### 38. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L750-L803` → after: `L589-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L589-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L589-L592) · [Before (L750-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L750-L803)

```diff
-       }), [xO]), (0, kO.useEffect)((() => () => {
-         py()
-       }), []);
-       const oy = qO.getOwnedCosmeticPacks(),
-         iy = (0, wy.d)(qO.dailyDrop, oy),
-         ly = (OO, yO) => (0, wy.h)(iy, OO, yO),
-         Ty = (0, sO.usePurchasesAllowed)(),
-         uy = (0, kO.useMemo)((() => {
-           const OO = new Map;
-           for (const yO of HO) "characters" !== yO && OO.set(yO, Ey(yO, oy, Ty, zy));
-           return OO
-         }), [HO, oy, Ty, zy]),
-         qy = qO.getPlayerRanks(),
-         xy = qO === BO.NULL_USER_CONTEXT ? "" : qO.getPlayerName(),
-         Ny = null !== (yO = null !== (EO = PO.nameColour) && void 0 !== EO ? EO : qO.getPlayerCosmetics().nameColour) && void 0 !== yO ? yO : VO.e,
-         Iy = (0, kO.useMemo)((() => ({
- ... (38 more removed lines; see GitHub link above)
+       }))
+     }
+     let YJ = 0,
+       MJ = !0;
```

#### 39. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L805-L846` → after: `L594-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L594-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L594-L649) · [Before (L805-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L805-L846)

```diff
-       function ey(OO, yO) {
-         let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const kO = yO === ty.current[OO],
-           LO = PO[OO] === yO,
-           zO = (0, eO.w)(OO, yO, oy),
-           nO = !zO && (0, wy.h)(iy, OO, yO),
-           dO = zO || nO,
-           BO = dO || kO ? [] : function(OO, yO, EO) {
-             if ("cape" === OO) {
-               const {
-                 needsSuperRankPerks: OO,
-                 rank: kO
-               } = VO.i[yO];
-               return [...OO && !(0, tO.d)(EO) ? [tO.u.rank] : [], ...void 0 === kO || EO.includes(kO) ? [] : [kO]]
-             }
-             return "nameColour" !== OO || (0, aO.Xc)(EO, yO) ? [] : [tO.u.rank]
- ... (26 more removed lines; see GitHub link above)
+     function NJ() {
+       var DD;
+       const JD = null !== (DD = xJ()) && void 0 !== DD ? DD : {
+           gpu: qJ
+         },
+         FD = JJ();
+       YJ = DJ();
+       const kD = GJ();
+       MJ = FD[0] === (0, uD.m)(YJ)[0] && null === (0, jD.g)(), fJ = new ED({
+           changed: (DD, JD) => {
+             cJ(), oJ(JD.why, {
+               fps: "left" === JD.why ? null : JD.fps,
+               targetFps: JD.targetFps
+             })
+           },
+           ej: () => {
+ ... (40 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L848-L868` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L651) · [Before (L848-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L848-L868)

```diff
-               if (Hy({
-                   kind: "piece",
-                   nk: OO,
-                   dk: yO
-                 }), dO) yy((EO => {
-                 if (EO[OO] === yO) {
-                   const yO = {
-                     ...EO
-                   };
-                   return delete yO[OO], yO
-                 }
-                 return {
-                   ...EO,
-                   [OO]: yO
-                 }
-               }));
- ... (5 more removed lines; see GitHub link above)
+               return null !== (DD = ZJ()) && void 0 !== DD ? DD : VJ()
```

#### 41. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L870-L967` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L653) · [Before (L870-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L870-L967)

```diff
-             children: ["profileEffect" === OO && (0, YO.jsx)(pO.c, {
-               profileEffect: yO,
-               name: qO.getPlayerName(),
-               cosmetics: qO.getPlayerCosmetics()
-             }), "profileEffect" !== OO && (0, YO.jsx)(oO.d, {
-               nk: OO,
-               dk: yO
-             }), dO && (0, YO.jsx)(jO.c, {
-               name: "lock",
-               className: "LockedCosmeticIcon"
-             }), EO && (0, YO.jsx)(jO.c, {
-               name: "palette",
-               className: "CharCustomPartColoursIcon"
-             })]
-           })
-         }, yO)
- ... (82 more removed lines; see GitHub link above)
+             get scale() {
```

#### 42. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L969-L972` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L655) · [Before (L969-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L969-L972)

```diff
-               ty.current = {
-                 ...ty.current,
-                 emote: yO
-               }, qO.setPlayerCosmetics("emote", yO), NO(), EO = yO, Jy.current = EO, null !== vy.current && clearTimeout(vy.current), vy.current = setTimeout(py, 350)
+               return (0, uD.m)(DJ())[0] / (null !== (DD = ZJ()) && void 0 !== DD ? DD : VJ())
```

#### 43. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L974-L979` → after: `L657-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L657-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L657-L658) · [Before (L974-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L974-L979)

```diff
-             onEmoteSelected: OO => {
-               Vy(OO), Hy({
-                 kind: "piece",
-                 nk: "emote",
-                 dk: OO
-               })
+             get msaaOff() {
+               return zJ()
```

#### 44. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L981-L1002` → after: `L660-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L660-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L660-L676) · [Before (L981-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L981-L1002)

```diff
-             onEquipPreviewSkin: () => {
-               ! function(OO, yO) {
-                 for (const EO of hO.q)(0, DO.f)(EO) && OO(EO, "skin" === EO ? "skin_preview" : `${EO}_none`, !1);
-                 yO()
-               }(my, NO)
-             }
-           }), "characters" !== OO && "emote" !== OO && (yO = OO, (0, YO.jsxs)(YO.Fragment, {
-             children: [!1, (0, YO.jsx)("div", {
-               className: QO()("CharCustomisationSectionItems", {
-                 CharCustomisationSectionItemsWide: "profileEffect" === yO
-               }),
-               children: uy.get(yO).map((OO => {
-                 let {
-                   dk: EO,
-                   hasColours: kO
-                 } = OO;
- ... (6 more removed lines; see GitHub link above)
+             get probeShare() {
+               return sJ()
+             },
+             log: DD.log,
+             windows: DD.windows
+           };
+           Object.defineProperty(window, "__qualitySteps", {
+             value: JD,
+             configurable: !0
+           })
+         }(fJ), cJ()
+     }
+ 
+     function aJ() {
+       if (null !== fJ && DJ() !== YJ) {
+         const DD = HJ();
+ ... (1 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1004-L1082` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L678) · [Before (L1004-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L1004-L1082)

```diff
-       return (0, YO.jsx)("div", {
-         className: "CharCustomisationBody",
-         children: (0, YO.jsxs)("div", {
-           className: "CharCustomisationBodyInner",
-           children: [(0, YO.jsx)("div", {
-             ref: Ry,
-             className: "CharCustomisPartSelectorWrapper",
-             ...Ky,
-             children: HO.map((OO => (0, YO.jsxs)("section", {
-               ref: Fy(OO),
-               className: QO()("CharCustomisationSection", {
-                 CharCustomisationSectionPending: !cy(OO)
-               }),
-               children: [(0, YO.jsxs)("h3", {
-                 className: "CharCustomisationSectionHeading SmallTextBold",
-                 children: [(0, YO.jsx)(jO.c, {
- ... (63 more removed lines; see GitHub link above)
+     }
```

#### 46. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1084-L1085` → after: `L680-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L680-L681) · [Before (L1084-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L1084-L1085)

```diff
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+       constructor(DD, JD) {
+         this.send = DD, this.read = JD, this.last = null
```

#### 47. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1087-L1096` → after: `L683-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L683-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L683-L686) · [Before (L1087-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L1087-L1096)

```diff
-       save(OO, yO) {
-         OO !== this.userContext && this.sendHeld(), this.userContext = OO;
-         for (const [kO, LO] of yO) this.pending.set(kO, LO);
-         if (null !== this.timer) return;
-         const EO = this.lastSentAt + 1100 - Date.now();
-         EO <= 0 ? this.send(OO) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), EO), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
+       start() {
+         this.guarded((() => {
+           this.last = this.read()
+         }))
```

#### 48. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1098-L1099` → after: `L688-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L688-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L688-L689) · [Before (L1098-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L1098-L1099)

```diff
-       sendHeld() {
-         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       lastAuto() {
+         return null === this.last ? null : this.last.auto
```

#### 49. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1101-L1106` → after: `L691-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L691-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L691-L705) · [Before (L1101-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L1101-L1106)

```diff
-       send(OO) {
-         const yO = Array.from(this.pending, (OO => {
-           let [yO, EO] = OO;
-           return {
-             nk: yO,
-             dk: EO
+       note(DD, JD) {
+         const FD = this.last;
+         null !== FD && this.guarded((() => {
+           const kD = this.read();
+           if (kD.n !== FD.n || kD.target !== FD.target) {
+             const sD = "target" === DD && kD.pixelScale !== FD.pixelScale ? "chosen" : DD;
+             this.send({
+               fromN: FD.n,
+               toN: kD.n,
+               fromTarget: FD.target,
+               toTarget: kD.target,
+               pixelScale: kD.pixelScale,
+               why: sD,
+               ...JD
+             })
```

#### 50. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1108-L1110` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L707) · [Before (L1108-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L1108-L1110)

```diff
-         }));
-         this.pending.clear(), this.lastSentAt = Date.now(), LO.d.updateCosmetics(OO, yO).catch((OO => {
-           console.error("Failed to update cosmetics", OO)
+           this.last = kD
```

#### 51. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1113` → after: `L710-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L710-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L710-L790) · [Before (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L1113)

```diff
-     };
+       guarded(DD) {
+         try {
+           DD()
+         } catch (JD) {
+           console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", JD)
+         }
+       }
+     }((function(DD) {
+       try {
+         if (!vD.take(DD.why)) return;
+         const JD = function(DD) {
+             var JD;
+             return {
+               ...DD,
+               dpr: (0, uD.l)(),
+               displayScale: null !== (JD = (0, YD.d)()) && void 0 !== JD ? JD : null,
+ ... (65 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1116-L1122` → after: `L793-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L793-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/284.js#L793-L870) · [Before (L1116-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/284.js#L1116-L1122)

```diff
-       for (const [EO, kO] of yO) OO.setPlayerCosmetics(EO, kO);
-       if (null === kO.gameBridge.latest("connectedGame").websocketUrl) zO.save(OO, yO);
-       else
-         for (const [EO, LO] of yO) kO.gameBridge.send("updateMyCosmetic", {
-           nk: EO,
-           dk: LO
-         })
+       null !== fJ && DJ() !== YJ || RJ.note(DD, JD)
+     }
+ 
+     function gJ(DD) {
+       tD.h.setItem(UJ(), {
+         ...xJ(),
+         ...DD,
+         gpu: qJ
+       })
+     }
+     let vJ = 0,
+       PJ = 0,
+       lJ = 0,
+       OJ = !1;
+ 
+     function QJ() {
+ ... (62 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/285.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/285.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2)

#### 1. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L4)

```diff
-   38442: (OO, yO, EO) => {
+   41405: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L7)

```diff
-       h: () => zO
+       f: () => sD
```

#### 3. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9` → after: `L9-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L9-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L9-L92) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L9)

```diff
-     var kO = EO(5790);
+     const kD = "renderer",
+       sD = "bloxdRenderer"
+   },
+   41397: (DD, JD, FD) => {
+     FD.d(JD, {
+       $: () => qJ,
+       Bb: () => aJ,
+       C: () => NJ,
+       E: () => vJ,
+       Eb: () => AD,
+       Fb: () => kJ,
+       H: () => gJ,
+       Jb: () => oJ,
+       L: () => wJ,
+       M: () => nJ,
+       Mb: () => SJ,
+ ... (68 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L12-L13` → after: `L95-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L95-L99) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L12-L13)

```diff
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const OO = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       const DD = document.createElement("canvas");
+       let JD = "";
+       DD.addEventListener("webglcontextcreationerror", (DD => {
+         JD = DD.statusMessage
+       }));
```

#### 5. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L15-L20` → after: `L101-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L101-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L101-L104) · [Before (L15-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L15-L20)

```diff
-         const yO = new BroadcastChannel(kO.m);
-         yO.postMessage({
-           stored: OO
-         }), yO.close()
-       } catch {
-         return null
+         var FD, kD;
+         null === (FD = DD.getContext("webgl")) || void 0 === FD || null === (kD = FD.getExtension("WEBGL_lose_context")) || void 0 === kD || kD.loseContext()
+       } catch (sD) {
+         return String(sD)
```

#### 6. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L26-L27` → after: `L110-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L110-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L110-L130) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L26-L27)

```diff
-       const yO = "object" === typeof OO && null !== OO ? OO.stored : null;
-       return "string" === typeof yO ? yO : null
+       let JD;
+       try {
+         JD = DD.getContext("webgl", {
+           powerPreference: cD.d
+         })
+       } catch {
+         JD = null
+       }
+       if (null === JD) return null;
+       let FD = null;
+       try {
+         const DD = JD.getParameter(JD.MAX_TEXTURE_SIZE);
+         FD = "number" === typeof DD && DD > 0 ? DD : null
+       } catch {
+         FD = null
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L29-L47` → after: `L132-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L132-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L132-L145) · [Before (L29-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L29-L47)

```diff
-   },
-   38433: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => nO,
-       i: () => LO,
-       j: () => zO
-     });
-     var kO = EO(5790);
-     async function LO(OO, yO, EO) {
-       let LO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
-       const zO = nO(await OO.getItem(kO.i, yO));
-       if (null === zO || LO()) return null;
-       const dO = await OO.getItem(kO.l, yO);
-       return LO() ? null : (await async function(OO) {
-         await Promise.all([OO.removeItem(kO.i), OO.removeItem(kO.l)])
-       }(OO).catch(EO), {
- ... (3 more removed lines; see GitHub link above)
+     const vD = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
+       PD = "mali_valhall",
+       lD = "mali_bifrost",
+       OD = "adreno_6",
+       QD = new Map([
+         ["intel_gen11", "gen11_low_webgl2"],
+         ["intel_xe_lp", "n100_webgl2"]
+       ]);
+     const XD = new Set(["nvidia_pre_turing"]),
+       wD = new Set(["intel_gen7_8"]),
+       WD = new Set(["intel_gen11"]);
+ 
+     function AD(DD, JD) {
+       return wD.has(JD) || "chrome_os" === DD && WD.has(JD)
```

#### 8. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L50-L53` → after: `L156-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L156-L159) · [Before (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L50-L53)

```diff
-     function zO(OO) {
-       return (0, kO.t)() ? Promise.resolve(null) : LO(OO, !1, (OO => {
-         console.error("Error removing temporary texture pack: ", OO)
-       }), kO.t)
+     function kJ(DD, JD) {
+       if ("chrome_os" !== DD) return !1;
+       const FD = JD();
+       return null !== FD && FJ.has((0, xD.m)(FD.vendor, FD.renderer))
```

#### 9. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L57-L59` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L163) · [Before (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L57-L59)

```diff
-       if ("object" !== typeof OO || null === OO) return null;
-       const yO = OO.metaData;
-       return "object" !== typeof yO || null === yO || "string" !== typeof yO.id ? null : OO
+       return XD.has(DD)
```

#### 10. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L61-L64` → after: `L165-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L165-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L165-L172) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L61-L64)

```diff
-   },
-   55462: (OO, yO, EO) => {
-     function kO(OO) {
-       return null === OO.gameSource ? "player" : "customGame"
+ 
+     function UJ(DD, JD, FD) {
+       if ("android_qualcomm" === DD && JD === OD && "mobileAndroid" === FD) return "adreno6_webgl2";
+       if (!vD.has(DD)) return null;
+       if ("android_arm" === DD && JD === lD) return "bifrost_webgl2";
+       if ("chromeos_intel" === DD && "intel_gen9" !== JD) return "cros_intel_webgl2";
+       const kD = "windows_intel_low" === DD ? QD.get(JD) : void 0;
+       return void 0 !== kD ? kD : "android_arm" === DD && JD === PD && "mobileAndroid" !== FD ? "webgpu_default" : "webgl_default"
```

#### 11. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L75` → after: `L176-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L176-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L176-L182) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L75)

```diff
-       return "" === OO || "string" === typeof OO && LO.test(OO)
+       return eJ((() => {
+         var JD, FD, kD, sD;
+         const dD = null !== (JD = null === (FD = DD.info) || void 0 === FD ? void 0 : FD.vendor) && void 0 !== JD ? JD : "";
+         return "windows" === (0, eD.getOperatingSystem)() && "" !== dD && "intel" !== (0, eD.normaliseGpuVendor)(dD) ? null : ((0, eD.seedGpuVendor)(dD), (0, nD.l)() ? "webgl_default" : UJ((0, UD.d)(), function(DD, JD, FD) {
+           return FD !== lD || "" !== DD && !(0, xD.o)(DD, lD) ? (0, xD.i)(DD, JD) : lD
+         }(dD, null !== (kD = null === (sD = DD.info) || void 0 === sD ? void 0 : sD.architecture) && void 0 !== kD ? kD : "", (0, xD.q)()), hD.siteUsed))
+       }))
```

#### 12. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L79-L82` → after: `L186-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L186-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L186-L203) · [Before (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L79-L82)

```diff
-       return "object" === typeof OO && null !== OO && ("earth" === OO.type || Object.entries(OO).every((OO => {
-         let [yO, EO] = OO;
-         return "type" === yO || zO(EO)
-       })))
+       return eJ((() => {
+         var JD;
+         const FD = function(DD, JD, FD) {
+           const kD = JD.architecture.toLowerCase(),
+             sD = DD => "" === kD || DD.includes(kD);
+           if ("windows" !== DD || "amd" !== (0, eD.normaliseGpuVendor)(JD.vendor) || ![...DJ.values()].some(sD)) return !1;
+           const xD = FD(),
+             dD = null === xD ? void 0 : (0, UD.f)(xD.renderer),
+             uD = void 0 === dD ? void 0 : DJ.get(dD);
+           return void 0 !== uD && sD(uD)
+         }(null !== (JD = (0, eD.pageOperatingSystem)()) && void 0 !== JD ? JD : "other", DD, (() => {
+           var DD;
+           return null !== (DD = (0, cD.q)()) && void 0 !== DD ? DD : (0, cD.E)()
+         }));
+         if (!FD) return null;
+         const sD = yD.e.vega_igpu_webgpu_v1;
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L91-L100` → after: `L206-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L206-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L206-L212) · [Before (L91-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L91-L100)

```diff
-     function tO(OO) {
-       var yO, EO;
-       if (OO.includes("\\") || dO.test(OO)) return !0;
-       const kO = [...OO.matchAll(BO)];
-       return kO.length !== (null !== (yO = null === (EO = OO.match(HO)) || void 0 === EO ? void 0 : EO.length) && void 0 !== yO ? yO : 0) || !kO.every((OO => {
-         var yO, EO, kO;
-         let {
-           groups: LO
-         } = OO;
-         return function(OO) {
+     function uJ() {
+       var DD;
+       return {
+         gpu: null !== (DD = navigator.gpu) && void 0 !== DD ? DD : null,
+         webgl2: YD.f,
+         webgl1: () => function(DD) {
+           let JD, FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VD.c;
```

#### 14. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L102-L105` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L214) · [Before (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L102-L105)

```diff
-             return QO.every((yO => {
-               const EO = new URL(OO, yO);
-               return "data:" === EO.protocol || hO.has(EO.origin) || VO.has(EO.href)
-             }))
+             JD = DD.getContext("webgl")
```

#### 15. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L107` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L216) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L107)

```diff
-             return !1
+             JD = null
```

#### 16. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L109-L110` → after: `L218-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L218-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L218-L297) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L109-L110)

```diff
-         }(null !== (yO = null !== (EO = null !== (kO = null === LO || void 0 === LO ? void 0 : LO.doubleQuoted) && void 0 !== kO ? kO : null === LO || void 0 === LO ? void 0 : LO.singleQuoted) && void 0 !== EO ? EO : null === LO || void 0 === LO ? void 0 : LO.unquoted) && void 0  … [truncated]
-       }))
+           if (null === JD) return [aD];
+           const kD = [];
+           try {
+             for (const sD of FD.extensions) null === JD.getExtension(sD) && kD.push(sD);
+             for (const [sD, UD] of Object.entries(FD.limits)) {
+               const DD = JD[sD],
+                 FD = "number" === typeof DD ? JD.getParameter(DD) : null;
+               ("number" !== typeof FD || FD < UD) && kD.push(`limit:${sD}`)
+             }
+             const DD = JD.getShaderPrecisionFormat(JD.VERTEX_SHADER, JD.HIGH_FLOAT);
+             (null === DD || DD.precision < FD.vertexHighFloatBits) && kD.push("precision:vertex_high_float")
+           } catch {
+             kD.push(RD)
+           }
+           try {
+             var sD;
+ ... (64 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L113-L117` → after: `L300-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L300-L302) · [Before (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L113-L117)

```diff
-     function gO(OO) {
-       var yO, EO, kO, LO, dO, BO, HO;
-       const QO = [...Object.values(null !== (yO = OO.textureOverrides) && void 0 !== yO ? yO : {}), ...Object.values(null !== (EO = OO.modelOverrides) && void 0 !== EO ? EO : {})],
-         hO = [...Object.values(null !== (kO = null === (LO = OO.customCss) || void 0 === LO ? void 0 : LO.fontFaces) && void 0 !== kO ? kO : {}), ...Object.values(null !== (dO = null === (BO = OO.customCss) || void 0 === BO ? void 0 : BO.classStyles) && void 0 !== dO ? dO : {})]. … [truncated]
-       return !QO.every(zO) || !Object.values(null !== (HO = OO.skyBoxes) && void 0 !== HO ? HO : {}).every(nO) || hO.some((OO => "string" === typeof OO && tO(OO)))
+     function pJ() {
+       var DD, JD;
+       return null !== (DD = null === (JD = tJ(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === JD ? void 0 : JD.asked) && void 0 !== DD ? DD : null
```

#### 18. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L120-L123` → after: `L306-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L306-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L306-L314) · [Before (L120-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L120-L123)

```diff
-     function wO(OO, yO) {
-       if (null === OO || "player" === yO || !gO(OO)) return OO;
-       const EO = {
-         ...OO
+     function jJ() {
+       return zJ
+     }
+ 
+     function tJ() {
+       let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       if ((0, uD.n)("render") && "webgl1" === (0, uD.j)("renderer")) return {
+         asked: "webgl1",
+         from: "debug"
```

#### 19. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L125-L135` → after: `L316-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L316-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L316-L331) · [Before (L125-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L125-L135)

```diff
-       return OO.textureOverrides && (EO.textureOverrides = DO(OO.textureOverrides, zO, "texture")), OO.modelOverrides && (EO.modelOverrides = DO(OO.modelOverrides, zO, "model")), OO.skyBoxes && (EO.skyBoxes = DO(OO.skyBoxes, nO, "sky")), OO.customCss && (EO.customCss = function(O … [truncated]
-         const yO = OO => DO(OO, (OO => "string" === typeof OO && !tO(OO)), "CSS"),
-           {
-             fontFaces: EO,
-             classStyles: kO
-           } = bO(OO) ? OO : {},
-           LO = {};
-         for (const [zO, nO] of Object.entries(bO(kO) ? kO : {})) LO[zO] = yO(nO);
-         return {
-           fontFaces: (Array.isArray(EO) ? EO : []).map(yO),
-           classStyles: LO
+       const JD = [
+         ["url", () => new URLSearchParams(window.location.search).get(jD.e)],
+         ["key", () => GD.h.getItem(jD.f)],
+         ["legacy", () => {
+           const JD = localStorage.getItem(ND);
+           return null !== JD && DD && localStorage.removeItem(ND), "1" === JD ? "webgl2" : null
+         }]
+       ];
+       for (const [FD, kD] of JD) {
+         let DD = null;
+         try {
+           DD = hJ(kD())
+         } catch {}
+         if (null !== DD) return {
+           asked: DD,
+           from: FD
```

#### 20. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L137` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L333-L334) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L137)

```diff
-       }(OO.customCss)), EO
+       }
+       return null
```

#### 21. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L141` → after: `L338-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L338-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L338-L342) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L141)

```diff
-       return "object" === typeof OO && null !== OO && !Array.isArray(OO)
+       try {
+         return DD()
+       } catch {
+         return null
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L144-L155` → after: `L345-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L345-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L345-L349) · [Before (L144-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L144-L155)

```diff
-     function DO(OO, yO, EO) {
-       const kO = Object.entries(bO(OO) ? OO : {}),
-         LO = kO.filter((OO => {
-           let [, EO] = OO;
-           return !yO(EO)
-         }));
-       if (LO.length > 0) {
-         const OO = LO.map((OO => {
-           let [yO] = OO;
-           return yO
-         }));
-         console.warn(`Ignoring a custom game texture pack's ${EO} files that name another site: ${OO.join(", ")}`)
+     function yJ(DD) {
+       try {
+         return DD()
+       } catch {
+         return !1
```

#### 23. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L162-L250` → after: `L352-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L352-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L352-L379) · [Before (L162-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L162-L250)

```diff
-   },
-   55471: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => gO,
-       e: () => RO,
-       i: () => UO
-     });
-     var kO = EO(699),
-       LO = EO(2799),
-       zO = EO(5777),
-       nO = EO(5790),
-       dO = EO(38442),
-       BO = EO(38433),
-       HO = EO(55462),
-       QO = EO(43138),
-       hO = EO(43121),
- ... (73 more removed lines; see GitHub link above)
+ 
+     function hJ(DD) {
+       return "lite" === DD ? "webgpu" : "webgl2" === DD || "babylon" === DD ? "webgl" : null
+     }
+ 
+     function rJ(DD) {
+       return "none" === DD || "compatibility_mode" === DD
+     }
+     async function GJ() {
+       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uJ();
+       const JD = await async function(DD) {
+         var JD, FD, kD;
+         const sD = SJ(DD),
+           {
+             source: UD
+           } = sD,
+ ... (12 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L252-L253` → after: `L381-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L381-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L381-L383) · [Before (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L252-L253)

```diff
-           }
-         }(2e4);
+           };
+         if (!("gpu" in sD)) return pD(sD.refused);
+         let zD;
```

#### 25. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L255-L265` → after: `L385-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L385-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L385-L389) · [Before (L255-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L255-L265)

```diff
-           const OO = await Promise.race([yO.packKey(BO), gO.passed]);
-           if (null !== OO && this.onGamePack && this.state.gameSource === OO) return void dO();
-           if (null !== OO && OO === this.skippedKey) return void(this.zt || this.picks !== zO || this.usePlayerPack());
-           hO = null === OO ? null : await Promise.race([wO(BO, OO, yO), gO.passed])
-         } catch (UO) {
-           const OO = !this.zt && this.picks === zO && this.holdsOtherGamePack(BO);
-           this.host.warn(`the texture pack of ${BO} didn't load: ${OO?"the player's own shows":"the pack in play stays"}`, UO), OO && this.usePlayerPack(), dO(), tO = {
-             error: UO
-           }
-         } finally {
-           gO.clear()
+           zD = await (0, bD.i)((0, CD.j)(sD.gpu, {
+             compatibility: LJ(DD, sD)
+           }), QJ, `requestAdapter didn't settle in ${QJ/1e3} s`)
+         } catch {
+           return pD("adapter_error")
```

#### 26. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L267-L278` → after: `L391-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L391-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L391-L435) · [Before (L267-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L267-L278)

```diff
-         if (null !== tO) return void(nO() || this.isUsingCustomGameTexturePack(BO) || !await this.retryAfterFailure(BO, tO.error) || nO() || await this.packForGame(OO, yO, void 0, LO));
-         if (nO()) return void dO();
-         null !== hO && (0, HO.e)(hO.pack) && (this.host.warn(`the texture pack of ${BO} names files on other sites: the player's own shows`, null), hO = null);
-         const bO = null !== hO && null !== this.playerPack && (0, VO.d)(hO.pack, this.playerPack),
-           DO = null === hO || bO || await this.confirmed(hO.pack, BO) ? null : hO.key;
-         nO() ? dO() : (null !== DO && (this.skippedKey = DO, hO = null), null === hO ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
-           pack: hO.pack,
-           gameSource: hO.key
-         }, !0)))
-       }
-       endGamePack() {
-         this.picks++, this.usePlayerPack()
+         if ("string" === typeof zD) return pD(zD);
+         const {
+           adapter: jD,
+           compatibility: tD
+         } = zD, eD = (0, CD.c)(jD);
+         if ((0, CD.f)(jD)) return pD("software_adapter", eD);
+         const yD = DD.windows() && sJ((0, xD.i)(eD.vendor, eD.architecture));
+         if (DD.storeHoldbackSpared(yD), uD && !yD) return pD("webgl_holdback");
+         const hD = DD.intelGen9(jD);
+         DD.storeIntelGen9Verdict(hD);
+         const rD = hD ? null : DD.gpuClassWebGlArm(jD);
+         DD.storeGpuClassVerdict(null !== rD && void 0 !== rD && rD);
+         const GD = DD.webGlDefaultFamily(eD);
+         if (DD.storeWebGlDefaultFamilyVerdict(GD), dD && DD.oldIntelDriver(jD)) return pD("old_intel_driver", eD);
+         const BD = pD(null !== (JD = BJ(UD, {
+             intelGen9: hD,
+ ... (29 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L280-L281` → after: `L437-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L437-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L437-L493) · [Before (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L280-L281)

```diff
-       holdsOtherGamePack(OO) {
-         return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(OO)
+     }
+ 
+     function BJ(DD, JD, FD) {
+       let {
+         intelGen9: kD,
+         webGlArm: sD,
+         webGlDefaultFamily: UD
+       } = JD;
+       return "default" !== DD ? null : kD && FD.intelGen9OnWebGl() ? "intel_gen9" : null !== sD && FD.gpuClassOnWebGl(sD) ? "gpu_class_webgl" : UD ? "gpu_wasm_arm" : null
+     }
+ 
+     function LJ(DD, JD) {
+       let {
+         source: FD
+       } = JD;
+       return "pack" === FD || "claim" === FD ? void 0 : (0, ED.m)(FD, DD.defaultCompatibility)
+ ... (41 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L283-L290` → after: `L495-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L495-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L495-L503) · [Before (L283-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L283-L290)

```diff
-       async confirmed(OO, yO) {
-         const EO = this.confirmGamePack;
-         if (null === EO) return !0;
-         try {
-           return await EO(OO, yO)
-         } catch (kO) {
-           return this.host.warn(`the texture pack prompt of ${yO} failed: the pack is skipped`, kO), !1
-         }
+     }
+     let fJ = !1;
+     async function nJ(DD) {
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uJ();
+       if (null === DD) return null;
+       const FD = await GJ(JD);
+       return fJ = !("missing" in FD) && "webgpu" === FD.backend && "claim" === FD.source, "missing" in FD ? FD : {
+         ...FD,
+         load: DD[FD.backend]
```

#### 29. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L292` → after: `L505-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L505-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L505-L515) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L292)

```diff
-       async retryAfterFailure(OO, yO) {
+     }
+     async function qJ(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uJ().gpu,
+         kD = arguments.length > 3 ? arguments[3] : void 0;
+       if ("webgpu" !== DD.backend) return !1;
+       const sD = YJ(DD, JD, "indirectDraws", "off", "on");
+       if (null !== sD) return sD;
+       if ("vega_webgpu_no_indirect" === DD.vegaArm) return !0;
+       if (null !== DD.adapter && (0, LD.o)(DD.adapter, kD)) return !0;
+       if (null === FD) return !1;
+       try {
```

#### 30. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L294-L300` → after: `L517-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L517-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L517-L522) · [Before (L294-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L294-L300)

```diff
-         const kO = null === (EO = this.confirmGamePack) || void 0 === EO ? void 0 : EO.failed;
-         if (void 0 === kO) return !1;
-         try {
-           return await kO(OO, yO)
-         } catch (yO) {
-           return this.host.warn(`the texture pack failure prompt of ${OO} failed: the pack is skipped`, yO), !1
-         }
+         const DD = await (0, bD.i)(FD.requestAdapter({
+           powerPreference: "low-power"
+         }).then((async DD => (null !== DD && await (0, CD.e)(DD), DD))), QJ, `the low-power requestAdapter didn't settle in ${QJ/1e3} s`);
+         return (0, LD.o)(null !== (UD = null === DD || void 0 === DD ? void 0 : DD.info) && void 0 !== UD ? UD : {}, kD)
+       } catch (xD) {
+         return xD instanceof bD.e
```

#### 31. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L302-L307` → after: `L524-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L524-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L524-L610) · [Before (L302-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L302-L307)

```diff
-       async readPlayerPack() {
-         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         if (null !== OO && this.ownAnnouncements.delete(OO)) return;
-         await this.ready;
-         const yO = this.ownChanges;
-         let EO;
+     }
+ 
+     function IJ(DD, JD, FD) {
+       let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, eD.pageOperatingSystem)();
+       if ("webgpu" !== DD.backend) return !1;
+       const sD = YJ(DD, JD, "terrainFetch", "texture", "storage");
+       return null !== sD ? sD : null !== DD.adapter && ((0, LD.j)(DD.adapter, FD) || (0, LD.g)(DD.adapter, kD))
+     }
+ 
+     function cJ(DD, JD) {
+       if ("webgpu" !== DD.backend) return !1;
+       const FD = YJ(DD, JD, "skyOrder", "early", "last");
+       return null !== FD ? FD : null !== DD.adapter && (0, xD.i)(DD.adapter.vendor, DD.adapter.architecture) === PD
+     }
+     const CJ = new Set(["android", "chrome_os", "linux"]);
+ 
+ ... (71 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L309-L311` → after: `L612-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L612-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L612-L620) · [Before (L309-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L309-L311)

```diff
-           EO = await this.host.store.getItem(nO.e, !0)
-         } catch (LO) {
-           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", LO)
+           const kD = "start_failed" === DD || "pipeline_failed" === DD,
+             sD = (0, MD.g)(DD, FD),
+             UD = JD.turnOffWebGpuAfterDeviceLoss(kD ? "visible" : (0, BD.p)((0, rD.j)()), kD, sD);
+           return fJ && (0, pD.q)("webgpuLoss"), JD.isWebGpuOffAfterLoss() && "webgpu" === hJ(GD.h.getItem(jD.f)) && GD.h.removeItem(jD.f), (0, uD.n)("webgpuloss") && (0, zD.d)((JD => {
+             var FD;
+             JD.noteWebGpuLoss("wasm", UD ? DD : `${DD}, which storage didn't keep`, null !== (FD = sD.message) && void 0 !== FD ? FD : null)
+           })), UD
+         } catch {
+           return !1
```

#### 33. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L313-L318` → after: `L622-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L622-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L622-L636) · [Before (L313-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L313-L318)

```diff
-         if (this.zt || this.ownChanges !== yO) return;
-         const kO = DO(EO);
-         (0, VO.f)(kO, this.playerPack) || (this.ownChanges++, this.setOwn(kO), this.onGamePack || this.change({
-           pack: kO,
-           gameSource: null
-         }, !1))
+       }(DD, dD.e, FD) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
+     }
+     const RJ = "framePacing";
+ 
+     function HJ(DD, JD) {
+       const FD = EJ("webgpu" === (null === JD || void 0 === JD ? void 0 : JD.backend) ? JD : null, DD, RJ, (DD => /^\d{1,9}$/.test(DD)));
+       return null !== FD ? Number(FD) : "webgpu" === (null === JD || void 0 === JD ? void 0 : JD.backend) && "vega_webgpu_pacing" === JD.vegaArm ? JJ : void 0
+     }
+ 
+     function oJ() {
+       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
+       try {
+         return "webgpu" === hJ(new URLSearchParams(DD).get(jD.e))
+       } catch {
+         return !1
```

#### 34. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L320-L321` → after: `L638-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L638-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L638-L680) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L320-L321)

```diff
-       joinedWithout() {
-         this.picks++
+     }
+ 
+     function gJ(DD) {
+       return !!vJ(DD) || DD instanceof Error && !(DD instanceof WebAssembly.RuntimeError) && DD.message.startsWith(`${ZD.n.RenderSurfaceUnusable}:`)
+     }
+ 
+     function vJ(DD) {
+       const {
+         name: JD,
+         message: FD
+       } = null !== DD && void 0 !== DD ? DD : {};
+       return "InvalidStateError" === JD && "string" === typeof FD && FD.startsWith("GPUDevice.")
+     }
+ 
+     function PJ(DD) {
+       const JD = DD;
+ ... (27 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L323-L324` → after: `L682-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L682-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L682-L689) · [Before (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L323-L324)

```diff
-       dispose() {
-         this.zt = !0, this.listeners.clear()
+     }
+     async function WJ(DD, JD, FD, kD, sD, UD) {
+       if ("function" !== typeof DD.PDD) throw new Error("this core has no set_renderer");
+       const xD = await wJ(JD, OJ, FD, sD, kD, UD);
+       try {
+         DD.PDD(xD)
+       } catch (dD) {
+         throw AJ(xD), dD
```

#### 36. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L326-L341` → after: `L691-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L691-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L691-L743) · [Before (L326-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L326-L341)

```diff
-       async readStored() {
-         const {
-           store: OO,
-           warn: yO
-         } = this.host;
-         await Promise.all([!1 === this.host.oneShot ? void 0 : (0, BO.i)(OO, !0, (OO => {
-           yO("the custom game's texture pack wasn't removed from storage", OO)
-         })).then((OO => {
-           this.takeOneShot(OO)
-         }), (OO => {
-           yO("the custom game's texture pack didn't read: the player's own shows", OO)
-         })), OO.getItem(nO.e, !0).then((OO => {
-           this.takeStoredOwn(OO)
-         }), (OO => {
-           yO("the stored texture pack didn't read: the default pack shows", OO), this.takeStoredOwn(null)
-         }))]), this.update()
+     }
+ 
+     function AJ(DD) {
+       try {
+         DD.free()
+       } catch {}
+     }
+   },
+   41407: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => kD
+     });
+     const kD = {
+       extensions: ["ANGLE_instanced_arrays", "OES_vertex_array_object", "OES_element_index_uint", "OES_standard_derivatives"],
+       limits: {
+         MAX_VERTEX_ATTRIBS: 16,
+ ... (37 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L343-L347` → after: `L745-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L745-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L745-L760) · [Before (L343-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L343-L347)

```diff
-       takeOneShot(OO) {
-         var yO;
-         null === OO || this.zt || this.changes > 0 || this.picks > 0 || ((0, HO.e)(OO.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
-           pack: OO.pack,
-           gameSource: null !== (yO = OO.source) && void 0 !== yO ? yO : ""
+       waitForRestore() {
+         if (null === this.target) return Promise.resolve("no_loss_event");
+         const DD = Date.now();
+         return new Promise((JD => {
+           let FD = null;
+           const sD = DD => {
+               this.wake = null, null !== FD && clearTimeout(FD), JD(DD)
+             },
+             UD = () => {
+               if (this.restoredSeen) return void sD("restored");
+               null !== FD && clearTimeout(FD);
+               const JD = Date.now() - DD,
+                 xD = this.lossSeen ? kD : 1e3;
+               JD >= xD ? sD(this.lossSeen ? "not_restored" : "no_loss_event") : FD = setTimeout(UD, xD - JD)
+             };
+           this.wake = UD, UD()
```

#### 38. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L350-L374` → after: `L763-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L763-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L763-L765) · [Before (L350-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L350-L374)

```diff
-       takeStoredOwn(OO) {
-         if (this.playerPicked || this.zt) return;
-         if (this.ownChanges++, this.setOwn(DO(OO)), this.onGamePack) return;
-         const yO = {
-           pack: this.playerPack,
-           gameSource: null
-         };
-         0 === this.changes ? this.state = yO : this.change(yO, !1)
-       }
-       async update() {
-         const OO = this.playerPack,
-           yO = null === OO || void 0 === OO ? void 0 : OO.metaData.id;
-         if (!OO || !yO || !this.host.fetchLatest || yO === LO.b || yO === LO.n.CUSTOM) return;
-         const EO = LO.q[yO];
-         if (void 0 === EO || OO.metaData.version >= EO) return;
-         let kO;
- ... (9 more removed lines; see GitHub link above)
+       stop() {
+         var DD, JD;
+         this.wake = null, null === (DD = this.target) || void 0 === DD || DD.removeEventListener("webglcontextlost", this.onLost), null === (JD = this.target) || void 0 === JD || JD.removeEventListener("webglcontextrestored", this.onRestored)
```

#### 39. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L376-L378` → after: `L767-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L767-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L767-L893) · [Before (L376-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L376-L378)

```diff
-       announce() {
-         const OO = (0, dO.e)();
-         null !== OO && this.ownAnnouncements.add(OO)
+     }
+   },
+   41432: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => zD,
+       e: () => uD,
+       f: () => pD,
+       g: () => eD,
+       j: () => tD,
+       m: () => jD,
+       q: () => hD,
+       r: () => yD
+     });
+     var kD = FD(916),
+       sD = FD(105);
+     const UD = 1,
+ ... (111 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L380-L386` → after: `L895-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L895-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L895-L917) · [Before (L380-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L380-L386)

```diff
-       setOwn(OO) {
-         this.playerPack = OO;
-         for (const EO of [...this.ownListeners]) try {
-           EO()
-         } catch (yO) {
-           this.host.warn("a texture pack listener threw", yO)
-         }
+     }
+ 
+     function KD() {
+       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           ...(0, eD.j)(),
+           override: () => (0, eD.U)(!1)
+         },
+         JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mD;
+       try {
+         const FD = JD();
+         if (null === FD) return !1;
+         const kD = (0, eD.Mb)(DD);
+         if (!("gpu" in kD) || kD.heldBack && (!DD.windows() || !(0, eD.r)(FD.family))) return !1;
+         if ("windows" === FD.os && "qualcomm" === FD.vendor && void 0 === (0, eD.k)(DD, kD)) return !1;
+         const sD = "windows" === FD.os && "intel_gen9" === FD.family,
+           UD = {
+ ... (7 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L388-L392` → after: `L919-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L919-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L919-L937) · [Before (L388-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L388-L392)

```diff
-       usePlayerPack() {
-         this.onGamePack && this.change({
-           pack: this.playerPack,
-           gameSource: null
-         }, !1)
+     }
+     var ED = FD(41496),
+       YD = FD(2188),
+       MD = FD(1021);
+ 
+     function ND(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       switch (DD) {
+         case "override":
+           return `override:${null!==JD&&void 0!==JD?JD:"unknown"}`;
+         case "setting":
+           return `setting:${(0,MD.g)(!1,FD)}`;
+         case "claim":
+           return "claim:diag";
+         case "pack":
+         case "default":
+ ... (3 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L394` → after: `L939-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L939-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L939-L996) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L394)

```diff
-       async storePlayerPack(OO) {
+     }
+     var aD = FD(41437);
+     const RD = "wasmJoinBuild";
+     let HD = null,
+       oD = null,
+       gD = null;
+ 
+     function vD(DD) {
+       gD = DD
+     }
+     let PD = !1;
+ 
+     function lD() {
+       PD = !0
+     }
+ 
+ ... (42 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L396-L405` → after: `L998-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L998-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L998-L1008) · [Before (L396-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L396-L405)

```diff
-           return null === OO ? (await this.host.store.removeItem(nO.e), !0) : await this.host.store.setItem(nO.e, OO)
-         } catch (yO) {
-           return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", yO), !1
-         }
-       }
-       change(OO, yO) {
-         if (!this.zt) {
-           this.changes++, this.onGamePack = yO, this.state = OO;
-           for (const OO of [...this.listeners.keys()]) this.deliver(OO)
-         }
+           localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
+         } catch {}(0, pD.l)(), HD = (0, tD.l)().then((() => (0, eD.M)(cD.d))).then((DD => (jD.d.notePick(DD, (0, xD.pageOperatingSystem)()), function(DD) {
+           if (null !== DD && !("missing" in DD) && "not_requested" === DD.reason) try {
+             (0, YD.h)({
+               id: "device.webgpu_not_requested",
+               value: ND(DD.source, (0, eD.R)())
+             })
+           } catch (JD) {
+             console.error("Failed to report device.webgpu_not_requested", JD)
+           }
+         }(DD), null === DD || (0, eD.z)(DD) || (oD = CD.c[DD.backend], sD.e.followGameGpu("webgpu" === DD.backend ? DD.adapter : null), "webgpu" === DD.backend && (0, ED.d)()), DD)))
```

#### 44. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L407-L409` → after: `L1010-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1010-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L1010-L1037) · [Before (L407-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L407-L409)

```diff
-       deliver(OO) {
-         if (!this.zt && this.listeners.has(OO) && this.listeners.get(OO) !== this.state) {
-           this.listeners.set(OO, this.state);
+       return HD
+     }
+ 
+     function dJ() {
+       return oD
+     }
+ 
+     function uJ(DD) {
+       return DD ? DD.load() : Promise.resolve().then((function() {
+         var DD = new Error("Cannot find module '@bloxd/wasm/client'");
+         throw DD.code = "MODULE_NOT_FOUND", DD
+       })).then((DD => DD.bloxdWasmClient))
+     }
+ 
+     function pJ(DD) {
+       zD.h.setItem(RD, DD)
+ ... (12 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L411` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L1039) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L411)

```diff
-             OO(this.state)
+             return (0, eD.Fb)((0, xD.getOperatingSystem)(), dD.q)
```

#### 46. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L413` → after: `L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L1041) · [Before (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L413)

```diff
-             this.host.warn("a texture pack listener threw", yO)
+             return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", DD), !1
```

#### 47. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L415` → after: `L1043-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1043-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L1043-L1137) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L415)

```diff
-         }
+         }() ? "webgl1" : "webgl"
+       }(DD) : "none" === FD ? null : "string" === typeof FD && void 0 !== (0, kD.b)(DD, FD) ? FD : (JD && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(FD)}, is none of this client's: guessing WebGL2's`), "webgl")
+     }
+     async function tJ() {
+       if (null === cD.d) return uJ(null);
+       const DD = jJ(cD.d, !0);
+       return null === DD ? null : cD.d[DD]()
+     }
+ 
+     function eJ() {
+       if (null !== HD || null === cD.d) return;
+       const DD = jJ(cD.d, !1);
+       ("webgl" === DD || "webgpu" === DD && (0, dD.t)()) && (0, aD.c)()
+     }
+     let yJ = null,
+       hJ = null,
+ ... (79 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L418-L430` → after: `L1140-L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1140-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L1140-L1163) · [Before (L418-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L418-L430)

```diff
-     async function wO(OO, yO, EO) {
-       const kO = (0, BO.e)(await EO.fetchPack(yO));
-       if (null !== kO) return {
-         pack: kO,
-         key: yO
-       };
-       const LO = await EO.packKey(OO);
-       if (null === LO) return null;
-       const zO = (0, BO.e)(await EO.fetchPack(LO));
-       if (null === zO) throw new Error(`no texture pack at ${LO}`);
-       return {
-         pack: zO,
-         key: LO
+   },
+   41441: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => pD,
+       d: () => dD,
+       g: () => zD,
+       h: () => xD
+     });
+     var kD = FD(1001),
+       sD = FD(1015);
+     let UD;
+ 
+     function xD(DD) {
+       var JD;
+       const FD = UD;
+       return UD = void 0, null !== (JD = uD(DD)) && void 0 !== JD ? JD : FD
+ ... (8 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L435` → after: `L1168-L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1168-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L1168-L1173) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L435)

```diff
-       return null === OO || OO.metaData.id === LO.b
+       var JD;
+       const FD = null === DD || void 0 === DD || null === (JD = DD.B_) || void 0 === JD ? void 0 : JD.call(DD),
+         kD = null === DD || void 0 === DD ? void 0 : DD.e_();
+       if (void 0 === kD) return;
+       const sD = new Error(kD);
+       return void 0 !== FD && (sD.reason = FD), sD
```

#### 50. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L439-L440` → after: `L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L1177) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L439-L440)

```diff
-       const yO = (0, BO.e)(OO);
-       return bO(yO) ? null : yO
+       return DD instanceof Error ? DD : void 0
```

#### 51. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L442-L448` → after: `L1179-L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1179-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L1179-L1249) · [Before (L442-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L442-L448)

```diff
-     async function UO(OO) {
-       let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zO.c;
-       if (null === OO.pack) return null;
-       const {
-         packAssets: kO
-       } = await Promise.all([EO.e(287), EO.e(59)]).then((() => EO(65992)));
-       return kO(OO, yO)
+ 
+     function zD(DD, JD) {
+       return "lost" !== DD && "frames_refused" !== DD ? {} : (0, kD.p)("frames_refused" === DD ? DD : null === JD || void 0 === JD ? void 0 : JD.reason, null === JD || void 0 === JD ? void 0 : JD.message)
+     }
+   },
+   41476: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => xD,
+       d: () => UD
+     });
+     var kD = FD(41482);
+     const sD = new WeakSet;
+     const UD = {
+         webgpu: async () => (function() {
+           let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
+           if (void 0 === DD || sD.has(DD.prototype)) return;
+ ... (55 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L452-L457` → after: `L1253-L1335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1253-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/285.js#L1253-L1335) · [Before (L452-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/285.js#L452-L457)

```diff
-       const yO = (0, nO.w)();
-       return null === yO ? () => {} : (yO.onmessage = yO => {
-         OO.readPlayerPack((0, dO.h)(yO.data))
-       }, () => {
-         yO.close()
-       })
+       const JD = (0, sD.pageOperatingSystem)();
+       return null === JD ? null : function(DD, JD, FD) {
+         const sD = "software_adapter" === DD.reason ? null : DD.adapter,
+           UD = null === sD || "" === sD.vendor ? null : (0, kD.i)(sD.vendor, sD.architecture);
+         return null !== UD && "other_intel" !== UD ? UD : xD.has(JD) ? null : FD()
+       }(DD, JD, uD)
+     }
+   },
+   38580: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => uD,
+       i: () => zD,
+       m: () => pD
+     });
+     var kD = FD(905),
+       sD = FD(105),
+ ... (67 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/286.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/286.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469)

#### 1. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/286.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/286.js#L4)

```diff
-   38462: (OO, yO, EO) => {
+   38704: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L6` → after: `L6-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L6-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/286.js#L6-L29) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/286.js#L6)

```diff
-       b: () => wO,
+       d: () => UD
+     });
+     var kD = FD(6745),
+       sD = FD(6733);
+ 
+     function UD(DD) {
+       let {
+         children: JD,
+         showing: FD,
+         globallyUniqueKey: UD,
+         alwaysMountChildren: xD = !1,
+         doGameplayStartStopOnShow: dD = !0,
+         keepsMovement: uD = !1
+       } = DD;
+       return (0, sD.b)(!0, FD, UD, uD), (0, kD.b)(dD, FD), FD || xD ? JD : null
+     }
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L8-L16` → after: `L31-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L31-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/286.js#L31-L37) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/286.js#L8-L16)

```diff
-       g: () => DO,
-       j: () => nO,
-       m: () => dO,
-       o: () => zO,
-       r: () => bO,
-       s: () => VO,
-       w: () => tO,
-       y: () => BO,
-       C: () => hO
+       h: () => rD,
+       k: () => uD,
+       n: () => pD,
+       q: () => zD,
+       t: () => jD,
+       x: () => LD,
+       z: () => SD
```

#### 4. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L18-L34` → after: `L39-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L39-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/286.js#L39-L47) · [Before (L18-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/286.js#L18-L34)

```diff
-     const kO = 1179937895,
-       LO = 1313821514;
-     class zO extends Error {
-       constructor(OO) {
-         super(`GLB refused: it ${OO}`), this.reason = OO, this.name = "GlbRefused"
-       }
-     }
-     class nO extends Error {
-       constructor(OO) {
-         super(OO), this.name = "GlbError"
-       }
-     }
-     class dO extends nO {
-       constructor(OO, yO, EO) {
-         super(`fetching ${OO} failed: ${0===yO?EO:`${yO} ${EO}`}`), this.status = yO
-       }
- ... (1 more removed lines; see GitHub link above)
+     var kD = FD(66),
+       sD = FD(4812),
+       UD = FD(4261),
+       xD = FD(22),
+       dD = FD(6432);
+     const uD = 8,
+       pD = "InGameHeaderContainer",
+       zD = "TopRightElements",
+       jD = "TopRightAlerts";
```

#### 5. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L37-L40` → after: `L50-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L50-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/286.js#L50-L92) · [Before (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/286.js#L37-L40)

```diff
-       return Reflect.get(OO, "scene")
-     }
-     const HO = 5130562,
-       QO = "is not a binary glTF 2.0 file";
+       const [JD] = (0, sD.b)(), [FD, UD] = (0, kD.useState)(!1);
+       return (0, kD.useLayoutEffect)((() => {
+         if (!DD) return;
+         const JD = document.querySelector(`.${pD}`),
+           FD = document.querySelector(`.${zD}`),
+           kD = () => {
+             const kD = DD.getBoundingClientRect(),
+               sD = JD ? JD.getBoundingClientRect().right : 0,
+               xD = FD ? FD.getBoundingClientRect().left : window.innerWidth,
+               dD = kD.left < sD + uD,
+               pD = kD.right > xD - uD;
+             UD(dD || pD)
+           };
+         kD();
+         const sD = new ResizeObserver(kD);
+         return sD.observe(DD), JD && sD.observe(JD), FD && sD.observe(FD), () => {
+ ... (27 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L43-L55` → after: `L95-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L95-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/286.js#L95-L273) · [Before (L43-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/286.js#L43-L55)

```diff
-       var yO;
-       const EO = OO instanceof Uint8Array ? OO : new Uint8Array(OO),
-         nO = function(OO) {
-           const yO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength);
-           if (OO.byteLength < 20 || yO.getUint32(0, !0) !== kO || 2 !== yO.getUint32(4, !0)) return null;
-           const EO = Math.min(yO.getUint32(8, !0), OO.byteLength),
-             zO = yO.getUint32(12, !0);
-           if (yO.getUint32(16, !0) !== LO || 20 + zO > EO) return null;
-           let nO;
-           try {
-             nO = JSON.parse((new TextDecoder).decode(OO.subarray(20, 20 + zO)))
-           } catch {
-             return null
+       return Array.from(DD.querySelectorAll(`:scope > .${dD.i} .NotificationToast`))
+     }
+ 
+     function qD(DD, JD) {
+       const FD = DD.getBoundingClientRect(),
+         kD = new DOMMatrixReadOnly(getComputedStyle(DD).transform).m41;
+       return FD.width > 0 && JD.left < FD.right - kD + uD && JD.right > FD.left - kD - uD
+     }
+     const ID = {
+       top: null,
+       bottom: null,
+       belowToasts: null
+     };
+ 
+     function cD(DD) {
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD,
+ ... (163 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L57-L89` → after: `L275-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L275-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/286.js#L275-L447) · [Before (L57-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/286.js#L57-L89)

```diff
-           return "object" === typeof nO && null !== nO ? {
-             json: nO,
-             jsonEnd: 20 + zO,
-             length: EO
-           } : null
-         }(EO);
-       if (null === nO) throw new zO(QO);
-       const dO = nO.json,
-         {
-           jsonEnd: BO,
-           length: hO
-         } = nO,
-         VO = new DataView(EO.buffer, EO.byteOffset, EO.byteLength);
-       let tO = -1,
-         gO = 0;
-       for (let kO = BO; kO < hO;) {
- ... (17 more removed lines; see GitHub link above)
+         }
+         this.dead = sD <= 0, this.dead && this.clearHits(), this.lastHealthPool = dD, this.maxHealth = xD, this.qs = sD > 0 ? sD / xD : 1, this.drawLow()
+       }
+       onHurt(DD, JD) {
+         if (this.syncHealth(), this.dead || !this.enabled) return;
+         const FD = Math.min(1, this.takeDamageFrac(JD) / .3);
+         null !== DD && this.parts.arcs && this.showArc(DD, FD), this.parts.edgeGlow && this.flashEdge(null === DD ? null : DD - this.cameraHeading, .4 + .6 * FD)
+       }
+       takeDamageFrac(DD) {
+         if (void 0 !== DD && this.maxHealth) return DD / this.maxHealth;
+         if (performance.now() - this.lastDrop.at >= 300) return .12;
+         const {
+           frac: JD
+         } = this.lastDrop;
+         return this.lastDrop = {
+           frac: 0,
+ ... (157 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L93-L299` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/286.js#L451) · [Before (L93-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/286.js#L93-L299)

```diff
-       const yO = OO.slice(OO.indexOf(",") + 1),
-         EO = Uint8Array.fromBase64;
-       if (EO) return EO(yO).buffer;
-       const kO = atob(yO),
-         LO = new Uint8Array(kO.length);
-       for (let zO = 0; zO < kO.length; zO++) LO[zO] = kO.charCodeAt(zO);
-       return LO.buffer
-     }
-     async function tO(OO) {
-       if (OO.startsWith("data:")) return VO(OO);
-       const yO = await fetch(OO);
-       if (!yO.ok) throw new dO(OO, yO.status, yO.statusText);
-       try {
-         return await yO.arrayBuffer()
-       } catch (EO) {
-         if (EO instanceof TypeError) throw new dO(OO, 0, `its download was cut off: ${EO.message}`);
- ... (191 more removed lines; see GitHub link above)
+       return Math.max(0, Math.min(1, DD))
```

#### 9. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L303-L307` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/286.js#L455) · [Before (L303-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/286.js#L303-L307)

```diff
-       const EO = Object.keys(yO);
-       if (0 === EO.length) return null;
-       if (1 === EO.length) return bO(OO, EO[0], yO[EO[0]]);
-       const kO = EO.map((OO => `"${OO}" ${yO[OO]}`)).join("; ");
-       return `Texture pack "${OO}": ${EO.length} models were not loaded (${kO}). The default models are used instead.`
+       const FD = DD.indexOf(JD); - 1 !== FD && DD.splice(FD, 1)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/287.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/287.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1)

#### 1. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L4-L8` → after: `L4-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L4-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/287.js#L4-L30) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/287.js#L4-L8)

```diff
-   38456: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => sO,
-       f: () => jO,
-       g: () => mO
+   38742: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       MAX_BLOCK_ID: () => kD,
+       armourReductionOf: () => oD,
+       clipSizeOf: () => HD,
+       creativeAltNames: () => uJ,
+       creativeCategoryOf: () => DJ,
+       creativeItemCategories: () => dD,
+       creativeItemCategoryIcons: () => uD,
+       creativeItemIds: () => AD,
+       dashImpulseOf: () => gD,
+       descriptionOf: () => ND,
+       displayNameOf: () => MD,
+       dropsNothing: () => lD,
+       enchantmentPerksOf: () => wD,
+       gunTypeOf: () => PD,
+ ... (11 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L10-L22` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/287.js#L32-L36) · [Before (L10-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/287.js#L10-L22)

```diff
-     var kO = EO(38462);
-     const LO = {
-         fileBytes: 4194304,
-         vertices: 65535,
-         indices: 196608,
-         accessorElements: 196608,
-         primitives: 64,
-         nodes: 128,
-         meshes: 64,
-         materials: 8,
-         images: 8,
-         imageSide: 1024
-       },
+     const kD = 8832,
+       sD = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       UD = "S-$SW$$R&$WX2$)$'$)$4$)$X*$I6$-$%$%$FU1$[U1$%%%$]5$b7$VY4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$SP1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$XG4$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
+       xD = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
+       dD = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
```

#### 3. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L24-L67` → after: `L38-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L38-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/287.js#L38-L52) · [Before (L24-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/287.js#L24-L67)

```diff
-         items: 1024,
-         perFile: 1024,
-         surfaces: 256,
-         few: 64,
-         bounds: 16,
-         attributeMembers: 32
-       },
-       nO = 1048576,
-       dO = "is not a binary glTF 2.0 file",
-       BO = "loads data from outside the file",
-       HO = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
-       QO = {
-         POSITION: "VEC3",
-         NORMAL: "VEC3",
-         TEXCOORD_0: "VEC2",
-         COLOR_0: "VEC4"
- ... (28 more removed lines; see GitHub link above)
+         building: "Stone Bricks",
+         colours: "Magenta Wool",
+         nature: "Grass Block",
+         decoration: "Lantern",
+         utility: "Workbench",
+         tools: "Iron Pickaxe",
+         combat: "Iron Sword",
+         food: "Apple",
+         mobs: "Pig Spawn Orb",
+         materials: "Iron Bar",
+         worldTools: "Code Block"
+       };
+     var pD = FD(6027),
+       zD = FD(6030);
+     const jD = Object.freeze([]);
```

#### 4. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L70` → after: `L55-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L55-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/287.js#L55-L59) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/287.js#L70)

```diff
-       return OO.toLocaleString("en-US")
+       let JD = null;
+       return FD => {
+         var kD;
+         return JD ??= (0, zD.r)(DD, 10405), null !== (kD = JD[FD]) && void 0 !== kD ? kD : 0
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L74` → after: `L63-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L63-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/287.js#L63-L69) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/287.js#L74)

```diff
-       return OO > yO ? `has ${bO(OO)} ${EO} (the limit is ${bO(yO)})` : null
+       const kD = tD(DD);
+       let sD = null,
+         UD = [];
+       return DD => {
+         const xD = kD(DD);
+         if (0 !== xD) return null === sD && (sD = JD.split(zD.l), UD = new Array(sD.length)), UD[xD - 1] ??= FD(sD[xD - 1])
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L77-L78` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/287.js#L72-L73) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/287.js#L77-L78)

```diff
-     function UO(OO, yO) {
-       return Number.isInteger(OO) && OO >= 0 && OO < (null !== yO && void 0 !== yO ? yO : 0)
+     function yD(DD) {
+       return DD
```

#### 7. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L82` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/287.js#L77) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/287.js#L82)

```diff
-       return Number.isInteger(OO) && OO >= 0
+       return DD === zD.d ? null : (0, zD.v)(DD)
```

#### 8. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L85-L86` → after: `L85-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L85-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/287.js#L85-L110) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/287.js#L85-L86)

```diff
-     function KO(OO, yO) {
-       return void 0 !== OO && (!Array.isArray(OO) || OO.length > yO)
+     function fD(DD, JD, FD) {
+       SD !== (0, pD.j)() && (SD = (0, pD.j)(), BD.clear(), LD.clear());
+       let kD = DD.get(JD);
+       return void 0 === kD && (kD = FD(), void 0 !== kD && DD.set(JD, kD)), kD
+     }
+     const nD = eD("_$CW+###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
+       qD = eD("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
+       ID = eD(".IE,#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
+       cD = eD("&cW+#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
+       CD = eD("$TY,#######%#$J&($<($<($<($A($7($7($7(", "18|20|22|25|28", Number),
+       ZD = eD(">IE,#%#)$)%9$", "none|sniper", yD),
+       VD = eD("*IE,#%#%#%#%$%#)&%(%%%$%%)$)'%&", "semi_automatic|submachine|rifle|pistol|shotgun", yD),
+       bD = tD("]%__+#c&M.$4E2$44$44$44$49$4/$4/$4/$"),
+       TD = tD("$a&#$9$Z$K?$&;$$[($(c($6Y&$$)$$$$&G%$*$$$*$(V*$Z$V$$$#$$#$&+$$#$$%$$$$$$$$$$&$$$#$$($,E0$$T&$&V$$D$`-$(%$6*$$%$T$M$$$L%$6;$$$$$2$$W:$*D^%$$N%$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$2O'$2*$2*$2*$2*$2*$2*$2*$2*$2*$:*$0=$&^$$$N$$(Q$$$]$$.#$&6$$K%$:.$*I$$*&$*S+$V$,$H&&$.G)$" … [truncated]
+       iD = eD("$VW+#######%#$ZD$$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%($]$(.1($'(.1($'(.1($'(.1($2(.+($((.+($((.+($((.+($C&($@$", "1|2|3|4|5", (DD => "" === DD ? null : Number(DD))),
+       mD = eD("$F(#$%$$&#$)%$)%$0$$,$$%$$&$$6$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$@$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$'$$I$%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$.#$'&$'&$'&$'&$'&$'&$'&$'&$'&$'&$' … [truncated]
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L89-L90` → after: `L113-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L113-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/287.js#L113-L118) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/287.js#L89-L90)

```diff
-     function cO(OO, yO) {
-       return "object" === typeof OO && null !== OO && Object.keys(OO).length > yO
+     function ND(DD) {
+       const JD = GD(DD);
+       return null !== JD ? JD : fD(LD, DD, (() => {
+         var JD;
+         return null !== (JD = (0, zD.w)(MD(DD))) && void 0 !== JD ? JD : void 0
+       }))
```

#### 10. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L94-L95` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/287.js#L122) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/287.js#L94-L95)

```diff
-       var yO;
-       return `${OO.normalized?"normalized ":""}${null!==(yO=kO.f[OO.componentType])&&void 0!==yO?yO:OO.componentType} ${OO.type}`
+       return nD(DD)
```

#### 11. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L99-L103` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/287.js#L126) · [Before (L99-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/287.js#L99-L103)

```diff
-       const yO = yO => {
-         var EO;
-         return null !== (EO = OO[yO]) && void 0 !== EO ? EO : -1
-       };
-       return 255 === yO(0) && 216 === yO(1) ? "JPEG" : 82 === yO(0) && 73 === yO(1) && 87 === yO(8) && 69 === yO(9) ? "WebP" : 171 === yO(0) && 75 === yO(1) && 84 === yO(2) && 88 === yO(3) ? "KTX2" : "non-PNG"
+       return qD(DD)
```

#### 12. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L107` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/287.js#L130) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/287.js#L107)

```diff
-       return OO.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((yO, EO) => OO[EO] === yO)) && 73 === OO[12] && 72 === OO[13] && 68 === OO[14] && 82 === OO[15]
+       return ID(DD)
```

#### 13. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L111` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/287.js#L134) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/287.js#L111)

```diff
-       return /^[aeiou]/i.test(OO) ? `an ${OO}` : `a ${OO}`
+       return cD(DD)
```

#### 14. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L115-L116` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/287.js#L138) · [Before (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/287.js#L115-L116)

```diff
-       const yO = OO.byteStride;
-       return void 0 === yO || Number.isInteger(yO) && yO >= 4 && yO <= 252 && yO % 4 === 0
+       return CD(DD)
```

#### 15. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L119-L124` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/287.js#L141-L142) · [Before (L119-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/287.js#L119-L124)

```diff
-     function JO(OO, yO, EO) {
-       var kO, LO;
-       const zO = null === (kO = OO.bufferViews) || void 0 === kO ? void 0 : kO[EO];
-       if (!zO || !yO || 0 !== zO.buffer) return null;
-       const nO = null !== (LO = zO.byteOffset) && void 0 !== LO ? LO : 0;
-       return !RO(nO) || !RO(zO.byteLength) || nO + zO.byteLength > yO.byteLength ? null : yO.subarray(nO, nO + zO.byteLength)
+     function vD(DD) {
+       return ZD(DD)
```

#### 16. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L127-L139` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/287.js#L145-L146) · [Before (L127-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/287.js#L127-L139)

```diff
-     function pO(OO, yO) {
-       var EO, LO, zO;
-       const nO = kO.r[yO.type],
-         dO = kO.b[yO.componentType];
-       if (!nO || !dO || !Number.isInteger(yO.count) || yO.count < 0) return !1;
-       if (void 0 === yO.bufferView) return !0;
-       const BO = null === (EO = OO.bufferViews) || void 0 === EO ? void 0 : EO[yO.bufferView],
-         HO = null !== (LO = yO.byteOffset) && void 0 !== LO ? LO : 0;
-       if (!BO || !RO(HO) || HO % dO !== 0) return !1;
-       const QO = nO * dO,
-         hO = null !== (zO = BO.byteStride) && void 0 !== zO ? zO : QO;
-       if (hO < QO) return !1;
-       return (0 === yO.count ? 0 : HO + hO * (yO.count - 1) + QO) <= BO.byteLength
+     function PD(DD) {
+       return VD(DD)
```

#### 17. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L143` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/287.js#L150) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/287.js#L143)

```diff
-       return OO > LO.fileBytes ? `is ${(OO/nO).toFixed(1)} MiB (the limit is ${LO.fileBytes/nO} MiB)` : null
+       return 0 !== TD(DD)
```

#### 18. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L146-L379` → after: `L153-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L153-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/287.js#L153-L180) · [Before (L146-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/287.js#L146-L379)

```diff
-     function jO(OO, yO) {
-       try {
-         return function(OO, yO) {
-           var EO, nO, hO, bO, RO, mO, jO, sO, oO, iO, lO, TO, uO, qO, xO, NO, IO;
-           const YO = Array.isArray(OO.extensionsUsed) && OO.extensionsUsed.includes("KHR_draco_mesh_compression");
-           if (function(OO, yO) {
-               var EO, kO;
-               const {
-                 items: LO,
-                 perFile: nO,
-                 surfaces: dO,
-                 few: BO,
-                 bounds: HO,
-                 attributeMembers: QO
-               } = zO;
-               if (KO(OO.extensionsRequired, BO) || KO(OO.animations, 1 / 0) || KO(OO.skins, 1 / 0)) return !0;
- ... (218 more removed lines; see GitHub link above)
+     function OD(DD) {
+       return iD(DD)
+     }
+ 
+     function QD(DD) {
+       return 0 !== bD(DD)
+     }
+ 
+     function XD(DD) {
+       const JD = mD(DD);
+       if (void 0 === JD || JD.startsWith(zD.i)) return null === JD || void 0 === JD ? void 0 : JD.slice(zD.i.length);
+       const FD = (0, pD.g)(DD);
+       return void 0 === FD ? void 0 : `${FD}${zD.l}${JD}`
+     }
+ 
+     function wD(DD) {
+ ... (12 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L384-L394` → after: `L207-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L207-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/287.js#L207-L229) · [Before (L384-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/287.js#L384-L394)

```diff
-       const yO = mO(OO.byteLength);
-       if (yO) return yO;
-       try {
-         const {
-           json: yO,
-           bin: EO
-         } = (0, kO.C)(OO);
-         return jO(yO, EO)
-       } catch (EO) {
-         if (EO instanceof kO.o) return EO.reason;
-         throw EO
+       return !JJ(DD, zD.c.HiddenByDefault) && void 0
+     }
+ 
+     function xJ(DD, JD, FD, kD) {
+       var sD;
+       const UD = null !== (sD = YD(DD)) && void 0 !== sD ? sD : 0;
+       return 0 !== (UD & zD.c.DisabledInPublicLobbies) && JD || 0 !== (UD & zD.c.DisabledInProduction) && !0 || !FD || !kD && 0 !== (UD & zD.c.DevOnly)
+     }
+     let dJ = null;
+ 
+     function uJ() {
+       if (null === dJ) {
+         const DD = xD.split(zD.l),
+           JD = new Map,
+           FD = new zD.n(UD);
+         let kD = 0,
+ ... (7 more added lines; see GitHub link above)
```
