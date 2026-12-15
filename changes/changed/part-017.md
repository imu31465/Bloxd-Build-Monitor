# Changed — Bundle Modifications Report (Part 017 / 077)

- **Updated at**: `2026-12-16T01:21 JST`
- **Part**: `17 / 77` (**270** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 016](part-016.md) · [Part 018 →](part-018.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/347.js` (bgtm8b.a4ed267c → f5x29.8b65fa83 · continued)

- **File**: `bundles/bloxd.io/chunks/js/347.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373)

#### 7. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L246-L275` → after: `L62-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L62-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/347.js#L62-L67) · [Before (L246-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/347.js#L246-L275)

```diff
-     function pO(OO) {
-       let {
-         leaderboard: yO
-       } = OO;
-       const EO = (0, BO.d)(),
-         HO = (0, dO.g)((0, zO.e)()),
-         QO = (0, nO.m)(),
-         [hO, VO] = (0, kO.useState)((() => JO(QO))),
-         [tO, gO] = (0, kO.useState)(null);
-       return (0, kO.useEffect)((() => {
-         null === QO && (0, LO.reportAnalyticsClick)({
-           id: "lobby_manage.open",
-           value: "menu_tab"
-         })
-       }), []), (0, kO.useEffect)((() => {
-         null !== QO && (VO((OO => (null === OO || void 0 === OO ? void 0 : OO.seq) === QO.seq ? OO : JO(QO))), void 0 !== QO.focusName && "players" === QO.page ? gO({
- ... (14 more removed lines; see GitHub link above)
+     function jD(DD, JD) {
+       return pD("items", DD, JD)
+     }
+ 
+     function tD() {
+       return null === kD ? 0 : Math.round(kD.size / 1024)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/348.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/348.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25)

#### 1. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/348.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/348.js#L4)

```diff
-   54031: (OO, yO, EO) => {
+   44235: (DD, JD, FD) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/349.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/349.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1)

#### 1. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/349.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/349.js#L4)

```diff
-   54420: (OO, yO, EO) => {
+   44551: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L8-L172` → after: `L11-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L11-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/349.js#L11-L28) · [Before (L8-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/349.js#L8-L172)

```diff
-     var kO = EO(54429),
-       LO = EO(54478),
-       zO = EO(54480),
-       nO = EO(58),
-       dO = EO(74),
-       BO = EO(54500),
-       HO = EO(54508),
-       QO = EO(7233),
-       hO = EO(54513),
-       VO = EO(2391),
-       tO = EO(54516),
-       gO = EO(54534),
-       wO = EO.n(gO),
-       bO = EO(54488),
-       DO = EO(54493),
-       UO = EO(1772),
- ... (149 more removed lines; see GitHub link above)
+     FD(41656);
+     var kD = FD(66),
+       sD = FD(414),
+       UD = FD(1324),
+       xD = FD(1447),
+       dD = FD(1902),
+       uD = FD(44559),
+       pD = FD(44600),
+       zD = FD(44607),
+       jD = FD(44632),
+       tD = FD(44692),
+       eD = FD(44640),
+       yD = FD(44701),
+       hD = FD(41681),
+       rD = FD(44719),
+       GD = FD(38275),
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L175` → after: `L31-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L31-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/349.js#L31-L53) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/349.js#L175)

```diff
-       return OO.field(eO)
+       var JD, FD;
+       let {
+         labelled: kD
+       } = DD;
+       const {
+         t: sD,
+         selectedLanguage: UD
+       } = (0, xD.I)(), {
+         claimable: dD
+       } = (0, pD.c)(), uD = (0, pD.f)(), zD = (0, hD.i)(uD ? null : yD.i), jD = (0, yD.l)("loaded" === zD.status ? zD.response : null, null), tD = uD ? dD.length : null !== (JD = null === (FD = jD.snapshot) || void 0 === FD ? void 0 : FD.claimable.length) && void 0 !== JD ? JD :  … [truncated]
+       return (0, BD.jsxs)(BD.Fragment, {
+         children: [(0, BD.jsx)("span", {
+           className: kD ? "PauseMenuIconName" : "VisuallyHidden",
+           children: sD("achievements:tab")
+         }), tD > 0 && (0, BD.jsx)("span", {
+           className: "AchievementsTabCount",
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L177` → after: `L55-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L55-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/349.js#L55-L64) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/349.js#L177)

```diff
-     const Oy = 3e4;
+     const fD = {
+       claim: async DD => {
+         if (!uD.achievementClientState.claim(DD)) throw new Error("The claim request wasn't sent");
+         (0, hD.h)()
+       },
+       claimAll: async () => {
+         if (!uD.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
+         (0, hD.h)()
+       }
+     };
```

#### 5. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L179-L180` → after: `L66-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L66-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/349.js#L66-L68) · [Before (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/349.js#L179-L180)

```diff
-     function yy(OO, yO) {
-       const EO = (0, nO.useRef)(null);
+     function nD() {
+       const DD = (0, pD.c)(),
+         JD = !0 === DD.hidden;
```

#### 6. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L182-L183` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/349.js#L70) · [Before (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/349.js#L182-L183)

```diff
-         var OO;
-         (null === (OO = EO.current) || void 0 === OO ? void 0 : OO.path) !== yO && (EO.current = null)
+         JD && UD.d.openPage(sD.n.SETTINGS)
```

#### 7. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L185-L251` → after: `L72-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L72-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/349.js#L72-L91) · [Before (L185-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/349.js#L185-L251)

```diff
-       const kO = OO => {
-         var kO;
-         const LO = EO.current;
-         if (null === OO || void 0 === OO || !OO.dom.isConnected || !LO || LO.path !== yO) return;
-         EO.current = null;
-         const {
-           hh: nO
-         } = LO;
-         if (nO && null !== nO.text && performance.now() - nO.at < Oy) {
-           const yO = function(OO, yO) {
-             if (OO === yO) return null;
-             const EO = Math.min(OO.length, yO.length);
-             let kO = 0;
-             for (; kO < EO && OO[kO] === yO[kO];) kO++;
-             let LO = 0;
-             for (; LO < EO - kO && OO[OO.length - 1 - LO] === yO[yO.length - 1 - LO];) LO++;
- ... (51 more removed lines; see GitHub link above)
+       const FD = (0, pD.f)(),
+         xD = (0, eD.h)(),
+         [uD] = (0, kD.useState)(rD.e);
+       (0, kD.useEffect)((() => {
+         (0, dD.reportAnalyticsClick)({
+           id: "achievements.open_menu"
+         }), (0, rD.d)()
+       }), []);
+       const zD = (0, hD.i)(FD ? null : yD.i),
+         jD = (0, yD.l)("loaded" === zD.status ? zD.response : null, yD.e);
+       return FD || null !== jD.snapshot ? (0, BD.jsx)(CD, {
+         snapshot: FD ? DD : jD.snapshot,
+         canChange: FD,
+         saveShowcase: FD ? cD : jD.saveShowcase,
+         claims: FD ? fD : jD.claims,
+         friends: xD,
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L256` → after: `L94-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L94-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/349.js#L94-L97) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/349.js#L256)

```diff
-     function Ly(OO, yO) {
+     function qD(DD) {
+       let {
+         failed: JD
+       } = DD;
```

#### 9. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L259-L473` → after: `L100-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L100-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/349.js#L100-L109) · [Before (L259-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/349.js#L259-L473)

```diff
-       } = (0, ky.B)();
-       (0, fO.g)("CodeEditorInsertText", (kO => {
-         let {
-           text: LO,
-           focus: zO
-         } = kO;
-         const nO = OO.current,
-           dO = null !== nO && void 0 !== nO && nO.dom.isConnected ? function(OO, yO) {
-             if (!MO(OO)) return null;
-             const {
-               from: EO,
-               to: kO
-             } = OO.selection.main, LO = EO + yO.length;
-             return {
-               changes: {
-                 from: EO,
- ... (199 more removed lines; see GitHub link above)
+       } = (0, xD.I)();
+       return (0, BD.jsx)(GD.e, {
+         className: "AchievementsMenu",
+         children: (0, BD.jsx)("div", {
+           className: "AchievementsMenuInner",
+           children: (0, BD.jsx)("div", {
+             className: "AchievementsMenuHeader",
+             children: JD && (0, BD.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: FD("achievements:loadFailed")
```

#### 10. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L648-L670` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/349.js#L112-L113) · [Before (L648-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/349.js#L648-L670)

```diff
-         }
-         return kO
-       }
-       const kO = [];
-       if (kO.push(...EO(OO.prefixDisplayParts, sy.text)), OO.parameters.length > 0) {
-         kO.push("\n");
-         for (let LO = 0; LO < OO.parameters.length; LO++) {
-           const zO = OO.parameters[LO];
-           kO.push("\t"), kO.push(...EO(zO.displayParts, sy.parameter, null !== yO && LO !== yO)), kO.push("\n")
-         }
-       }
-       return kO.push(...EO(OO.suffixDisplayParts, sy.suffix)), OO.documentation && (kO.push("\n\n"), kO.push(...EO(OO.documentation, sy.docs))), kO
-     }
-     var iy = function(OO) {
-       return OO[OO.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", OO[OO.DuplicateIdentifier = 2300] = "DuplicateIdentifier", OO
-     }(iy || {});
- ... (7 more removed lines; see GitHub link above)
+         })
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L674` → after: `L117-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L117-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/349.js#L117-L125) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/349.js#L674)

```diff
-       return !!OO && ((0, cO.o)(OO) || (0, cO.k)(OO))
+       let {
+         children: JD
+       } = DD;
+       const {
+         hidden: FD
+       } = (0, pD.c)();
+       return !0 === FD ? null : (0, BD.jsx)(BD.Fragment, {
+         children: JD
+       })
```

#### 12. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L676-L686` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/349.js#L127-L128) · [Before (L676-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/349.js#L676-L686)

```diff
- 
-     function Iy(OO, yO, EO) {
-       return () => {
-         let kO = [...yO.languageService.getSemanticDiagnostics(EO), ...yO.languageService.getSyntacticDiagnostics(EO)];
-         return kO = kO.filter((OO => !(0, GO.C)(OO.start) && !(0, GO.C)(OO.length) && !ly.has(OO.code))), OO || (kO = kO.filter((OO => !Ty.has(OO.code)))), kO.map((OO => ({
-           from: OO.start,
-           to: OO.start + OO.length,
-           message: "string" === typeof OO.messageText ? OO.messageText : OO.messageText.messageText,
-           severity: uy.has(OO.code) ? "warning" : "error"
-         })))
-       }
+     async function cD(DD) {
+       if (!uD.achievementClientState.setShowcase(DD)) throw new Error("The showcase request wasn't sent")
```

#### 13. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L690-L707` → after: `L132-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L132-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/349.js#L132-L187) · [Before (L690-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/349.js#L690-L707)

```diff
-       return yO => {
-         const EO = document.createElement("div");
-         EO.className = "CodeEditorTooltip";
-         let kO = !1;
-         return queueMicrotask((() => {
-           kO || (dO.render((0, py.jsx)(VO.b, {
-             text: OO
-           }), EO), yO.requestMeasure())
-         })), {
-           dom: EO,
-           destroy() {
-             kO = !0, queueMicrotask((() => {
-               dO.unmountComponentAtNode(EO)
-             }))
-           }
-         }
- ... (2 more removed lines; see GitHub link above)
+       let {
+         snapshot: JD,
+         canChange: FD,
+         saveShowcase: kD = (FD ? cD : null),
+         claims: sD = (FD ? fD : null),
+         friends: UD,
+         openOnKey: dD = null,
+         tabsInMenuBar: uD = !0
+       } = DD;
+       const {
+         t: eD
+       } = (0, xD.I)(), yD = {
+         claims: sD,
+         saveShowcase: kD,
+         rarities: (0, pD.b)(),
+         friends: UD
+ ... (40 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L709-L728` → after: `L189-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L189-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/349.js#L189-L192) · [Before (L709-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/349.js#L709-L728)

```diff
-     function Xy(OO, yO, EO) {
-       return kO => {
-         var LO;
-         if (!yO) return [];
-         const zO = null === (LO = kO.selection.zV[0]) || void 0 === LO ? void 0 : LO.head;
-         if (void 0 === zO) return [];
-         const nO = OO.languageService.getSignatureHelpItems(EO, zO, {});
-         if (!nO || !nO.items.length) return [];
-         const dO = nO.applicableSpan.start - nO.items[0].prefixDisplayParts.map((OO => OO.text)).join("").length,
-           BO = nO.applicableSpan.start,
-           HO = kO.doc.lineAt(zO),
-           QO = HO.from,
-           hO = Math.min(HO.to, zO);
-         let VO, tO;
-         return dO < QO ? (VO = QO, tO = hO) : (VO = dO, tO = BO), [{
-           pos: VO,
- ... (4 more removed lines; see GitHub link above)
+     function UD(DD) {
+       sD = {
+         key: DD,
+         atMs: performance.now()
```

#### 15. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L732-L794` → after: `L196-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/349.js#L196-L197) · [Before (L732-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/349.js#L732-L794)

```diff
-     function ay(OO, yO) {
-       return (EO, kO, LO) => {
-         const zO = OO.languageService.getQuickInfoAtPosition(yO, kO);
-         if (!zO) return [];
-         const nO = zO.textSpan.start,
-           dO = zO.textSpan.start + zO.textSpan.length;
-         if (kO < nO || kO >= dO) return [];
-         if (zO.kind === wO().ScriptElementKind.memberFunctionElement || zO.kind === wO().ScriptElementKind.variableElement && "declare" === zO.kindModifiers) {
-           const OO = zO.displayParts.findIndex((OO => "space" === OO.kind)); - 1 !== OO && (zO.displayParts = zO.displayParts.slice(OO));
-           const yO = {
-               prefixDisplayParts: [],
-               parameters: [],
-               suffixDisplayParts: [],
-               documentation: []
-             },
-             EO = zO.displayParts.findIndex((OO => "punctuation" === OO.kind && "(" === OO.text)); - 1 !== EO && (yO.prefixDisplayParts = zO.displayParts.slice(0, EO + 1), zO.displayParts = zO.displayParts.slice(EO + 1));
- ... (47 more removed lines; see GitHub link above)
+     function xD() {
+       return sD && performance.now() - sD.atMs < kD ? sD.key : null
```

#### 16. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L823-L1234` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/349.js#L200-L201) · [Before (L823-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/349.js#L823-L1234)

```diff
-     function Wy(OO) {
-       let {
-         isLobbyCode: yO,
-         code: EO,
-         onChange: dO,
-         canEditCode: VO,
-         setTemporaryMessage: gO,
-         onEscape: GO,
-         showTooltips: aO,
-         lightMode: CO,
-         collabState: rO,
-         onRemoteDocChange: WO,
-         files: AO,
-         activePath: eO,
-         pluginName: MO,
-         pluginFile: Oy,
- ... (396 more removed lines; see GitHub link above)
+     function dD() {
+       sD = null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/350.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/350.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea)

#### 1. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L4)

```diff
-   54429: (OO, yO, EO) => {
+   44607: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6-L12` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L6) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L6-L12)

```diff
-       c: () => oy,
-       e: () => Gy,
-       f: () => Uy,
-       g: () => BO,
-       j: () => iy,
-       m: () => HO,
-       q: () => Vy
+       c: () => AD
```

#### 3. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L14-L48` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L8-L33) · [Before (L14-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L14-L48)

```diff
-     var kO = EO(54431),
-       LO = EO(54439),
-       zO = EO(54454);
-     class nO {
-       constructor(OO, yO, EO, kO) {
-         this.state = OO, this.pos = yO, this.explicit = EO, this.view = kO, this.abortListeners = [], this.abortOnDocChange = !1
-       }
-       tokenBefore(OO) {
-         let yO = (0, zO.ab)(this.state).resolveInner(this.pos, -1);
-         for (; yO && OO.indexOf(yO.name) < 0;) yO = yO.parent;
-         return yO ? {
-           from: yO.from,
-           to: this.pos,
-           text: this.state.sliceDoc(yO.from, this.pos),
-           type: yO.type
-         } : null
- ... (19 more removed lines; see GitHub link above)
+     var kD = FD(66),
+       sD = FD(84),
+       UD = FD(1319),
+       xD = FD.n(UD),
+       dD = FD(4323),
+       uD = FD(41676),
+       pD = FD(1447),
+       zD = FD(2458),
+       jD = FD(38277),
+       tD = FD(6797),
+       eD = FD(44609),
+       yD = FD(44616),
+       hD = FD(1862),
+       rD = FD(1761),
+       GD = FD(1788),
+       BD = FD(44632),
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L51-L53` → after: `L36-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L36-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L36-L149) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L51-L53)

```diff
-       let yO = Object.keys(OO).join(""),
-         EO = /\w/.test(yO);
-       return EO && (yO = yO.replace(/\w/g, "")), `[${EO?"\\w":""}${yO.replace(/[^\w\s]/g,"\\$&")}]`
+       let {
+         badge: JD,
+         snapshot: FD,
+         context: sD,
+         shownKey: UD,
+         onShowTier: dD,
+         onClose: uD,
+         nowMs: zD
+       } = DD;
+       const {
+         t: jD,
+         selectedLanguage: eD
+       } = (0, pD.I)(), rD = (0, yD.A)(JD, UD), qD = (0, yD.t)(JD, rD), ID = null === rD.unlockedAt, bD = (0, CD.k)(jD, rD), ED = ID ? rD : JD.next, YD = null === ED || null === ED.countsIn || ED.hidden ? null : (0, CD.g)(jD, ED.countsIn, ED.scope, ED.countsInMaxPerMinute), MD = s … [truncated]
+         after: oD
+       } = (0, tD.f)(RD, "y", rD.key), gD = (0, kD.useRef)(!0);
+       return (0, kD.useEffect)((() => {
+ ... (98 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L57-L95` → after: `L153-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L153-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L153-L171) · [Before (L57-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L57-L95)

```diff
-       let yO = OO.map((OO => "string" == typeof OO ? {
-           label: OO
-         } : OO)),
-         [EO, kO] = yO.every((OO => /^\w+$/.test(OO.label))) ? [/\w*$/, /\w+$/] : function(OO) {
-           let yO = Object.create(null),
-             EO = Object.create(null);
-           for (let {
-               label: LO
-             }
-             of OO) {
-             yO[LO[0]] = !0;
-             for (let OO = 1; OO < LO.length; OO++) EO[LO[OO]] = !0
-           }
-           let kO = dO(yO) + dO(EO) + "*$";
-           return [new RegExp("^" + kO), new RegExp(kO)]
-         }(yO);
- ... (23 more removed lines; see GitHub link above)
+       let {
+         view: JD
+       } = DD;
+       const {
+         t: FD,
+         selectedLanguage: kD
+       } = (0, pD.I)();
+       return null !== JD.unlockedAt ? (0, VD.jsx)("span", {
+         className: "AchievementCabinetDetailDate",
+         children: JD.undated ? FD("achievements:earned") : FD("achievements:unlockedOn", {
+           date: (0, CD.c)(kD.code, JD.unlockedAt)
+         })
+       }) : JD.hidden ? (0, VD.jsx)("span", {
+         className: "AchievementCabinetDetailSecret",
+         children: FD("achievements:secretProgress")
+       }) : JD.progress && (0, VD.jsx)(ID.c, {
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L105-L107` → after: `L176-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L176-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L176-L223) · [Before (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L105-L107)

```diff
-         source: kO
-       } = OO, LO = yO && "^" != kO[0], zO = "$" != kO[kO.length - 1];
-       return LO || zO ? new RegExp(`${LO?"^":""}(?:${kO})${zO?"$":""}`, null !== (EO = OO.flags) && void 0 !== EO ? EO : OO.ignoreCase ? "i" : "") : OO
+         view: JD,
+         next: FD,
+         onPick: kD
+       } = DD;
+       const {
+         t: sD,
+         selectedLanguage: UD
+       } = (0, pD.I)(), dD = null === JD.unlockedAt, uD = dD ? (0, CD.S)(sD, UD.code, JD.xp) : JD.undated ? sD("achievements:earned") : (0, CD.c)(UD.code, JD.unlockedAt);
+       return (0, VD.jsxs)("button", {
+         type: "button",
+         className: xD()("AchievementCabinetTier", (0, LD.h)(JD.difficulty), {
+           Locked: dD,
+           Next: FD
+         }),
+         onClick: kD,
+         children: [(0, VD.jsx)(fD.d, {
+ ... (32 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L111` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L226) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L111)

```diff
-     function gO(OO, yO, EO, LO) {
+     function mD(DD) {
```

#### 8. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L113-L132` → after: `L228-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L228-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L228-L246) · [Before (L113-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L113-L132)

```diff
-         main: zO
-       } = OO.selection, nO = EO - zO.from, dO = LO - zO.from;
-       return {
-         ...OO.changeByRange((BO => {
-           if (BO != zO && EO != LO && OO.sliceDoc(BO.from + nO, BO.from + dO) != OO.sliceDoc(EO, LO)) return {
-             range: BO
-           };
-           let HO = OO.toText(yO);
-           return {
-             changes: {
-               from: BO.from + nO,
-               to: LO == zO.from ? BO.to : BO.from + dO,
-               insert: HO
-             },
-             range: kO.o.cursor(BO.from + nO + HO.length)
-           }
- ... (4 more removed lines; see GitHub link above)
+         text: JD
+       } = DD;
+       return (0, VD.jsx)(rD.f, {
+         delayShow: 0,
+         tapToggles: !0,
+         edgeGap: 8,
+         tooltipInner: (0, VD.jsx)("div", {
+           className: "CircleInfoTooltip",
+           children: JD
+         }),
+         children: (0, VD.jsx)("button", {
+           type: "button",
+           className: "AchievementCabinetDetailCountsIn",
+           "aria-label": JD,
+           children: (0, VD.jsx)(GD.e, {
+             name: "circle-question"
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L137-L226` → after: `L250-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L250-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L250-L282) · [Before (L137-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L137-L226)

```diff
-       if (!Array.isArray(OO)) return OO;
-       let yO = wO.get(OO);
-       return yO || wO.set(OO, yO = BO(OO)), yO
-     }
-     const DO = kO.K.define(),
-       UO = kO.K.define();
-     class RO {
-       constructor(OO) {
-         this.pattern = OO, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
-         for (let yO = 0; yO < OO.length;) {
-           let EO = (0, kO.Y)(OO, yO),
-             LO = (0, kO._)(EO);
-           this.chars.push(EO);
-           let zO = OO.slice(yO, yO + LO),
-             nO = zO.toUpperCase();
-           this.folded.push((0, kO.Y)(nO == zO ? zO.toLowerCase() : nO, 0)), yO += LO
- ... (74 more removed lines; see GitHub link above)
+       let {
+         badge: JD,
+         snapshot: FD,
+         save: sD
+       } = DD;
+       const {
+         t: UD
+       } = (0, pD.I)(), [xD, dD] = (0, kD.useState)(!1), zD = (0, qD.f)(), [jD, tD] = (0, kD.useState)(null), eD = DD => (0, yD.c)(JD, DD), BD = FD.showcase.some(eD), LD = !BD && FD.showcase.length >= uD.h;
+       return (0, VD.jsxs)(VD.Fragment, {
+         children: [(0, VD.jsx)(rD.f, {
+           tooltipInner: UD("achievements:showcaseFull"),
+           hideTooltip: !LD,
+           children: (0, VD.jsxs)(hD.X, {
+             className: "AchievementCabinetDetailAction",
+             active: BD,
+             disabled: LD || xD || zD,
+ ... (17 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L228-L255` → after: `L284-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L284-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L284-L340) · [Before (L228-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L228-L255)

```diff
-     const cO = kO.s.define({
-       combine: OO => (0, kO.ab)(OO, {
-         activateOnTyping: !0,
-         activateOnCompletion: () => !1,
-         activateOnTypingDelay: 100,
-         selectOnOpen: !0,
-         override: null,
-         closeOnBlur: !0,
-         maxRenderedOptions: 100,
-         defaultKeymap: !0,
-         tooltipClass: () => "",
-         optionClass: () => "",
-         aboveCursor: !1,
-         icons: !0,
-         addToOptions: [],
-         positionInfo: fO,
- ... (12 more removed lines; see GitHub link above)
+     var ED = FD(424);
+     const YD = (0, kD.memo)((function(DD) {
+       let {
+         badge: JD,
+         rarities: FD,
+         picked: kD,
+         onPick: sD,
+         dragProps: UD,
+         endsIn: dD = null,
+         caption: uD = null
+       } = DD;
+       const {
+         t: zD,
+         selectedLanguage: jD
+       } = (0, pD.I)(), {
+         face: tD
+ ... (41 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L257` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L342) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L257)

```diff
-     });
+     }), MD);
```

#### 12. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L260` → after: `L345-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L345-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L345-L352) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L260)

```diff
-       return OO ? yO ? OO + " " + yO : OO : yO
+       let {
+         endsIn: FD = null,
+         ...kD
+       } = DD, {
+         endsIn: sD = null,
+         ...UD
+       } = JD;
+       return (0, ED.Ed)(kD, UD) && (0, ED.Ed)(FD, sD)
```

#### 13. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L263-L281` → after: `L356-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L356-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L356-L423) · [Before (L263-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L263-L281)

```diff
-     function fO(OO, yO, EO, kO, zO, nO) {
-       let dO, BO, HO = OO.textDirection == LO.e.RTL,
-         QO = HO,
-         hO = !1,
-         VO = "top",
-         tO = yO.left - zO.left,
-         gO = zO.right - yO.right,
-         wO = kO.right - kO.left,
-         bO = kO.bottom - kO.top;
-       if (QO && tO < Math.min(wO, gO) ? QO = !1 : !QO && gO < Math.min(wO, tO) && (QO = !0), wO <= (QO ? tO : gO)) dO = Math.max(zO.top, Math.min(EO.top, zO.bottom - bO)) - yO.top, BO = Math.min(400, QO ? tO : gO);
-       else {
-         hO = !0, BO = Math.min(400, (HO ? yO.right : zO.right - yO.left) - 30);
-         let OO = zO.bottom - yO.bottom;
-         OO >= bO || OO > yO.top ? dO = EO.bottom - yO.top : (VO = "bottom", dO = yO.bottom - EO.top)
-       }
-       return {
- ... (3 more removed lines; see GitHub link above)
+     function aD(DD) {
+       let {
+         snapshot: JD,
+         set: FD,
+         badges: kD,
+         summary: sD,
+         retiresAtMs: UD,
+         nowMs: dD,
+         rarities: uD,
+         picked: zD,
+         onPick: jD,
+         dragProps: tD,
+         sectionRef: eD
+       } = DD;
+       const {
+         t: yD,
+ ... (52 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L285-L363` → after: `L426-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L426-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L426-L443) · [Before (L285-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L285-L363)

```diff
-     function ZO(OO, yO, EO) {
-       if (OO <= EO) return {
-         from: 0,
-         to: OO
-       };
-       if (yO < 0 && (yO = 0), yO <= OO >> 1) {
-         let OO = Math.floor(yO / EO);
-         return {
-           from: OO * EO,
-           to: (OO + 1) * EO
-         }
-       }
-       let kO = Math.floor((OO - yO) / EO);
-       return {
-         from: OO - (kO + 1) * EO,
-         to: OO - kO * EO
- ... (63 more removed lines; see GitHub link above)
+     function RD(DD) {
+       let {
+         groups: JD,
+         rarities: FD,
+         picked: kD,
+         onPick: sD,
+         dragProps: UD
+       } = DD;
+       const {
+         t: xD,
+         selectedLanguage: dD
+       } = (0, pD.I)();
+       return (0, VD.jsxs)("section", {
+         className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
+         children: [(0, VD.jsx)("div", {
+           className: "AchievementCabinetShelfLabel",
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L365-L469` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L445-L446) · [Before (L365-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L365-L469)

```diff
-         })), this.showOptions(LO, kO.id)
-       }
-       mount() {
-         this.updateSel()
-       }
-       showOptions(OO, yO) {
-         this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(OO, yO, this.range)), this.list.addEventListener("scroll", (() => {
-           this.info && this.view.requestMeasure(this.placeInfoReq)
-         }))
-       }
-       update(OO) {
-         var yO;
-         let EO = OO.state.field(this.stateField),
-           kO = OO.startState.field(this.stateField);
-         if (this.updateTooltipClass(OO.state), EO != kO) {
-           let {
- ... (89 more removed lines; see GitHub link above)
+         }), JD.map((DD => {
+           var JD;
```

#### 16. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L471-L474` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L448-L449) · [Before (L471-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L471-L474)

```diff
-             completion: nO,
-             match: dO
-           } = OO[zO], {
-             section: BO
+             set: uD,
+             badges: pD
```

#### 17. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L476-L504` → after: `L451-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L451-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L451-L474) · [Before (L476-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L476-L504)

```diff
-           if (BO) {
-             let OO = "string" == typeof BO ? BO : BO.name;
-             if (OO != LO && (zO > EO.from || 0 == EO.from))
-               if (LO = OO, "string" != typeof BO && BO.header) kO.appendChild(BO.header(BO));
-               else {
-                 kO.appendChild(document.createElement("completion-section")).textContent = OO
-               }
-           }
-           const HO = kO.appendChild(document.createElement("li"));
-           HO.id = yO + "-" + zO, HO.setAttribute("role", "option");
-           let QO = this.optionClass(nO);
-           QO && (HO.className = QO);
-           for (let OO of this.optionContent) {
-             let yO = OO(nO, this.view.state, this.view, dO);
-             yO && HO.appendChild(yO)
-           }
- ... (13 more removed lines; see GitHub link above)
+           return (0, VD.jsxs)("div", {
+             className: "AchievementCabinetLimitedTimeGroup",
+             children: [uD && (0, VD.jsx)("span", {
+               className: "AchievementCabinetLimitedTimeGame",
+               children: (0, CD.u)(xD, uD.scope)
+             }), (0, VD.jsx)(ZD.e, {
+               level: 3,
+               surface: "panel",
+               className: "AchievementCabinetShelfItems",
+               children: pD.map((DD => {
+                 const JD = (0, nD.m)(DD.face.definition);
+                 return (0, VD.jsx)(YD, {
+                   badge: DD,
+                   rarities: FD,
+                   picked: DD === kD,
+                   onPick: sD,
+ ... (8 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L508-L534` → after: `L480-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L480-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L480-L518) · [Before (L508-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L508-L534)

```diff
-       return 100 * (OO.boost || 0) + (OO.apply ? 10 : 0) + (OO.info ? 5 : 0) + (OO.type ? 1 : 0)
-     }
-     class mO {
-       constructor(OO, yO, EO, kO, LO, zO) {
-         this.options = OO, this.attrs = yO, this.tooltip = EO, this.timestamp = kO, this.selected = LO, this.disabled = zO
-       }
-       setSelected(OO, yO) {
-         return OO == this.selected || OO >= this.options.length ? this : new mO(this.options, iO(yO, OO), this.tooltip, this.timestamp, OO, this.disabled)
-       }
-       static build(OO, yO, EO, kO, LO, zO) {
-         if (kO && !zO && OO.some((OO => OO.isPending))) return kO.setDisabled();
-         let nO = function(OO, yO) {
-           let EO = [],
-             kO = null,
-             LO = null,
-             zO = OO => {
- ... (11 more removed lines; see GitHub link above)
+       let {
+         tabs: JD,
+         onPick: FD
+       } = DD;
+       const sD = (0, kD.useRef)(null),
+         UD = JD.map((DD => DD.value)).join(),
+         {
+           before: dD,
+           after: uD
+         } = (0, tD.f)(sD, "x", UD),
+         pD = (DD, JD) => {
+           const FD = sD.current,
+             kD = DD * FD.clientWidth * .75,
+             UD = (0, tD.c)(FD, "x", FD.scrollLeft + kD),
+             xD = DD < 0 ? FD.firstElementChild : FD.lastElementChild;
+           (DD < 0 ? !UD.before : !UD.after) && xD instanceof HTMLElement && document.activeElement === JD && JD.matches(":focus-visible") && xD.focus({
+ ... (23 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L536-L650` → after: `L520-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L520-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L520-L528) · [Before (L536-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L536-L650)

```diff
-             nO = yO.facet(cO);
-           for (let hO of OO)
-             if (hO.hasResult()) {
-               let OO = hO.result.getMatch;
-               if (!1 === hO.result.filter)
-                 for (let yO of hO.result.options) zO(new QO(yO, hO.source, OO ? OO(yO) : [], 1e9 - EO.length));
-               else {
-                 let EO, kO = yO.sliceDoc(hO.from, hO.to),
-                   dO = nO.filterStrict ? new KO(kO) : new RO(kO);
-                 for (let yO of hO.result.options)
-                   if (EO = dO.match(yO.label)) {
-                     let kO = yO.displayLabel ? OO ? OO(yO, EO.matched) : [] : EO.matched,
-                       nO = EO.score + (yO.boost || 0);
-                     if (zO(new QO(yO, hO.source, kO, nO)), "object" == typeof yO.section && "dynamic" === yO.section.rank) {
-                       let {
-                         name: OO
- ... (99 more removed lines; see GitHub link above)
+             children: [(0, VD.jsx)(oD.b, {
+               icon: DD.icon
+             }), DD.label]
+           }, DD.value)))
+         }), uD && (0, VD.jsx)(vD, {
+           direction: 1,
+           onClick: pD
+         })]
+       })
```

#### 20. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L654-L723` → after: `L531-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L531-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L531-L550) · [Before (L654-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L654-L723)

```diff
-     function TO(OO, yO) {
-       if (OO.isUserEvent("input.complete")) {
-         let EO = OO.annotation(tO);
-         if (EO && yO.activateOnCompletion(EO)) return 12
-       }
-       let EO = OO.isUserEvent("input.type");
-       return EO && yO.activateOnTyping ? 5 : EO ? 1 : OO.isUserEvent("delete.backward") ? 2 : OO.selection ? 8 : OO.docChanged ? 16 : 0
-     }
-     class uO {
-       constructor(OO, yO) {
-         let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this.source = OO, this.state = yO, this.explicit = EO
-       }
-       hasResult() {
-         return !1
-       }
- ... (54 more removed lines; see GitHub link above)
+     function vD(DD) {
+       let {
+         direction: JD,
+         onClick: FD
+       } = DD;
+       const {
+         t: kD
+       } = (0, pD.I)();
+       return (0, VD.jsx)("button", {
+         type: "button",
+         className: xD()("AchievementSetPickerArrow", JD < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
+         "aria-label": kD(JD < 0 ? "achievements:setsBack" : "achievements:setsMore"),
+         "data-pad-ignore": !0,
+         onClick: DD => {
+           FD(JD, DD.currentTarget)
+         },
+ ... (4 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L725-L732` → after: `L552-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L552-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L552-L557) · [Before (L725-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L725-L732)

```diff
-     const xO = kO.K.define({
-         map: (OO, yO) => OO.map((OO => OO.map(yO)))
-       }),
-       NO = kO.M.define({
-         create: () => jO.start(),
-         update: (OO, yO) => OO.update(yO),
-         provide: OO => [LO.lb.from(OO, (OO => OO.tooltip)), LO.i.contentAttributes.from(OO, (OO => OO.attrs))]
-       });
+     var PD = FD(44685),
+       lD = FD(44688);
+     const OD = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
+       QD = .6,
+       XD = 120,
+       wD = "creatorGames";
```

#### 22. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L735-L740` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L560) · [Before (L735-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L735-L740)

```diff
-       const EO = yO.completion.apply || yO.completion.label;
-       let kO = OO.state.field(NO).active.find((OO => OO.source == yO.source));
-       return kO instanceof qO && ("string" == typeof EO ? OO.dispatch({
-         ...gO(OO.state, EO, kO.from, kO.to),
-         annotations: tO.of(yO.completion)
-       }) : EO(OO, yO.completion, kO.from, kO.to), !0)
+       return JD.offsetHeight + (parseFloat(getComputedStyle(DD).rowGap) || 0)
```

#### 23. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L745-L819` → after: `L564-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L564-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L564-L642) · [Before (L745-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L745-L819)

```diff
-       let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
-       return EO => {
-         let kO = EO.state.field(NO, !1);
-         if (!kO || !kO.open || kO.open.disabled || Date.now() - kO.open.timestamp < EO.state.facet(cO).interactionDelay) return !1;
-         let zO, nO = 1;
-         "page" == yO && (zO = (0, LO.G)(EO, kO.open.tooltip)) && (nO = Math.max(2, Math.floor(zO.dom.offsetHeight / zO.dom.querySelector("li").offsetHeight) - 1));
-         let {
-           length: dO
-         } = kO.open.options, BO = kO.open.selected > -1 ? kO.open.selected + nO * (OO ? 1 : -1) : OO ? 0 : dO - 1;
-         return BO < 0 ? BO = "page" == yO ? 0 : dO - 1 : BO >= dO && (BO = "page" == yO ? dO - 1 : 0), EO.dispatch({
-           effects: GO.of(BO)
-         }), !0
-       }
-     }
-     const aO = OO => !!OO.state.field(NO, !1) && (OO.dispatch({
-       effects: DO.of(!0)
- ... (59 more removed lines; see GitHub link above)
+       let {
+         snapshot: JD,
+         context: FD,
+         openOnKey: UD = null,
+         tabsInMenuBar: hD
+       } = DD;
+       const {
+         t: rD
+       } = (0, pD.I)(), [GD, BD] = (0, kD.useState)(null), LD = (0, kD.useRef)(null), SD = (0, kD.useRef)(null), ID = (0, kD.useRef)(null), cD = (0, kD.useRef)(null), ZD = (0, kD.useRef)(null), TD = (0, kD.useRef)(null), iD = (0, nD.r)(JD.shown.sets), mD = (0, kD.useMemo)((() => ( … [truncated]
+         const [FD, sD] = (0, kD.useState)(null), UD = JD && !1 !== FD, {
+           cabinet: xD,
+           column: dD,
+           showcase: uD,
+           shelves: pD
+         } = DD;
+         (0, kD.useLayoutEffect)((() => {
+ ... (63 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L821-L846` → after: `L644-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L644-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L644-L646) · [Before (L821-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L821-L846)

```diff
-           this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
-           let yO = [],
-             EO = this.view.state.facet(cO),
-             kO = this.view.state.field(NO);
-           for (let LO = 0; LO < this.running.length; LO++) {
-             let zO = this.running[LO];
-             if (void 0 === zO.done) continue;
-             if (this.running.splice(LO--, 1), zO.done) {
-               let kO = hO(zO.updates.length ? zO.updates[0].startState : this.view.state),
-                 LO = Math.min(kO, zO.done.from + (zO.active.explicit ? 0 : 1)),
-                 nO = new qO(zO.active.source, zO.active.explicit, LO, zO.done, zO.done.from, null !== (OO = zO.done.to) && void 0 !== OO ? OO : kO);
-               for (let OO of zO.updates) nO = nO.update(OO, EO);
-               if (nO.hasResult()) {
-                 yO.push(nO);
-                 continue
-               }
- ... (10 more removed lines; see GitHub link above)
+           const JD = null === (DD = LD.current) || void 0 === DD ? void 0 : DD.querySelector(".AchievementCabinetBadge.Picked");
+           null === JD || void 0 === JD || JD.scrollIntoView({
+             block: window.matchMedia(OD).matches ? "start" : "nearest"
```

#### 25. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L849-L866` → after: `L652-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L652-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L652-L682) · [Before (L849-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L849-L866)

```diff
-       }, {
-         eventHandlers: {
-           blur(OO) {
-             let yO = this.view.state.field(NO, !1);
-             if (yO && yO.tooltip && this.view.state.facet(cO).closeOnBlur) {
-               let EO = yO.open && (0, LO.G)(this.view, yO.open.tooltip);
-               EO && EO.dom.contains(OO.relatedTarget) || setTimeout((() => this.view.dispatch({
-                 effects: UO.of(null)
-               })), 10)
-             }
-           },
-           compositionstart() {
-             this.composing = 1
-           },
-           compositionend() {
-             3 == this.composing && setTimeout((() => this.view.dispatch({
- ... (2 more removed lines; see GitHub link above)
+       }), []);
+       const zJ = null !== GD && void 0 !== GD ? GD : uJ.key,
+         jJ = null === zJ ? null : (0, yD.j)(FJ, zJ),
+         tJ = (0, kD.useCallback)(((DD, JD) => {
+           BD(DD), UJ(null), dJ(!0), null !== JD && window.matchMedia(OD).matches && requestAnimationFrame((() => {
+             var DD;
+             !0 === (null === (DD = (0, zD.g)()) || void 0 === DD ? void 0 : DD.badgePickScrollsOnlyUnderSheet) ? function(DD, JD) {
+               const FD = null === JD || void 0 === JD ? void 0 : JD.querySelector(".AchievementCabinetDetail");
+               if (!JD || !FD) return void console.warn("Achievement cabinet: no sheet to lift the picked badge clear of");
+               const kD = JD.getBoundingClientRect().bottom - FD.offsetHeight,
+                 sD = DD.getBoundingClientRect().bottom + 8 - kD;
+               var UD;
+               sD > 0 && (null === (UD = DD.closest(".AchievementCabinetShelves")) || void 0 === UD || UD.scrollBy({
+                 top: sD,
+                 behavior: "smooth"
+               }))
+ ... (15 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L16005-L16108` → after: `L685-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L685-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L685-L688) · [Before (L16005-L16108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L16005-L16108)

```diff
-       return yO
-     }
-     const vy = (OO, yO, EO) => Gy(OO, (kO => {
-         let LO, zO, dO = kO.from,
-           {
-             state: HO
-           } = OO,
-           QO = HO.doc.lineAt(dO);
-         if (EO && !yO && dO > QO.from && dO < QO.from + 200 && !/[^ \t]/.test(LO = QO.text.slice(0, dO - QO.from))) {
-           if ("\t" == LO[LO.length - 1]) return dO - 1;
-           let OO = (0, nO.bb)(LO, HO.tabSize) % (0, BO.J)(HO) || (0, BO.J)(HO);
-           for (let yO = 0; yO < OO && " " == LO[LO.length - 1 - yO]; yO++) dO--;
-           zO = dO
-         } else zO = (0, nO.db)(QO.text, dO - QO.from, yO, yO) + QO.from, zO == dO && QO.number != (yO ? HO.doc.lines : 1) ? zO += yO ? 1 : -1 : !yO && /[\ufe00-\ufe0f]/.test(QO.text.slice(zO - QO.from, dO - QO.from)) && (zO = (0, nO.db)(QO.text, zO - QO.from, !1, !1) + QO.from);
-         return zO
-       })),
- ... (88 more removed lines; see GitHub link above)
+       (0, PD.e)(JD).length > 0 && eJ.push({
+         value: wD,
+         icon: "hammer",
+         label: rD("achievements:creatorGames")
```

#### 27. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L16110-L16638` → after: `L690-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L690-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L690-L729) · [Before (L16110-L16638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L16110-L16638)

```diff
-       let LO = OO.changes(kO);
-       return yO(OO.update({
-         changes: LO,
-         selection: OO.selection.map(LO, EO ? 1 : -1),
-         scrollIntoView: !0,
-         userEvent: "input.copyline"
-       })), !0
-     }
-     const ly = Ty(!1);
- 
-     function Ty(OO) {
-       return yO => {
-         let {
-           state: EO,
-           dispatch: kO
-         } = yO;
- ... (513 more removed lines; see GitHub link above)
+       const yJ = (0, eD.b)({
+           pages: eJ.map((DD => DD.value)),
+           bodyRef: LD,
+           innerRef: SD,
+           tabsRef: TD,
+           mountedCount: eJ.length,
+           lastMounted: null
+         }),
+         hJ = DD => {
+           if (DD !== wD) {
+             var JD, FD;
+             const kD = JJ.find((JD => JD.set.scope === DD)).badges,
+               sD = null !== (JD = (0, yD.n)(kD)) && void 0 !== JD ? JD : null === (FD = kD[0]) || void 0 === FD ? void 0 : FD.key;
+             sD && (BD(sD), UJ(null))
+           }(0, sD.flushSync)((() => {
+             dJ(!1)
+ ... (24 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L16640-L17023` → after: `L731-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L731-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L731-L734) · [Before (L16640-L17023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L16640-L17023)

```diff
-               range: nO.o.cursor(zO)
-             }
-           }));
-           return !kO.changes.empty && (EO(yO.update(kO, {
-             scrollIntoView: !0,
-             userEvent: "move.character"
-           })), !0)
-         }
-       }, {
-         key: "Ctrl-v",
-         run: zy
-       }].map((OO => ({
-         mac: OO.key,
-         run: OO.run,
-         shift: OO.shift
-       }))))),
- ... (368 more removed lines; see GitHub link above)
+               children: (0, VD.jsx)(fD.d, {
+                 scope: kD.scope,
+                 id: kD.id,
+                 locked: !1
```

#### 29. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L17025-L17092` → after: `L736-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L736-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L736-L742) · [Before (L17025-L17092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L17025-L17092)

```diff
-             };
-             oO.current && !oO.current.isDone ? iO.current = EO : EO()
-           }
-         }
-       }), [yO, pO]), {
-         state: jO,
-         setState: sO,
-         view: pO,
-         setView: mO,
-         container: vO,
-         setContainer: JO
-       }
-     }
-     var KE = EO(1265),
-       cE = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly",  … [truncated]
-       FE = (0, zO.forwardRef)(((OO, yO) => {
- ... (52 more removed lines; see GitHub link above)
+             }, FD) : (0, VD.jsx)("span", {
+               ...UD
+             }, FD)
+           })), (0, VD.jsx)("span", {
+             className: "AchievementCabinetShowcaseLabel",
+             children: rD("achievements:showcaseLabel")
+           })]
```

#### 30. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L17094-L17136` → after: `L744-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L744-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L744-L827) · [Before (L17094-L17136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L17094-L17136)

```diff
-         (0, zO.useImperativeHandle)(yO, (() => ({
-           editor: mO.current,
-           state: jO,
-           view: sO
-         })), [mO, oO, jO, sO]);
-         var lO = (0, zO.useCallback)((OO => {
-           mO.current = OO, iO(OO)
-         }), [iO]);
-         if ("string" !== typeof nO) throw new Error("value must be typeof string but got " + typeof nO);
-         var TO = "string" === typeof gO ? "cm-theme-" + gO : "cm-theme";
-         return (0, KE.jsx)("div", (0, kO.b)({
-           ref: lO,
-           className: TO + (EO ? " " + EO : "")
-         }, pO))
-       }));
-     FE.displayName = "CodeMirror";
- ... (27 more removed lines; see GitHub link above)
+       return (0, VD.jsxs)("div", {
+         ref: ZD,
+         className: xD()("AchievementCabinetView", {
+           SheetOpen: xJ && null !== jJ
+         }),
+         children: [!hD && (0, VD.jsx)(gD, {
+           tabs: eJ,
+           onPick: hJ
+         }), (0, VD.jsxs)("div", {
+           className: "AchievementCabinetPanes",
+           children: [(0, VD.jsxs)("div", {
+             ...DJ.off(),
+             ref: ID,
+             className: "AchievementCabinetShelvesColumn",
+             children: [YD && rJ, (0, VD.jsx)("div", {
+               ...yJ.scrollerProps,
+ ... (68 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L17142` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L830) · [Before (L17142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L17142)

```diff
-   54446: (OO, yO, EO) => {
+   44609: (DD, JD, FD) => {
```

#### 32. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L17144` → after: `L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L832) · [Before (L17144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L17144)

```diff
-       e: () => nO
+       b: () => sD
```

#### 33. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L17146-L17154` → after: `L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L834) · [Before (L17146-L17154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L17146-L17154)

```diff
-     const kO = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
-       LO = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
-       zO = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
-     class nO {
-       constructor(OO, yO) {
-         this.rules = [];
-         let {
-           finish: EO
-         } = yO || {};
+     var kD = FD(66);
```

#### 34. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L17156-L17172` → after: `L836-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L836-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L836-L893) · [Before (L17156-L17172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L17156-L17172)

```diff
-         function kO(OO) {
-           return /^@/.test(OO) ? [OO] : OO.split(/,\s*/)
-         }
- 
-         function LO(OO, yO, zO, nO) {
-           let dO = [],
-             BO = /^@(\w+)\b/.exec(OO[0]),
-             HO = BO && "keyframes" == BO[1];
-           if (BO && null == yO) return zO.push(OO[0] + ";");
-           for (let EO in yO) {
-             let nO = yO[EO];
-             if (/&/.test(EO)) LO(EO.split(/,\s*/).map((yO => OO.map((OO => yO.replace(/&/, OO))))).reduce(((OO, yO) => OO.concat(yO))), nO, zO);
-             else if (nO && "object" == typeof nO) {
-               if (!BO) throw new RangeError("The value of a property (" + EO + ") should be a primitive value.");
-               LO(kO(EO), nO, dO, HO)
-             } else null != nO && dO.push(EO.replace(/_.*/, "").replace(/[A-Z]/g, (OO => "-" + OO.toLowerCase())) + ": " + nO + ";")
- ... (1 more removed lines; see GitHub link above)
+     function sD(DD) {
+       let {
+         pages: JD,
+         bodyRef: FD,
+         innerRef: sD,
+         tabsRef: UD,
+         mountedCount: xD,
+         lastMounted: dD,
+         placeFocused: uD
+       } = DD;
+       const pD = (0, kD.useRef)(new Map),
+         [zD, jD] = (0, kD.useState)(null),
+         tD = (0, kD.useRef)(zD),
+         eD = (0, kD.useRef)(0),
+         [yD, hD] = (0, kD.useState)(JD[0]),
+         rD = null !== zD && void 0 !== zD ? zD : JD.includes(yD) ? yD : JD[0],
+ ... (42 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L17174-L17213` → after: `L895-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L895-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/350.js#L895-L921) · [Before (L17174-L17213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/350.js#L17174-L17213)

```diff
-         for (let zO in OO) LO(kO(zO), OO[zO], this.rules)
-       }
-       getRules() {
-         return this.rules.join("\n")
-       }
-       static newName() {
-         let OO = zO[kO] || 1;
-         return zO[kO] = OO + 1, "\u037c" + OO.toString(36)
-       }
-       static mount(OO, yO, EO) {
-         let kO = OO[LO],
-           zO = EO && EO.nonce;
-         kO ? zO && kO.setNonce(zO) : kO = new BO(OO, zO), kO.mount(Array.isArray(yO) ? yO : [yO], OO)
-       }
-     }
-     let dO = new Map;
- ... (24 more removed lines; see GitHub link above)
+       }), []);
+       const qD = (0, kD.useRef)(new Map);
+       return {
+         lit: rD,
+         held: zD,
+         jumpTo: DD => {
+           BD(DD), LD(DD)
+         },
+         placeHeld: SD,
+         sectionRef: DD => {
+           let JD = qD.current.get(DD);
+           return void 0 === JD && (JD = JD => {
+             JD ? pD.current.set(DD, JD) : pD.current.delete(DD)
+           }, qD.current.set(DD, JD)), JD
+         },
+         scrollerProps: {
+ ... (11 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/351.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/351.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df)

#### 1. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L4-L28` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/351.js#L4-L6) · [Before (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/351.js#L4-L28)

```diff
-   54431: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => Uy,
-       g: () => sO,
-       ChangeSet: () => oO,
-       k: () => my,
-       o: () => IO,
-       q: () => iy,
-       s: () => aO,
-       u: () => jO,
-       x: () => Ly,
-       D: () => Iy,
-       z: () => Yy,
-       G: () => Ty,
-       K: () => cy,
-       M: () => SO,
- ... (9 more removed lines; see GitHub link above)
+   44755: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       LobbyManageView: () => mD
```

#### 2. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L30-L44` → after: `L8-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/351.js#L8-L28) · [Before (L30-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/351.js#L30-L44)

```diff
-     let kO = [],
-       LO = [];
- 
-     function zO(OO) {
-       if (OO < 768) return !1;
-       for (let yO = 0, EO = kO.length;;) {
-         let zO = yO + EO >> 1;
-         if (OO < kO[zO]) EO = zO;
-         else {
-           if (!(OO >= LO[zO])) return !0;
-           yO = zO + 1
-         }
-         if (yO == EO) return !1
-       }
-     }
+     var kD = FD(66),
+       sD = FD(1902),
+       UD = FD(42447),
+       xD = FD(4173),
+       dD = FD(4177),
+       uD = FD(42306),
+       pD = FD(1319),
+       zD = FD.n(pD),
+       jD = FD(1447),
+       tD = FD(38795),
+       eD = FD(1788),
+       yD = FD(1875),
+       hD = FD(44760),
+       rD = FD(44768),
+       GD = FD(44781),
+       BD = FD(44790),
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L47-L73` → after: `L31-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L31-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/351.js#L31-L67) · [Before (L47-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/351.js#L47-L73)

```diff
-       return OO >= 127462 && OO <= 127487
-     }(() => {
-       let OO = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7, … [truncated]
-       for (let yO = 0, EO = 0; yO < OO.length; yO++)(yO % 2 ? LO : kO).push(EO += OO[yO])
-     })();
-     const dO = 8205;
- 
-     function BO(OO, yO) {
-       return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? HO : QO)(OO, yO, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
-     }
- 
-     function HO(OO, yO, EO) {
-       if (yO == OO.length) return yO;
-       yO && VO(OO.charCodeAt(yO)) && tO(OO.charCodeAt(yO - 1)) && yO--;
-       let kO = hO(OO, yO);
-       for (yO += gO(kO); yO < OO.length;) {
- ... (11 more removed lines; see GitHub link above)
+       let {
+         sectionRef: JD,
+         held: FD,
+         heading: kD,
+         children: sD
+       } = DD;
+       return (0, qD.jsxs)("section", {
+         ref: JD,
+         className: "ScrollSection",
+         "data-pad-initial-area": FD || void 0,
+         children: [kD && (0, qD.jsx)("div", {
+           className: "ScrollSectionHeading",
+           "data-pad-focusable": FD || void 0,
+           "data-pad-unavailable": FD || void 0,
+           children: (0, qD.jsx)(nD.e, {
+             label: kD
+ ... (21 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L75-L97` → after: `L69-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L69-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/351.js#L69-L96) · [Before (L75-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/351.js#L75-L97)

```diff
-       }
-       return yO
-     }
- 
-     function QO(OO, yO, EO) {
-       for (; yO > 0;) {
-         let kO = HO(OO, yO - 2, EO);
-         if (kO < yO) return kO;
-         yO--
-       }
-       return 0
-     }
- 
-     function hO(OO, yO) {
-       let EO = OO.charCodeAt(yO);
-       if (!tO(EO) || yO + 1 == OO.length) return EO;
- ... (7 more removed lines; see GitHub link above)
+       },
+       ZD = 5,
+       VD = (0, kD.memo)((function(DD) {
+         let {
+           page: JD,
+           manage: FD,
+           leaderboard: sD,
+           focusRequest: UD,
+           onFocused: xD,
+           ruleRowsShown: dD
+         } = DD;
+         return "leaderboard" === JD ? (0, qD.jsx)(kD.Suspense, {
+           fallback: (0, qD.jsx)("div", {
+             className: "LobbyManageLoading",
+             children: (0, qD.jsx)(yD.c, {})
+           }),
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L100` → after: `L99-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L99-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/351.js#L99-L109) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/351.js#L100)

```diff
-       return OO >= 55296 && OO < 56320
+       let {
+         page: JD
+       } = DD;
+       const {
+         t: FD
+       } = (0, jD.I)(), kD = CD[JD];
+       return (0, qD.jsxs)(qD.Fragment, {
+         children: [(0, qD.jsx)(eD.e, {
+           name: kD.icon
+         }), " ", FD(kD.title)]
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L104-L379` → after: `L113-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L113-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/351.js#L113-L137) · [Before (L104-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/351.js#L104-L379)

```diff
-       return OO < 65536 ? 1 : 2
-     }
-     class wO {
-       lineAt(OO) {
-         if (OO < 0 || OO > this.length) throw new RangeError(`Invalid position ${OO} in document of length ${this.length}`);
-         return this.lineInner(OO, !1, 1, 0)
-       }
-       line(OO) {
-         if (OO < 1 || OO > this.lines) throw new RangeError(`Invalid line number ${OO} in ${this.lines}-line document`);
-         return this.lineInner(OO, !0, 1, 0)
-       }
-       replace(OO, yO, EO) {
-         [OO, yO] = GO(this, OO, yO);
-         let kO = [];
-         return this.decompose(0, OO, kO, 2), EO.length && EO.decompose(0, EO.length, kO, 3), this.decompose(yO, this.length, kO, 1), DO.from(kO, this.length - (yO - OO) + EO.length)
-       }
- ... (260 more removed lines; see GitHub link above)
+       var JD;
+       const {
+         t: FD
+       } = (0, jD.I)(), {
+         pages: UD,
+         landing: xD
+       } = DD, dD = (0, kD.useRef)(null), uD = (0, kD.useRef)(null), pD = (0, kD.useRef)(null), [eD] = (0, kD.useState)(null !== (JD = null === xD || void 0 === xD ? void 0 : xD.page) && void 0 !== JD ? JD : null), yD = null !== eD && UD.includes(eD) ? [eD, ...UD.filter((DD => DD  … [truncated]
+         const JD = (0, LD.b)((0, LD.d)(DD.manage.state.rules, (DD => DD.value)));
+         return Math.max(1, Math.ceil(JD.length / ZD))
+       })), GD = yD.flatMap((DD => "rules" === DD ? Array(rD).fill(DD) : [DD])), BD = (0, hD.e)(1, GD.length), nD = GD.slice(0, BD), TD = new Set(nD), iD = BD < GD.length, mD = iD ? nD.filter((DD => "rules" === DD)).length * ZD : 1 / 0, KD = (0, kD.useRef)(DD.focusRequest);
+       KD.current = DD.focusRequest;
+       const ED = (0, cD.b)({
+           pages: UD,
+           bodyRef: dD,
+           innerRef: uD,
+           tabsRef: pD,
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L381-L418` → after: `L139-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/351.js#L139-L142) · [Before (L381-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/351.js#L381-L418)

```diff
-         }
-       }
-       next() {
-         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return OO < 0 && (this.nextInner(-OO, -this.dir), OO = this.value.length), this.nextInner(OO, this.dir)
-       }
-     }
-     class cO {
-       constructor(OO, yO, EO) {
-         this.value = "", this.done = !1, this.cursor = new KO(OO, yO > EO ? -1 : 1), this.pos = yO > EO ? OO.length : 0, this.from = Math.min(yO, EO), this.to = Math.max(yO, EO)
-       }
-       nextInner(OO, yO) {
-         if (yO < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
-         OO += Math.max(0, yO < 0 ? this.pos - this.to : this.from - this.pos);
-         let EO = yO < 0 ? this.pos - this.from : this.to - this.pos;
-         OO > EO && (OO = EO), EO -= OO;
- ... (22 more removed lines; see GitHub link above)
+         }),
+         YD = DD => {
+           (0, sD.reportAnalyticsClick)({
+             id: "lobby_manage.page",
```

#### 8. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L420-L460` → after: `L144-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L144-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/351.js#L144-L194) · [Before (L420-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/351.js#L420-L460)

```diff
-           } = this.inner.next(OO);
-         return yO && this.afterBreak ? (this.value = "", this.afterBreak = !1) : yO ? (this.done = !0, this.value = "") : EO ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = kO, this.afterBreak = !1), this
-       }
-       get lineBreak() {
-         return !1
-       }
-     }
-     "undefined" != typeof Symbol && (wO.prototype[Symbol.iterator] = function() {
-       return this.iter()
-     }, KO.prototype[Symbol.iterator] = cO.prototype[Symbol.iterator] = FO.prototype[Symbol.iterator] = function() {
-       return this
-     });
-     class fO {
-       constructor(OO, yO, EO, kO) {
-         this.from = OO, this.to = yO, this.number = EO, this.text = kO
-       }
- ... (25 more removed lines; see GitHub link above)
+           }), ED.jumpTo(DD)
+         };
+       (0, kD.useLayoutEffect)((() => {
+         null !== xD && UD.includes(xD.page) && YD(xD.page)
+       }), [null === xD || void 0 === xD ? void 0 : xD.seq]);
+       const {
+         onFocused: MD
+       } = DD, {
+         placeHeld: ND
+       } = ED, aD = (0, kD.useCallback)((DD => {
+         ND(), MD(DD)
+       }), [MD]);
+       return (0, qD.jsx)(fD.e, {
+         children: (0, qD.jsxs)("div", {
+           ref: dD,
+           className: "LobbyManage",
+ ... (35 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L464-L1036` → after: `L198-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L198-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/351.js#L198-L200) · [Before (L464-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/351.js#L464-L1036)

```diff
-       return OO < 65536 ? 1 : 2
-     }
-     const mO = /\r\n?|\n/;
-     var jO = function(OO) {
-       return OO[OO.Simple = 0] = "Simple", OO[OO.TrackDel = 1] = "TrackDel", OO[OO.TrackBefore = 2] = "TrackBefore", OO[OO.TrackAfter = 3] = "TrackAfter", OO
-     }(jO || (jO = {}));
-     class sO {
-       constructor(OO) {
-         this.sections = OO
-       }
-       get length() {
-         let OO = 0;
-         for (let yO = 0; yO < this.sections.length; yO += 2) OO += this.sections[yO];
-         return OO
-       }
-       get newLength() {
- ... (557 more removed lines; see GitHub link above)
+       return void 0 === (null === DD || void 0 === DD ? void 0 : DD.page) ? null : {
+         page: DD.page,
+         seq: DD.seq
```

#### 10. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1040-L1057` → after: `L204-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L204-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/351.js#L204-L237) · [Before (L1040-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/351.js#L1040-L1057)

```diff
-     function rO(OO, yO, EO) {
-       if (OO.length != yO.length) return !1;
-       for (let kO = 0; kO < OO.length; kO++)
-         if (!EO(OO[kO], yO[kO])) return !1;
-       return !0
-     }
- 
-     function WO(OO, yO) {
-       let EO = !1;
-       for (let kO of yO) 1 & Hy(OO, kO) && (EO = !0);
-       return EO
-     }
- 
-     function AO(OO, yO, EO) {
-       let kO = EO.map((yO => OO[yO.id])),
-         LO = EO.map((OO => OO.type)),
- ... (2 more removed lines; see GitHub link above)
+     function mD(DD) {
+       let {
+         leaderboard: JD
+       } = DD;
+       const FD = (0, uD.e)(),
+         pD = (0, dD.f)((0, UD.c)()),
+         zD = (0, xD.l)(),
+         [jD, tD] = (0, kD.useState)((() => iD(zD))),
+         [eD, yD] = (0, kD.useState)(null);
+       return (0, kD.useEffect)((() => {
+         null === zD && (0, sD.reportAnalyticsClick)({
+           id: "lobby_manage.open",
+           value: "menu_tab"
+         })
+       }), []), (0, kD.useEffect)((() => {
+         null !== zD && (tD((DD => (null === DD || void 0 === DD ? void 0 : DD.seq) === zD.seq ? DD : iD(zD))), void 0 !== zD.focusName && "players" === zD.page ? yD({
+ ... (18 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1059-L1068` → after: `L239-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L239-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/351.js#L239-L299) · [Before (L1059-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/351.js#L1059-L1068)

```diff
-       function dO(OO) {
-         let EO = [];
-         for (let yO = 0; yO < kO.length; yO++) {
-           let zO = Qy(OO, kO[yO]);
-           if (2 == LO[yO])
-             for (let OO of zO) EO.push(OO);
-           else EO.push(zO)
-         }
-         return yO.combine(EO)
-       }
+     function sD(DD) {
+       let {
+         pages: JD,
+         bodyRef: FD,
+         innerRef: sD,
+         tabsRef: UD,
+         mountedCount: xD,
+         lastMounted: dD,
+         placeFocused: uD
+       } = DD;
+       const pD = (0, kD.useRef)(new Map),
+         [zD, jD] = (0, kD.useState)(null),
+         tD = (0, kD.useRef)(zD),
+         eD = (0, kD.useRef)(0),
+         [yD, hD] = (0, kD.useState)(JD[0]),
+         rD = null !== zD && void 0 !== zD ? zD : JD.includes(yD) ? yD : JD[0],
+ ... (45 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1070-L1072` → after: `L301-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L301-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/351.js#L301-L304) · [Before (L1070-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/351.js#L1070-L1072)

```diff
-         create(OO) {
-           for (let yO of kO) Hy(OO, yO);
-           return OO.values[nO] = dO(OO), 1
+         lit: rD,
+         held: zD,
+         jumpTo: DD => {
+           BD(DD), LD(DD)
```

#### 13. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1074-L1077` → after: `L306-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L306-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/351.js#L306-L311) · [Before (L1074-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/351.js#L1074-L1077)

```diff
-         update(OO, EO) {
-           if (!WO(OO, zO)) return 0;
-           let kO = dO(OO);
-           return yO.compare(kO, OO.values[nO]) ? 0 : (OO.values[nO] = kO, 1)
+         placeHeld: SD,
+         sectionRef: DD => {
+           let JD = qD.current.get(DD);
+           return void 0 === JD && (JD = JD => {
+             JD ? pD.current.set(DD, JD) : pD.current.delete(DD)
+           }, qD.current.set(DD, JD)), JD
```

#### 14. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1079-L1111` → after: `L313-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L313-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/351.js#L313-L315) · [Before (L1079-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/351.js#L1079-L1111)

```diff
-         reconfigure(OO, LO) {
-           let zO = WO(OO, kO),
-             BO = LO.config.facets[yO.id],
-             HO = LO.facet(yO);
-           if (BO && !zO && CO(EO, BO)) return OO.values[nO] = HO, 0;
-           let QO = dO(OO);
-           return yO.compare(QO, HO) ? (OO.values[nO] = HO, 0) : (OO.values[nO] = QO, 1)
-         }
-       }
-     }
-     const eO = aO.define({
-       static: !0
-     });
-     class SO {
-       constructor(OO, yO, EO, kO, LO) {
-         this.id = OO, this.createF = yO, this.updateF = EO, this.compareF = kO, this.spec = LO, this.provides = void 0
- ... (17 more removed lines; see GitHub link above)
+         scrollerProps: {
+           onScroll: () => {
+             null === tD.current ? fD() : Math.abs(FD.current.scrollTop - eD.current) > 1 && nD()
```

#### 15. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1113-L1495` → after: `L317-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L317-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/351.js#L317-L319) · [Before (L1113-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/351.js#L1113-L1495)

```diff
-           reconfigure: (OO, EO) => {
-             let kO, LO = OO.facet(eO),
-               zO = EO.facet(eO);
-             return (kO = LO.find((OO => OO.field == this))) && kO != zO.find((OO => OO.field == this)) ? (OO.values[yO] = kO.create(OO), 1) : null != EO.config.address[this.id] ? (OO.values[yO] = EO.field(this), 0) : (OO.values[yO] = this.create(OO), 1)
-           }
-         }
-       }
-       init(OO) {
-         return [this, eO.of({
-           field: this,
-           create: OO
-         })]
-       }
-       get extension() {
-         return this
-       }
- ... (367 more removed lines; see GitHub link above)
+           onClick: DD => {
+             var JD;
+             null !== (JD = UD.current) && void 0 !== JD && JD.contains(DD.target) || nD()
```

#### 16. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1497-L1544` → after: `L321-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L321-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/351.js#L321-L324) · [Before (L1497-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/351.js#L1497-L1544)

```diff
-           range: IO.cursor(yO.from + OO.length)
-         })))
-       }
-       changeByRange(OO) {
-         let yO = this.selection,
-           EO = OO(yO.zV[0]),
-           kO = this.changes(EO.changes),
-           LO = [EO.range],
-           zO = py(EO.effects);
-         for (let nO = 1; nO < yO.zV.length; nO++) {
-           let EO = OO(yO.zV[nO]),
-             dO = this.changes(EO.changes),
-             BO = dO.map(kO);
-           for (let OO = 0; OO < nO; OO++) LO[OO] = LO[OO].map(BO);
-           let HO = kO.mapDesc(dO, !0);
-           LO.push(EO.range.map(HO)), kO = kO.compose(BO), zO = cy.mapEffects(zO, BO).concat(cy.mapEffects(py(EO.effects), HO))
- ... (32 more removed lines; see GitHub link above)
+           onFocus: DD => {
+             var JD;
+             const FD = null === tD.current ? null : pD.current.get(tD.current);
+             !FD || FD.contains(DD.target) || null !== (JD = UD.current) && void 0 !== JD && JD.contains(DD.target) || nD()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/352.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/352.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130)

#### 1. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L4` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L4-L16) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L4)

```diff
-   54530: OO => {
+   44632: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => jD,
+       e: () => zD,
+       f: () => pD
+     });
+     var kD = FD(66),
+       sD = FD(1447),
+       UD = FD(1862),
+       xD = FD(44616),
+       dD = FD(41669),
+       uD = FD(1349);
+ 
```

#### 2. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L6-L7` → after: `L18-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L18-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L18-L93) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L6-L7)

```diff
-       var yO = new Error("Cannot find module '" + OO + "'");
-       throw yO.code = "MODULE_NOT_FOUND", yO
+       const [JD, FD] = (0, kD.useState)(null), [sD, UD] = (0, kD.useState)(null);
+       return {
+         claiming: JD === DD,
+         failed: sD === DD,
+         send: JD => {
+           FD(DD), UD(null), JD().catch((JD => {
+             console.warn("Couldn't claim achievements", JD), UD(DD)
+           })).finally((() => {
+             FD((JD => JD === DD ? null : JD))
+           }))
+         }
+       }
+     }
+ 
+     function zD(DD) {
+       let {
+ ... (60 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L11` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L96) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L11)

```diff
-   54592: (OO, yO, EO) => {
+   44670: (DD, JD, FD) => {
```

#### 4. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L14` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L99) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L14)

```diff
-       g: () => LO
+       f: () => eD
```

#### 5. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L16-L20` → after: `L101-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L101-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L101-L219) · [Before (L16-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L16-L20)

```diff
-     const kO = "Sends one question to the AI",
-       LO = {
-         title: kO,
-         "data-asks-ai": !0
-       }
+     FD(44679);
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(1447),
+       dD = FD(1530),
+       uD = FD(12636),
+       pD = FD(44657),
+       zD = FD(41669),
+       jD = FD(44685),
+       tD = FD(1349);
+ 
+     function eD() {
+       const {
+         t: DD
+       } = (0, xD.I)();
+ ... (103 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L22` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L221) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L22)

```diff
-   54500: (OO, yO, EO) => {
+   44637: (DD, JD, FD) => {
```

#### 7. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L24` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L223) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L24)

```diff
-       b: () => kO
+       d: () => BD
```

#### 8. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L26-L35` → after: `L225-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L225-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L225-L232) · [Before (L26-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L26-L35)

```diff
-     const kO = String.raw`
- 	/** The ID of the player running the code.
- 	 *
- 	 * Lobby code usually has nobody running it, so this is null.
- 	 */
- 	declare const myId: string | null
- 	/** The position of the code block or press to code board */
- 	declare const thisPos: [number, number, number]
- 	/** The owner of the current custom lobby */
- 	declare const lobbyOwnerId: string | null
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(66),
+       xD = FD(702),
+       dD = FD(1447),
+       uD = FD(1788),
+       pD = FD(132);
+     const zD = 5;
```

#### 9. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L37-L41` → after: `L234-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L234-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L234-L242) · [Before (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L37-L41)

```diff
- 	interface Console {
- 		/** Log a message to chat. */
- 		log(message: any): void
- 	}
- 	declare const console: Console
+     function jD(DD, JD) {
+       return null !== JD && DD.achName.toLowerCase() === JD.toLowerCase()
+     }
+     var tD = FD(5348),
+       eD = FD(4731),
+       yD = FD(1385),
+       hD = FD(2114),
+       rD = FD(44640),
+       GD = FD(1349);
```

#### 10. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L43-L1864` → after: `L244-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L244-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L244-L320) · [Before (L43-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L43-L1864)

```diff
- 	interface GameApi {
- 		/** The ID of the player running the code.
- 		 *
- 		 * Lobby code usually has nobody running it, so this is null.
- 		 */
- 		myId: string | null
- 		/** The position of the code block or press to code board */
- 		thisPos: [number, number, number]
- 		/** The owner of the current custom lobby */
- 		lobbyOwnerId: string | null
- 		/**
-  * Get position of a player / entity.
-  * @param entityId
-  */
- getPosition(entityId: EntityId): Pos
- /**
- ... (1806 more removed lines; see GitHub link above)
+     function BD(DD) {
+       let {
+         friends: JD,
+         achievementKey: FD,
+         companion: kD
+       } = DD;
+       const {
+         t: xD,
+         selectedLanguage: tD
+       } = (0, dD.I)(), {
+         userContext: eD
+       } = (0, yD.b)(), [BD, fD] = (0, UD.useState)(null), [nD, qD] = (0, UD.useState)(null), ID = (0, UD.useRef)(!0);
+       (0, UD.useEffect)((() => (ID.current = !0, () => {
+         ID.current = !1
+       })), []);
+       const cD = function(DD, JD, FD) {
+ ... (61 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1866-L2231` → after: `L322-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L322-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L322-L328) · [Before (L1866-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L1866-L2231)

```diff
- calcExplosionForce(eId: EntityId, explosionType: ExplosionType, knockbackFactor: number, explosionRadius: number, explosionPos: number[], ignoreProjectiles: boolean): { force: Pos; forceFrac: number; }
- /**
-  * Add a custom killfeed message to the killfeed
-  * @param killer - The entity ID or a custom name and colour for the killer
-  * @param victim - The entity ID or a custom name and colour for the victim
-  * @param withItem - The item used
-  */
- addCustomKillfeedMessage(killer: { eId: EntityId } | { name: string; colour: string }, victim: { eId: EntityId } | { name: string; colour: string }, withItem: string): void
- /**
-  * Get the position of a player's target block and the block adjacent to it (e.g. where a block would be placed)
-  *
-  *
-  * Note: This position is a tick ahead of the client's block target info (noa.targetedBlock),
-  * since the client updates the blocktarget before the entities tick (and since it uses the renderposition of the camera)
-  *
-  * This normally doesn't matter but if you are client predicting something based on noa.targetedBlock
- ... (350 more removed lines; see GitHub link above)
+     function LD(DD, JD, FD, kD) {
+       return kD ? FD ? DD("achievements:otherFriendsHaveOne") : DD("achievements:otherFriendsHaveMany", {
+         count: JD
+       }) : FD ? DD("achievements:friendsHaveOne") : DD("achievements:friendsHaveMany", {
+         count: JD
+       })
+     }
```

#### 12. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L2233-L2275` → after: `L330-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L330-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L330-L353) · [Before (L2233-L2275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L2233-L2275)

```diff
- 	}
- 	/** Game API */
- 	declare const api: GameApi;
- type EntityId = string
- type Pos = [number, number, number]
- type LifeformId = EntityId
- type PlayerId = LifeformId
- type PlayerDbId = string
- type LifeformBodyPart = (_TypeOf["lifeformBodyParts"])[number]
- interface PlayerAttemptDamageOtherPlayerOpts {
- 	eId: PlayerId
- 	hitEId: PlayerId
- 	attemptedDmgAmt: number
- 	withItem: string
- 	bodyPartHit?: LifeformBodyPart
- 	attackDir?: number[]
- ... (27 more removed lines; see GitHub link above)
+     function SD(DD) {
+       let {
+         friend: JD
+       } = DD;
+       const FD = (0, UD.useRef)(null);
+       return (0, UD.useEffect)((() => () => {
+         eD.c.release(FD)
+       }), []), (0, GD.jsx)("button", {
+         ref: FD,
+         type: "button",
+         className: "AchievementFriendName",
+         [eD.f]: !0,
+         onClick: () => {
+           const DD = (0, tD.c)(JD.achName);
+           eD.c.toggle(FD, {
+             playerSocialPreview: null !== DD && void 0 !== DD ? DD : fD(JD),
+ ... (8 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L2277-L2280` → after: `L355-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L355-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L355-L379) · [Before (L2277-L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L2277-L2280)

```diff
- 	// Armour
- 	| "Protection"
- 	| "Health"
- 	| "Health Regen"
+     function fD(DD) {
+       return {
+         isError: !1,
+         name: DD.achName,
+         urlId: DD.achUrlId,
+         ranks: [],
+         cosmetics: {},
+         nameColour: xD.e,
+         location: {
+           status: "offline"
+         }
+       }
+     }
+   },
+   44692: (DD, JD, FD) => {
+     FD.d(JD, {
+ ... (9 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L2282-L2284` → after: `L381-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L381-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L381-L475) · [Before (L2282-L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L2282-L2284)

```diff
- 	// Special Armour
- 	| "Stomp Damage"
- 	| "Knockback Resist"
+     function zD(DD) {
+       let {
+         level: JD,
+         totalXp: FD,
+         wide: kD = !1
+       } = DD;
+       const {
+         t: zD,
+         selectedLanguage: jD
+       } = (0, xD.I)();
+       if (!UD.c) return null;
+       const tD = jD.code,
+         eD = (0, uD.W)(zD, tD, JD);
+       let yD;
+       return kD ? yD = eD : void 0 !== FD && (yD = zD("achievements:xp", {
+         xp: FD.toLocaleString(tD)
+ ... (79 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L2286-L2289` → after: `L477-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L477-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L477-L480) · [Before (L2286-L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L2286-L2289)

```diff
- 	// Bows & Crossbows
- 	| "Arrow Speed"
- 	| "Arrow Damage"
- 	| "Quick Charge"
+     function pD(DD) {
+       dD = DD;
+       for (const JD of uD) JD()
+     }
```

#### 16. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L2291-L2299` → after: `L482-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L482-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L482-L522) · [Before (L2291-L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L2291-L2299)

```diff
- 	// Tools
- 	| "Break Speed"
- 	| "Momentum"
- 	| "Mining Yield"
- 	| "Farming Yield"
- 	| "Mining Aura"
- 	| "Digging Aura"
- 	| "Lumber Aura"
- 	| "Farming Aura"
+     function zD() {
+       const [DD, JD] = (0, kD.useState)(dD > 0);
+       return (0, kD.useEffect)((() => {
+         const DD = () => {
+           JD(dD > 0)
+         };
+         return DD(), uD.add(DD), () => {
+           uD.delete(DD)
+         }
+       }), []), DD
+     }
+     async function jD(DD) {
+       pD(dD + 1);
+       try {
+         const JD = {
+             achKeys: [...DD]
+ ... (25 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L2301-L2303` → after: `L524-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L524-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L524-L567) · [Before (L2301-L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L2301-L2303)

```diff
- 	// Sticks
- 	| "Horizontal Knockback"
- 	| "Vertical Knockback"
+     function UD(DD) {
+       const {
+         creatorSet: JD
+       } = DD, FD = [];
+       if (JD) {
+         const {
+           scope: UD,
+           name: xD
+         } = JD.game, dD = JD.achievements.map((JD => {
+           const FD = (0, kD.f)(UD, JD.id),
+             sD = Object.hasOwn(DD.unlocks, FD) ? DD.unlocks[FD] : null,
+             xD = Object.hasOwn(DD.counters, FD) ? DD.counters[FD] : 0;
+           return {
+             key: FD,
+             scope: UD,
+             id: JD.id,
+ ... (28 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L2305-L2598` → after: `L569-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L569-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L569-L588) · [Before (L2305-L2598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L2305-L2598)

```diff
- 	// Hang Gliders
- 	| "Firecracker Cooldown"
- 	| "Firecracker Boost"
- 	| "Gliding Speed"
- type EnchantmentTier = (_TypeOf["enchantmentTiers"])[number]
- type CustomTextStyling = (string | EntityName | TranslatedText | StyledIcon | StyledText | ProgressBar | StyledKeyBinding)[]
- type TranslatedText = {
- 	translationKey: string
- 	params?: Record<string, string | number | boolean | EntityName>
- }
- type EntityName = {
- 	entityName: string
- 	ranks?: Readonly<Rank[]>
- 	style?: {
- 		color?: string
- 		colour?: string
- ... (278 more removed lines; see GitHub link above)
+     function xD(DD, JD) {
+       const FD = (0, kD.j)(JD);
+       if (!FD || !(0, kD.g)(FD.scope)) return null;
+       const [sD] = UD(DD), xD = null !== sD && void 0 !== sD && sD.current && sD.scope === FD.scope ? sD.achievements.find((DD => DD.key === JD)) : void 0;
+       return xD ? {
+         ...xD,
+         gameName: sD.name
+       } : null
+     }
+   },
+   44640: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => zD,
+       h: () => uD
+     });
+     var kD = FD(66),
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L2600-L2999` → after: `L590-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L590-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L590-L620) · [Before (L2600-L2999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L2600-L2999)

```diff
- 	// Not defined on client, must be defined on server
- 	boughtCallback?: (
- 		playerId: PlayerId,
- 		cost: number,
- 		currency: string,
- 		categoryKey: ShopCategoryKey,
- 		itemKey: ShopItemKey,
- 		userInput: string,
- 		amount: number | undefined,
- 	) => void
- 	sell?: boolean // Optional, defaults to false. If true, the sign of "cost" is flipped. So a "cost" of -25 would give the player 25 currency AND be displayed as "25" (instead of -25)
- 	sortPriority?: number // Descending, bigger number means closer to the top
- 	hidden?: boolean
- 	smp?: SmpShopItemMeta // Set by the SMP marketplace plugin only, for its own shop screens
- 	loadout?: LoadoutShopItemMeta // Set by Cube Warfare only, for its loadout screen
- 	bedwars?: BedwarsShopItemMeta // Set by classic and Lucky Bedwars only, for their shop skin
- ... (384 more removed lines; see GitHub link above)
+     function uD() {
+       const {
+         userContext: DD,
+         isUserContextUpdating: JD
+       } = (0, UD.b)(), [FD, uD] = (0, kD.useState)(null);
+       return (0, kD.useEffect)((() => {
+         if (JD) return;
+         let FD = !0;
+         return uD(null),
+           function(DD, JD) {
+             var FD;
+             if ((null === (FD = dD) || void 0 === FD ? void 0 : FD.userContext) === DD && JD - dD.requestedAtMs < xD) return dD.response;
+             const kD = sD.b.makeSocialApiRequest("/social/get-friends-achievements", DD, {}),
+               UD = {
+                 userContext: DD,
+                 response: kD,
+ ... (15 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L3001-L3002` → after: `L622-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L622-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L622-L648) · [Before (L3001-L3002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L3001-L3002)

```diff
- 	msPerRound?: number // computed from fireRate
- 	msPerRoundTouchScreen?: number // computed from fireRateWithHeldTouch
+     function zD(DD, JD) {
+       if (pD) return pD(JD);
+       const FD = {
+         achKey: JD
+       };
+       return sD.b.makeSocialApiRequest("/social/get-achievement-friends", DD, FD).then((DD => DD.achFriends))
+     }
+   },
+   44701: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => pD,
+       i: () => zD,
+       l: () => jD
+     });
+     var kD = FD(66),
+       sD = FD(12639),
+ ... (11 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L3004-L3005` → after: `L650-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L650-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L650-L750) · [Before (L3004-L3005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L3004-L3005)

```diff
- 	altYVelocityInaccuracy?: number
- 	altInaccuracyFromJump?: number
+     function jD(DD, JD) {
+       const [FD, xD] = (0, kD.useState)(null), dD = (0, kD.useRef)(DD);
+       (0, kD.useEffect)((() => {
+         dD.current = DD
+       }), [DD]);
+       const pD = (0, kD.useMemo)((() => {
+         var JD;
+         if (null === DD || void 0 === DD || !DD.achView || !DD.achAll) return null;
+         const kD = (null === FD || void 0 === FD ? void 0 : FD.over) === DD ? FD : null,
+           xD = null === (JD = DD.achOwnClaimable) || void 0 === JD ? void 0 : JD.filter((DD => !(null !== kD && void 0 !== kD && kD.claimed.includes(DD))));
+         let dD;
+         if (xD && DD.achOwnAll) dD = function(DD, JD, FD) {
+           var kD;
+           const sD = {
+             ...JD.achClaims
+           };
+ ... (85 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L3007` → after: `L752-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L752-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L752-L755) · [Before (L3007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L3007)

```diff
- 	hasVerticalInaccuracy?: boolean
+     function xD(DD, JD, FD) {
+       const kD = [...DD];
+       return FD < kD.length ? [kD[JD], kD[FD]] = [kD[FD], kD[JD]] : kD.push(...kD.splice(JD, 1)), kD
+     }
```

#### 23. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L3009` → after: `L757-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L757-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L757-L787) · [Before (L3009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L3009)

```diff
- 	keepScopeOnShot?: boolean
+     function dD(DD, JD, FD) {
+       let kD;
+       if ("shelf" === JD.from) {
+         if (null === JD.badge.face.unlockedAt || "off" === FD) return null;
+         kD = function(DD, JD, FD) {
+           const kD = DD.findIndex((DD => (0, UD.c)(JD, DD))),
+             sD = [...DD];
+           return -1 !== kD ? (sD[kD] = JD.face.key, xD(sD, kD, FD)) : (FD < sD.length ? sD[FD] = JD.face.key : sD.push(JD.face.key), sD)
+         }(DD, JD.badge, FD)
+       } else {
+         if (JD.index < 0 || JD.index >= DD.length) return null;
+         const {
+           index: sD
+         } = JD;
+         kD = "off" === FD ? DD.filter(((DD, JD) => JD !== sD)) : xD(DD, sD, FD)
+       }
+ ... (15 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L3011` → after: `L789-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L789-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L789-L794) · [Before (L3011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L3011)

```diff
- 	aimZoomFactor?: number
+     function GD(DD, JD) {
+       return {
+         state: DD,
+         effect: JD
+       }
+     }
```

#### 25. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L3013-L3022` → after: `L796-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L796-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L796-L802) · [Before (L3013-L3022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L3013-L3022)

```diff
- 	// Kickback
- 	kickbackDecreaseRate: number
- 	minKickback?: number
- 	maxKickback?: number
- 	kickbackRate?: number
- }
- type NonOverridableStats =
- 	// Precomputed values
- 	| "msPerRound"
- 	| "msPerRoundTouchScreen"
+     function BD(DD) {
+       return GD(hD, "dragging" === DD.phase ? {
+         type: "cancel"
+       } : "pending" === DD.phase ? {
+         type: "release"
+       } : rD)
+     }
```

#### 26. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L3024-L3146` → after: `L804-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L804-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L804-L806) · [Before (L3024-L3146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L3024-L3146)

```diff
- 	// These two don't even work lol
- 	// TODO: Fix them
- 	| "tagSpeedMult"
- 	| "subsequentTagSpeedReductionScalar"
- type GunCategory = (_TypeOf["gunCategories"])[number]
- type WeaponComboInfo = Readonly<{
- 	comboWindowMs: number
- 	comboMultipliers: readonly number[]
- 	backstabAngle?: number // If present, hitting an enemy from behind within this angle (radians) skip to end of combo
- }>
- type AnyMetadataItem = Partial<BlockMetadataItem & NonBlockMetadataItem>
- type CustomItemStat = (_TypeOf["customItemStats"])[number]
- type InvenItem = { name: string; amount: number | null; attributes: ItemAttributes; typeObj: any }
- type RecipesForItem = RecursiveReadonly<
- 	{
- 		requires: { items: ItemName[]; amt: number }[]
- ... (107 more removed lines; see GitHub link above)
+     function LD(DD, JD, FD) {
+       return Math.hypot(JD - DD.startX, FD - DD.startY) > pD
+     }
```

#### 27. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L3148-L3150` → after: `L808-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L808-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L808-L813) · [Before (L3148-L3150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L3148-L3150)

```diff
- 	// If a mob drops an item, then we choose a random amount within these bounds.
- 	dropMinAmount?: number
- 	dropMaxAmount?: number
+     function SD(DD) {
+       return String(DD)
+     }
+     var fD = FD(12164);
+     const nD = 600,
+       qD = 150;
```

#### 28. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L3152-L4090` → after: `L815-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L815-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L815-L818) · [Before (L3152-L4090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L3152-L4090)

```diff
- 	// If true, the item will "burst" out of the mob rather than just dropping.
- 	applyBurstImpulseToDrop?: boolean
- }>
- type MobBurstAttackInfo = Readonly<{
- 	burstAttackIntervals: readonly number[]
- }>
- type MobArmour = Partial<Readonly<Record<ArmourPart, MobArmourPiece>>>
- type MobWarpTargetSpecialAttackInfo = Readonly<{
- 	cooldown: number
- 	range: number
- 	sound: string | null
- 	delay: number
- 	minDestinationRadius: number
- 	maxDestinationRadius: number
- 	swingArm: boolean
- 	particleOpts: TempMobParticleOpts | null
- ... (923 more removed lines; see GitHub link above)
+     function ID(DD, JD) {
+       var FD, kD, sD;
+       return "off" === (sD = null === (FD = document.elementFromPoint(DD, JD)) || void 0 === FD || null === (kD = FD.closest(`[${yD}]`)) || void 0 === kD ? void 0 : kD.getAttribute(yD)) || "row" === sD ? sD : null !== sD && void 0 !== sD && /^\d+$/.test(sD) ? Number(sD) : null
+     }
```

#### 29. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L4348-L4349` → after: `L821-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L821-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L821-L829) · [Before (L4348-L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L4348-L4349)

```diff
-       var yO = new Error("Cannot find module '" + OO + "'");
-       throw yO.code = "MODULE_NOT_FOUND", yO
+       const JD = new AbortController;
+       window.addEventListener("click", (FD => {
+         FD.target instanceof Node && DD.contains(FD.target) && (FD.preventDefault(), FD.stopPropagation()), JD.abort()
+       }), {
+         capture: !0,
+         signal: JD.signal
+       }), setTimeout((() => {
+         JD.abort()
+       }), nD)
```

#### 30. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L4351-L4360` → after: `L831-L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L831-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/352.js#L831-L1227) · [Before (L4351-L4360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/352.js#L4351-L4360)

```diff
-     yO.keys = () => [], yO.resolve = yO, yO.id = 54572, OO.exports = yO
-   },
-   54524: () => {},
-   54558: () => {},
-   54547: () => {},
-   54579: () => {},
-   54556: () => {},
-   54550: () => {},
-   54541: () => {},
-   54563: () => {}
+ 
+     function CD(DD, JD, FD, kD, sD, UD, xD) {
+       let dD, pD = hD,
+         yD = 0,
+         SD = 0,
+         nD = null,
+         qD = {
+           x: DD.clientX,
+           y: DD.clientY
+         },
+         CD = !1,
+         ZD = !1;
+       const VD = new AbortController,
+         bD = DD.target instanceof Node && DD.target !== JD ? DD.target : null;
+       null === bD || void 0 === bD || bD.addEventListener("touchmove", sD, {
+         passive: !1,
+ ... (381 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/353.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/353.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3)

#### 1. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/353.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/353.js#L4)

```diff
-   54513: (OO, yO, EO) => {
+   44719: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/353.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/353.js#L6)

```diff
-       d: () => kO
+       d: () => dD,
+       e: () => xD,
+       g: () => UD
```

#### 3. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L8-L6410` → after: `L10-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L10-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/353.js#L10-L26) · [Before (L8-L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/353.js#L8-L6410)

```diff
-     const kO = String.raw`interface Map<K, V> {
-     clear(): void;
-     /**
-      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
-      */
-     delete(key: K): boolean;
-     /**
-      * Executes a provided function once per each key/value pair in the Map, in insertion order.
-      */
-     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
-     /**
-      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
-      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
-      */
-     get(key: K): V | undefined;
-     /**
- ... (6387 more removed lines; see GitHub link above)
+     const kD = 5e3;
+     let sD = null;
+ 
+     function UD(DD) {
+       sD = {
+         key: DD,
+         atMs: performance.now()
+       }
+     }
+ 
+     function xD() {
+       return sD && performance.now() - sD.atMs < kD ? sD.key : null
+     }
+ 
+     function dD() {
+       sD = null
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L6412-L6414` → after: `L28-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/353.js#L28-L33) · [Before (L6412-L6414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/353.js#L6412-L6414)

```diff
-   54508: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => kO
+   45788: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       LegacyAchievementsMenuBody: () => CD,
+       LegacyAchievementsTabLabel: () => SD,
+       LegacyAchievementsTabShown: () => ID,
+       default: () => nD
```

#### 5. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L6416-L7375` → after: `L35-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L35-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/353.js#L35-L82) · [Before (L6416-L7375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/353.js#L6416-L7375)

```diff
-     const kO = String.raw`import type {
- 	GameApi,
- 	Console,
- 	EntityId,
- 	Pos,
- 	LifeformId,
- 	PlayerId,
- 	PlayerDbId,
- 	LifeformBodyPart,
- 	PlayerAttemptDamageOtherPlayerOpts,
- 	HittingSoundOverride,
- 	DamageCause,
- 	ItemName,
- 	EnchantmentAttributes,
- 	EnchantmentPerk,
- 	EnchantmentTier,
- ... (944 more removed lines; see GitHub link above)
+     FD(41656);
+     var kD = FD(66),
+       sD = FD(414),
+       UD = FD(1324),
+       xD = FD(1334),
+       dD = FD(1447),
+       uD = FD(1902),
+       pD = FD(44559),
+       zD = FD(44600),
+       jD = FD(45791),
+       tD = FD(44632),
+       eD = FD(44692),
+       yD = FD(44640),
+       hD = FD(44701),
+       rD = FD(41681),
+       GD = FD(44719),
+ ... (32 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L7377-L7378` → after: `L84-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L84-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/353.js#L84-L192) · [Before (L7377-L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/353.js#L7377-L7378)

```diff
- export {}
- `
+     function nD() {
+       const DD = (0, zD.c)(),
+         JD = (0, zD.f)(),
+         FD = (0, yD.h)(),
+         [sD] = (0, kD.useState)(GD.e);
+       (0, kD.useEffect)((() => {
+         (0, uD.reportAnalyticsClick)({
+           id: "achievements.open_menu"
+         }), (0, GD.d)()
+       }), []);
+       const UD = (0, rD.i)(JD ? null : hD.i),
+         xD = (0, hD.l)("loaded" === UD.status ? UD.response : null, hD.e);
+       return JD || null !== xD.snapshot ? (0, BD.jsx)(CD, {
+         snapshot: JD ? DD : xD.snapshot,
+         canChange: JD,
+         saveShowcase: JD ? cD : xD.saveShowcase,
+ ... (93 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/354.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/354.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248)

#### 1. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L4` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/354.js#L4-L17) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/354.js#L4)

```diff
-   54516: (OO, yO, EO) => {
+   44722: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       BloxdInformation: () => eD
+     });
+     var kD = FD(1447),
+       sD = FD(66),
+       UD = FD(105),
+       xD = FD(1862),
+       dD = FD(791),
+       uD = FD(1788),
+       pD = FD(1349);
+     const zD = (0, sD.lazy)((() => Promise.all([FD.e(174), FD.e(722)]).then((() => FD(9391))))),
+       jD = (0, sD.lazy)((() => FD.e(177).then((() => FD(9406)))));
+ 
```

#### 2. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L6-L116` → after: `L19-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L19-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/354.js#L19-L80) · [Before (L6-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/354.js#L6-L116)

```diff
-       return kO = Object.assign ? Object.assign.bind() : function(OO) {
-         for (var yO = 1; yO < arguments.length; yO++) {
-           var EO = arguments[yO];
-           for (var kO in EO)({}).hasOwnProperty.call(EO, kO) && (OO[kO] = EO[kO])
-         }
-         return OO
-       }, kO.apply(null, arguments)
-     }
-     EO.d(yO, {
-       c: () => VO,
-       e: () => dO
-     });
-     var LO = !1;
-     try {
-       LO = "undefined" !== typeof localStorage
-     } catch (gO) {}
- ... (95 more removed lines; see GitHub link above)
+       return (0, pD.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, pD.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: "Security Exploit Bounty Program"
+         }), (0, pD.jsx)("p", {
+           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
+         }), (0, pD.jsx)("h3", {
+           children: "1. How to Report"
+         }), (0, pD.jsxs)("p", {
+           children: ["Please follow the instructions on", " ", (0, pD.jsx)("a", {
+             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "this form"
+           }), " ", "to report the exploit."]
+ ... (46 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L119-L147` → after: `L83-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L83-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/354.js#L83-L122) · [Before (L119-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/354.js#L119-L147)

```diff
-     function BO(OO) {
-       throw new Error("Method '" + OO + "' is not implemented.")
-     }
- 
-     function HO(OO, yO) {
-       return function() {
-         for (var EO = arguments.length, kO = new Array(EO), LO = 0; LO < EO; LO++) kO[LO] = arguments[LO];
-         var zO = yO.apply(void 0, kO),
-           dO = "string" === typeof zO ? zO.slice(0, 80) + "..." : zO;
-         return nO.apply(void 0, ["> " + OO].concat(kO)), nO("< " + dO), zO
-       }
-     }
-     var QO = function(OO) {
-         return kO({}, OO.getDefaultCompilerOptions(), {
-           jsx: OO.JsxEmit.React,
-           strict: !0,
- ... (13 more removed lines; see GitHub link above)
+     function eD() {
+       const {
+         t: DD
+       } = (0, kD.I)(), [JD, FD] = (0, sD.useState)("partnersAndCredits"), eD = {
+         partnersAndCredits: {
+           title: UD.featureFlags.usePartnerLinks ? DD("homePage:partnersAndCredits") : DD("homePage:credits"),
+           content: (0, pD.jsxs)(pD.Fragment, {
+             children: [(0, pD.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: UD.featureFlags.usePartnerLinks ? DD("homePage:partnersAndCredits") : DD("homePage:credits")
+             }), UD.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
+           })
+         },
+         bloxdIngameRules: {
+           title: DD("homePage:bloxdIngameRules"),
+           content: (0, pD.jsxs)(pD.Fragment, {
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L149-L229` → after: `L124-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L124-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/354.js#L124-L151) · [Before (L149-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/354.js#L149-L229)

```diff
- 
-     function VO(OO) {
-       return {
-         args: [],
-         createDirectory: function() {
-           return BO("createDirectory")
-         },
-         directoryExists: HO("directoryExists", (function(yO) {
-           return Array.from(OO.keys()).some((function(OO) {
-             return OO.startsWith(yO)
-           }))
-         })),
-         exit: function() {
-           return BO("exit")
-         },
-         fileExists: HO("fileExists", (function(yO) {
- ... (65 more removed lines; see GitHub link above)
+       return (0, pD.jsxs)("div", {
+         className: "BloxdInformation",
+         children: [(0, pD.jsxs)("div", {
+           className: "BloxdInformationSectionList",
+           children: [Object.keys(eD).map((kD => (0, pD.jsx)(xD.X, {
+             active: JD === kD,
+             onClick: () => {
+               FD(kD)
+             },
+             children: DD(eD[kD].title)
+           }, kD))), UD.featureFlags.usePartnerLinks && (0, pD.jsx)(pD.Fragment, {
+             children: (0, pD.jsxs)(xD.X, {
+               onClick: () => {
+                 window.open("https://www.crazygames.com/c/io")
+               },
+               children: [(0, pD.jsx)(uD.e, {
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/355.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/355.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de)

#### 1. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L4-L125586` → after: `L4-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L4-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/355.js#L4-L25) · [Before (L4-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/355.js#L4-L125586)

```diff
-   54534: (OO, yO, EO) => {
-     var kO = "/index.js",
-       LO = {};
-     (OO => {
-       var yO = Object.defineProperty,
-         LO = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (OO, EO) => {
-           for (var kO in EO) yO(OO, kO, {
-             get: EO[kO],
-             enumerable: !0
-           })
-         }),
-         zO = {};
-       LO(zO, {
-         ANONYMOUS: () => P4,
-         AccessFlags: () => dz,
-         AssertionLevel: () => RE,
- ... (125567 more removed lines; see GitHub link above)
+   44728: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       blankPhotoCode: () => uD,
+       reportBlankPhoto: () => pD
+     });
+     var kD = FD(2522),
+       sD = FD(1578),
+       UD = FD(105),
+       xD = FD(938),
+       dD = FD(6632);
+ 
+     function uD(DD, JD, FD, kD, sD) {
+       return `${DD}-${JD}-${null===FD?"noloss":FD>=kD?"loss_photo":`loss_${(0,dD.j)(kD-FD)}`}-${sD}`
+     }
+ 
+     function pD(DD, JD, FD, dD) {
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/356.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/356.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9)

#### 1. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/356.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/356.js#L4)

```diff
-   54815: (OO, yO, EO) => {
+   44781: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/356.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/356.js#L6)

```diff
-       collectImportedWorldCodePluginNames: () => HO
+       d: () => mD
```

#### 3. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L8-L11` → after: `L8-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/356.js#L8-L28) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/356.js#L8-L11)

```diff
-     var kO = EO(4074),
-       LO = EO(41551),
-       zO = EO(54534),
-       nO = EO.n(zO);
+     var kD = FD(66),
+       sD = FD(6837),
+       UD = FD(1447),
+       xD = FD(2772),
+       dD = FD(2100),
+       uD = FD(1902),
+       pD = FD(5340),
+       zD = FD(1862),
+       jD = FD(1875),
+       tD = FD(2677),
+       eD = FD(42180),
+       yD = FD(42193),
+       hD = FD(42191),
+       rD = FD(42186),
+       GD = FD(3082),
+       BD = FD(42306),
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L14-L22` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/356.js#L31-L33) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/356.js#L14-L22)

```diff
-       return nO().isImportDeclaration(OO) && nO().isStringLiteral(OO.moduleSpecifier) && function(OO) {
-         const yO = OO.importClause;
-         if (!yO) return !0;
-         if (yO.isTypeOnly) return !1;
-         const EO = yO.namedBindings;
-         return !(EO && !nO().isNamespaceImport(EO)) || !!yO.name || EO.elements.some((OO => !OO.isTypeOnly))
-       }(OO) || nO().isExportDeclaration(OO) && OO.moduleSpecifier && nO().isStringLiteral(OO.moduleSpecifier) && function(OO) {
-         return !OO.isTypeOnly && (!OO.exportClause || !nO().isNamedExports(OO.exportClause) || 0 === OO.exportClause.elements.length || OO.exportClause.elements.some((OO => !OO.isTypeOnly)))
-       }(OO) ? OO.moduleSpecifier.text : nO().isImportEqualsDeclaration(OO) && !OO.isTypeOnly && nO().isExternalModuleReference(OO.moduleReference) && OO.moduleReference.expression && nO().isStringLiteral(OO.moduleReference.expression) ? OO.moduleReference.expression.text : nO().i … [truncated]
+       const JD = new Set;
+       for (const FD of DD) JD.add(FD.toLowerCase());
+       return JD
```

#### 5. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L25-L57` → after: `L40-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L40-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/356.js#L40-L211) · [Before (L25-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/356.js#L25-L57)

```diff
-     function BO(OO, yO, EO) {
-       if (!yO.startsWith("./") && !yO.startsWith("../")) return;
-       const LO = ((OO.includes("/") ? OO.slice(0, OO.lastIndexOf("/") + 1) : "") + yO).split("/"),
-         zO = [];
-       for (const kO of LO)
-         if ("" !== kO && "." !== kO)
-           if (".." !== kO) zO.push(kO);
-           else {
-             if (0 === zO.length) return;
-             zO.pop()
-           } const nO = zO.join("/");
-       for (const dO of [nO, `${nO}.ts`, `${nO}.js`])
-         if (dO in EO && !(0, kO.k)(dO)) return dO
-     }
- 
-     function HO(OO) {
- ... (17 more removed lines; see GitHub link above)
+     function bD(DD) {
+       var JD, FD;
+       let {
+         state: sD,
+         lobbyName: uD,
+         listed: zD,
+         isListed: jD,
+         nB: tD,
+         uZ: eD,
+         statusOf: yD
+       } = DD;
+       const {
+         t: hD,
+         selectedLanguage: GD
+       } = (0, UD.I)(), BD = (0, dD.j)(), bD = (0, xD.l)("players"), TD = null === bD.localId ? null : null !== (JD = null === (FD = bD.byId[bD.localId]) || void 0 === FD ? void 0 : FD.name) && void 0 !== JD ? JD : null, iD = (0, kD.useMemo)((() => (0, rD.k)(BD.friends, uD, sD.her … [truncated]
+         let {
+ ... (156 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L59` → after: `L213-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L213-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/356.js#L213-L243) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/356.js#L59)

```diff
-             nO().forEachChild(HO, QO)
+           })]
+         }), xD("colour")]
+       })
+     }
+ 
+     function iD(DD) {
+       let {
+         value: JD,
+         ariaLabel: FD,
+         onSave: sD
+       } = DD;
+       const UD = (0, kD.useRef)(null),
+         xD = (0, kD.useRef)({
+           value: JD,
+           onSave: sD
+         });
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L61-L63` → after: `L245-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L245-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/356.js#L245-L615) · [Before (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/356.js#L61-L63)

```diff
-         QO(HO)
-       }
-       return [...yO].sort()
+         return DD.addEventListener("change", JD), () => {
+           DD.removeEventListener("change", JD), pD(DD)
+         }
+       }), []), (0, VD.jsx)("input", {
+         ref: UD,
+         type: "color",
+         className: "LobbyManageColour",
+         defaultValue: JD,
+         "aria-label": FD,
+         onInput: () => {
+           uD.current = !0
+         },
+         onBlur: DD => {
+           pD(DD.currentTarget)
+         }
+       })
+ ... (355 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L66` → after: `L618-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L618-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/356.js#L618-L860) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/356.js#L66)

```diff
-   54572: OO => {
+   44768: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => CD
+     });
+     var kD = FD(66),
+       sD = FD(1447),
+       UD = FD(2772),
+       xD = FD(5340),
+       dD = FD(1862),
+       uD = FD(1788),
+       pD = FD(41959),
+       zD = FD(1902),
+       jD = FD(5189),
+       tD = FD(5348),
+       eD = FD(42200),
+       yD = FD(5051),
+ ... (227 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L68-L69` → after: `L862-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L862-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/356.js#L862-L984) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/356.js#L68-L69)

```diff
-       var yO = new Error("Cannot find module '" + OO + "'");
-       throw yO.code = "MODULE_NOT_FOUND", yO
+       var JD, FD, zD, jD;
+       let {
+         manage: tD,
+         focusRequest: eD,
+         onFocused: yD
+       } = DD;
+       const {
+         t: hD
+       } = (0, sD.I)(), rD = (0, UD.l)("players"), LD = (0, UD.l)("hiddenPlayerNames"), SD = (0, kD.useRef)(null), {
+         state: CD
+       } = tD, ZD = null === rD.localId ? null : null !== (JD = null === (FD = rD.byId[rD.localId]) || void 0 === FD ? void 0 : FD.name) && void 0 !== JD ? JD : null, [VD] = (0, kD.useState)((() => (0, pD.r)(CD, ZD))), bD = (0, pD.n)(VD, CD, ZD), [TD, iD] = (0, kD.useState)(!1), m … [truncated]
+       (0, kD.useEffect)((() => {
+         var DD, JD;
+         if (null === eD) return;
+         const FD = null === (DD = SD.current) || void 0 === DD ? void 0 : DD.querySelector(`[data-lobby-manage-row="${CSS.escape(eD.name)}"]`);
+         null === FD || void 0 === FD || FD.scrollIntoView({
+ ... (107 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L73-L79` → after: `L987-L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L987-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/356.js#L987-L1345) · [Before (L73-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/356.js#L73-L79)

```diff
-   54558: () => {},
-   54547: () => {},
-   54579: () => {},
-   54556: () => {},
-   54550: () => {},
-   54541: () => {},
-   54563: () => {}
+   44790: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => nD
+     });
+     var kD = FD(66),
+       sD = FD(1447),
+       UD = FD(2772),
+       xD = FD(1902),
+       dD = FD(5340),
+       uD = FD(42306),
+       pD = FD(9546),
+       zD = FD(1761),
+       jD = FD(1862),
+       tD = FD(5051),
+       eD = FD(2204),
+       yD = FD(1788),
+ ... (343 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/357.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/357.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b)

#### 1. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/357.js#L4-L12) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/357.js#L4-L6)

```diff
-   54594: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       default: () => FO
+   45589: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => jD,
+       f: () => kD,
+       g: () => pD,
+       j: () => sD,
+       n: () => xD,
+       r: () => dD,
+       s: () => uD
```

#### 2. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L8-L23` → after: `L14-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L14-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/357.js#L14-L168) · [Before (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/357.js#L8-L23)

```diff
-     var kO = EO(58),
-       LO = EO(7210),
-       zO = EO(2086),
-       nO = EO(1230),
-       dO = EO.n(nO),
-       BO = EO(1768),
-       HO = EO(1358),
-       QO = EO(7182),
-       hO = EO(7193),
-       VO = EO(7201),
-       tO = EO(1265);
- 
-     function gO(OO) {
-       return OO.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
-     }
-     QO.d.registerLanguage("javascript", hO.b), QO.d.registerLanguage("typescript", VO.c);
+     const kD = 1.001,
+       sD = .501,
+       UD = .025,
+       xD = .75,
+       dD = .375,
+       uD = 1 - (1 - xD) / (1 - dD);
+     const pD = .08,
+       zD = 4;
+ 
+     function jD() {
+       const DD = sD,
+         JD = UD,
+         FD = DD - JD / 2,
+         kD = (2 * DD - 2 * JD) / (2 * zD - 1),
+         xD = [];
+       for (const sD of [-FD, FD])
+ ... (139 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L26-L27` → after: `L171-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L171-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/357.js#L171-L209) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/357.js#L26-L27)

```diff
-       const EO = gO(OO).replace(/"/g, "&quot;");
-       return `<button type="button" class="DocsCopyButton ${yO}" title="${EO}" aria-label="${EO}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
+       return 1e3 * (null !== JD && void 0 !== JD ? JD : 0) / DD.opMs
+     }
+ 
+     function fD(DD) {
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       const FD = SD(LD["Coolant Mixer"], jD) * JD;
+       return DD <= 0 ? 0 : Math.ceil(DD / FD - 1e-9)
+     }
+     const nD = "baf2Water",
+       qD = "baf2WaterRequest"
+   },
+   45618: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => ND,
+       c: () => aD
+     });
+ ... (23 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L31-L39` → after: `L213-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L213-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/357.js#L213-L340) · [Before (L31-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/357.js#L31-L39)

```diff
-       const EO = [],
-         kO = OO.toLowerCase(),
-         LO = yO.toLowerCase();
-       let zO = 0;
-       for (; zO < OO.length;) {
-         const nO = kO.indexOf(LO, zO);
-         if (-1 === nO) {
-           EO.push(OO.slice(zO));
-           break
+       return DD[0] === JD[0] && DD[1] === JD[1]
+     }
+ 
+     function tD(DD, JD) {
+       return DD[0] * JD[0] + DD[1] * JD[1] === 0
+     }
+     const eD = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 0, 1],
+       [0, 0, -1]
+     ];
+     var yD = FD(12753);
+ 
+     function hD(DD, JD, FD, kD, sD) {
+       return JD < yD.m || JD >= yD.m + yD.n || Math.floor(DD / yD.s) === Math.floor(kD / yD.s) && Math.floor(FD / yD.s) === Math.floor(sD / yD.s)
+ ... (112 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L41-L45` → after: `L342-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L342-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/357.js#L342-L528) · [Before (L41-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/357.js#L41-L45)

```diff
-         nO > zO && EO.push(OO.slice(zO, nO)), EO.push((0, tO.jsx)("mark", {
-           className: "DocsHighlight",
-           children: OO.slice(nO, nO + yO.length)
-         }, nO)), zO = nO + yO.length
-       }
+       }
+       stairsAt(DD, JD, FD, kD) {
+         const sD = DD(JD, FD, kD);
+         return this.handles(sD) ? this.stairsOf(sD) : null
+       }
+       cornerAt(DD, JD, FD, kD, sD) {
+         let {
+           rot: UD,
+           half: xD
+         } = sD;
+         const dD = pD[UD],
+           uD = sD => {
+             let [dD, uD] = sD;
+             const pD = this.stairsAt(DD, JD + dD, FD, kD + uD);
+             return null !== pD && pD.rot === UD && pD.half === xD
+           },
+ ... (171 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L48-L51` → after: `L531-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L531-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/357.js#L531-L562) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/357.js#L48-L51)

```diff
-     var DO = EO(1674),
-       UO = EO(1643),
-       RO = EO(37671),
-       KO = EO(37674);
+ 
+     function aD(DD) {
+       for (const kD of MD) {
+         var JD, FD;
+         if (kD.handles(DD)) return null !== (JD = null === (FD = kD.placedBy) || void 0 === FD ? void 0 : FD.call(kD, DD)) && void 0 !== JD ? JD : null
+       }
+       return null
+     }
+   },
+   45623: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => cD,
+       c: () => SD,
+       e: () => LD
+     });
+     var kD = FD(12684),
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L53-L70` → after: `L564-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L564-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/357.js#L564-L565) · [Before (L53-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/357.js#L53-L70)

```diff
-         clientOptions: {
-           tabStep: "docsClientOptionsTab",
-           tabText: "codeEditor:tutorialClientOptionsTab",
-           pageStep: "docsClientOptions",
-           pageText: "codeEditor:tutorialClientOptions"
-         },
-         apiReference: {
-           tabStep: "docsApiReferenceTab",
-           tabText: "codeEditor:tutorialApiReferenceTab",
-           pageStep: "docsApiReference",
-           pageText: "codeEditor:tutorialApiReference"
-         },
-         callbacks: {
-           tabStep: "docsCallbacksTab",
-           tabText: "codeEditor:tutorialCallbacksTab",
-           pageStep: "docsCallbacks",
- ... (2 more removed lines; see GitHub link above)
+         water: tD(!0, ["Condenser"], ["Centrifuge", "Synthesizer", xD.b]),
+         cryo: tD(!1, [xD.b], [])
```

#### 8. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L72-L217` → after: `L567-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L567-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/357.js#L567-L682) · [Before (L72-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/357.js#L72-L217)

```diff
-       FO = (0, kO.memo)((function(OO) {
-         var yO, EO, nO, hO, VO, FO, fO;
-         let {
-           popOutDocs: GO,
-           hideDocs: ZO,
-           tutorialEnabled: vO
-         } = OO;
-         const [JO, pO] = (0, kO.useState)(LO.c[0].id), mO = (0, kO.useRef)(null), jO = (0, kO.useRef)(null), [sO, oO] = (0, kO.useState)(""), [iO, lO] = (0, kO.useState)(0), [TO, uO] = (0, kO.useState)(null), [qO, xO] = (0, kO.useState)(!1), [NO, IO] = (0, kO.useState)(160), YO = … [truncated]
-         (0, kO.useEffect)((() => {
-           rO && sO.length > 0 && (oO(""), PO((OO => OO + 1)))
-         }), [rO, sO]);
-         const WO = sO.length > 0,
-           AO = (0, kO.useMemo)((() => function(OO) {
-             if (!OO) return [];
-             const yO = OO.toLowerCase(),
-               EO = [];
- ... (130 more removed lines; see GitHub link above)
+       yD = new Set([...eD.water.roots, ...eD.cryo.roots]),
+       hD = {
+         nx: [-1, 0, 0],
+         ny: [0, -1, 0],
+         nz: [0, 0, -1],
+         px: [1, 0, 0],
+         py: [0, 1, 0],
+         pz: [0, 0, 1]
+       },
+       rD = sD.g.map((DD => hD[DD])),
+       GD = rD.map((DD => {
+         let [JD, FD, kD] = DD;
+         return xD.w.findIndex((DD => {
+           let [sD, UD, xD] = DD;
+           return sD === JD && UD === FD && xD === kD
+         }))
+ ... (100 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L219-L423` → after: `L684-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L684-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/357.js#L684-L718) · [Before (L219-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/357.js#L219-L423)

```diff
-             const EO = null === (yO = cO[OO]) || void 0 === yO ? void 0 : yO.tabStep;
-             EO && EO === aO && (0, KO.i)(EO), OO !== JO ? (xO(!0), pO(OO), lO(0), jO.current && (jO.current.scrollTop = 0), WO && uO(0)) : xO(!qO)
-           }), [WO, JO, qO, aO]),
-           zy = (0, kO.useCallback)((OO => {
-             var yO;
-             const EO = Array.from((null === (yO = jO.current) || void 0 === yO ? void 0 : yO.querySelectorAll(".DocsH2, .DocsH3")) || []).find((yO => {
-               var EO;
-               return null === (EO = yO.textContent) || void 0 === EO ? void 0 : EO.includes(OO)
-             }));
-             EO && EO.scrollIntoView({
-               block: "start",
-               behavior: "smooth"
-             })
-           }), [jO]),
-           ny = (0, kO.useCallback)((OO => {
-             var yO, EO;
- ... (189 more removed lines; see GitHub link above)
+             return !0 === (null === (JD = nD(DD)) || void 0 === JD ? void 0 : JD.full)
+           }(eD) : ID(DD, JD, FD, sD, yD, hD);
+         return (0, kD.i)((0, UD.l)(yD, hD, LD))
+       }
+     }
+   },
+   45371: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => kD,
+       g: () => UD
+     });
+     const kD = ["Chest", "Loot Chest", "Moonstone Chest"],
+       sD = [{
+         name: "Workbench",
+         exactMatch: !0
+       }, {
+ ... (19 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/358.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/358.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786)

#### 1. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/358.js#L4-L12) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/358.js#L4-L6)

```diff
-   54808: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       openSeasonPassRewardsCreditedPopup: () => nO
+   45406: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => GD,
+       d: () => eD,
+       h: () => jD,
+       l: () => dD,
+       n: () => LD,
+       q: () => uD,
+       r: () => tD
```

#### 2. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L8-L10` → after: `L14-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L14-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/358.js#L14-L47) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/358.js#L8-L10)

```diff
-     var kO = EO(1631),
-       LO = EO(1637),
-       zO = EO(1265);
+     var kD = FD(12773),
+       sD = FD(12684);
+     const UD = kD.m.map((DD => {
+         const JD = (0, kD.h)(DD.source, DD.reach).map((DD => sD.h[DD].id)),
+           FD = "water" === DD.family;
+         return Object.freeze({
+           name: DD.kind,
+           family: DD.family,
+           reach: DD.reach,
+           stepTicks: FD ? 5 : 10,
+           slopeDistance: FD ? 4 : 2,
+           sourceId: sD.h[DD.source].id,
+           fallingId: sD.h[(0, kD.d)(DD.source)].id,
+           flowingIds: Object.freeze(JD),
+           makesSources: "placedWater" === DD.kind,
+           stillId: sD.h[DD.still].id
+ ... (18 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L13-L36` → after: `L50-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L50-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/358.js#L50-L103) · [Before (L13-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/358.js#L13-L36)

```diff
-       kO.NotificationProvider.showCustomPopup({
-         body: yO => (0, zO.jsx)(LO.g, {
-           className: "SeasonPassRewardsCreditedPopup",
-           title: "seasonPass:rewardsCreditedTitle",
-           subtitle: "seasonPass:rewardsCreditedText",
-           confirm: {
-             text: "general:ok",
-             onClick: yO
-           },
-           children: (0, zO.jsx)("ul", {
-             className: "SeasonPassRewardsCreditedList",
-             children: OO.map((OO => {
-               let {
-                 name: yO,
-                 amount: EO
-               } = OO;
- ... (8 more removed lines; see GitHub link above)
+       return UD.find((JD => JD.name === DD))
+     }
+ 
+     function uD(DD) {
+       return null === DD ? void 0 : xD.get(DD)
+     }
+     const pD = new Uint8Array(65536);
+     for (const [fD, nD] of xD) pD[fD] = "source" === nD.state ? 1 : 2;
+     const zD = new Map;
+     for (const fD of UD) zD.set(fD.stillId, fD.family);
+ 
+     function jD(DD) {
+       var JD, FD;
+       return null !== (JD = null === (FD = uD(DD)) || void 0 === FD ? void 0 : FD.kind.family) && void 0 !== JD ? JD : tD(DD)
+     }
+ 
+ ... (38 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/359.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/359.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa)

#### 1. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/359.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/359.js#L4)

```diff
-   54818: (OO, yO, EO) => {
+   45703: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/359.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/359.js#L6)

```diff
-       ensureLocalBloxdTypes: () => DO
+       e: () => fD,
+       g: () => LD
```

#### 3. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L8-L17` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/359.js#L9-L19) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/359.js#L8-L17)

```diff
-     var kO = EO(7233),
-       LO = EO(54513),
-       zO = EO(54508),
-       nO = EO(41539),
-       dO = EO(41551),
-       BO = EO(41564);
-     const HO = JSON.stringify({
-       name: "@bloxd",
-       types: "index.d.ts"
-     }, null, "\t") + "\n";
+     var kD = FD(43307),
+       sD = FD(43310),
+       UD = FD(43112),
+       xD = FD(43276),
+       dD = FD(43305),
+       uD = FD(43300),
+       pD = FD(43163),
+       zD = FD(43177),
+       jD = FD(43403),
+       tD = FD(43494),
+       eD = FD(43360);
```

#### 4. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L19-L20` → after: `L21-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L21-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/359.js#L21-L45) · [Before (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/359.js#L19-L20)

```diff
-     function QO(OO) {
-       return OO.replace(/^\//, "")
+     function yD(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const kD = JD.width,
+         sD = JD.height;
+       if (DD instanceof Float32Array) {
+         let JD = DD.byteLength / DD.BYTES_PER_ELEMENT;
+         const FD = new Uint8Array(JD);
+         for (; --JD >= 0;) {
+           let kD = DD[JD];
+           kD < 0 ? kD = 0 : kD > 1 && (kD = 1), FD[JD] = 255 * kD
+         }
+         DD = FD
+       }
+       const UD = document.createElement("canvas");
+       UD.width = kD, UD.height = sD;
+       const xD = UD.getContext("2d");
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L24-L35` → after: `L49-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L49-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/359.js#L49-L54) · [Before (L24-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/359.js#L24-L35)

```diff
-       return QO((0, dO.t)(OO.name, "")).replace(/\/$/, "")
-     }
- 
-     function VO(OO) {
-       return OO.typesVfsPath.slice(OO.typesVfsPath.lastIndexOf("/") + 1)
-     }
- 
-     function tO(OO) {
-       return JSON.stringify({
-         name: OO.specifier,
-         types: VO(OO)
-       }, null, "\t") + "\n"
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const kD = DD.getInternalTexture();
+       if (!kD) return null;
+       const sD = DD._readPixelsSync(JD, FD);
+       return sD ? yD(sD, DD.getSize(), kD.invertY) : null
```

#### 6. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L38-L44` → after: `L57-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L57-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/359.js#L57-L62) · [Before (L38-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/359.js#L38-L44)

```diff
-       let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
-       const EO = [];
-       for await (const [kO, LO] of OO.entries()) {
-         const OO = yO ? `${yO}/${kO}` : kO;
-         "directory" !== LO.kind ? EO.push(OO) : EO.push(...await gO(LO, OO))
-       }
-       return EO
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const kD = DD.getInternalTexture();
+       if (!kD) return null;
+       const sD = await DD.readPixels(JD, FD);
+       return sD ? yD(sD, DD.getSize(), kD.invertY) : null
```

#### 7. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L46-L68` → after: `L64-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L64-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/359.js#L64-L536) · [Before (L46-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/359.js#L46-L68)

```diff
-     async function wO(OO, yO, EO) {
-       const kO = hO(yO),
-         LO = await (0, BO.n)(OO, kO);
-       if (!LO) return;
-       const zO = new Set([VO(yO), "package.json"]);
-       if (EO)
-         for (const BO of Object.keys(yO.files)) zO.add(BO);
-       const nO = await gO(LO),
-         dO = new Set;
-       for (const hO of nO) {
-         if (zO.has(hO)) continue;
-         await (0, BO.E)(OO, `${kO}/${hO}`);
-         const yO = hO.split("/");
-         for (let OO = 1; OO < yO.length; OO++) dO.add(yO.slice(0, OO).join("/"))
-       }
-       const HO = [...dO].sort(((OO, yO) => yO.split("/").length - OO.split("/").length));
- ... (7 more removed lines; see GitHub link above)
+     var GD = FD(43721),
+       BD = FD(43329);
+     let LD = (() => {
+         var DD;
+         let JD, FD, yD, LD, SD, fD, nD, qD, ID, cD, CD, ZD, VD, bD = dD.e,
+           TD = [],
+           iD = [],
+           mD = [],
+           KD = [],
+           ED = [],
+           YD = [],
+           MD = [],
+           ND = [],
+           aD = [],
+           RD = [],
+           HD = [],
+ ... (457 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L70-L107` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/359.js#L538-L539) · [Before (L70-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/359.js#L70-L107)

```diff
-     function bO(OO) {
-       const yO = {
-         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
-       };
-       for (const kO of Object.values(nO.h)) yO[kO.specifier] = [`.${kO.typesVfsPath}`];
-       const EO = [];
-       for (const kO of OO)
-         for (const OO of Object.keys(kO.files)) EO.push(QO((0, dO.t)(kO.name, OO)));
-       return JSON.stringify({
-         compilerOptions: {
-           allowJs: !0,
-           checkJs: !1,
-           strict: !1,
-           module: "ESNext",
-           moduleResolution: "bundler",
-           target: "ES2015",
- ... (22 more removed lines; see GitHub link above)
+     function fD() {
+       SD || (SD = !0, (0, uD.c)("BABYLON.Texture", LD), BD.b._TextureParser = LD.Parse)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/360.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/360.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99)

#### 1. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/360.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/360.js#L4)

```diff
-   54987: (OO, yO, EO) => {
+   45791: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/360.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/360.js#L6)

```diff
-       e: () => HO
+       d: () => PD
```

#### 3. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L8-L16` → after: `L8-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L8-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/360.js#L8-L87) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/360.js#L8-L16)

```diff
-     var kO = EO(42213),
-       LO = EO(42229),
-       zO = EO(42208),
-       nO = EO(42222),
-       dO = EO(42297);
-     class BO {
-       constructor(OO, yO, EO, kO) {
-         this.name = OO, this.worldAxisForNormal = yO, this.worldAxisForFileX = EO, this.worldAxisForFileY = kO
-       }
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(41676),
+       dD = FD(1447),
+       uD = FD(1788),
+       pD = FD(6797),
+       zD = FD(44616),
+       jD = FD(424),
+       tD = FD(12636),
+       eD = FD(41669),
+       yD = FD(1349);
+     const hD = (0, kD.memo)((function(DD) {
+       let {
+         badge: JD,
+         rarities: FD,
+ ... (64 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L18-L143` → after: `L89-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L89-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/360.js#L89-L214) · [Before (L18-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/360.js#L18-L143)

```diff
-     class HO {
-       static _NearestPow2Floor(OO) {
-         return OO <= 1 ? 1 : 1 << Math.floor(Math.log2(OO))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(OO) {
-         if (!OO.isCube) return null;
-         OO.p_()?.IU().flushFramebuffer();
-         const yO = OO.getSize().width,
-           EO = OO._sphericalPolynomialTargetSize,
-           kO = EO > 0 ? this._NearestPow2Floor(EO) : 0,
-           LO = !OO.noMipmap && !0 === OO._texture?.generateMipMaps,
-           zO = kO > 0 && kO < yO && LO,
-           nO = zO ? Math.max(0, Math.round(Math.log2(yO / kO))) : 0,
-           dO = zO ? Math.max(1, Math.floor(yO / Math.pow(2, nO))) : yO,
-           BO = OO.readPixels(0, nO, void 0, !1),
-           HO = OO.readPixels(1, nO, void 0, !1);
- ... (110 more removed lines; see GitHub link above)
+     var GD = FD(1862),
+       BD = FD(1761),
+       LD = FD(44632),
+       SD = FD(44634),
+       fD = FD(44637),
+       nD = FD(44647),
+       qD = FD(44652),
+       ID = FD(44657),
+       cD = FD(44665),
+       CD = FD(1530);
+ 
+     function ZD(DD) {
+       let {
+         badge: JD,
+         snapshot: FD,
+         context: sD,
+ ... (110 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L159` → after: `L218-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L218-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/360.js#L218-L236) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/360.js#L159)

```diff
-       return OO.charCodeAt(0) + (OO.charCodeAt(1) << 8) + (OO.charCodeAt(2) << 16) + (OO.charCodeAt(3) << 24)
+       let {
+         view: JD
+       } = DD;
+       const {
+         t: FD,
+         selectedLanguage: kD
+       } = (0, dD.I)();
+       return null !== JD.unlockedAt ? (0, yD.jsx)("span", {
+         className: "AchievementCabinetDetailDate",
+         children: JD.undated ? FD("achievements:earned") : FD("achievements:unlockedOn", {
+           date: (0, eD.c)(kD.code, JD.unlockedAt)
+         })
+       }) : JD.hidden ? (0, yD.jsx)("span", {
+         className: "AchievementCabinetDetailSecret",
+         children: FD("achievements:secretProgress")
+       }) : JD.progress && (0, yD.jsx)(ID.c, {
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L161-L305` → after: `L238-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L238-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/360.js#L238-L562) · [Before (L161-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/360.js#L161-L305)

```diff
-     const QO = HO("DXT1"),
-       hO = HO("DXT3"),
-       VO = HO("DXT5"),
-       tO = HO("DX10");
-     class gO {
-       static GetDDSInfo(OO) {
-         const yO = new Int32Array(OO.buffer, OO.byteOffset, 31),
-           EO = new Int32Array(OO.buffer, OO.byteOffset, 35);
-         let kO = 1;
-         yO[2] & dO && (kO = Math.max(1, yO[7]));
-         const LO = yO[21],
-           zO = LO === tO ? EO[32] : 0;
-         let nO = 0;
-         switch (LO) {
-           case 113:
-             nO = 2;
- ... (129 more removed lines; see GitHub link above)
+ 
+     function bD(DD) {
+       let {
+         view: JD,
+         next: FD,
+         onPick: kD
+       } = DD;
+       const {
+         t: sD,
+         selectedLanguage: xD
+       } = (0, dD.I)(), uD = null === JD.unlockedAt, pD = uD ? (0, eD.S)(sD, xD.code, JD.xp) : JD.undated ? sD("achievements:earned") : (0, eD.c)(xD.code, JD.unlockedAt);
+       return (0, yD.jsxs)("button", {
+         type: "button",
+         className: UD()("AchievementCabinetTier", (0, SD.h)(JD.difficulty), {
+           Locked: uD,
+           Next: FD
+ ... (309 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L307-L356` → after: `L564-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L564-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/360.js#L564-L577) · [Before (L307-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/360.js#L307-L356)

```diff
-         return zO
-       }
-       static UploadDDSLevels(OO, yO, EO, kO, nO, BO) {
-         let HO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
-           wO = arguments.length > 7 ? arguments[7] : void 0,
-           bO = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
-           DO = null;
-         kO.sphericalPolynomial && (DO = []);
-         const UO = !!OO.getCaps().s3tc;
-         yO.generateMipMaps = nO;
-         const RO = new Int32Array(EO.buffer, EO.byteOffset, 31);
-         let KO, cO, FO, fO, GO, ZO, vO, JO = 0,
-           pO = 0,
-           mO = 1;
-         if (542327876 !== RO[0]) return void LO.e.Error("Invalid magic number in DDS header");
-         if (!kO.isFourCC && !kO.isRGB && !kO.isLuminance) return void LO.e.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
- ... (34 more removed lines; see GitHub link above)
+         }), [xD, dD, uD, UD]);
+         const zD = (0, kD.useRef)(null);
+         return (0, kD.useLayoutEffect)((() => {
+           if (null === FD) return;
+           const DD = zD.current;
+           if (zD.current = UD, !1 !== DD || !UD) return;
+           const JD = dD.current,
+             kD = uD.current,
+             sD = pD.current,
+             xD = null === sD || void 0 === sD ? void 0 : sD.querySelector(".AchievementCabinetBadge.Picked");
+           if (JD && kD && sD && xD) {
+             const DD = xD.getBoundingClientRect(),
+               FD = sD.getBoundingClientRect().top - DD.top;
+             FD > 0 && FD < vD(JD, kD) + DD.height && (sD.scrollTop -= FD)
```

#### 8. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L358-L359` → after: `L579-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L579-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/360.js#L579-L602) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/360.js#L358-L359)

```diff
-           default:
-             return void LO.e.Error(["Unsupported FourCC code:", (oO = KO, String.fromCharCode(255 & oO, oO >> 8 & 255, oO >> 16 & 255, oO >> 24 & 255))])
+         }), [dD, uD, pD, UD, FD]), UD
+       }({
+         cabinet: VD,
+         column: ID,
+         showcase: cD,
+         shelves: fD
+       }, YD && JD.showcase.length > 0), aD = (0, kD.useMemo)((() => (0, nD.i)(JD, bD)), [JD, bD]), {
+         after: PD
+       } = (0, pD.f)(fD, "y", `${iD}|${ND}|${aD.length>0}`), {
+         saveShowcase: lD
+       } = FD, OD = (0, qD.f)(), QD = (0, RD.c)(JD.showcase, lD && !OD ? DD => {
+         lD(DD).catch((DD => {
+           console.warn("Couldn't save the achievement showcase", DD)
+         }))
+       } : null, fD), XD = (0, kD.useMemo)((() => TD.map((DD => ({
+         set: DD,
+ ... (8 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L361-L413` → after: `L604-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L604-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/360.js#L604-L621) · [Before (L361-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/360.js#L361-L413)

```diff
-         var oO;
-         const iO = gO._ExtractLongWordOrder(RO[23]),
-           lO = gO._ExtractLongWordOrder(RO[24]),
-           TO = gO._ExtractLongWordOrder(RO[25]),
-           uO = gO._ExtractLongWordOrder(RO[26]);
-         sO && (pO = OO._getRGBABufferInternalSizedFormat(kO.textureType)), ZO = 1, RO[2] & dO && !1 !== nO && (ZO = Math.max(1, RO[7]));
-         const qO = wO || 0,
-           xO = OO.getCaps();
-         for (let LO = qO; LO < BO; LO++) {
-           for (cO = RO[4], FO = RO[3], vO = 0; vO < ZO; ++vO) {
-             if (-1 === HO || HO === vO) {
-               const zO = -1 === HO ? vO : 0;
-               if (!kO.isCompressed && kO.isFourCC) {
-                 yO.format = 5, JO = cO * FO * 4;
-                 let kO = null;
-                 if (OO._badOS || OO._badDesktopOS || !xO.textureHalfFloat && !xO.textureFloat) 128 === jO ? (kO = gO._GetFloatAsUIntRGBAArrayBuffer(cO, FO, EO.byteOffset + fO, JO, EO.buffer, zO), DO && 0 == zO && DO.push(gO._GetFloatRGBAArrayBuffer(cO, FO, EO.byteOffset + fO, JO, … [truncated]
- ... (37 more removed lines; see GitHub link above)
+       })), [JJ, FJ] = (0, kD.useState)(null !== WD), [kJ, sJ] = (0, kD.useState)((() => ({
+         withRecord: JD.hasRecord,
+         key: null !== WD && void 0 !== WD ? WD : (0, zD.r)(JD, XD[0].badges)
+       })));
+       !kJ.withRecord && JD.hasRecord && sJ({
+         withRecord: !0,
+         key: null !== WD && void 0 !== WD ? WD : (0, zD.r)(JD, XD[0].badges)
+       }), (0, kD.useEffect)((() => {
+         if (null === WD) return;
+         const DD = requestAnimationFrame((() => {
+           var DD;
+           const JD = null === (DD = fD.current) || void 0 === DD ? void 0 : DD.querySelector(".AchievementCabinetBadge.Picked");
+           null === JD || void 0 === JD || JD.scrollIntoView({
+             block: window.matchMedia(HD).matches ? "start" : "nearest"
+           })
+         }));
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L415-L427` → after: `L623-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L623-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/360.js#L623-L785) · [Before (L415-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/360.js#L415-L427)

```diff
-         DO && DO.length > 0 ? kO.sphericalPolynomial = zO.e.ConvertCubeMapToSphericalPolynomial({
-           size: RO[4],
-           right: DO[0],
-           left: DO[1],
-           up: DO[2],
-           down: DO[3],
-           front: DO[4],
-           back: DO[5],
-           format: 5,
-           type: 1,
-           gammaSpace: !1
-         }) : kO.sphericalPolynomial = void 0
-       }
+       }), []);
+       const UJ = null !== GD && void 0 !== GD ? GD : kJ.key,
+         xJ = null === UJ ? null : (0, zD.j)(wD, UJ),
+         dJ = (0, kD.useCallback)(((DD, JD) => {
+           BD(DD), DJ(null), FJ(!0), null !== JD && window.matchMedia(HD).matches && requestAnimationFrame((() => {
+             JD.scrollIntoView({
+               block: "start",
+               behavior: "smooth"
+             })
+           }))
+         }), []),
+         uJ = (0, kD.useCallback)((DD => {
+           var JD, FD, kD;
+           const sD = XD.find((JD => JD.set.scope === DD)).badges,
+             UD = null !== (JD = (0, zD.n)(sD)) && void 0 !== JD ? JD : null === (FD = sD[0]) || void 0 === FD ? void 0 : FD.key;
+           UD && (BD(UD), DJ(null)), FJ(!1), null === (kD = LD.current.get(DD)) || void 0 === kD || kD.scrollIntoView({
+ ... (147 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/361.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/361.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4)

#### 1. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/361.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/361.js#L2)

```diff
- export const ids = [360, 361];
+ export const ids = [361];
```

#### 2. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/361.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/361.js#L4)

```diff
-   55003: (OO, yO, EO) => {
+   45796: (DD, JD, FD) => {
```

#### 3. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/361.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/361.js#L6)

```diff
-       _DDSTextureLoader: () => zO
+       LegacyShaderPackCategory: () => bD
```

#### 4. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L8-L195` → after: `L8-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L8-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/361.js#L8-L38) · [Before (L8-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/361.js#L8-L195)

```diff
-     var kO = EO(42208),
-       LO = EO(54981);
-     class zO {
-       constructor() {
-         this.supportCascades = !0
-       }
-       loadCubeData(OO, yO, EO, zO) {
-         const nO = yO.IU();
-         let dO, BO = !1,
-           HO = 1e3;
-         if (Array.isArray(OO))
-           for (let kO = 0; kO < OO.length; kO++) {
-             const EO = OO[kO];
-             dO = LO.DDSTools.GetDDSInfo(EO), yO.width = dO.width, yO.height = dO.height, BO = (dO.isRGB || dO.isLuminance || dO.mipmapCount > 1) && yO.generateMipMaps, nO._unpackFlipY(dO.isCompressed), LO.DDSTools.UploadDDSLevels(nO, yO, EO, dO, BO, 6, -1, kO), dO.isFourCC || 1 ! … [truncated]
-           } else {
-             const zO = OO;
- ... (172 more removed lines; see GitHub link above)
+     var kD = FD(66),
+       sD = FD(1862),
+       UD = FD(1447),
+       xD = FD(105),
+       dD = FD(9478),
+       uD = FD(987),
+       pD = FD(5576),
+       zD = FD(9517),
+       jD = FD(9502),
+       tD = FD(5597),
+       eD = FD(9509),
+       yD = FD(5601),
+       hD = FD(7630),
+       rD = FD(9546),
+       GD = FD(44740),
+       BD = FD(9471),
+ ... (15 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L198` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/361.js#L41) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/361.js#L198)

```diff
-       return OO.charCodeAt(0) + (OO.charCodeAt(1) << 8) + (OO.charCodeAt(2) << 16) + (OO.charCodeAt(3) << 24)
+       return null !== DD && void 0 === DD.preset ? DD : null
```

#### 6. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L200-L228` → after: `L43-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L43-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/361.js#L43-L74) · [Before (L200-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/361.js#L200-L228)

```diff
-     const QO = HO("DXT1"),
-       hO = HO("DXT3"),
-       VO = HO("DXT5"),
-       tO = HO("DX10");
-     class gO {
-       static GetDDSInfo(OO) {
-         const yO = new Int32Array(OO.buffer, OO.byteOffset, 31),
-           EO = new Int32Array(OO.buffer, OO.byteOffset, 35);
-         let kO = 1;
-         yO[2] & dO && (kO = Math.max(1, yO[7]));
-         const LO = yO[21],
-           zO = LO === tO ? EO[32] : 0;
-         let nO = 0;
-         switch (LO) {
-           case 113:
-             nO = 2;
- ... (13 more removed lines; see GitHub link above)
+ 
+     function bD(DD) {
+       var JD;
+       let {
+         setApplySettingsCallback: FD
+       } = DD;
+       const {
+         t: bD
+       } = (0, UD.I)(), TD = (0, LD.e)(), [iD, mD] = (0, kD.useState)(null), [KD, ED] = (0, kD.useState)(null), [YD, MD] = (0, kD.useState)(null), [ND, aD] = (0, kD.useState)(null), [RD] = (0, kD.useState)(uD.l), [HD, oD] = (0, kD.useState)(!1), [gD, vD] = (0, kD.useState)(!0), [P … [truncated]
+         loading: wD,
+         error: WD,
+         setError: AD,
+         onFiles: DJ
+       } = (0, BD.e)((async DD => {
+         const JD = await (0, dD.loadPageShaderPackCompiler)();
+         if (!JD) return void AD(bD("shaderPack:compilerUnavailable"));
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L230-L240` → after: `L76-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L76-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/361.js#L76-L100) · [Before (L230-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/361.js#L230-L240)

```diff
-         return {
-           width: yO[4],
-           height: yO[3],
-           mipmapCount: kO,
-           isFourCC: 4 === (4 & yO[20]),
-           isRGB: 64 === (64 & yO[20]),
-           isLuminance: (yO[20] & BO) === BO,
-           isCube: 512 === (512 & yO[28]),
-           isCompressed: LO === QO || LO === hO || LO === VO,
-           dxgiFormat: zO,
-           textureType: nO
+       }(0, kD.useEffect)((() => {
+         let DD = !1;
+         return async function() {
+           const JD = (0, xD.hasUsableWebGpuAdapter)(),
+             [FD, kD] = await Promise.all([(0, tD.i)(), (0, zD.loadOwnShaderPack)()]);
+           if (DD) return;
+           mD(FD), ED(kD), lD(!0), vD(!1);
+           const sD = null !== FD ? (0, dD.loadPageShaderPackCompiler)() : null,
+             UD = await JD;
+           if (DD) return;
+           aD(UD), UD || (0, cD.i)().then((JD => {
+             DD || oD(JD)
+           }));
+           const uD = await sD;
+           if (DD) return;
+           if (MD(uD), null === FD || null === uD) return;
+ ... (9 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L242-L438` → after: `L102-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L102-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/361.js#L102-L151) · [Before (L242-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/361.js#L242-L438)

```diff
-       }
-       static _GetHalfFloatAsFloatRGBAArrayBuffer(OO, yO, EO, kO, LO, zO) {
-         const dO = new Float32Array(kO),
-           BO = new Uint16Array(LO, EO);
-         let HO = 0;
-         for (let QO = 0; QO < yO; QO++)
-           for (let yO = 0; yO < OO; yO++) {
-             const EO = 4 * (yO + QO * OO);
-             dO[HO] = (0, nO.c)(BO[EO]), dO[HO + 1] = (0, nO.c)(BO[EO + 1]), dO[HO + 2] = (0, nO.c)(BO[EO + 2]), gO.StoreLODInAlphaChannel ? dO[HO + 3] = zO : dO[HO + 3] = (0, nO.c)(BO[EO + 3]), HO += 4
-           }
-         return dO
-       }
-       static _GetHalfFloatRGBAArrayBuffer(OO, yO, EO, kO, LO, zO) {
-         if (gO.StoreLODInAlphaChannel) {
-           const dO = new Uint16Array(kO),
-             BO = new Uint16Array(LO, EO);
- ... (181 more removed lines; see GitHub link above)
+       }), []);
+       const kJ = null !== QD && void 0 !== QD ? QD : gD ? null : (0, SD.g)(iD),
+         sJ = VD(iD),
+         UJ = null !== sJ && void 0 !== sJ ? sJ : KD,
+         xJ = {
+           checking: PD,
+           webGpuUsable: ND,
+           changePending: (0, pD.b)(),
+           compiler: YD,
+           t: bD
+         };
+       return (0, CD.jsxs)("div", {
+         className: "ShaderPackCategory SettingsMenuRightInner",
+         children: [(0, CD.jsx)("div", {
+           className: "ShaderPackIntro",
+           children: bD("shaderPack:intro")
+ ... (34 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L442-L466` → after: `L154-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L154-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/361.js#L154-L204) · [Before (L442-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/361.js#L442-L466)

```diff
-                 kO && OO._uploadDataToTextureDirectly(yO, kO, LO, zO)
-               } else if (kO.isRGB) yO.type = 0, 24 === jO ? (yO.format = 4, JO = cO * FO * 3, GO = gO._GetRGBArrayBuffer(cO, FO, EO.byteOffset + fO, JO, EO.buffer, iO, lO, TO), OO._uploadDataToTextureDirectly(yO, GO, LO, zO)) : (yO.format = 5, JO = cO * FO * 4, GO = gO._GetRGBAAr … [truncated]
-               else if (kO.isLuminance) {
-                 const kO = OO._getUnpackAlignement(),
-                   nO = cO;
-                 JO = Math.floor((cO + kO - 1) / kO) * kO * (FO - 1) + nO, GO = gO._GetLuminanceArrayBuffer(cO, FO, EO.byteOffset + fO, JO, EO.buffer), yO.format = 1, yO.type = 0, OO._uploadDataToTextureDirectly(yO, GO, LO, zO)
-               } else JO = Math.max(4, cO) / 4 * Math.max(4, FO) / 4 * mO, GO = new Uint8Array(EO.buffer, EO.byteOffset + fO, JO), yO.type = 0, OO._uploadCompressedDataToTextureDirectly(yO, pO, cO, FO, GO, LO, zO)
-             }
-             fO += jO ? cO * FO * (jO / 8) : JO, cO *= .5, FO *= .5, cO = Math.max(1, cO), FO = Math.max(1, FO)
-           }
-           if (void 0 !== wO) break
-         }
-         DO && DO.length > 0 ? kO.sphericalPolynomial = zO.e.ConvertCubeMapToSphericalPolynomial({
-           size: RO[4],
-           right: DO[0],
-           left: DO[1],
- ... (9 more removed lines; see GitHub link above)
+               } else AD(bD("shaderPack:saveFailed"))
+             })) : TD(hD.$))
+           },
+           busy: gD || wD,
+           presetsDisabled: PD || !0 !== ND,
+           onlyNone: OD,
+           ownPackName: null !== (JD = null === UJ || void 0 === UJ ? void 0 : UJ.manifest.name) && void 0 !== JD ? JD : null,
+           t: bD
+         }), OD ? (0, CD.jsx)("div", {
+           className: "SettingsBoxWarning",
+           children: bD(null !== iD ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
+         }) : !1 === ND && (0, CD.jsx)("div", {
+           className: "SettingsBoxWarning",
+           children: bD(RD ? "shaderPack:needsWebGpuDisabledUntilRestart" : HD ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
+         }), null !== WD && (0, CD.jsxs)("div", {
+           className: "ShaderPackCategoryError",
+ ... (35 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/362.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/362.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46)

#### 1. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/362.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/362.js#L4)

```diff
-   55016: (OO, yO, EO) => {
+   45800: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/362.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/362.js#L6)

```diff
-       _ENVTextureLoader: () => MO
+       LegacyLobbyManageView: () => VD
```

#### 3. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L8-L1411` → after: `L8-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L8-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/362.js#L8-L69) · [Before (L8-L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/362.js#L8-L1411)

```diff
-     var kO = EO(42166),
-       LO = EO(42213),
-       zO = EO(42229),
-       nO = EO(42208),
-       dO = EO(42048),
-       BO = EO(42249),
-       HO = (EO(42353), EO(42254)),
-       QO = EO(42377),
-       hO = EO(42057),
-       VO = EO(42074),
-       tO = EO(42259),
-       gO = EO(42284),
-       wO = EO(42246),
-       bO = EO(42122),
-       DO = EO(55024);
-     let UO = (() => {
- ... (1388 more removed lines; see GitHub link above)
+     var kD = FD(66),
+       sD = FD(1902),
+       UD = FD(42447),
+       xD = FD(4173),
+       dD = FD(4177),
+       uD = FD(42306),
+       pD = FD(1319),
+       zD = FD.n(pD),
+       jD = FD(1447),
+       tD = FD(1788),
+       eD = FD(1875),
+       yD = FD(5340),
+       hD = FD(4850),
+       rD = FD(44760);
+     var GD = FD(44768),
+       BD = FD(44781),
+ ... (46 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L1413-L1420` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/362.js#L71) · [Before (L1413-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/362.js#L1413-L1420)

```diff
-       })()
-     })();
-     var TO = EO(42331);
-     TO.i, TO.c;
-     EO(55027);
-     var uO = EO(42324);
-     const qO = "image/png",
-       xO = [134, 22, 135, 150, 246, 214, 150, 54];
+       }));
```

#### 5. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L1423-L1430` → after: `L74-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L74-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/362.js#L74-L87) · [Before (L1423-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/362.js#L1423-L1430)

```diff
-       const yO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength);
-       let EO = 0;
-       for (let nO = 0; nO < xO.length; nO++)
-         if (yO.getUint8(EO++) !== xO[nO]) return cO.e.Error("Not a babylon environment map"), null;
-       let kO, LO = "";
-       for (; kO = yO.getUint8(EO++);) LO += String.fromCharCode(kO);
-       let zO = JSON.parse(LO);
-       return zO = IO(zO), zO.binaryDataPosition = EO, zO.specular && (zO.specular.lodGenerationScale = zO.specular.lodGenerationScale || .8), zO
+       let {
+         page: JD
+       } = DD;
+       const {
+         t: FD
+       } = (0, jD.I)(), kD = nD[JD];
+       return (0, fD.jsxs)(fD.Fragment, {
+         children: [(0, fD.jsx)(tD.e, {
+           name: kD.icon
+         }), " ", (0, fD.jsx)("span", {
+           className: "LobbyManagePageTitle",
+           children: FD(kD.title)
+         })]
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L2061-L2071` → after: `L92-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L92-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/362.js#L92-L233) · [Before (L2061-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/362.js#L2061-L2071)

```diff
-       let yO, EO = [];
-       return OO = class {
-         static async EncodeImageAsync(OO, yO, EO, kO, LO, nO) {
-           const dO = await VO(),
-             BO = dO.dumpEngine;
-           BO.engine.setSize(yO, EO, !0);
-           const HO = BO.engine.createRawTexture(OO, yO, EO, 5, !1, !LO, 1);
-           return BO.renderer.setViewport(), BO.renderer.applyEffectWrapper(BO.wrapper), BO.wrapper.effect._bindTexture("textureSampler", HO), BO.renderer.draw(), HO.dispose(), await new Promise(((OO, yO) => {
-             zO.i.ToBlob(dO.canvas, (EO => {
-               EO ? OO(EO) : yO(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
-             }), kO, nO)
+       const {
+         t: FD
+       } = (0, jD.I)(), {
+         pages: UD,
+         landing: xD
+       } = DD, dD = (0, kD.useRef)(null), uD = (0, kD.useRef)(null), pD = (0, kD.useRef)(null), tD = (0, kD.useRef)(new Map), [eD, GD] = (0, kD.useState)(null), BD = (0, kD.useRef)(eD), LD = (0, kD.useRef)(0), [CD, ZD] = (0, kD.useState)(UD[0]), VD = null !== eD && void 0 !== eD ? … [truncated]
+         const JD = (0, SD.b)((0, SD.d)(DD.manage.state.rules, (DD => DD.value)));
+         return Math.max(1, Math.ceil(JD.length / qD))
+       })), mD = TD.flatMap((DD => "rules" === DD ? Array(iD).fill(DD) : [DD])), KD = (0, rD.e)(1, mD.length), ED = mD.slice(0, KD), YD = new Set(ED), MD = KD < mD.length, ND = MD ? ED.filter((DD => "rules" === DD)).length * qD : 1 / 0, aD = (0, kD.useRef)(DD.focusRequest);
+       aD.current = DD.focusRequest;
+       const RD = DD => {
+           BD.current = DD, GD(DD)
+         },
+         HD = () => {
+           var DD, JD;
+           dD.current.style.scrollPaddingTop = `${null!==(DD=null===(JD=pD.current)||void 0===JD?void 0:JD.offsetHeight)&&void 0!==DD?DD:0}px`
+ ... (126 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L2073-L2120` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/362.js#L235-L236) · [Before (L2073-L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/362.js#L2073-L2120)

```diff
-         }
-       }, (() => {
-         const LO = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         yO = [QO.f], (0, kO.l)(OO, null, yO, {
-           kind: "method",
-           name: "EncodeImageAsync",
-           static: !0,
-           private: !1,
-           access: {
-             has: OO => "EncodeImageAsync" in OO,
-             get: OO => OO.EncodeImageAsync
-           },
-           metadata: LO
-         }, null, EO), LO && Object.defineProperty(OO, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
- ... (32 more removed lines; see GitHub link above)
+         })]
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L2123-L2133` → after: `L239-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L239-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/362.js#L239-L243) · [Before (L2123-L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/362.js#L2123-L2133)

```diff
-     function DO(OO, yO, EO, kO) {
-       let LO = arguments.length > 5 ? arguments[5] : void 0;
-       void 0 !== LO || kO || (LO = ""), bO(OO, yO, EO, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", LO, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.len … [truncated]
-         kO && kO(OO)
-       }))
-     }
- 
-     function UO() {
-       hO && (hO?.then((OO => {
-         OO.canvas instanceof HTMLCanvasElement && OO.canvas.remove(), OO.dumpEngine && (OO.dumpEngine.engine.dispose(), OO.dumpEngine.renderer.dispose(), OO.dumpEngine.wrapper.dispose())
-       })), hO = null)
+     function ZD(DD) {
+       return void 0 === (null === DD || void 0 === DD ? void 0 : DD.page) ? null : {
+         page: DD.page,
+         seq: DD.seq
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L2143-L2146` → after: `L246-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L246-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/362.js#L246-L275) · [Before (L2143-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/362.js#L2143-L2146)

```diff
-     function cO() {
-       if (KO) return;
-       KO = !0;
-       zO.i.DumpData = DO, zO.i.DumpDataAsync = bO, zO.i.DumpFramebuffer = wO
+     function VD(DD) {
+       let {
+         leaderboard: JD
+       } = DD;
+       const FD = (0, uD.e)(),
+         pD = (0, dD.f)((0, UD.c)()),
+         zD = (0, xD.l)(),
+         [jD, tD] = (0, kD.useState)((() => ZD(zD))),
+         [eD, yD] = (0, kD.useState)(null);
+       return (0, kD.useEffect)((() => {
+         null === zD && (0, sD.reportAnalyticsClick)({
+           id: "lobby_manage.open",
+           value: "menu_tab"
+         })
+       }), []), (0, kD.useEffect)((() => {
+         null !== zD && (tD((DD => (null === DD || void 0 === DD ? void 0 : DD.seq) === zD.seq ? DD : ZD(zD))), void 0 !== zD.focusName && "players" === zD.page ? yD({
+ ... (14 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/363.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/363.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a)

#### 1. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/363.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/363.js#L4)

```diff
-   54995: (OO, yO, EO) => {
+   55414: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/363.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/363.js#L6)

```diff
-       _IESTextureLoader: () => dO
+       default: () => kk
```

#### 3. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8` → after: `L8-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/363.js#L8-L173) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/363.js#L8)

```diff
-     var kO = EO(42229);
+     var kD = FD(55423),
+       sD = FD(55479),
+       UD = FD(55487),
+       xD = FD(66),
+       dD = FD(84),
+       uD = FD(55508),
+       pD = FD(55517),
+       zD = FD(7511),
+       jD = FD(55524),
+       tD = FD(2677),
+       eD = FD(55527),
+       yD = FD(55543),
+       hD = FD.n(yD),
+       rD = FD(55494),
+       GD = FD(55502),
+       BD = FD(1875),
+ ... (150 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L11` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/363.js#L176) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/363.js#L11)

```diff
-       return OO.split(" ").filter((OO => "" !== OO)).map((OO => parseFloat(OO)))
+       return DD.field(WD)
```

#### 5. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L14-L17` → after: `L213-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L213-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/363.js#L213-L376) · [Before (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/363.js#L14-L17)

```diff
-     function zO(OO, yO, EO) {
-       for (; EO.length !== yO;) {
-         const yO = LO(OO.lines[OO.index++]);
-         EO.push(...yO)
+     function UJ(DD, JD) {
+       const FD = (0, xD.useRef)(null);
+       (0, xD.useEffect)((() => {
+         var DD;
+         (null === (DD = FD.current) || void 0 === DD ? void 0 : DD.path) !== JD && (FD.current = null)
+       }), [JD]);
+       const kD = DD => {
+         var kD;
+         const sD = FD.current;
+         if (null === DD || void 0 === DD || !DD.dom.isConnected || !sD || sD.path !== JD) return;
+         FD.current = null;
+         const {
+           ej: xD
+         } = sD;
+         if (xD && null !== xD.text && performance.now() - xD.at < sJ) {
+           const JD = function(DD, JD) {
+ ... (148 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L22-L26` → after: `L444-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L444-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/363.js#L444-L885) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/363.js#L22-L26)

```diff
-       let LO = 0,
-         zO = 0,
-         nO = 0,
-         dO = 0,
-         BO = 0,
+       const kD = FD.get(DD);
+       return void 0 === kD ? JD("codeEditorWhatRan:waitsForUnknown") : JD("codeEditorWhatRan:waitsFor", {
+         when: kD
+       })
+     }
+     const cJ = 1e3,
+       CJ = 3e3,
+       ZJ = ZD.C.define(),
+       VJ = ZD.G.define({
+         create: () => null,
+         update(DD, JD) {
+           for (const FD of JD.effects) FD.is(ZJ) && (DD = FD.value);
+           return DD
+         }
+       });
+ 
+ ... (426 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L28-L44` → after: `L887-L1414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L887-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/363.js#L887-L1414) · [Before (L28-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/363.js#L28-L44)

```diff
-       for (let kO = 0; kO < OO.numberOfHorizontalAngles - 1; kO++)
-         if (EO < OO.horizontalAngles[kO + 1] || kO === OO.numberOfHorizontalAngles - 2) {
-           zO = kO, nO = OO.horizontalAngles[kO], dO = OO.horizontalAngles[kO + 1];
-           break
-         } for (let kO = 0; kO < OO.numberOfVerticalAngles - 1; kO++)
-         if (yO < OO.verticalAngles[kO + 1] || kO === OO.numberOfVerticalAngles - 2) {
-           LO = kO, BO = OO.verticalAngles[kO], HO = OO.verticalAngles[kO + 1];
-           break
-         } const QO = dO - nO,
-         hO = HO - BO;
-       if (0 === hO) return 0;
-       const VO = 0 === QO ? 0 : (EO - nO) / QO,
-         tO = (yO - BO) / hO,
-         gO = 0 === QO ? zO : zO + 1,
-         wO = (0, kO.h)(OO.candelaValues[zO][LO], OO.candelaValues[gO][LO], VO),
-         bO = (0, kO.h)(OO.candelaValues[zO][LO + 1], OO.candelaValues[gO][LO + 1], VO);
- ... (1 more removed lines; see GitHub link above)
+       for (; UD < DD.length;) {
+         const dD = DD[UD];
+         if ("\n" === dD) sD++, UD++;
+         else if ("/" === dD && "/" === DD[UD + 1]) UD = DD.indexOf("\n", UD), UD = -1 === UD ? DD.length : UD;
+         else if ("/" === dD && "*" === DD[UD + 1]) {
+           const JD = DD.indexOf("*/", UD + 2),
+             FD = -1 === JD ? DD.length : JD + 2;
+           sD += DD.slice(UD, FD).split("\n").length - 1, UD = FD
+         } else if ("'" === dD || '"' === dD || "`" === dD) {
+           const {
+             end: JD
+           } = xF(DD, UD);
+           sD += DD.slice(UD, JD).split("\n").length - 1, UD = JD
+         } else if ("{" === dD) kD.push(UD++);
+         else if ("}" === dD) {
+           const DD = kD.pop();
+ ... (512 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L48` → after: `L1433-L1530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1433-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/363.js#L1433-L1530) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/363.js#L48)

```diff
-         this.supportCascades = !1
+         this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((DD => {
+           for (const kD of DD) {
+             var JD, FD;
+             if (kD.isIntersecting) null === (JD = this.observer) || void 0 === JD || JD.unobserve(kD.target), null === (FD = this.callbacks.get(kD.target)) || void 0 === FD || FD()
+           }
+         })), this.whenVisible = (DD, JD) => {
+           this.observer ? (this.callbacks.set(DD, JD), this.observer.observe(DD)) : JD()
+         }
+       }
+       disconnect() {
+         var DD;
+         null === (DD = this.observer) || void 0 === DD || DD.disconnect()
+       }
+     }
+     var MF = FD(1349);
+     const NF = new Set(["(", "{", "[", "<"]),
+ ... (82 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L50-L51` → after: `L1532-L1553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1532-L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/363.js#L1532-L1553) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/363.js#L50-L51)

```diff
-       loadCubeData() {
-         throw ".ies not supported in Cube."
+     }
+ 
+     function WF(DD, JD, FD) {
+       return kD => {
+         var sD;
+         if (!JD) return [];
+         const UD = null === (sD = kD.selection.xt[0]) || void 0 === sD ? void 0 : sD.head;
+         if (void 0 === UD) return [];
+         const xD = DD.languageService.getSignatureHelpItems(FD, UD, {});
+         if (!xD || !xD.items.length) return [];
+         const dD = xD.applicableSpan.start - xD.items[0].prefixDisplayParts.map((DD => DD.text)).join("").length,
+           uD = xD.applicableSpan.start,
+           pD = kD.doc.lineAt(UD),
+           zD = pD.from,
+           jD = Math.min(pD.to, UD);
+         let tD, eD;
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L53-L54` → after: `L1555-L1565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1555-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/363.js#L1555-L1565) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/363.js#L53-L54)

```diff
-       loadData(OO, yO, EO) {
-         const kO = function(OO) {
+     }
+ 
+     function AF(DD, JD) {
+       return (FD, kD, sD) => {
+         const UD = DD.languageService.getQuickInfoAtPosition(JD, kD);
+         if (!UD) return [];
+         const xD = UD.textSpan.start,
+           dD = UD.textSpan.start + UD.textSpan.length;
+         if (kD < xD || kD >= dD) return [];
+         if (UD.kind === hD().ScriptElementKind.memberFunctionElement || UD.kind === hD().ScriptElementKind.variableElement && "declare" === UD.kindModifiers) {
+           const DD = UD.displayParts.findIndex((DD => "space" === DD.kind)); - 1 !== DD && (UD.displayParts = UD.displayParts.slice(DD));
```

#### 11. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L56-L57` → after: `L1567-L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1567-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/363.js#L1567-L1570) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/363.js#L56-L57)

```diff
-               lines: new TextDecoder("utf-8").decode(OO).split("\n"),
-               index: 0
+               prefixDisplayParts: [],
+               parameters: [],
+               suffixDisplayParts: [],
+               documentation: []
```

#### 12. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L59-L65` → after: `L1572-L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1572-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/363.js#L1572-L1714) · [Before (L59-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/363.js#L59-L65)

```diff
-             EO = {
-               version: yO.lines[0],
-               candelaValues: [],
-               horizontalAngles: [],
-               verticalAngles: [],
-               numberOfHorizontalAngles: 0,
-               numberOfVerticalAngles: 0
+             FD = UD.displayParts.findIndex((DD => "punctuation" === DD.kind && "(" === DD.text)); - 1 !== FD && (JD.prefixDisplayParts = UD.displayParts.slice(0, FD + 1), UD.displayParts = UD.displayParts.slice(FD + 1));
+           const kD = UD.displayParts.findLastIndex((DD => "punctuation" === DD.kind && ")" === DD.text)); - 1 !== kD && (JD.suffixDisplayParts = UD.displayParts.slice(kD), UD.displayParts = UD.displayParts.slice(0, kD));
+           let sD = 0,
+             uD = [];
+           for (const xD of UD.displayParts)
+             if (NF.has(xD.text) ? sD++ : aF.has(xD.text) && sD--, "lineBreak" !== xD.kind) {
+               if ("space" === xD.kind) {
+                 if (0 === uD.length) continue;
+                 uD.push({
+                   kind: "space",
+                   text: " "
+                 })
+               } else uD.push(xD);
+               0 === sD && "," === xD.text && (JD.parameters.push({
+                 displayParts: uD
+               }), uD = [])
+ ... (127 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L67-L88` → after: `L1716-L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1716-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/363.js#L1716-L1778) · [Before (L67-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/363.js#L67-L88)

```diff
-           for (yO.index = 1; yO.lines.length > 0 && !yO.lines[yO.index].includes("TILT=");) yO.index++;
-           yO.lines[yO.index].includes("INCLUDE"), yO.index++;
-           const kO = LO(yO.lines[yO.index++]);
-           EO.numberOfLights = kO[0], EO.lumensPerLamp = kO[1], EO.numberOfVerticalAngles = kO[3], EO.numberOfHorizontalAngles = kO[4], EO.photometricType = kO[5], EO.unitsType = kO[6], EO.width = kO[7], EO.length = kO[8], EO.height = kO[9], yO.index++;
-           for (let LO = 0; LO < EO.numberOfHorizontalAngles; LO++) EO.candelaValues[LO] = [];
-           zO(yO, EO.numberOfVerticalAngles, EO.verticalAngles), zO(yO, EO.numberOfHorizontalAngles, EO.horizontalAngles);
-           for (let LO = 0; LO < EO.numberOfHorizontalAngles; LO++) zO(yO, EO.numberOfVerticalAngles, EO.candelaValues[LO]);
-           let dO = -1;
-           for (let LO = 0; LO < EO.numberOfHorizontalAngles; LO++)
-             for (let OO = 0; OO < EO.numberOfVerticalAngles; OO++) dO = Math.max(dO, EO.candelaValues[LO][OO]);
-           if (dO > 0)
-             for (let LO = 0; LO < EO.numberOfHorizontalAngles; LO++)
-               for (let OO = 0; OO < EO.numberOfVerticalAngles; OO++) EO.candelaValues[LO][OO] /= dO;
-           const BO = 180,
-             HO = 360,
-             QO = new Float32Array(64800),
- ... (6 more removed lines; see GitHub link above)
+             for (const [JD, FD] of Object.entries(DD)) {
+               const DD = OF(JD);
+               UD.set(DD, FD || "\n"), xD.push(DD)
+             }
+             const sD = OF(null !== kD && void 0 !== kD ? kD : SD.g);
+             UD.has(sD) ? UD.set(sD, FD || "\n") : (UD.set(sD, FD || "\n"), xD.push(sD)), UD.set("/node_modules/@bloxd/index.d.ts", zD.default), xD.push("/node_modules/@bloxd/index.d.ts");
+             for (const JD of Object.values(LD.g)) {
+               UD.set(JD.typesVfsPath, JD.types), xD.push(JD.typesVfsPath);
+               for (const [DD, FD] of Object.entries(JD.files)) {
+                 const kD = `/plugin-preview/${JD.name}/${DD}`;
+                 UD.set(kD, FD || "\n"), xD.push(kD)
+               }
+             }
+           } else UD.set(lF, FD || "\n"), xD.push(lF);
+           UD.set("/globals.d.ts", DD ? pD.c : uD.e), UD.set("/lib.d.ts", jD.e), xD.push("/globals.d.ts", "/lib.d.ts");
+           const dD = eD.b(UD),
+ ... (47 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L90-L93` → after: `L1780-L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1780-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/363.js#L1780-L1815) · [Before (L90-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/363.js#L90-L93)

```diff
-           return {
-             width: 180,
-             height: 1,
-             data: QO
+         }), !0
+       })), () => {
+         rJ.current = null, SJ.current = null, sJ(null)
+       })), [sJ, DJ]);
+       const KJ = JD ? DJ ? null : null !== WD && void 0 !== WD ? WD : SD.g : wJ.c,
+         EJ = UJ(rJ, KJ);
+       uJ(rJ, yD), (0, qD.f)("FormatCode", (() => {
+         if (!zJ || !rJ.current || DJ) return;
+         const {
+           Vj: DD,
+           fsMap: FD
+         } = zJ, kD = DD.getSourceFile(mJ).getFullText();
+         let sD = 0;
+         if (JD && wD)
+           for (const [JD, dD] of Object.entries(wD)) JD !== (null !== WD && void 0 !== WD ? WD : SD.g) && (sD += dD.length);
+         const UD = function(DD, JD, FD, kD, sD) {
+ ... (20 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L95-L100` → after: `L1817-L2088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1817-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/363.js#L1817-L2088) · [Before (L95-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/363.js#L95-L100)

```diff
-         }(new Uint8Array(OO.buffer, OO.byteOffset, OO.byteLength));
-         EO(kO.width, kO.height, !!yO.useMipMaps, !1, (() => {
-           const OO = yO.IU();
-           yO.type = 1, yO.format = 6, yO._gammaSpace = !1, OO._uploadDataToTextureDirectly(yO, kO.data)
-         }))
-       }
+         }), iF(DD, mJ, xD), dD(xD))
+       }));
+       const YJ = (0, xD.useMemo)((() => {
+         if (!zJ) return [];
+         const {
+           Vj: DD,
+           fsMap: FD
+         } = zJ;
+         ! function(DD, JD, FD, kD) {
+           if (DD.getSourceFile(FD)) return;
+           const sD = kD || "\n";
+           JD.set(FD, sD), DD.createFile(FD, sD)
+         }(DD, FD, mJ, (DJ ? cJ.current : IJ.current) || "\n");
+         const xD = JD && QF(DJ ? null !== JJ && void 0 !== JJ ? JJ : "index.ts" : WD),
+           dD = [(0, sD.d)({
+             jsx: !1,
+ ... (256 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/364.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/364.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e)

#### 1. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/364.js#L4-L12) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/364.js#L4-L6)

```diff
-   55009: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       _BasisTextureLoader: () => UO
+   55423: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => mJ,
+       d: () => IJ,
+       h: () => BJ,
+       k: () => uD,
+       n: () => KJ,
+       p: () => pD,
+       t: () => tJ
```

#### 2. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L8-L11` → after: `L14-L14267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L14-L14267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/364.js#L14-L14267) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/364.js#L8-L11)

```diff
-     var kO, LO = EO(42358),
-       zO = EO(42079),
-       nO = EO(44404),
-       dO = EO(42048);
+     var kD = FD(55429),
+       sD = FD(55436),
+       UD = FD(55459);
+     class xD {
+       constructor(DD, JD, FD, kD) {
+         this.state = DD, this.pos = JD, this.explicit = FD, this.view = kD, this.abortListeners = [], this.abortOnDocChange = !1
+       }
+       tokenBefore(DD) {
+         let JD = (0, UD.tb)(this.state).resolveInner(this.pos, -1);
+         for (; JD && DD.indexOf(JD.name) < 0;) JD = JD.parent;
+         return JD ? {
+           from: JD.from,
+           to: this.pos,
+           text: this.state.sliceDoc(JD.from, this.pos),
+           type: JD.type
+         } : null
+ ... (14238 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L13-L23` → after: `L14269-L14538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR14269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L14269-L14538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/364.js#L14269-L14538) · [Before (L13-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/364.js#L13-L23)

```diff
-     function BO() {
-       const OO = 0,
-         yO = 1,
-         EO = 2,
-         kO = 3,
-         LO = 6,
-         zO = 8,
-         nO = 9,
-         dO = 10,
-         BO = 14;
-       let HO = null;
+     function GD(DD, JD, FD, kD) {
+       switch (DD) {
+         case -2:
+           return FD < JD;
+         case -1:
+           return kD >= JD && FD < JD;
+         case 0:
+           return FD < JD && kD > JD;
+         case 1:
+           return FD <= JD && kD > JD;
+         case 2:
+           return kD > JD;
+         case 4:
+           return !0
+       }
+     }
+ ... (254 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L25-L28` → after: `L14540-L14642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR14540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L14540-L14642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/364.js#L14540-L14642) · [Before (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/364.js#L25-L28)

```diff
-       function QO(OO, yO, EO, kO, LO) {
-         const zO = OO.getImageTranscodedSizeInBytes(yO, EO, kO);
-         let nO = new Uint8Array(zO);
-         if (!OO.transcodeImage(nO, yO, EO, kO, 1, 0)) return null;
+     function cD(DD) {
+       if (!DD.length) return null;
+       let JD = 0,
+         FD = DD[0];
+       for (let UD = 1; UD < DD.length; UD++) {
+         let kD = DD[UD];
+         (kD.from > FD.from || kD.to < FD.to) && (FD = kD, JD = UD)
+       }
+       let kD = FD instanceof SD && FD.index < 0 ? null : FD.parent,
+         sD = DD.slice();
+       return kD ? sD[JD] = kD : sD.splice(JD, 1), new CD(sD, FD)
+     }
+     class CD {
+       constructor(DD, JD) {
+         this.heads = DD, this.node = JD
+       }
+ ... (87 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L30-L43` → after: `L14644-L15047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR14644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L14644-L15047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/364.js#L14644-L15047) · [Before (L30-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/364.js#L30-L43)

```diff
-           nO = function(OO, yO, EO, kO) {
-             const LO = new Uint16Array(4),
-               zO = new Uint16Array(EO * kO),
-               nO = EO / 4,
-               dO = kO / 4;
-             for (let BO = 0; BO < dO; BO++)
-               for (let kO = 0; kO < nO; kO++) {
-                 const dO = yO + 8 * (BO * nO + kO);
-                 LO[0] = OO[dO] | OO[dO + 1] << 8, LO[1] = OO[dO + 2] | OO[dO + 3] << 8, LO[2] = (2 * (31 & LO[0]) + 1 * (31 & LO[1])) / 3 | (2 * (2016 & LO[0]) + 1 * (2016 & LO[1])) / 3 & 2016 | (2 * (63488 & LO[0]) + 1 * (63488 & LO[1])) / 3 & 63488, LO[3] = (2 * (31 & LO[1]) +  … [truncated]
-                 for (let yO = 0; yO < 4; yO++) {
-                   const nO = OO[dO + 4 + yO];
-                   let HO = (4 * BO + yO) * EO + 4 * kO;
-                   zO[HO++] = LO[3 & nO], zO[HO++] = LO[nO >> 2 & 3], zO[HO++] = LO[nO >> 4 & 3], zO[HO] = LO[nO >> 6 & 3]
-                 }
+           if (DD > 0) {
+             if (this.index < kD.buffer.buffer.length) return !1
+           } else
+             for (let DD = 0; DD < this.index; DD++)
+               if (kD.buffer.buffer[DD + 3] < this.index) return !1;
+           ({
+             index: JD,
+             parent: FD
+           } = kD)
+         } else({
+           index: JD,
+           _parent: FD
+         } = this._tree);
+         for (; FD;
+           ({
+             index: JD,
+ ... (388 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L46` → after: `L15094-L15439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR15094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L15094-L15439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/364.js#L15094-L15439) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/364.js#L46)

```diff
-           }(nO, 0, OO.getImageWidth(yO, EO) + 3 & -4, OO.getImageHeight(yO, EO) + 3 & -4)
+           }(UD, tD.tags);
+         if (eD && (jD && (jD += " "), jD += eD, 1 == tD.mode && (sD += (sD ? " " : "") + eD)), this.startSpan(Math.max(JD, dD), jD), tD.opaque) return;
+         let yD = DD.tree && DD.tree.prop(kD.h.mounted);
+         if (yD && yD.overlay) {
+           let kD = DD.node.enter(yD.overlay[0].from + dD, 1),
+             xD = this.highlighters.filter((DD => !DD.scope || DD.scope(yD.tree.type))),
+             pD = DD.firstChild();
+           for (let zD = 0, tD = dD;; zD++) {
+             let eD = zD < yD.overlay.length ? yD.overlay[zD] : null,
+               hD = eD ? eD.from + dD : uD,
+               rD = Math.max(JD, tD),
+               GD = Math.min(FD, hD);
+             if (rD < GD && pD)
+               for (; DD.from < GD && (this.highlightRange(DD, rD, GD, sD, UD), this.startSpan(Math.min(GD, DD.to), jD), !(DD.to >= hD) && DD.nextSibling()););
+             if (!eD || hD > FD) break;
+             tD = eD.to + dD, tD > JD && (this.highlightRange(kD.cursor(), Math.max(JD, eD.from + dD), Math.min(FD, tD), "", xD), this.startSpan(Math.min(FD, tD), jD))
+ ... (330 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L50-L57` → after: `L15442-L15470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR15442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L15442-L15470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/364.js#L15442-L15470) · [Before (L50-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/364.js#L50-L57)

```diff
-       onmessage = hO => {
-         if ("init" === hO.data.action) {
-           if (hO.data.url) try {
-             importScripts(hO.data.url)
-           } catch (VO) {
-             postMessage({
-               action: "error",
-               error: VO
+       return null
+     }
+ 
+     function GD(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JD.selection.xt,
+         kD = [],
+         sD = -1;
+       DD: for (let {
+           from: UD,
+           to: xD
+         }
+         of FD) {
+         let DD, FD = kD.length,
+           dD = 1e9;
+         for (let uD = UD; uD <= xD;) {
+           let FD = JD.doc.lineAt(uD);
+ ... (13 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L60-L64` → after: `L15473-L15511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR15473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L15473-L15511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/364.js#L15473-L15511) · [Before (L60-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/364.js#L60-L64)

```diff
-           HO || (HO = BASIS({
-             wasmBinary: hO.data.wasmBinary
-           })), null !== HO && HO.then((OO => {
-             BASIS = OO, OO.initializeBasis(), postMessage({
-               action: "init"
+           uD = FD.to + 1
+         }
+         if (dD < 1e9)
+           for (let JD = FD; JD < kD.length; JD++) kD[JD].indent < kD[JD].line.text.length && (kD[JD].indent = dD);
+         kD.length == FD + 1 && (kD[FD].single = !0)
+       }
+       if (2 != DD && kD.some((DD => DD.comment < 0 && (!DD.empty || DD.single)))) {
+         let DD = [];
+         for (let {
+             line: JD,
+             token: sD,
+             indent: UD,
+             empty: xD,
+             single: dD
+           }
+           of kD) !dD && xD || DD.push({
+ ... (23 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L66-L98` → after: `L15513-L15671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR15513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L15513-L15671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/364.js#L15513-L15671) · [Before (L66-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/364.js#L66-L98)

```diff
-           }))
-         } else if ("transcode" === hO.data.action) {
-           const HO = hO.data.config,
-             VO = hO.data.imageData,
-             tO = new BASIS.BasisFile(VO),
-             gO = function(OO) {
-               const yO = OO.getHasAlpha(),
-                 EO = OO.getNumImages(),
-                 kO = [];
-               for (let LO = 0; LO < EO; LO++) {
-                 const yO = {
-                     levels: []
-                   },
-                   EO = OO.getNumLevels(LO);
-                 for (let kO = 0; kO < EO; kO++) {
-                   const EO = {
- ... (17 more removed lines; see GitHub link above)
+           } return {
+           changes: DD
+         }
+       }
+       return null
+     }
+     const BD = xD.d.define(),
+       LD = xD.d.define(),
+       SD = xD.o.define(),
+       fD = xD.o.define({
+         combine: DD => (0, xD.P)(DD, {
+           minDepth: 100,
+           newGroupDelay: 500,
+           joinToEvent: (DD, JD) => JD
+         }, {
+           minDepth: Math.max,
+ ... (143 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L100-L117` → after: `L15673-L15677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR15673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L15673-L15677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/364.js#L15673-L15677) · [Before (L100-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/364.js#L100-L117)

```diff
-           null === wO && (bO = !0, wO = gO.hasAlpha ? kO : EO);
-           let DO = !0;
-           tO.startTranscoding() || (DO = !1);
-           const UO = [];
-           for (let OO = 0; OO < gO.images.length && DO; OO++) {
-             const yO = gO.images[OO];
-             if (void 0 === HO.loadSingleImage || HO.loadSingleImage === OO) {
-               let EO = yO.levels.length;
-               !1 === HO.loadMipmapLevels && (EO = 1);
-               for (let kO = 0; kO < EO; kO++) {
-                 const EO = yO.levels[kO],
-                   LO = QO(tO, OO, kO, wO, bO);
-                 if (!LO) {
-                   DO = !1;
-                   break
-                 }
- ... (2 more removed lines; see GitHub link above)
+           return DD.iterChangedRanges(((DD, JD) => FD.push(DD, JD))), JD.iterChangedRanges(((DD, JD, sD, UD) => {
+             for (let xD = 0; xD < FD.length;) {
+               let DD = FD[xD++],
+                 JD = FD[xD++];
+               UD >= DD && sD <= JD && (kD = !0)
```

#### 11. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L119-L129` → after: `L15679-L15718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR15679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L15679-L15718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/364.js#L15679-L15718) · [Before (L119-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/364.js#L119-L129)

```diff
-           }
-           tO.close(), tO.delete(), bO && (wO = -1), DO ? postMessage({
-             action: "transcode",
-             success: DO,
-             id: hO.data.id,
-             fileInfo: gO,
-             format: wO
-           }, UO) : postMessage({
-             action: "transcode",
-             success: DO,
-             id: hO.data.id
+           })), kD
+         }(dD.changes, DD.changes)) || "input.type.compose" == FD) ? bD(UD, UD.length - 1, kD.minDepth, new VD(DD.changes.compose(dD.changes), TD(xD.C.mapEffects(DD.effects, dD.changes), dD.effects), dD.mapped, dD.startSelection, iD)) : bD(UD, UD.length, kD.minDepth, DD), new aD(U … [truncated]
+       }
+       addSelection(DD, JD, FD, kD) {
+         let sD = this.done.length ? this.done[this.done.length - 1].selectionsAfter : iD;
+         return sD.length > 0 && JD - this.prevTime < kD && FD == this.prevUserEvent && FD && /^select($|\.)/.test(FD) && (UD = sD[sD.length - 1], xD = DD, UD.xt.length == xD.xt.length && 0 === UD.xt.filter(((DD, JD) => DD.empty != xD.xt[JD].empty)).length) ? this : new aD(KD(this … [truncated]
+         var UD, xD
+       }
+       addMapping(DD) {
+         return new aD(YD(this.done, DD), YD(this.undone, DD), this.prevTime, this.prevUserEvent)
+       }
+       pop(DD, JD, FD) {
+         let kD = 0 == DD ? this.done : this.undone;
+         if (0 == kD.length) return null;
+         let sD = kD[kD.length - 1],
+           UD = sD.selectionsAfter[0] || (sD.startSelection ? sD.startSelection.map(sD.changes.invertedDesc, 1) : JD.selection);
+ ... (24 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L133-L147` → after: `L15723-L15875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR15723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L15723-L15875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/364.js#L15723-L15875) · [Before (L133-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/364.js#L133-L147)

```diff
-     }! function(OO) {
-       OO[OO.cTFETC1 = 0] = "cTFETC1", OO[OO.cTFETC2 = 1] = "cTFETC2", OO[OO.cTFBC1 = 2] = "cTFBC1", OO[OO.cTFBC3 = 3] = "cTFBC3", OO[OO.cTFBC4 = 4] = "cTFBC4", OO[OO.cTFBC5 = 5] = "cTFBC5", OO[OO.cTFBC7 = 6] = "cTFBC7", OO[OO.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", OO[OO.cTFPVR … [truncated]
-     }(kO || (kO = {}));
-     const HO = {
-       JSModuleURL: `${LO.i._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
-       WasmModuleURL: `${LO.i._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
-     };
-     let QO = null,
-       hO = null,
-       VO = 0;
-     const tO = async () => (QO || (QO = new Promise(((OO, yO) => {
-       hO ? OO(hO) : LO.i.LoadFileAsync(LO.i.GetBabylonScriptURL(HO.WasmModuleURL)).then((EO => {
-         if ("function" !== typeof URL) return yO("Basis transcoder requires an environment with a URL constructor");
-         const kO = URL.createObjectURL(new Blob([`(${BO})()`], {
-           type: "application/javascript"
+     }
+     aD.empty = new aD(iD, iD);
+     const RD = [{
+       key: "Mod-z",
+       run: ID,
+       preventDefault: !0
+     }, {
+       key: "Mod-y",
+       mac: "Mod-Shift-z",
+       run: cD,
+       preventDefault: !0
+     }, {
+       linux: "Ctrl-Shift-z",
+       run: cD,
+       preventDefault: !0
+     }, {
+ ... (137 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L149-L168` → after: `L15877-L16134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR15877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L15877-L16134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/364.js#L15877-L16134) · [Before (L149-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/364.js#L149-L168)

```diff
-         hO = new Worker(kO), async function(OO, yO, EO) {
-           return await new Promise(((kO, zO) => {
-             const nO = yO => {
-               "init" === yO.data.action ? (OO.removeEventListener("message", nO), kO(OO)) : "error" === yO.data.action && zO(yO.data.error || "error initializing worker")
-             };
-             OO.addEventListener("message", nO), OO.postMessage({
-               action: "init",
-               url: EO ? LO.i.GetBabylonScriptURL(EO) : void 0,
-               wasmBinary: yO
-             }, [yO])
-           }))
-         }(hO, EO, HO.JSModuleURL).then(OO, yO)
-       })).catch(yO)
-     }))), await QO), gO = async (OO, yO) => {
-       const EO = OO instanceof ArrayBuffer ? new Uint8Array(OO) : OO;
-       return await new Promise(((OO, kO) => {
- ... (4 more removed lines; see GitHub link above)
+       return !!kD && (JD(oD(DD, sD)), !0)
+     }
+ 
+     function uJ(DD, JD) {
+       let FD = HD(DD.state.selection, (DD => {
+         let FD = JD(DD);
+         return xD.j.range(DD.anchor, FD.head, FD.goalColumn, FD.bidiLevel || void 0, FD.assoc)
+       }));
+       return !FD.eq(DD.state.selection) && (DD.dispatch(oD(DD.state, FD)), !0)
+     }
+ 
+     function pJ(DD, JD) {
+       return uJ(DD, (FD => DD.moveByChar(FD, JD)))
+     }
+     const zJ = DD => pJ(DD, !lD(DD)),
+       jJ = DD => pJ(DD, lD(DD));
+ ... (242 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L170-L181` → after: `L16136-L16184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR16136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L16136-L16184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/364.js#L16136-L16184) · [Before (L170-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/364.js#L170-L181)

```diff
-           hO.addEventListener("message", zO);
-           const nO = new Uint8Array(EO.byteLength);
-           nO.set(new Uint8Array(EO.buffer, EO.byteOffset, EO.byteLength)), hO.postMessage({
-             action: "transcode",
-             id: LO,
-             imageData: nO,
-             config: yO,
-             ignoreSupportedFormats: false
-           }, [nO.buffer])
-         }), (OO => {
-           kO(OO)
-         }))
+             let FD, kD = (0, uD.tb)(DD).resolveInner(JD),
+               sD = kD.childBefore(JD),
+               UD = kD.childAfter(JD);
+             return sD && UD && sD.to <= JD && UD.from >= JD && (FD = sD.type.prop(pD.h.closedBy)) && FD.indexOf(UD.name) > -1 && DD.doc.lineAt(sD.to).from == DD.doc.lineAt(UD.from).from && !/\S/.test(DD.sliceDoc(sD.to, UD.from)) ? {
+               from: sD.to,
+               to: UD.from
+             } : null
+           }(FD, kD);
+           DD && (kD = sD = (sD <= UD.to ? UD : FD.doc.lineAt(sD)).to);
+           let zD = new uD.f(FD, {
+               simulateBreak: kD,
+               simulateDoubleBreak: !!dD
+             }),
+             jD = (0, uD.R)(zD, kD);
+           for (null == jD && (jD = (0, xD.S)(/^\s*/.exec(FD.doc.lineAt(kD).text)[0], FD.tabSize)); sD < UD.to && /\s/.test(UD.text[sD - UD.from]);) sD++;
+           dD ? ({
+ ... (33 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L183-L196` → after: `L16186-L16768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR16186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L16186-L16768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/364.js#L16186-L16768) · [Before (L183-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/364.js#L183-L196)

```diff
-     }, wO = (OO, yO) => {
-       let EO = yO._gl?.TEXTURE_2D;
-       OO.isCube && (EO = yO._gl?.TEXTURE_CUBE_MAP), yO._bindTextureDirectly(EO, OO, !0)
-     }, bO = (OO, yO) => {
-       const EO = OO.IU();
-       for (let LO = 0; LO < yO.fileInfo.images.length; LO++) {
-         const BO = yO.fileInfo.images[LO].levels[0];
-         if (OO._invertVScale = OO.invertY, -1 === yO.format || yO.format === kO.cTFRGB565)
-           if (OO.type = 10, OO.format = 4, !EO._features.basisNeedsPOT || Math.log2(BO.width) % 1 === 0 && Math.log2(BO.height) % 1 === 0) OO._invertVScale = !OO.invertY, OO.width = BO.width + 3 & -4, OO.height = BO.height + 3 & -4, OO.samplingMode = 2, wO(OO, EO), EO._uploadData … [truncated]
-           else {
-             const yO = new dO.e(EO, 2);
-             OO._invertVScale = OO.invertY, yO.type = 10, yO.format = 4, yO.width = BO.width + 3 & -4, yO.height = BO.height + 3 & -4, wO(yO, EO), EO._uploadDataToTextureDirectly(yO, new Uint16Array(BO.transcodedPixels.buffer), LO, 0, 4, !0), EO._rescaleTexture(yO, OO, EO.scenes[0 … [truncated]
-               EO._releaseTexture(yO), wO(OO, EO)
-             }))
+     }
+     const NJ = DD => {
+         let {
+           state: JD,
+           dispatch: FD
+         } = DD;
+         return !JD.readOnly && (FD(JD.update(MJ(JD, ((DD, FD) => {
+           FD.push({
+             from: DD.from,
+             insert: JD.facet(uD.db)
+           })
+         })), {
+           userEvent: "input.indent"
+         })), !0)
+       },
+       aJ = DD => {
+ ... (567 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L209-L222` → after: `L16830-L16963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR16830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L16830-L16963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/364.js#L16830-L16963) · [Before (L209-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/364.js#L209-L222)

```diff
-     }, DO = {
-       JSModuleURL: HO.JSModuleURL,
-       WasmModuleURL: HO.WasmModuleURL,
-       GetInternalFormatFromBasisFormat: (OO, yO) => {
-         let EO;
-         switch (OO) {
-           case kO.cTFETC1:
-             EO = 36196;
-             break;
-           case kO.cTFBC1:
-             EO = 33776;
-             break;
-           case kO.cTFBC4:
-             EO = 33779;
+     }, {
+       dark: !1
+     });
+     class yF {
+       constructor(DD, JD) {
+         this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = JD, this.timeoutMS = JD, this.callbacks.push(DD)
+       }
+       Yj() {
+         if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
+           this.isTimeExhausted = !0;
+           var DD = this.callbacks.slice();
+           this.callbacks.length = 0, DD.forEach((DD => {
+             try {
+               DD()
+             } catch (JD) {
+               console.error("TimeoutLatch callback error:", JD)
+ ... (118 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L224-L225` → after: `L16965-L16966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR16965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L16965-L16966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/364.js#L16965-L16966) · [Before (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/364.js#L224-L225)

```diff
-           case kO.cTFASTC_4x4:
-             EO = 37808;
+           case "dark":
+             pD.push(tF);
```

#### 18. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L227-L228` → after: `L16968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR16968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L16968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/364.js#L16968) · [Before (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/364.js#L227-L228)

```diff
-           case kO.cTFETC2:
-             EO = 37496;
+           case "none":
```

#### 19. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L230-L231` → after: `L16970-L16971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR16970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L16970-L16971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/364.js#L16970-L16971) · [Before (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/364.js#L230-L231)

```diff
-           case kO.cTFBC7:
-             EO = 36492
+           default:
+             pD.push(sD)
```

#### 20. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L233-L238` → after: `L16973-L17148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR16973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L16973-L17148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/364.js#L16973-L17148) · [Before (L233-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/364.js#L233-L238)

```diff
-         if (void 0 === EO) throw "The chosen Basis transcoder format is not currently supported";
-         return EO
-       },
-       TranscodeAsync: gO,
-       LoadTextureFromTranscodeResult: bO
-     };
+         return !1 === FD && pD.push(dD.h.editable.of(!1)), kD && pD.push(xD.l.readOnly.of(!0)), [...pD]
+       }({
+         theme: tD,
+         editable: SD,
+         readOnly: fD,
+         placeholder: LD,
+         indentWithTab: nD,
+         basicSetup: qD
+       }), ND = [YD, ED, ...MD];
+       return pD && "function" === typeof pD && ND.push(dD.h.updateListener.of(pD)), ND = ND.concat(zD), (0, UD.useLayoutEffect)((() => {
+         if (CD && !TD) {
+           var DD = {
+               doc: JD,
+               selection: FD,
+               extensions: ND
+             },
+ ... (160 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L240-L241` → after: `L17150-L17174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR17150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L17150-L17174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/364.js#L17150-L17174) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/364.js#L240-L241)

```diff
-       constructor() {
-         this.supportCascades = !1
+       constructor(DD, JD) {
+         this.rules = [];
+         let {
+           finish: FD
+         } = JD || {};
+ 
+         function kD(DD) {
+           return /^@/.test(DD) ? [DD] : DD.split(/,\s*/)
+         }
+ 
+         function sD(DD, JD, UD, xD) {
+           let dD = [],
+             uD = /^@(\w+)\b/.exec(DD[0]),
+             pD = uD && "keyframes" == uD[1];
+           if (uD && null == JD) return UD.push(DD[0] + ";");
+           for (let FD in JD) {
+ ... (9 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L243-L261` → after: `L17176-L17177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR17176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L17176-L17177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/364.js#L17176-L17177) · [Before (L243-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/364.js#L243-L261)

```diff
-       loadCubeData(OO, yO, EO, kO, zO) {
-         if (Array.isArray(OO)) return;
-         const nO = yO.IU().getCaps(),
-           dO = {
-             supportedCompressionFormats: {
-               etc1: !!nO.etc1,
-               s3tc: !!nO.s3tc,
-               pvrtc: !!nO.pvrtc,
-               etc2: !!nO.etc2,
-               astc: !!nO.astc,
-               bc7: !!nO.bptc
-             }
-           };
-         gO(OO, dO).then((OO => {
-           const EO = OO.fileInfo.images[0].levels.length > 1 && yO.generateMipMaps;
-           bO(yO, OO), yO.IU()._setCubeMapTextureParams(yO, EO), yO.isReady = !0, yO.onLoadedObservable.notifyObservers(yO), yO.onLoadedObservable.clear(), kO && kO()
- ... (3 more removed lines; see GitHub link above)
+       getRules() {
+         return this.rules.join("\n")
```

#### 23. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L263-L283` → after: `L17179-L17226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR17179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L17179-L17226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/364.js#L17179-L17226) · [Before (L263-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/364.js#L263-L283)

```diff
-       loadData(OO, yO, EO) {
-         const kO = yO.IU().getCaps(),
-           zO = {
-             supportedCompressionFormats: {
-               etc1: !!kO.etc1,
-               s3tc: !!kO.s3tc,
-               pvrtc: !!kO.pvrtc,
-               etc2: !!kO.etc2,
-               astc: !!kO.astc,
-               bc7: !!kO.bptc
-             }
-           };
-         gO(OO, zO).then((OO => {
-           const kO = OO.fileInfo.images[0].levels[0],
-             LO = OO.fileInfo.images[0].levels.length > 1 && yO.generateMipMaps;
-           EO(kO.width, kO.height, LO, -1 !== OO.format, (() => {
- ... (5 more removed lines; see GitHub link above)
+       static newName() {
+         let DD = UD[kD] || 1;
+         return UD[kD] = DD + 1, "\u037c" + DD.toString(36)
+       }
+       static mount(DD, JD, FD) {
+         let kD = DD[sD],
+           UD = FD && FD.nonce;
+         kD ? UD && kD.setNonce(UD) : kD = new uD(DD, UD), kD.mount(Array.isArray(JD) ? JD : [JD], DD)
+       }
+     }
+     let dD = new Map;
+     class uD {
+       constructor(DD, JD) {
+         let FD = DD.ownerDocument || DD,
+           kD = FD.defaultView;
+         if (!DD.head && DD.adoptedStyleSheets && kD.CSSStyleSheet) {
+ ... (32 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/365.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/365.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999)

#### 1. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4-L6` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/365.js#L4-L28) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/365.js#L4-L6)

```diff
-   55033: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       _HDRTextureLoader: () => QO
+   55429: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => BJ,
+       g: () => iD,
+       ChangeSet: () => mD,
+       i: () => bJ,
+       j: () => HD,
+       l: () => KJ,
+       o: () => vD,
+       r: () => TD,
+       s: () => sJ,
+       w: () => HJ,
+       u: () => oJ,
+       z: () => YJ,
+       C: () => fJ,
+       G: () => WD,
+ ... (9 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8-L17` → after: `L30-L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L30-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/365.js#L30-L1105) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/365.js#L8-L17)

```diff
-     var kO = EO(42213);
-     class LO {
-       static ConvertPanoramaToCubemap(OO, yO, EO, kO) {
-         let LO, zO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           nO = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!OO) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (OO.length != yO * EO * 3) {
-           if (OO.length != yO * EO * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           LO = 4
-         } else LO = 3;
+     let kD = [],
+       sD = [];
+ 
+     function UD(DD) {
+       if (DD < 768) return !1;
+       for (let JD = 0, FD = kD.length;;) {
+         let UD = JD + FD >> 1;
+         if (DD < kD[UD]) FD = UD;
+         else {
+           if (!(DD >= sD[UD])) return !0;
+           JD = UD + 1
+         }
+         if (JD == FD) return !1
+       }
+     }
+ 
+ ... (1060 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L19-L50` → after: `L1107-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L1107-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/365.js#L1107-L1210) · [Before (L19-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/365.js#L19-L50)

```diff
-           front: this.CreateCubemapTexture(kO, this.FACE_FRONT, OO, yO, EO, zO, nO, LO),
-           back: this.CreateCubemapTexture(kO, this.FACE_BACK, OO, yO, EO, zO, nO, LO),
-           left: this.CreateCubemapTexture(kO, this.FACE_LEFT, OO, yO, EO, zO, nO, LO),
-           right: this.CreateCubemapTexture(kO, this.FACE_RIGHT, OO, yO, EO, zO, nO, LO),
-           up: this.CreateCubemapTexture(kO, this.FACE_UP, OO, yO, EO, zO, nO, LO),
-           down: this.CreateCubemapTexture(kO, this.FACE_DOWN, OO, yO, EO, zO, nO, LO),
-           size: kO,
-           type: 1,
-           format: 4,
-           gammaSpace: !1
-         }
-       }
-       static CreateCubemapTexture(OO, yO, EO, kO, LO, zO, nO, dO) {
-         const BO = new ArrayBuffer(OO * OO * 4 * 3),
-           HO = new Float32Array(BO),
-           QO = zO ? Math.max(1, Math.round(kO / 4 / OO)) : 1,
- ... (16 more removed lines; see GitHub link above)
+           create: DD => (DD.values[JD] = this.create(DD), 1),
+           update: (DD, FD) => {
+             let kD = DD.values[JD],
+               sD = this.updateF(kD, FD);
+             return this.compareF(kD, sD) ? 0 : (DD.values[JD] = sD, 1)
+           },
+           reconfigure: (DD, FD) => {
+             let kD, sD = DD.facet(wD),
+               UD = FD.facet(wD);
+             return (kD = sD.find((DD => DD.field == this))) && kD != UD.find((DD => DD.field == this)) ? (DD.values[JD] = kD.create(DD), 1) : null != FD.config.address[this.id] ? (DD.values[JD] = FD.field(this), 0) : (DD.values[JD] = this.create(DD), 1)
+           }
+         }
+       }
+       init(DD) {
+         return [this, wD.of({
+           field: this,
+ ... (88 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L52` → after: `L1212-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L1212-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/365.js#L1212-L1408) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/365.js#L52)

```diff
-             bO += wO * hO
+             }
+             return UD(DD, JJ), kD.reduce(((DD, JD) => DD.concat(JD)))
+           }(DD, JD, UD)) jD instanceof WD ? kD.push(jD) : (sD[jD.facet.id] || (sD[jD.facet.id] = [])).push(jD);
+         let xD = Object.create(null),
+           dD = [],
+           uD = [];
+         for (let jD of kD) xD[jD.id] = uD.length << 1, uD.push((DD => jD.slot(DD)));
+         let pD = null === FD || void 0 === FD ? void 0 : FD.config.facets;
+         for (let jD in sD) {
+           let DD = sD[jD],
+             JD = DD[0].facet,
+             kD = pD && pD[jD] || [];
+           if (DD.every((DD => 0 == DD.type)))
+             if (xD[JD.id] = dD.length << 1 | 1, PD(kD, DD)) dD.push(FD.facet(JD));
+             else {
+               let kD = JD.combine(DD.map((DD => DD.value)));
+ ... (181 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L56-L68` → after: `L1500-L1513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L1500-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/365.js#L1500-L1513) · [Before (L56-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/365.js#L56-L68)

```diff
-       static CalcProjectionSpherical(OO, yO, EO, kO, LO, zO) {
-         let nO = Math.atan2(OO.z, OO.x);
-         const dO = Math.acos(OO.y);
-         for (; nO < -Math.PI;) nO += 2 * Math.PI;
-         for (; nO > Math.PI;) nO -= 2 * Math.PI;
-         let BO = nO / Math.PI;
-         const HO = dO / Math.PI;
-         BO = .5 * BO + .5;
-         let QO = Math.round(BO * EO);
-         QO < 0 ? QO = 0 : QO >= EO && (QO = EO - 1);
-         let hO = Math.round(HO * kO);
-         hO < 0 ? hO = 0 : hO >= kO && (hO = kO - 1);
-         const VO = zO ? kO - hO - 1 : hO;
+       changeByRange(DD) {
+         let JD = this.selection,
+           FD = DD(JD.xt[0]),
+           kD = this.changes(FD.changes),
+           sD = [FD.range],
+           UD = VJ(FD.effects);
+         for (let xD = 1; xD < JD.xt.length; xD++) {
+           let FD = DD(JD.xt[xD]),
+             dD = this.changes(FD.changes),
+             uD = dD.map(kD);
+           for (let DD = 0; DD < xD; DD++) sD[DD] = sD[DD].map(uD);
+           let pD = kD.mapDesc(dD, !0);
+           sD.push(FD.range.map(pD)), kD = kD.compose(uD), UD = fJ.mapEffects(UD, uD).concat(fJ.mapEffects(VJ(FD.effects), pD))
+         }
```

#### 6. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L70-L72` → after: `L1515-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L1515-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/365.js#L1515-L1613) · [Before (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/365.js#L70-L72)

```diff
-           r: yO[VO * EO * LO + QO * LO + 0],
-           g: yO[VO * EO * LO + QO * LO + 1],
-           b: yO[VO * EO * LO + QO * LO + 2]
+           changes: kD,
+           selection: HD.create(sD, JD.mainIndex),
+           effects: UD
+         }
+       }
+       changes() {
+         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
+         return DD instanceof mD ? DD : mD.of(DD, this.doc.length, this.facet(KJ.lineSeparator))
+       }
+       toText(DD) {
+         return hD.of(DD.split(this.facet(KJ.lineSeparator) || bD))
+       }
+       sliceDoc() {
+         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
+         return this.doc.sliceString(DD, JD, this.lineBreak)
+ ... (83 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L77-L80` → after: `L1624-L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L1624-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/365.js#L1624-L1657) · [Before (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/365.js#L77-L80)

```diff
-     function zO(OO, yO, EO, kO, LO, zO) {
-       LO > 0 ? (LO = function(OO, yO) {
-         return yO > 1023 ? OO * Math.pow(2, 1023) * Math.pow(2, yO - 1023) : yO < -1074 ? OO * Math.pow(2, -1074) * Math.pow(2, yO + 1074) : OO * Math.pow(2, yO)
-       }(1, LO - 136), OO[zO + 0] = yO * LO, OO[zO + 1] = EO * LO, OO[zO + 2] = kO * LO) : (OO[zO + 0] = 0, OO[zO + 1] = 0, OO[zO + 2] = 0)
+     function EJ(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
+         kD = {};
+       for (let sD of DD)
+         for (let DD of Object.keys(sD)) {
+           let JD = sD[DD],
+             UD = kD[DD];
+           if (void 0 === UD) kD[DD] = JD;
+           else if (UD === JD || void 0 === JD);
+           else {
+             if (!Object.hasOwnProperty.call(FD, DD)) throw new Error("Config merge conflict for field " + DD);
+             kD[DD] = FD[DD](UD, JD)
+           }
+         }
+       for (let sD in JD) void 0 === kD[sD] && (kD[sD] = JD[sD]);
+       return kD
+ ... (18 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L84-L86` → after: `L1661-L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L1661-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/365.js#L1661-L1670) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/365.js#L84-L86)

```diff
-       let EO, kO = "";
-       for (let LO = yO; LO < OO.length - yO && (EO = String.fromCharCode(OO[LO]), "\n" != EO); LO++) kO += EO;
-       return kO
+       return DD == JD || DD.constructor == JD.constructor && DD.eq(JD)
+     }
+     YJ.prototype.startSide = YJ.prototype.endSide = 0, YJ.prototype.point = !1, YJ.prototype.mapMode = TD.TrackDel;
+     class NJ {
+       constructor(DD, JD, FD) {
+         this.from = DD, this.to = JD, this.value = FD
+       }
+       static create(DD, JD, FD) {
+         return new NJ(DD, JD, FD)
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L89-L134` → after: `L1673-L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R1673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L1673-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/365.js#L1673-L1846) · [Before (L89-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/365.js#L89-L134)

```diff
-     function dO(OO) {
-       let yO = nO(OO, 0);
-       if ("#" != yO[0] || "?" != yO[1]) throw "Bad HDR Format.";
-       let EO = !1,
-         kO = !1,
-         LO = 0;
-       do {
-         LO += yO.length + 1, yO = nO(OO, LO), "FORMAT=32-bit_rle_rgbe" == yO ? kO = !0 : 0 == yO.length && (EO = !0)
-       } while (!EO);
-       if (!kO) throw "HDR Bad header format, unsupported FORMAT";
-       LO += yO.length + 1, yO = nO(OO, LO);
-       const zO = /^-Y (.*) \+X (.*)$/g.exec(yO);
-       if (!zO || zO.length < 3) throw "HDR Bad header format, no size";
-       const dO = parseInt(zO[2]),
-         BO = parseInt(zO[1]);
-       if (dO < 8 || dO > 32767) throw "HDR Bad header format, unsupported size";
- ... (30 more removed lines; see GitHub link above)
+     function aJ(DD, JD) {
+       return DD.from - JD.from || DD.value.startSide - JD.value.startSide
+     }
+     class RJ {
+       constructor(DD, JD, FD, kD) {
+         this.from = DD, this.to = JD, this.value = FD, this.rFD = kD
+       }
+       get length() {
+         return this.to[this.to.length - 1]
+       }
+       findIndex(DD, JD, FD) {
+         let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           sD = FD ? this.to : this.from;
+         for (let UD = kD, xD = sD.length;;) {
+           if (UD == xD) return UD;
+           let kD = UD + xD >> 1,
+ ... (158 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L137` → after: `L1869-L2004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L1869-L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/365.js#L1869-L2004) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/365.js#L137)

```diff
-       }(OO, yO)
+       }
+     }
+     HJ.empty = new HJ([], [], null, -1), HJ.empty.nextLayer = HJ.empty;
+     class oJ {
+       finishChunk(DD) {
+         this.chunks.push(new RJ(this.from, this.to, this.value, this.rFD)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.rFD), this.rFD = -1, DD && (this.from = [], this.to = [], this.value = [])
+       }
+       constructor() {
+         this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.rFD = -1, this.setMaxPoint = -1, this.nextLayer = null
+       }
+       add(DD, JD, FD) {
+         this.addInner(DD, JD, FD) || (this.nextLayer || (this.nextLayer = new oJ)).add(DD, JD, FD)
+       }
+       addInner(DD, JD, FD) {
+         let kD = DD - this.lastTo || FD.startSide - this.last.endSide;
+         if (kD <= 0 && (DD - this.lastFrom || FD.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
+ ... (120 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L141-L148` → after: `L2008-L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L2008-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/365.js#L2008-L2013) · [Before (L141-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/365.js#L141-L148)

```diff
-       let EO = yO.height;
-       const kO = yO.width;
-       let LO, nO, dO, BO, HO, QO = yO.dataPosition;
-       const hO = new ArrayBuffer(yO.width * yO.height * 4 * 3),
-         VO = new Float32Array(hO);
-       for (; EO > 0;) {
-         for (HO = 0; HO < yO.width; HO++) LO = OO[QO++], nO = OO[QO++], dO = OO[QO++], BO = OO[QO++], zO(VO, LO, nO, dO, BO, (yO.height - EO) * kO * 3 + 3 * HO);
-         EO--
+       for (let FD = DD[JD];;) {
+         let kD = 1 + (JD << 1);
+         if (kD >= DD.length) break;
+         let sD = DD[kD];
+         if (kD + 1 < DD.length && sD.compare(DD[kD + 1]) >= 0 && (sD = DD[kD + 1], kD++), FD.compare(sD) < 0) break;
+         DD[kD] = FD, DD[JD] = sD, JD = kD
```

#### 12. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L154-L170` → after: `L2017-L2143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L2017-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/365.js#L2017-L2143) · [Before (L154-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/365.js#L154-L170)

```diff
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData() {
-         throw ".hdr not supported in Cube."
-       }
-       loadData(OO, yO, EO) {
-         const kO = new Uint8Array(OO.buffer, OO.byteOffset, OO.byteLength),
-           LO = dO(kO),
-           zO = BO(kO, LO),
-           nO = LO.width * LO.height,
-           HO = new Float32Array(4 * nO);
-         for (let dO = 0; dO < nO; dO += 1) HO[4 * dO] = zO[3 * dO], HO[4 * dO + 1] = zO[3 * dO + 1], HO[4 * dO + 2] = zO[3 * dO + 2], HO[4 * dO + 3] = 1;
-         EO(LO.width, LO.height, yO.generateMipMaps, !1, (() => {
-           const OO = yO.IU();
-           yO.type = 1, yO.format = 5, yO._gammaSpace = !1, OO._uploadDataToTextureDirectly(yO, HO)
- ... (1 more removed lines; see GitHub link above)
+       constructor(DD, JD, FD) {
+         this.GFD = FD, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = PJ.from(DD, JD, FD)
+       }
+       goto(DD) {
+         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
+         return this.cursor.goto(DD, JD), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = DD, this.endSide = JD, this.openStart = -1, this.next(), this
+       }
+       forward(DD, JD) {
+         for (; this.minActive > -1 && (this.activeTo[this.minActive] - DD || this.active[this.minActive].endSide - JD) < 0;) this.removeActive(this.minActive);
+         this.cursor.forward(DD, JD)
+       }
+       removeActive(DD) {
+         wJ(this.active, DD), wJ(this.activeTo, DD), wJ(this.activeRank, DD), this.minActive = AJ(this.active, this.activeTo)
+       }
+       addActive(DD) {
+         let JD = 0,
+ ... (111 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/366.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/366.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c)

#### 1. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/366.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/366.js#L4-L6)

```diff
-   55035: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       _KTXTextureLoader: () => wO
+   55524: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => kD
```

#### 2. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L8-L109` → after: `L8-L1403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L8-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/366.js#L8-L1403) · [Before (L8-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/366.js#L8-L109)

```diff
-     var kO = EO(42079);
-     class LO {
-       constructor(OO, yO) {
-         if (this.data = OO, this.isInvalid = !1, !LO.IsValid(OO)) return this.isInvalid = !0, void kO.e.Error("texture missing KTX identifier");
-         const EO = Uint32Array.BYTES_PER_ELEMENT,
-           zO = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * EO),
-           nO = 67305985 === zO.getUint32(0, !0);
-         return this.glType = zO.getUint32(1 * EO, nO), this.glTypeSize = zO.getUint32(2 * EO, nO), this.glFormat = zO.getUint32(3 * EO, nO), this.glInternalFormat = zO.getUint32(4 * EO, nO), this.glBaseInternalFormat = zO.getUint32(5 * EO, nO), this.pixelWidth = zO.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(OO, yO) {
-         switch (this.loadType) {
-           case LO.COMPRESSED_2D:
-             this._upload2DCompressedLevels(OO, yO);
-           case LO.TEX_2D:
-           case LO.COMPRESSED_3D:
-           case LO.TEX_3D:
- ... (86 more removed lines; see GitHub link above)
+     const kD = String.raw`interface Map<K, V> {
+     clear(): void;
+     /**
+      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
+      */
+     delete(key: K): boolean;
+     /**
+      * Executes a provided function once per each key/value pair in the Map, in insertion order.
+      */
+     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
+     /**
+      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
+      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
+      */
+     get(key: K): V | undefined;
+     /**
+ ... (1380 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L111-L420` → after: `L1405-L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1405-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/366.js#L1405-L1413) · [Before (L111-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/366.js#L111-L420)

```diff
-     var dO, BO, HO, QO = EO(42358);
- 
-     function hO(OO, yO) {
-       const EO = yO?.jsDecoderModule || KTX2DECODER;
-       OO && (OO.wasmBaseUrl && (EO.Transcoder.WasmBaseUrl = OO.wasmBaseUrl), OO.wasmUASTCToASTC && (EO.LiteTranscoder_UASTC_ASTC.WasmModuleURL = OO.wasmUASTCToASTC), OO.wasmUASTCToBC7 && (EO.LiteTranscoder_UASTC_BC7.WasmModuleURL = OO.wasmUASTCToBC7), OO.wasmUASTCToRGBA_UNORM &&  … [truncated]
-     }
- 
-     function VO(OO) {
-       let yO;
-       "undefined" === typeof OO && "undefined" !== typeof KTX2DECODER && (OO = KTX2DECODER), onmessage = EO => {
-         if (EO.data) switch (EO.data.action) {
-           case "init": {
-             const kO = EO.data.urls;
-             kO && (kO.jsDecoderModule && "undefined" === typeof OO && (importScripts(kO.jsDecoderModule), OO = KTX2DECODER), hO(kO)), EO.data.wasmBinaries && hO(void 0, {
-               ...EO.data.wasmBinaries,
-               jsDecoderModule: OO
- ... (294 more removed lines; see GitHub link above)
+ }
+ 
+ interface ReadonlyArray<T> {
+     /**
+      * Is an object whose properties have the value 'true'
+      * when they will be absent when used in a 'with' statement.
+      */
+     readonly [Symbol.unscopables]: {
+         [K in keyof readonly any[]]?: boolean;
```

#### 4. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L422-L452` → after: `L1415-L7378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1415-L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/366.js#L1415-L7378) · [Before (L422-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/366.js#L422-L452)

```diff
-     class wO {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(OO, yO, EO, kO) {
-         if (Array.isArray(OO)) return;
-         yO._invertVScale = !yO.invertY;
-         const zO = yO.IU(),
-           nO = new LO(OO, 6),
-           dO = gO(nO.glInternalFormat);
-         null !== dO ? (yO.format = dO, yO._useSRGBBuffer = zO._getUseSRGBBuffer(!0, !yO.generateMipMaps), yO._gammaSpace = !0) : yO.format = nO.glInternalFormat;
-         const BO = nO.numberOfMipmapLevels > 1 && yO.generateMipMaps;
-         zO._unpackFlipY(!0), nO.uploadLevels(yO, yO.generateMipMaps), yO.width = nO.pixelWidth, yO.height = nO.pixelHeight, zO._setCubeMapTextureParams(yO, BO, nO.numberOfMipmapLevels - 1), yO.isReady = !0, yO.onLoadedObservable.notifyObservers(yO), yO.onLoadedObservable.clear(), … [truncated]
-       }
-       loadData(OO, yO, EO, zO) {
-         if (LO.IsValid(OO)) {
- ... (15 more removed lines; see GitHub link above)
+ }
+ 
+ interface Map<K, V> {
+     readonly [Symbol.toStringTag]: string;
+ }
+ 
+ interface Set<T> {
+     readonly [Symbol.toStringTag]: string;
+ }
+ 
+ interface JSON {
+     readonly [Symbol.toStringTag]: string;
+ }
+ 
+ interface Function {
+     /**
+ ... (5948 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/367.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/367.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4)

#### 1. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L4-L6` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/367.js#L4-L16) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/367.js#L4-L6)

```diff
-   55043: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       _TGATextureLoader: () => dO
+   55527: (DD, JD, FD) => {
+     function kD() {
+       return kD = Object.assign ? Object.assign.bind() : function(DD) {
+         for (var JD = 1; JD < arguments.length; JD++) {
+           var FD = arguments[JD];
+           for (var kD in FD)({}).hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
+         }
+         return DD
+       }, kD.apply(null, arguments)
+     }
+     FD.d(JD, {
+       b: () => tD,
+       d: () => dD
```

#### 2. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L8` → after: `L18-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L18-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/367.js#L18-L117) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/367.js#L8)

```diff
-     var kO = EO(42079);
+     var sD = !1;
+     try {
+       sD = "undefined" !== typeof localStorage
+     } catch (yD) {}
+     var UD = "undefined" !== typeof process,
+       xD = sD && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || UD && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+         REACT_APP_DEV_URLS: "false"
+       }.DEBUG ? console.log : function(DD) {
+         return ""
+       };
+ ... (84 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L11` → after: `L120-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L120-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/367.js#L120-L150) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/367.js#L11)

```diff
-       let yO = 0;
+       throw new Error("Method '" + DD + "' is not implemented.")
+     }
+ 
+     function pD(DD, JD) {
+       return function() {
+         for (var FD = arguments.length, kD = new Array(FD), sD = 0; sD < FD; sD++) kD[sD] = arguments[sD];
+         var UD = JD.apply(void 0, kD),
+           dD = "string" === typeof UD ? UD.slice(0, 80) + "..." : UD;
+         return xD.apply(void 0, ["> " + DD].concat(kD)), xD("< " + dD), UD
+       }
+     }
+     var zD = function(DD) {
+         return kD({}, DD.getDefaultCompilerOptions(), {
+           jsx: DD.JsxEmit.React,
+           strict: !0,
+           esModuleInterop: !0,
+ ... (15 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L13-L66` → after: `L152-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L152-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/367.js#L152-L218) · [Before (L13-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/367.js#L13-L66)

```diff
-         id_length: OO[yO++],
-         colormap_type: OO[yO++],
-         image_type: OO[yO++],
-         colormap_index: OO[yO++] | OO[yO++] << 8,
-         colormap_length: OO[yO++] | OO[yO++] << 8,
-         colormap_size: OO[yO++],
-         origin: [OO[yO++] | OO[yO++] << 8, OO[yO++] | OO[yO++] << 8],
-         width: OO[yO++] | OO[yO++] << 8,
-         height: OO[yO++] | OO[yO++] << 8,
-         pixel_size: OO[yO++],
-         flags: OO[17]
-       }
-     }
- 
-     function zO(OO, yO) {
-       if (yO.length < 19) return void kO.e.Error("Unable to load TGA file - Not enough data to contain header");
- ... (38 more removed lines; see GitHub link above)
+         args: [],
+         createDirectory: function() {
+           return uD("createDirectory")
+         },
+         directoryExists: pD("directoryExists", (function(JD) {
+           return Array.from(DD.keys()).some((function(DD) {
+             return DD.startsWith(JD)
+           }))
+         })),
+         exit: function() {
+           return uD("exit")
+         },
+         fileExists: pD("fileExists", (function(JD) {
+           return DD.has(JD) || DD.has(jD(JD))
+         })),
+         getCurrentDirectory: function() {
+ ... (51 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L68-L170` → after: `L220-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L220-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/367.js#L220-L228) · [Before (L68-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/367.js#L68-L170)

```diff
-       } else dO = yO.subarray(EO, EO + (HO ? zO.width * zO.height : VO));
-       switch ((48 & zO.flags) >> 4) {
-         default:
-         case 2:
-           gO = 0, bO = 1, RO = zO.width, wO = 0, DO = 1, UO = zO.height;
-           break;
-         case 0:
-           gO = 0, bO = 1, RO = zO.width, wO = zO.height - 1, DO = -1, UO = -1;
-           break;
-         case 3:
-           gO = zO.width - 1, bO = -1, RO = -1, wO = 0, DO = 1, UO = zO.height;
-           break;
-         case 1:
-           gO = zO.width - 1, bO = -1, RO = -1, wO = zO.height - 1, DO = -1, UO = -1
-       }
-       const KO = "_getImageData" + (QO ? "Grey" : "") + zO.pixel_size + "bits",
- ... (87 more removed lines; see GitHub link above)
+         }),
+         updateFile: function(JD) {
+           var FD = sD.has(JD.fileName);
+           return DD.writeFile(JD.fileName, JD.text), sD.set(JD.fileName, JD), FD
+         },
+         deleteFile: function(JD) {
+           var FD = sD.has(JD.fileName);
+           return sD.delete(JD.fileName), DD.deleteFile(JD.fileName), FD
+         }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/368.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/368.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64)

#### 1. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L4-L287` → after: `L4-L2307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L4-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/368.js#L4-L2307) · [Before (L4-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/368.js#L4-L287)

```diff
-   55047: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       ReadExrDataAsync: () => hy,
-       _ExrTextureLoader: () => Qy
-     });
-     var kO = EO(42079),
-       LO = EO(42229),
-       zO = EO(42331);
-     const nO = 4,
-       dO = 4,
-       BO = 1,
-       HO = 2,
-       QO = 8,
-       hO = 65536,
-       VO = hO >> 3,
-       tO = 14,
- ... (268 more removed lines; see GitHub link above)
+   55543: (DD, JD, FD) => {
+     var kD = "/index.js",
+       sD = {};
+     (DD => {
+       var JD = Object.defineProperty,
+         sD = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (DD, FD) => {
+           for (var kD in FD) JD(DD, kD, {
+             get: FD[kD],
+             enumerable: !0
+           })
+         }),
+         UD = {};
+       sD(UD, {
+         ANONYMOUS: () => Q8,
+         AccessFlags: () => pU,
+         AssertionLevel: () => LF,
+ ... (2288 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L289-L290` → after: `L2309-L2310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R2309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L2309-L2310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/368.js#L2309-L2310) · [Before (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/368.js#L289-L290)

```diff
-       }(zO)
-     }
+         return kD
+       }
```

#### 3. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L292-L294` → after: `L2312-L2317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R2312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L2312-L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/368.js#L2312-L2317) · [Before (L292-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/368.js#L292-L294)

```diff
-     function CO(OO) {
-       return 63 & OO
-     }
+       function GD(DD, JD, FD) {
+         const kD = [];
+         Gk.assertEqual(DD.length, JD.length);
+         for (let sD = 0; sD < DD.length; sD++) kD.push(FD(DD[sD], JD[sD], sD));
+         return kD
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L296-L298` → after: `L2319-L2324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R2319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L2319-L2324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/368.js#L2319-L2324) · [Before (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/368.js#L296-L298)

```diff
-     function PO(OO) {
-       return OO >> 6
-     }
+       function BD(DD, JD) {
+         if (DD.length <= 1) return DD;
+         const FD = [];
+         for (let kD = 0, sD = DD.length; kD < sD; kD++) 0 !== kD && FD.push(JD), FD.push(DD[kD]);
+         return FD
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L300-L332` → after: `L2326-L2395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R2326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L2326-L2395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/368.js#L2326-L2395) · [Before (L300-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/368.js#L300-L332)

```diff
-     function rO(OO, yO, EO, kO, LO, zO) {
-       const nO = EO.value,
-         dO = GO(yO, EO),
-         BO = GO(yO, EO);
-       EO.value += 4;
-       const HO = GO(yO, EO);
-       if (EO.value += 4, dO < 0 || dO >= gO || BO < 0 || BO >= gO) throw new Error("Wrong HUF_ENCSIZE");
-       const QO = new Array(gO),
-         hO = new Array(wO);
-       ! function(OO) {
-         for (let yO = 0; yO < wO; yO++) OO[yO] = {}, OO[yO].len = 0, OO[yO].lit = 0, OO[yO].p = null
-       }(hO);
-       if (aO(OO, EO, kO - (EO.value - nO), dO, BO, QO), HO > 8 * (kO - (EO.value - nO))) throw new Error("Wrong hufUncompress");
-       ! function(OO, yO, EO, kO) {
-         for (; yO <= EO; yO++) {
-           const EO = PO(OO[yO]),
- ... (17 more removed lines; see GitHub link above)
+       function LD(DD, JD) {
+         if (void 0 !== DD)
+           for (let FD = 0; FD < DD.length; FD++)
+             if (!JD(DD[FD], FD)) return !1;
+         return !0
+       }
+ 
+       function SD(DD, JD, FD) {
+         if (void 0 !== DD)
+           for (let kD = FD ?? 0; kD < DD.length; kD++) {
+             const FD = DD[kD];
+             if (JD(FD, kD)) return FD
+           }
+       }
+ 
+       function fD(DD, JD, FD) {
+ ... (54 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L336-L363` → after: `L2400-L2434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R2400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L2400-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/368.js#L2400-L2434) · [Before (L336-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/368.js#L336-L363)

```diff
-       }(QO, dO, BO, hO),
-       function(OO, yO, EO, kO, LO, zO, nO, dO, BO) {
-         let HO = 0,
-           QO = 0;
-         const hO = nO,
-           VO = Math.trunc(kO.value + (LO + 7) / 8);
-         for (; kO.value < VO;) {
-           let LO = IO(HO, QO, EO, kO);
-           for (HO = LO.c, QO = LO.lc; QO >= tO;) {
-             const nO = yO[HO >> QO - tO & bO];
-             if (nO.len) {
-               QO -= nO.len;
-               const OO = YO(nO.lit, zO, HO, QO, EO, kO, dO, BO, hO);
-               OO && (HO = OO.c, QO = OO.lc)
-             } else {
-               if (!nO.p) throw new Error("hufDecode issues");
- ... (12 more removed lines; see GitHub link above)
+         return DD
+       }
+ 
+       function VD(DD, JD) {
+         let FD = 0;
+         for (let kD = 0; kD < DD.length; kD++) JD(DD[kD], kD, DD) && (DD[FD] = DD[kD], FD++);
+         DD.length = FD
+       }
+ 
+       function bD(DD) {
+         DD.length = 0
+       }
+ 
+       function TD(DD, JD) {
+         let FD;
+         if (void 0 !== DD) {
+ ... (19 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L367-L374` → after: `L2446-L2464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R2446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L2446-L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/368.js#L2446-L2464) · [Before (L367-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/368.js#L367-L374)

```diff
-         const gO = 8 - LO & 7;
-         for (HO >>= gO, QO -= gO; QO > 0;) {
-           const OO = yO[HO << tO - QO & bO];
-           if (!OO.len) throw new Error("HufDecode issues");
-           {
-             QO -= OO.len;
-             const yO = YO(OO.lit, zO, HO, QO, EO, kO, dO, BO, hO);
-             yO && (HO = yO.c, QO = yO.lc)
+         return JD
+       }
+ 
+       function ED(DD, JD) {
+         let FD;
+         if (void 0 !== DD)
+           for (let kD = 0; kD < DD.length; kD++) {
+             const sD = JD(DD[kD], kD);
+             sD && (FD = FF(sD) ? zJ(FD, sD) : dJ(FD, sD))
+           }
+         return FD ?? pD
+       }
+ 
+       function YD(DD, JD) {
+         const FD = [];
+         if (void 0 !== DD)
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L377-L380` → after: `L2474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R2474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L2474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/368.js#L2474) · [Before (L377-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/368.js#L377-L380)

```diff
-       }(QO, hO, OO, EO, HO, BO, zO, LO, {
-         value: 0
-       })
-     }
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L382-L384` → after: `L2476-L2485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R2476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L2476-L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/368.js#L2476-L2485) · [Before (L382-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/368.js#L382-L384)

```diff
-     function WO(OO) {
-       return 65535 & OO
-     }
+       function ND(DD, JD) {
+         let FD;
+         if (void 0 !== DD)
+           for (let kD = 0; kD < DD.length; kD++) {
+             const sD = DD[kD],
+               UD = JD(sD, kD);
+             (FD || sD !== UD || FF(UD)) && (FD || (FD = DD.slice(0, kD)), FF(UD) ? zJ(FD, UD) : FD.push(UD))
+           }
+         return FD ?? DD
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L386-L389` → after: `L2487-L2495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R2487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L2487-L2495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/368.js#L2487-L2495) · [Before (L386-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/368.js#L386-L389)

```diff
-     function AO(OO) {
-       const yO = WO(OO);
-       return yO > 32767 ? yO - 65536 : yO
-     }
+       function aD(DD, JD) {
+         const FD = [];
+         for (let kD = 0; kD < DD.length; kD++) {
+           const sD = JD(DD[kD], kD);
+           if (void 0 === sD) return;
+           FD.push(sD)
+         }
+         return FD
+       }
```

#### 11. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L391-L397` → after: `L2497-L2504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L2497-L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/368.js#L2497-L2504) · [Before (L391-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/368.js#L391-L397)

```diff
-     function eO(OO, yO) {
-       const EO = AO(OO),
-         kO = AO(yO),
-         LO = EO + (1 & kO) + (kO >> 1);
-       return {
-         a: LO,
-         b: LO - kO
+       function RD(DD, JD) {
+         const FD = [];
+         if (void 0 !== DD)
+           for (let kD = 0; kD < DD.length; kD++) {
+             const sD = JD(DD[kD], kD);
+             void 0 !== sD && FD.push(sD)
+           }
+         return FD
```

#### 12. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L401-L436` → after: `L2507-L2539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R2507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L2507-L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/368.js#L2507-L2539) · [Before (L401-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/368.js#L401-L436)

```diff
-     function SO(OO, yO) {
-       const EO = WO(OO),
-         kO = WO(yO),
-         LO = EO - (kO >> 1) & xO;
-       return {
-         a: kO + LO - qO & xO,
-         b: LO
-       }
-     }
- 
-     function MO(OO, yO, EO, kO, LO, zO, nO) {
-       const dO = nO < 16384,
-         BO = EO > LO ? LO : EO;
-       let HO, QO, hO = 1;
-       for (; hO <= BO;) hO <<= 1;
-       for (hO >>= 1, HO = hO, hO >>= 1; hO >= 1;) {
- ... (20 more removed lines; see GitHub link above)
+       function* HD(DD, JD) {
+         for (const FD of DD) {
+           const DD = JD(FD);
+           void 0 !== DD && (yield DD)
+         }
+       }
+ 
+       function oD(DD, JD, FD) {
+         if (DD.has(JD)) return DD.get(JD);
+         const kD = FD();
+         return DD.set(JD, kD), kD
+       }
+ 
+       function gD(DD, JD) {
+         return !DD.has(JD) && (DD.add(JD), !0)
+       }
+ ... (17 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L438-L442` → after: `L2541-L2545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R2541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L2541-L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/368.js#L2541-L2545) · [Before (L438-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/368.js#L438-L442)

```diff
-           }
-           if (EO & hO) {
-             const EO = LO + BO;
-             let kO;
-             kO = dO ? eO(OO[LO + yO], OO[EO + yO]) : SO(OO[LO + yO], OO[EO + yO]), wO = kO.a, OO[EO + yO] = kO.b, OO[LO + yO] = wO
+             if (dD < uD) {
+               const JD = FD(DD.slice(dD, uD), UD, dD, uD);
+               JD && kD.push(JD), dD = uD
+             }
+             UD = xD, uD++
```

#### 14. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L445-L452` → after: `L2548-L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R2548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L2548-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/368.js#L2548-L2564) · [Before (L445-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/368.js#L445-L452)

```diff
-         if (LO & hO) {
-           let LO = QO;
-           const zO = QO + kO * (EO - HO);
-           for (; LO <= zO; LO += gO) {
-             const EO = LO + tO;
-             let kO;
-             kO = dO ? eO(OO[LO + yO], OO[EO + yO]) : SO(OO[LO + yO], OO[EO + yO]), wO = kO.a, OO[EO + yO] = kO.b, OO[LO + yO] = wO
-           }
+         return kD
+       }
+ 
+       function lD(DD, JD) {
+         if (void 0 === DD) return;
+         const FD = new Map;
+         return DD.forEach(((DD, kD) => {
+           const [sD, UD] = JD(kD, DD);
+           FD.set(sD, UD)
+         })), FD
+       }
+ 
+       function OD(DD, JD) {
+         if (void 0 !== DD) {
+           if (void 0 === JD) return DD.length > 0;
+           for (let FD = 0; FD < DD.length; FD++)
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L454` → after: `L2566-L2580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R2566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L2566-L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/368.js#L2566-L2580) · [Before (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/368.js#L454)

```diff
-         HO = hO, hO >>= 1
+         return !1
+       }
+ 
+       function QD(DD, JD, FD) {
+         let kD;
+         for (let sD = 0; sD < DD.length; sD++) JD(DD[sD]) ? kD = void 0 === kD ? sD : kD : void 0 !== kD && (FD(kD, sD), kD = void 0);
+         void 0 !== kD && FD(kD, DD.length)
+       }
+ 
+       function XD(DD, JD) {
+         return void 0 === JD || 0 === JD.length ? DD : void 0 === DD || 0 === DD.length ? JD : [...DD, ...JD]
+       }
+ 
+       function wD(DD, JD) {
+         return JD
```

#### 16. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L459-L461` → after: `L2583-L2600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R2583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L2583-L2600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/368.js#L2583-L2600) · [Before (L459-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/368.js#L459-L461)

```diff
-     function Oy(OO) {
-       return new DataView(OO.array.buffer, OO.offset.value, OO.size)
-     }
+       function WD(DD) {
+         return DD.map(wD)
+       }
+ 
+       function AD(DD, JD, FD) {
+         const kD = WD(DD);
+         ! function(DD, JD, FD) {
+           JD.sort(((JD, kD) => FD(DD[JD], DD[kD]) || IF(JD, kD)))
+         }(DD, kD, FD);
+         let sD = DD[kD[0]];
+         const UD = [kD[0]];
+         for (let xD = 1; xD < kD.length; xD++) {
+           const FD = kD[xD],
+             dD = DD[FD];
+           JD(sD, dD) || (UD.push(FD), sD = dD)
+         }
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L463-L466` → after: `L2602-L2603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R2602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L2602-L2603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/368.js#L2602-L2603) · [Before (L463-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/368.js#L463-L466)

```diff
-     function yy(OO) {
-       const yO = OO.viewer.buffer.slice(OO.offset.value, OO.offset.value + OO.size),
-         EO = new Uint8Array(function(OO) {
-           let yO = OO.byteLength;
+       function DJ(DD, JD, FD) {
+         return 0 === DD.length ? [] : 1 === DD.length ? DD.slice() : FD ? AD(DD, JD, FD) : function(DD, JD) {
```

#### 18. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L468-L518` → after: `L2605-L2621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R2605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L2605-L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/368.js#L2605-L2621) · [Before (L468-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/368.js#L468-L518)

```diff
-           let kO = 0;
-           const LO = new DataView(OO);
-           for (; yO > 0;) {
-             const OO = LO.getInt8(kO++);
-             if (OO < 0) {
-               const zO = -OO;
-               yO -= zO + 1;
-               for (let OO = 0; OO < zO; OO++) EO.push(LO.getUint8(kO++))
-             } else {
-               const zO = OO;
-               yO -= 2;
-               const nO = LO.getUint8(kO++);
-               for (let OO = 0; OO < zO + 1; OO++) EO.push(nO)
-             }
-           }
-           return EO
- ... (35 more removed lines; see GitHub link above)
+           for (let kD = 0; kD < DD.length; kD++) jJ(FD, DD[kD], JD);
+           return FD
+         }(DD, JD)
+       }
+ 
+       function JJ() {
+         return []
+       }
+ 
+       function FJ(DD, JD, FD, kD, sD) {
+         if (0 === DD.length) return DD.push(JD), !0;
+         const UD = ZJ(DD, JD, tF, FD);
+         if (UD < 0) {
+           if (kD && !sD) {
+             const FD = ~UD;
+             if (FD > 0 && kD(JD, DD[FD - 1])) return !1;
+ ... (1 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L521-L522` → after: `L2625-L2626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R2625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L2625-L2626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/368.js#L2625-L2626) · [Before (L521-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/368.js#L521-L522)

```diff
-       return new DataView(LO.buffer)
-     }
+         return !!sD && (DD.splice(UD, 0, JD), !0)
+       }
```

#### 20. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L524-L714` → after: `L2628-L2640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R2628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L2628-L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/368.js#L2628-L2640) · [Before (L524-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/368.js#L524-L714)

```diff
-     function Ly(OO) {
-       const yO = OO.viewer,
-         EO = {
-           value: OO.offset.value
-         },
-         kO = new Uint16Array(OO.width * OO.scanlineBlockSize * (OO.channels * OO.type)),
-         LO = new Uint8Array(VO);
-       let zO = 0;
-       const nO = new Array(OO.channels);
-       for (let HO = 0; HO < OO.channels; HO++) nO[HO] = {}, nO[HO].start = zO, nO[HO].end = nO[HO].start, nO[HO].nx = OO.width, nO[HO].ny = OO.lines, nO[HO].size = OO.type, zO += nO[HO].nx * nO[HO].ny * nO[HO].size;
-       const dO = vO(yO, EO),
-         BO = vO(yO, EO);
-       if (BO >= VO) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
-       if (dO <= BO)
-         for (let HO = 0; HO < BO - dO + 1; HO++) LO[HO + dO] = ZO(yO, EO);
-       const QO = new Uint16Array(hO),
- ... (175 more removed lines; see GitHub link above)
+       function kJ(DD, JD, FD) {
+         return function(DD, JD) {
+           if (0 === DD.length) return pD;
+           let FD = DD[0];
+           const kD = [FD];
+           for (let sD = 1; sD < DD.length; sD++) {
+             const UD = DD[sD];
+             switch (JD(UD, FD)) {
+               case !0:
+               case 0:
+                 continue;
+               case -1:
+                 return Gk.fail("Array is unsorted.")
```

#### 21. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L719-L723` → after: `L2684-L2686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R2684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L2684-L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/368.js#L2684-L2686) · [Before (L719-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/368.js#L719-L723)

```diff
-     }
-     dy.DefaultOutputType = zy.HalfFloat, dy.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
-     class Qy {
-       constructor() {
-         this.supportCascades = !1
+ 
+       function dJ(DD, JD) {
+         return void 0 === JD ? DD : void 0 === DD ? [JD] : (DD.push(JD), DD)
```

#### 22. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L725-L726` → after: `L2688-L2690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R2688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L2688-L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/368.js#L2688-L2690) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/368.js#L725-L726)

```diff
-       loadCubeData(OO, yO, EO, kO, LO) {
-         throw ".exr not supported in Cube."
+ 
+       function uJ(DD, JD) {
+         return void 0 === DD ? JD : void 0 === JD ? DD : FF(DD) ? FF(JD) ? XD(DD, JD) : dJ(DD, JD) : FF(JD) ? dJ(JD, DD) : [DD, JD]
```

#### 23. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L728-L744` → after: `L2692-L2694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R2692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L2692-L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/368.js#L2692-L2694) · [Before (L728-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/368.js#L728-L744)

```diff
-       loadData(OO, yO, EO) {
-         const LO = new DataView(OO.buffer),
-           zO = {
-             value: 0
-           },
-           nO = uO(LO, zO);
-         By(nO, LO, zO, dy.DefaultOutputType).then((OO => {
-           Hy(OO, nO, LO, zO);
-           const kO = nO.dataWindow.xMax - nO.dataWindow.xMin + 1,
-             dO = nO.dataWindow.yMax - nO.dataWindow.yMin + 1;
-           EO(kO, dO, yO.generateMipMaps, !1, (() => {
-             const EO = yO.IU();
-             yO.format = nO.format, yO.type = OO.textureType, yO.invertY = !1, yO._gammaSpace = !nO.linearSpace, OO.byteArray && EO._uploadDataToTextureDirectly(yO, OO.byteArray, 0, 0, void 0, !0)
-           }))
-         })).catch((OO => {
-           kO.e.Error("Failed to load EXR texture: ", OO)
- ... (1 more removed lines; see GitHub link above)
+ 
+       function pJ(DD, JD) {
+         return JD < 0 ? DD.length + JD : JD
```

#### 24. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L746-L765` → after: `L2696-L2818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R2696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L2696-L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/368.js#L2696-L2818) · [Before (L746-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/368.js#L746-L765)

```diff
-     }
-     async function hy(OO) {
-       const yO = new DataView(OO),
-         EO = {
-           value: 0
-         },
-         LO = uO(yO, EO);
-       try {
-         const OO = await By(LO, yO, EO, zy.Float);
-         return Hy(OO, LO, yO, EO), OO.byteArray ? {
-           width: LO.dataWindow.xMax - LO.dataWindow.xMin + 1,
-           height: LO.dataWindow.yMax - LO.dataWindow.yMin + 1,
-           data: new Float32Array(OO.byteArray)
-         } : (kO.e.Error("Failed to decode EXR data: No byte array available."), {
-           width: 0,
-           height: 0,
- ... (4 more removed lines; see GitHub link above)
+ 
+       function zJ(DD, JD, FD, kD) {
+         if (void 0 === JD || 0 === JD.length) return DD;
+         if (void 0 === DD) return JD.slice(FD, kD);
+         FD = void 0 === FD ? 0 : pJ(JD, FD), kD = void 0 === kD ? JD.length : pJ(JD, kD);
+         for (let sD = FD; sD < kD && sD < JD.length; sD++) void 0 !== JD[sD] && DD.push(JD[sD]);
+         return DD
+       }
+ 
+       function jJ(DD, JD, FD) {
+         return !ID(DD, JD, FD) && (DD.push(JD), !0)
+       }
+ 
+       function tJ(DD, JD, FD) {
+         return void 0 !== DD ? (jJ(DD, JD, FD), DD) : [JD]
+       }
+ ... (107 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L767-L770` → after: `L2820-L125584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R2820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L2820-L125584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/368.js#L2820-L125584) · [Before (L767-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/368.js#L767-L770)

```diff
-       return {
-         width: 0,
-         height: 0,
-         data: null
+ 
+       function KJ(DD) {
+         const JD = [];
+         for (const FD in DD) TJ.call(DD, FD) && JD.push(FD);
+         return JD
+       }
+ 
+       function EJ(DD) {
+         const JD = [];
+         do {
+           const FD = Object.getOwnPropertyNames(DD);
+           for (const DD of FD) jJ(JD, DD)
+         } while (DD = Object.getPrototypeOf(DD));
+         return JD
+       }
+ 
+ ... (122749 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L772` → after: `L125586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R125586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/368.js#L125586) · [Before (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/368.js#L772)

```diff
-     }
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/369.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/369.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c)

#### 1. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/369.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/369.js#L4)

```diff
-   55145: (OO, yO, EO) => {
+   55815: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/369.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/369.js#L6)

```diff
-       d: () => nO
+       collectImportedWorldCodePluginNames: () => pD
```

#### 3. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L8-L14` → after: `L8-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L8-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/369.js#L8-L63) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/369.js#L8-L14)

```diff
-     var kO = EO(42085);
-     const LO = "bakedVertexAnimation",
-       zO = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     kO.e.IncludesShadersStore[LO] || (kO.e.IncludesShadersStore[LO] = zO);
-     const nO = {
-       name: LO,
-       shader: zO
+     var kD = FD(4147),
+       sD = FD(42287),
+       UD = FD(55543),
+       xD = FD.n(UD);
+ 
+     function dD(DD) {
+       return xD().isImportDeclaration(DD) && xD().isStringLiteral(DD.moduleSpecifier) && function(DD) {
+         const JD = DD.importClause;
+         if (!JD) return !0;
+         if (JD.isTypeOnly) return !1;
+         const FD = JD.namedBindings;
+         return !(FD && !xD().isNamespaceImport(FD)) || !!JD.name || FD.elements.some((DD => !DD.isTypeOnly))
+       }(DD) || xD().isExportDeclaration(DD) && DD.moduleSpecifier && xD().isStringLiteral(DD.moduleSpecifier) && function(DD) {
+         return !DD.isTypeOnly && (!DD.exportClause || !xD().isNamedExports(DD.exportClause) || 0 === DD.exportClause.elements.length || DD.exportClause.elements.some((DD => !DD.isTypeOnly)))
+       }(DD) ? DD.moduleSpecifier.text : xD().isImportEqualsDeclaration(DD) && !DD.isTypeOnly && xD().isExternalModuleReference(DD.moduleReference) && DD.moduleReference.expression && xD().isStringLiteral(DD.moduleReference.expression) ? DD.moduleReference.expression.text : xD().i … [truncated]
+     }
+ ... (40 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L17-L27` → after: `L66-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L66-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/369.js#L66-L69) · [Before (L17-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/369.js#L17-L27)

```diff
-   55090: (OO, yO, EO) => {
-     EO.d(yO, {
-       b: () => nO
-     });
-     var kO = EO(42085);
-     const LO = "bakedVertexAnimationDeclaration",
-       zO = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     kO.e.IncludesShadersStore[LO] || (kO.e.IncludesShadersStore[LO] = zO);
-     const nO = {
-       name: LO,
-       shader: zO
+   55576: DD => {
+     function JD(DD) {
+       var JD = new Error("Cannot find module '" + DD + "'");
+       throw JD.code = "MODULE_NOT_FOUND", JD
```

#### 5. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L30-L397` → after: `L73-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L73-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/369.js#L73-L79) · [Before (L30-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/369.js#L30-L397)

```diff
-   55084: (OO, yO, EO) => {
-     EO.d(yO, {
-       c: () => nO
-     });
-     var kO = EO(42085);
-     const LO = "bonesDeclaration",
-       zO = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
-     kO.e.IncludesShadersStore[LO] || (kO.e.IncludesShadersStore[LO] = zO);
-     const nO = {
-       name: LO,
-       shader: zO
-     }
-   },
-   55136: (OO, yO, EO) => {
-     EO.d(yO, {
-       c: () => nO
- ... (352 more removed lines; see GitHub link above)
+   55565: () => {},
+   55556: () => {},
+   55583: () => {},
+   55563: () => {},
+   55560: () => {},
+   55548: () => {},
+   55569: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/370.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/370.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4)

#### 1. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L4-L20` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/370.js#L4-L6) · [Before (L4-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/370.js#L4-L20)

```diff
-   55066: (OO, yO, EO) => {
-     EO.d(yO, {
-       c: () => nO
-     });
-     var kO = EO(42085);
-     EO(55058), EO(55062);
-     const LO = "defaultUboDeclaration",
-       zO = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     kO.e.IncludesShadersStore[LO] || (kO.e.IncludesShadersStore[LO] = zO);
-     const nO = {
-       name: LO,
-       shader: zO
-     }
-   },
-   55102: (OO, yO, EO) => {
-     EO.d(yO, {
- ... (1 more removed lines; see GitHub link above)
+   55599: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       default: () => nD
```

#### 2. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L22-L28` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/370.js#L8-L21) · [Before (L22-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/370.js#L22-L28)

```diff
-     var kO = EO(42085);
-     const LO = "mainUVVaryingDeclaration",
-       zO = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
-     kO.e.IncludesShadersStore[LO] || (kO.e.IncludesShadersStore[LO] = zO);
-     const nO = {
-       name: LO,
-       shader: zO
+     var kD = FD(66),
+       sD = FD(7461),
+       UD = FD(2204),
+       xD = FD(1319),
+       dD = FD.n(xD),
+       uD = FD(1862),
+       pD = FD(1447),
+       zD = FD(7440),
+       jD = FD(7455),
+       tD = FD(7458),
+       eD = FD(1349);
+ 
+     function yD(DD) {
+       return DD.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
```

#### 3. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L30-L41` → after: `L23-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/370.js#L23-L27) · [Before (L30-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/370.js#L30-L41)

```diff
-   },
-   55062: (OO, yO, EO) => {
-     EO.d(yO, {
-       c: () => nO
-     });
-     var kO = EO(42085);
-     const LO = "meshUboDeclaration",
-       zO = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
-     kO.e.IncludesShadersStore[LO] || (kO.e.IncludesShadersStore[LO] = zO);
-     const nO = {
-       name: LO,
-       shader: zO
+     zD.e.registerLanguage("javascript", jD.e), zD.e.registerLanguage("typescript", tD.e);
+ 
+     function hD(DD, JD) {
+       const FD = yD(DD).replace(/"/g, "&quot;");
+       return `<button type="button" class="DocsCopyButton ${JD}" title="${FD}" aria-label="${FD}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L43-L54` → after: `L29-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L29-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/370.js#L29-L46) · [Before (L43-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/370.js#L43-L54)

```diff
-   },
-   55058: (OO, yO, EO) => {
-     EO.d(yO, {
-       b: () => nO
-     });
-     var kO = EO(42085);
-     const LO = "sceneUboDeclaration",
-       zO = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
-     kO.e.IncludesShadersStore[LO] || (kO.e.IncludesShadersStore[LO] = zO);
-     const nO = {
-       name: LO,
-       shader: zO
+ 
+     function rD(DD, JD) {
+       const FD = [],
+         kD = DD.toLowerCase(),
+         sD = JD.toLowerCase();
+       let UD = 0;
+       for (; UD < DD.length;) {
+         const xD = kD.indexOf(sD, UD);
+         if (-1 === xD) {
+           FD.push(DD.slice(UD));
+           break
+         }
+         xD > UD && FD.push(DD.slice(UD, xD)), FD.push((0, eD.jsx)("mark", {
+           className: "DocsHighlight",
+           children: DD.slice(xD, xD + JD.length)
+         }, xD)), UD = xD + JD.length
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L56-L171` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/370.js#L48-L51) · [Before (L56-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/370.js#L56-L171)

```diff
-   },
-   55165: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       defaultPixelShader: () => iy
-     });
-     var kO = EO(42085);
-     const LO = "decalFragmentDeclaration",
-       zO = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     kO.e.IncludesShadersStore[LO] || (kO.e.IncludesShadersStore[LO] = zO);
-     const nO = {
-         name: LO,
-         shader: zO
-       },
-       dO = "defaultFragmentDeclaration",
-       BO = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
-     kO.e.IncludesShadersStore[dO] || (kO.e.IncludesShadersStore[dO] = BO);
- ... (100 more removed lines; see GitHub link above)
+     var GD = FD(1788),
+       BD = FD(1761),
+       LD = FD(38212),
+       SD = FD(38221);
```

#### 6. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L173-L222` → after: `L53-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L53-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/370.js#L53-L70) · [Before (L173-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/370.js#L173-L222)

```diff
-       name: ky,
-       shader: Ly
-     };
-     var ny = EO(55197),
-       dy = EO(55122),
-       By = EO(55199),
-       Hy = EO(55208);
-     const Qy = "bumpFragment",
-       hy = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
-     kO.e.IncludesShadersStore[Qy] || (kO.e.IncludesShadersStore[Qy] = hy);
-     const Vy = {
-         name: Qy,
-         shader: hy
-       },
-       ty = "decalFragment",
-       gy = "#ifdef DECAL\n#ifdef GAMMADECAL\ndecalColor.rgb=toLinearSpace(decalColor.rgb);\n#endif\n#ifdef DECAL_SMOOTHALPHA\ndecalColor.a*=decalColor.a;\n#endif\nsurfaceAlbedo.rgb=mix(surfaceAlbedo.rgb,decalColor.rgb,decalColor.a);\n#endif\n";
- ... (34 more removed lines; see GitHub link above)
+         clientOptions: {
+           tabStep: "docsClientOptionsTab",
+           tabText: "codeEditor:tutorialClientOptionsTab",
+           pageStep: "docsClientOptions",
+           pageText: "codeEditor:tutorialClientOptions"
+         },
+         apiReference: {
+           tabStep: "docsApiReferenceTab",
+           tabText: "codeEditor:tutorialApiReferenceTab",
+           pageStep: "docsApiReference",
+           pageText: "codeEditor:tutorialApiReference"
+         },
+         callbacks: {
+           tabStep: "docsCallbacksTab",
+           tabText: "codeEditor:tutorialCallbacksTab",
+           pageStep: "docsCallbacks",
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L224-L232` → after: `L72-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L72-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/370.js#L72-L423) · [Before (L224-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/370.js#L224-L232)

```diff
-       jy = "defaultPixelShader",
-       sy = "#define CUSTOM_FRAGMENT_EXTENSION\n#include<__decl__defaultFragment>\n#if defined(BUMP) || !defined(NORMAL)\n#extension GL_OES_standard_derivatives : enable\n#endif\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#define CUSTOM_FRAGMENT_BEGIN … [truncated]
-     kO.e.ShadersStore[jy] || (kO.e.ShadersStore[jy] = sy);
-     const oy = [nO, HO, QO.b, hO.c, VO.c, tO.c, gO.b, DO, UO.b, RO.b, FO, ZO, pO, sO, lO, qO, IO, aO, rO, WO.d, AO.c, MO, Ey, zy, ny.e, dy.d, By.c, Hy.d, Vy, wy, Uy, cy, Gy, Zy.c, vy.d, my];
-     for (const ly of oy) kO.e.IncludesShadersStore[ly.name] || (kO.e.IncludesShadersStore[ly.name] = ly.shader);
-     const iy = {
-       name: jy,
-       shader: sy
-     }
+       nD = (0, kD.memo)((function(DD) {
+         var JD, FD, xD, jD, tD, nD, qD;
+         let {
+           popOutDocs: ID,
+           hideDocs: cD,
+           tutorialEnabled: CD
+         } = DD;
+         const [ZD, VD] = (0, kD.useState)(sD.e[0].id), bD = (0, kD.useRef)(null), TD = (0, kD.useRef)(null), [iD, mD] = (0, kD.useState)(""), [KD, ED] = (0, kD.useState)(0), [YD, MD] = (0, kD.useState)(null), [ND, aD] = (0, kD.useState)(!1), [RD, HD] = (0, kD.useState)(160), oD = … [truncated]
+         (0, kD.useEffect)((() => {
+           OD && iD.length > 0 && (mD(""), lD((DD => DD + 1)))
+         }), [OD, iD]);
+         const QD = iD.length > 0,
+           XD = (0, kD.useMemo)((() => function(DD) {
+             if (!DD) return [];
+             const JD = DD.toLowerCase(),
+               FD = [];
+ ... (336 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/371.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/371.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2)

#### 1. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/371.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/371.js#L4-L6)

```diff
-   55208: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => nO
+   55808: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       openSeasonPassRewardsCreditedPopup: () => xD
```

#### 2. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L8-L145` → after: `L8-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/371.js#L8-L36) · [Before (L8-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/371.js#L8-L145)

```diff
-     var kO = EO(42085);
-     const LO = "clipPlaneFragment",
-       zO = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     kO.e.IncludesShadersStore[LO] || (kO.e.IncludesShadersStore[LO] = zO);
-     const nO = {
-       name: LO,
-       shader: zO
-     }
-   },
-   55197: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => nO
-     });
-     var kO = EO(42085);
-     const LO = "clipPlaneFragmentDeclaration",
-       zO = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
- ... (122 more removed lines; see GitHub link above)
+     var kD = FD(1748),
+       sD = FD(1755),
+       UD = FD(1349);
+ 
+     function xD(DD) {
+       kD.NotificationProvider.showCustomPopup({
+         body: JD => (0, UD.jsx)(sD.g, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: JD
+           },
+           children: (0, UD.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/372.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/372.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f)

#### 1. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/372.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/372.js#L4)

```diff
-   55208: (OO, yO, EO) => {
+   55819: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/372.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/372.js#L6)

```diff
-       d: () => nO
+       ensureLocalBloxdTypes: () => GD
```

#### 3. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L8-L14` → after: `L8-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/372.js#L8-L20) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/372.js#L8-L14)

```diff
-     var kO = EO(42085);
-     const LO = "clipPlaneFragment",
-       zO = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     kO.e.IncludesShadersStore[LO] || (kO.e.IncludesShadersStore[LO] = zO);
-     const nO = {
-       name: LO,
-       shader: zO
+     var kD = FD(7511),
+       sD = FD(55524),
+       UD = FD(55517),
+       xD = FD(42277),
+       dD = FD(42287),
+       uD = FD(42301);
+     const pD = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
+ 
+     function zD(DD) {
+       return DD.replace(/^\//, "")
```
