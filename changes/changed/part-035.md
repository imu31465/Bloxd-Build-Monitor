# Changed — Bundle Modifications Report (Part 035 / 102)

- **Updated at**: `2026-12-18T01:20 JST`
- **Part**: `35 / 102` (**304** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 034](part-034.md) · [Part 036 →](part-036.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/303.js` (awn0ps.888c7eee → kq0h7.48001e13 · continued)

- **File**: `bundles/bloxd.io/chunks/js/303.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a)

#### 30. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L922-L1029` → after: `L313-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L313-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L313-L318) · [Before (L922-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L922-L1029)

```diff
-           }), (0, Rw.jsx)("div", {
-             className: "CharacterPresetsGrid",
-             children: TP.map((ww => {
-               let [Pw, Uw] = ww;
-               const {
-                 cosmetics: Fw
-               } = Uw, Dw = (0, gw.f)(Uw), uw = (0, Nw.v)(Fw, kP), jw = !uw && function(ww, Pw) {
-                 return Object.entries(Pw).some((Pw => {
-                   let [Uw, Fw] = Pw;
-                   return (0, nP.h)(ww, Uw, Fw)
-                 }))
-               }(xP, Fw), pw = uw || jw, ow = (0, nw.f)(Dw, Vw), Lw = !ow && (0, nw.f)(Fw, ZP.current);
-               return (0, Rw.jsx)(sP, {
-                 locked: jw,
-                 children: (0, Rw.jsxs)("div", {
-                   "data-pad-focusable": !0,
- ... (92 more removed lines; see GitHub link above)
+           })
+         })), () => {
+           OO = !1
+         }
+       }), [kO, MO, DO, LO]), aO.key === kO ? aO.state : {
+         status: "loading"
```

#### 31. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1031-L1110` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L320) · [Before (L1031-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L1031-L1110)

```diff
-       return (0, Rw.jsx)("div", {
-         className: "CharCustomisationBody",
-         children: (0, Rw.jsxs)("div", {
-           className: "CharCustomisationBodyInner",
-           children: [(0, Rw.jsx)("div", {
-             ref: AP,
-             className: "CharCustomisPartSelectorWrapper",
-             ...lP,
-             children: Lw.map((ww => {
-               const Pw = (0, eP.b)(ww, ZP.current);
-               return (0, Rw.jsxs)("section", {
-                 ref: HP(ww),
-                 className: Kw()("CharCustomisationSection", {
-                   CharCustomisationSectionPending: !dP(ww)
-                 }),
-                 children: [(0, Rw.jsxs)("h3", {
- ... (64 more removed lines; see GitHub link above)
+     }
```

#### 32. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1112` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L322) · [Before (L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L1112)

```diff
-   38956: (ww, Pw, Uw) => {
+   41669: (OO, DO, MO) => {
```

#### 33. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1115` → after: `L325-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L325-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L325-L329) · [Before (L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L1115)

```diff
-       f: () => jw
+       f: () => kO,
+       i: () => LO,
+       l: () => aO,
+       n: () => IO,
+       r: () => uO
```

#### 34. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1117-L1155` → after: `L331-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L331-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L331-L351) · [Before (L1117-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L1117-L1155)

```diff
-     var Fw = Uw(2629),
-       Dw = Uw(1998);
-     const uw = new class {
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
-       }
-       save(ww, Pw) {
-         ww !== this.userContext && this.sendHeld(), this.userContext = ww;
-         for (const [Fw, Dw] of Pw) this.pending.set(Fw, Dw);
-         if (null !== this.timer) return;
-         const Uw = this.lastSentAt + 1100 - Date.now();
-         Uw <= 0 ? this.send(ww) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), Uw), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
- ... (23 more removed lines; see GitHub link above)
+     var TO = MO(38497),
+       SO = MO(4412),
+       HO = MO(4406);
+ 
+     function IO(OO) {
+       return OO.achRecent.length > 0 || OO.achSets.some((OO => OO.achUnlocked > 0))
+     }
+ 
+     function uO(OO, DO) {
+       var MO;
+       return DO || (null !== (MO = OO.achXp) && void 0 !== MO ? MO : 0) > 0 || IO(OO)
+     }
+ 
+     function kO(OO, DO) {
+       let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TO.d;
+       const IO = [],
+ ... (5 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1157-L1160` → after: `L353-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L353-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L353-L359) · [Before (L1157-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L1157-L1160)

```diff
-       whenSaved() {
-         return null === this.timer ? this.inFlight : new Promise((ww => {
-           this.heldWaiters.push(ww)
-         }))
+       if (0 === IO.length && 0 === uO.length) return null;
+       const aO = new Set(uO);
+       return {
+         keys: IO,
+         xp: kO,
+         inGames: uO.length,
+         inGameScope: 1 === aO.size ? [...aO][0] : null
```

#### 36. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1162` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L361) · [Before (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L1162)

```diff
-     };
+     }
```

#### 37. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1164-L1165` → after: `L363-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L363-L364) · [Before (L1164-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L1164-L1165)

```diff
-     function jw() {
-       return uw.whenSaved()
+     function aO(OO) {
+       return OO.achSets.filter((OO => OO.achScope !== SO.ab && OO.achUnlocked > 0)).sort(((OO, DO) => DO.achUnlocked - OO.achUnlocked || DO.achUnlocked / DO.achTotal - OO.achUnlocked / OO.achTotal))
```

#### 38. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1168-L1175` → after: `L368-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L368-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L368-L373) · [Before (L1168-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L1168-L1175)

```diff
-     function pw(ww, Pw) {
-       for (const [Uw, Fw] of Pw) ww.setPlayerCosmetics(Uw, Fw);
-       if (null === Fw.gameBridge.latest("connectedGame").websocketUrl) uw.save(ww, Pw);
-       else
-         for (const [Uw, Dw] of Pw) Fw.gameBridge.send("updateMyCosmetic", {
-           jw: Uw,
-           pw: Dw
-         })
+     function LO(OO) {
+       return OO > QO + 1 ? QO : OO
+     }
+ 
+     function gO(OO) {
+       return OO.achRecent.filter((DO => null === DO.achKey || !OO.achShowcase.includes(DO.achKey)))
```

#### 39. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1178` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L376) · [Before (L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L1178)

```diff
-   44838: (ww, Pw, Uw) => {
+   41257: (OO, DO, MO) => {
```

#### 40. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1180` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L378) · [Before (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L1180)

```diff
-       d: () => Lw,
+       b: () => SO,
```

#### 41. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1182` → after: `L380-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L380-L381) · [Before (L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L1182)

```diff
-       i: () => pw
+       i: () => EO,
+       k: () => LO
```

#### 42. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1184-L1188` → after: `L383-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L383-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L383-L394) · [Before (L1184-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L1184-L1188)

```diff
-     var Fw = Uw(166);
-     const Dw = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
-     let uw = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
-       jw = Dw;
-     new Map, new Map, new Map;
+     var TO = MO(39102);
+     const SO = !1,
+       HO = 12e3,
+       IO = 101,
+       uO = TO.e,
+       kO = (() => {
+         const OO = (HO / 1e3) ** (1 / (IO - 2)),
+           DO = 1e3 / uO,
+           MO = [0, 0];
+         for (let TO = 2; TO <= IO; TO++) MO.push(MO[TO - 1] + Math.round(DO * OO ** (TO - 2)) * uO);
+         return MO
+       })();
```

#### 43. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1191-L1192` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L397) · [Before (L1191-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L1191-L1192)

```diff
-       var Pw;
-       return null !== (Pw = (0, Fw.e)(uw, ww)) && void 0 !== Pw ? Pw : null
+       return OO < IO ? kO[OO + 1] - kO[OO] : HO
```

#### 44. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1196-L1197` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L401) · [Before (L1196-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L1196-L1197)

```diff
-       var Pw;
-       return null !== (Pw = (0, Fw.e)(jw, ww)) && void 0 !== Pw ? Pw : null
+       return OO <= IO ? kO[Math.max(OO, 1)] : kO[IO] + (OO - IO) * HO
```

#### 45. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1200-L1202` → after: `L404-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L404-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L404-L413) · [Before (L1200-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L1200-L1202)

```diff
-     function Lw(ww, Pw) {
-       const Uw = ww[Pw];
-       return void 0 === Uw || null === ("pet" === Pw ? pw(Uw) : ow(Uw)) ? null : Uw
+     function LO(OO) {
+       let DO;
+       if (OO >= kO[IO]) DO = IO + Math.floor((OO - kO[IO]) / HO);
+       else
+         for (DO = 1; kO[DO + 1] <= OO;) DO++;
+       return {
+         level: DO,
+         xpIntoLevel: OO - QO(DO),
+         xpForNextLevel: aO(DO)
+       }
```

#### 46. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1205` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L447) · [Before (L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L1205)

```diff
-   46422: (ww, Pw, Uw) => {
+   41661: (OO, DO, MO) => {
```

#### 47. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1208` → after: `L450-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L450-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L450-L453) · [Before (L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L1208)

```diff
-       f: () => jw
+       d: () => uO,
+       h: () => gO,
+       j: () => aO,
+       n: () => zO
```

#### 48. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1210-L1211` → after: `L455-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L455-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L455-L464) · [Before (L1210-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L1210-L1211)

```diff
-     var Fw = Uw(166),
-       Dw = Uw(44838);
+     var TO = MO(115),
+       SO = MO(4406),
+       HO = MO(4412),
+       IO = MO(4400);
+     const uO = 3,
+       kO = 64,
+       aO = 20,
+       QO = 64,
+       LO = 1;
+     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
```

#### 49. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1213-L1214` → after: `L466-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L466-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L466-L480) · [Before (L1213-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L1213-L1214)

```diff
-     function uw(ww, Pw) {
-       return "pet" === ww || "aura" === ww ? (0, Dw.d)(Pw, ww) : null
+     function gO() {
+       return {
+         unlocks: (0, TO.h)(),
+         claims: (0, TO.h)(),
+         counters: (0, TO.h)(),
+         modesPlayed: [],
+         showcase: [],
+         showcaseChosenAt: 0,
+         creatorGames: [],
+         seeds: (0, TO.h)(),
+         companions: (0, TO.h)(),
+         announcedOutOfGame: [],
+         schema: LO,
+         unknownFields: (0, TO.h)()
+       }
```

#### 50. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1217-L1219` → after: `L483-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L483-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L483-L489) · [Before (L1217-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L1217-L1219)

```diff
-     function jw(ww, Pw) {
-       var Uw, uw, jw;
-       return null !== (Uw = null !== (uw = (0, Fw.e)(ww, Pw)) && void 0 !== uw ? uw : null === (jw = (0, Dw.f)(Pw)) || void 0 === jw ? void 0 : jw.ownInFirstPerson) && void 0 !== Uw && Uw
+     function zO(OO) {
+       const DO = new Set(OO.filter((OO => {
+           var DO;
+           return "string" === typeof OO && (null === (DO = (0, SO.m)(OO)) || void 0 === DO ? void 0 : DO.scope) === HO.ab
+         }))),
+         MO = IO.e.filter((OO => DO.has(OO)));
+       return [...new Set([...MO, ...DO])].slice(0, QO)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/304.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/304.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc)

#### 1. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/304.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/304.js#L2)

```diff
- export const ids = [304];
+ export const ids = [302, 304];
```

#### 2. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/304.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/304.js#L4-L7)

```diff
-   39107: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       e: () => Dw,
-       g: () => uw
+   44226: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       GameAchievementsPanel: () => iO,
+       default: () => yO
```

#### 3. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L9-L27` → after: `L9-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L9-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/304.js#L9-L259) · [Before (L9-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/304.js#L9-L27)

```diff
-     var Fw = Uw(6167);
- 
-     function Dw() {
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const ww = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const Pw = new BroadcastChannel(Fw.l);
-         Pw.postMessage({
-           stored: ww
-         }), Pw.close()
-       } catch {
-         return null
-       }
-       return ww
-     }
- 
- ... (3 more removed lines; see GitHub link above)
+     MO(41639);
+     var TO = MO(63),
+       SO = MO(1348),
+       HO = MO.n(SO),
+       IO = MO(1309),
+       uO = MO(38497),
+       kO = MO(44242),
+       aO = MO(1489),
+       QO = MO(44231),
+       LO = MO(1564),
+       gO = MO(1940),
+       zO = MO(1844),
+       EO = MO(44258),
+       PO = MO(44284),
+       xO = (MO(44287), MO(4412)),
+       XO = MO(38485),
+ ... (235 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L32-L34` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/304.js#L264) · [Before (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/304.js#L32-L34)

```diff
-       e: () => jw,
-       f: () => Dw,
-       h: () => uw
+       e: () => TO
```

#### 5. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L36-L458` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/304.js#L266) · [Before (L36-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/304.js#L36-L458)

```diff
-     var Fw = Uw(6167);
-     async function Dw(ww, Pw, Uw) {
-       let Dw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
-       const uw = jw(await ww.getItem(Fw.h, Pw));
-       if (null === uw || Dw()) return null;
-       const pw = await ww.getItem(Fw.j, Pw);
-       return Dw() ? null : (await async function(ww) {
-         await Promise.all([ww.removeItem(Fw.h), ww.removeItem(Fw.j)])
-       }(ww).catch(Uw), {
-         pack: uw,
-         source: "string" === typeof pw ? pw : null
-       })
-     }
- 
-     function uw(ww) {
-       return (0, Fw.r)() ? Promise.resolve(null) : Dw(ww, !1, (ww => {
- ... (407 more removed lines; see GitHub link above)
+     const TO = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/305.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/305.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e)

#### 1. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/305.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/305.js#L2)

```diff
- export const ids = [305];
+ export const ids = [302, 305];
```

#### 2. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L4` → after: `L4-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L4-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/305.js#L4-L212) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/305.js#L4)

```diff
-   39113: (ww, Pw, Uw) => {
+   44656: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => PO,
+       e: () => zO
+     });
+     MO(44287);
+     var TO = MO(63),
+       SO = MO(1348),
+       HO = MO.n(SO),
+       IO = MO(1489),
+       uO = MO(1564),
+       kO = MO(38485),
+       aO = MO(44284),
+       QO = MO(41655),
+       LO = MO(44665),
+       gO = MO(1386);
+ ... (193 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L6-L21` → after: `L214-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L214-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/305.js#L214-L715) · [Before (L6-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/305.js#L6-L21)

```diff
-       packDisplayName: () => Ew,
-       packModelMessage: () => Zw,
-       packModelSummary: () => Ww,
-       refusedPackModels: () => gw
-     });
-     var Fw = Uw(6097),
-       Dw = Uw(6103);
-     const uw = "DRACO",
-       jw = 0,
-       pw = 1,
-       ow = 0,
-       Lw = 1,
-       Kw = 32768;
- 
-     function tw(ww) {
-       const Pw = new DataView(ww.buffer, ww.byteOffset, ww.byteLength);
+       default: () => cO
+     });
+     var TO = MO(63),
+       SO = MO(383),
+       HO = MO(13),
+       IO = MO(1357),
+       uO = MO(1372),
+       kO = MO(44265),
+       aO = MO(2160),
+       QO = MO(44268);
+ 
+     function LO(OO) {
+       switch (OO.kind) {
+         case "unlock":
+           return [OO.event.key];
+         case "moreUnlocks":
+ ... (486 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L23-L36` → after: `L717-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L717-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/305.js#L717-L746) · [Before (L23-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/305.js#L23-L36)

```diff
-       const Fw = () => {
-           if (Uw >= ww.byteLength) throw new RangeError("past the stream");
-           return ww[Uw++]
-         },
-         Dw = () => {
-           if (Uw + 4 > ww.byteLength) throw new RangeError("past the stream");
-           const Fw = Pw.getUint32(Uw, !0);
-           return Uw += 4, Fw
-         },
-         tw = () => {
-           let ww = 0;
-           for (let Pw = 0; Pw < 35; Pw += 7) {
-             const Uw = Fw();
-             if (ww += (127 & Uw) * 2 ** Pw, 0 === (128 & Uw)) return ww
+       for (const HO in OO.unlocks) {
+         var SO;
+         (null === (SO = (0, TO.m)(HO)) || void 0 === SO ? void 0 : SO.scope) === DO && MO++
+       }
+       return MO
+     }
+ 
+     function HO(OO) {
+       const {
+         creatorSet: DO
+       } = OO, MO = [];
+       if (DO) {
+         const {
+           scope: HO,
+           name: IO
+         } = DO.game, uO = DO.achievements.map((DO => {
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L38-L152` → after: `L748-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L748-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/305.js#L748-L765) · [Before (L38-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/305.js#L38-L152)

```diff
-           throw new RangeError("varint too long")
-         };
-       try {
-         for (let ww = 0; ww < uw.length; ww++)
-           if (Fw() !== uw.charCodeAt(ww)) return null;
-         const Pw = Fw(),
-           ew = Fw(),
-           Qw = Fw(),
-           hw = Fw(),
-           Ew = Fw() | Fw() << 8;
-         if (2 !== Pw) return null;
-         0 !== (Ew & Kw) && function(ww, Pw, Uw) {
-           const Fw = () => {
-               Pw(Uw())
-             },
-             Dw = () => {
- ... (99 more removed lines; see GitHub link above)
+         }));
+         MO.push({
+           scope: HO,
+           name: IO,
+           current: !0,
+           unlocked: SO(OO, HO),
+           total: uO.length,
+           achievements: [...uO.filter((OO => null !== OO.unlockedAt)), ...uO.filter((OO => null === OO.unlockedAt))]
+         })
+       }
+       for (const TO of OO.creatorGames) TO.scope !== (null === DO || void 0 === DO ? void 0 : DO.game.scope) && MO.push({
+         scope: TO.scope,
+         name: TO.name,
+         current: !1,
+         unlocked: SO(OO, TO.scope),
+         total: null,
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L157-L163` → after: `L770-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L770-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/305.js#L770-L785) · [Before (L157-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/305.js#L157-L163)

```diff
-       const Uw = Object.keys(Pw);
-       if (0 === Uw.length) return null;
-       if (1 === Uw.length) return Zw(ww, Uw[0], Pw[Uw[0]]);
-       const Fw = Uw.map((ww => `"${ww}" ${Pw[ww]}`)).join("; ");
-       return `Texture pack "${ww}": ${Uw.length} models were not loaded (${Fw}). The default models are used instead.`
-     }
-   }
+       const MO = (0, TO.m)(DO);
+       if (!MO || !(0, TO.j)(MO.scope)) return null;
+       const [SO] = HO(OO), IO = null !== SO && void 0 !== SO && SO.current && SO.scope === MO.scope ? SO.achievements.find((OO => OO.key === DO)) : void 0;
+       return IO ? {
+         ...IO,
+         gameName: SO.name
+       } : null
+     }
+   },
+   39102: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => TO
+     });
+     const TO = 10
+   },
+   44287: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/306.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/306.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2)

#### 1. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L5-L8` → after: `L4-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L4-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/306.js#L4-L25) · [Before (L5-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/306.js#L5-L8)

```diff
-   42384: (ww, Pw, Uw) => {
-     function Fw() {
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
-     }
+   39130: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => CO,
+       e: () => ZO,
+       h: () => wO
+     });
+     var TO = MO(1348),
+       SO = MO.n(TO),
+       HO = MO(2056),
+       IO = MO(647),
+       uO = MO(4133),
+       kO = MO(1489),
+       aO = MO(2685),
+       QO = MO(1940),
+       LO = MO(2768),
+       gO = MO(3204),
+ ... (6 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L10-L11` → after: `L27-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/306.js#L27-L30) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/306.js#L10-L11)

```diff
-     function Dw(ww) {
-       return ww instanceof Uint8Array && (!Fw() || !Buffer.isBuffer(ww))
+     function wO(OO, DO) {
+       (0, aO.usePurchasesAllowed)(), (0, xO.d)();
+       const MO = DO && (0, HO.i)(IO.d.id, Date.now());
+       return (0, PO.i)() && (!OO || MO)
```

#### 3. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L15` → after: `L34-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L34-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/306.js#L34-L105) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/306.js#L15)

```diff
-       return ww instanceof ArrayBuffer
+       let {
+         waitingCount: DO,
+         hasHyperRank: MO,
+         accruing: TO
+       } = OO;
+       const {
+         t: aO
+       } = (0, kO.E)(), gO = wO(MO, TO), PO = TO && (0, HO.i)(IO.d.id, Date.now()), xO = (0, XO.h)(gO && PO);
+       if (!gO) return null;
+       const CO = () => {
+           (0, EO.d)({
+             productId: uO.l.id,
+             start: "ask",
+             source: "seasonPassGift"
+           })
+         },
+ ... (56 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L19-L37` → after: `L109-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L109-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/306.js#L109-L117) · [Before (L19-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/306.js#L19-L37)

```diff
-       return !!Fw() && Buffer.isBuffer(ww)
-     }
-     var pw = Uw(42390).c,
-       ow = Uw(42394).d,
-       Lw = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     Pw.c = function(ww) {
-       if (!Dw(ww) && !uw(ww) && !jw(ww)) throw new TypeError(Lw);
-       var Pw = !1,
-         Uw = !1;
-       Dw(ww) ? Pw = !0 : uw(ww) && (Uw = !0, ww = new Uint8Array(ww));
-       var Fw, pw, Kw, tw = new ow(ww),
-         ew = tw.maxCompressedLength();
-       if (Pw ? (Fw = new Uint8Array(ew), Kw = tw.compressToBuffer(Fw)) : Uw ? (Fw = new ArrayBuffer(ew), pw = new Uint8Array(Fw), Kw = tw.compressToBuffer(pw)) : (Fw = Buffer.alloc(ew), Kw = tw.compressToBuffer(Fw)), !Fw.slice) {
-         var Qw = new Uint8Array(Array.prototype.slice.call(Fw, 0, Kw));
-         if (Pw) return Qw;
-         if (Uw) return Qw.buffer;
- ... (3 more removed lines; see GitHub link above)
+       (0, HO.i)(IO.d.id, Date.now()) ? (0, EO.d)({
+         productId: uO.l.id,
+         start: "me",
+         source: OO
+       }) : (0, gO.s)({
+         mode: "self",
+         source: OO,
+         openItem: "superRank"
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L40-L49` → after: `L120-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L120-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/306.js#L120-L157) · [Before (L40-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/306.js#L40-L49)

```diff
-   42394: (ww, Pw) => {
-     var Uw = new Array(15);
- 
-     function Fw(ww, Pw) {
-       return 506832829 * ww >>> Pw
-     }
- 
-     function Dw(ww, Pw) {
-       return ww[Pw] + (ww[Pw + 1] << 8) + (ww[Pw + 2] << 16) + (ww[Pw + 3] << 24)
-     }
+   39106: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => bO,
+       f: () => FO,
+       g: () => mO,
+       h: () => BO
+     });
+     var TO = MO(63),
+       SO = MO(1348),
+       HO = MO.n(SO),
+       IO = MO(5064),
+       uO = MO(4811),
+       kO = MO(654);
+     var aO = MO(1489),
+       QO = MO(1804),
+       LO = MO(5034),
+ ... (22 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L51-L53` → after: `L159-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L159-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/306.js#L159-L191) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/306.js#L51-L53)

```diff
-     function uw(ww, Pw, Uw) {
-       return ww[Pw] === ww[Uw] && ww[Pw + 1] === ww[Uw + 1] && ww[Pw + 2] === ww[Uw + 2] && ww[Pw + 3] === ww[Uw + 3]
-     }
+     function NO(OO) {
+       let {
+         reward: DO
+       } = OO;
+       const {
+         t: MO
+       } = (0, aO.E)(), {
+         userContext: TO
+       } = (0, wO.d)(), SO = (0, WO.e)(), HO = TO.getOwnedCosmeticPacks(), IO = (0, LO.w)(DO);
+       if ("cosmetic" !== DO.kind || null === DO.pack || !HO.includes(DO.pack) || null === IO) return null;
+       const uO = function(OO, DO, MO) {
+         if (0 === Object.keys(MO.cosmetics).length) return null === MO.emote ? null : (0, iO.v)(OO).includes(MO.emote) ? [] : [
+           ["emote", (0, iO.k)(OO, MO.emote)]
+         ];
+         const TO = (0, YO.c)(OO.dailyDrop, DO);
+         return (0, iO.n)(MO.cosmetics, OO.getPlayerCosmetics(), DO, ((OO, DO) => (0, YO.g)(TO, OO, DO)))
+ ... (17 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L55-L61` → after: `L193-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L193-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/306.js#L193-L293) · [Before (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/306.js#L55-L61)

```diff
-     function jw(ww, Pw, Uw, Fw, Dw) {
-       return Uw <= 60 ? (Fw[Dw] = Uw - 1 << 2, Dw += 1) : Uw < 256 ? (Fw[Dw] = 240, Fw[Dw + 1] = Uw - 1, Dw += 2) : (Fw[Dw] = 244, Fw[Dw + 1] = Uw - 1 & 255, Fw[Dw + 2] = Uw - 1 >>> 8, Dw += 3),
-         function(ww, Pw, Uw, Fw, Dw) {
-           var uw;
-           for (uw = 0; uw < Dw; uw++) Uw[Fw + uw] = ww[Pw + uw]
-         }(ww, Pw, Fw, Dw, Uw), Dw + Uw
-     }
+     function hO(OO) {
+       let {
+         reward: DO,
+         rewardKey: MO,
+         tileState: SO,
+         claiming: HO,
+         hasHyperRank: IO,
+         skipPrice: uO,
+         confirmedSkipPrice: kO,
+         boostChoice: QO,
+         onClaim: LO,
+         closePreview: gO,
+         reopenPreview: zO
+       } = OO;
+       const {
+         t: EO,
+ ... (85 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L63-L64` → after: `L295-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L295-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/306.js#L295-L301) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/306.js#L63-L64)

```diff
-     function pw(ww, Pw, Uw, Fw) {
-       return Fw < 12 && Uw < 2048 ? (ww[Pw] = 1 + (Fw - 4 << 2) + (Uw >>> 8 << 5), ww[Pw + 1] = 255 & Uw, Pw + 2) : (ww[Pw] = 2 + (Fw - 1 << 2), ww[Pw + 1] = 255 & Uw, ww[Pw + 2] = Uw >>> 8, Pw + 3)
+     function BO(OO, DO) {
+       let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       mO((0, fO.jsx)(oO, {
+         reward: OO,
+         rewardKey: DO,
+         confirmedSkipPrice: MO
+       }))
```

#### 9. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L67-L69` → after: `L304-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L304-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/306.js#L304-L310) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/306.js#L67-L69)

```diff
-     function ow(ww, Pw, Uw, Fw) {
-       for (; Fw >= 68;) Pw = pw(ww, Pw, Uw, 64), Fw -= 64;
-       return Fw > 64 && (Pw = pw(ww, Pw, Uw, 60), Fw -= 60), pw(ww, Pw, Uw, Fw)
+     function mO(OO) {
+       const DO = QO.NotificationProvider.showCustomPopup({
+         body: OO
+       });
+       JO = DO, DO.getResult().finally((() => {
+         JO === DO && (JO = null)
+       }))
```

#### 10. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L72-L105` → after: `L313-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L313-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/306.js#L313-L315) · [Before (L72-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/306.js#L72-L105)

```diff
-     function Lw(ww, Pw, pw, Lw, Kw) {
-       for (var tw = 1; 1 << tw <= pw && tw <= 14;) tw += 1;
-       var ew = 32 - (tw -= 1);
-       "undefined" === typeof Uw[tw] && (Uw[tw] = new Uint16Array(1 << tw));
-       var Qw, hw = Uw[tw];
-       for (Qw = 0; Qw < hw.length; Qw++) hw[Qw] = 0;
-       var Ew, Zw, gw, Ww, nw, sw, aw, Aw, lw, dw, Hw = Pw + pw,
-         qw = Pw,
-         Mw = Pw,
-         mw = !0;
-       if (pw >= 15)
-         for (Ew = Hw - 15, gw = Fw(Dw(ww, Pw += 1), ew); mw;) {
-           sw = 32, Ww = Pw;
-           do {
-             if (Zw = gw, aw = sw >>> 5, sw += 1, Ww = (Pw = Ww) + aw, Pw > Ew) {
-               mw = !1;
- ... (18 more removed lines; see GitHub link above)
+     function FO() {
+       var OO;
+       null === (OO = JO) || void 0 === OO || OO.tearDownNotification()
```

#### 11. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L109` → after: `L326-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L326-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/306.js#L326-L410) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/306.js#L109)

```diff
-       this.array = ww
+       var DO;
+       let {
+         reward: MO,
+         rewardKey: SO,
+         confirmedSkipPrice: uO
+       } = OO;
+       const {
+         t: kO,
+         selectedLanguage: QO
+       } = (0, aO.E)(), {
+         userContext: XO
+       } = (0, wO.d)(), CO = (0, zO.g)("listen"), UO = "loaded" === CO.status ? CO.view : null, sO = (0, LO.B)(MO), AO = (0, TO.useMemo)((() => null === sO ? (0, LO.w)(MO) : null), [MO, sO]), {
+         tier: RO,
+         track: jO
+       } = SO, eO = null !== UO && RO === UO.config.tierCount, yO = null !== (DO = null === UO || void 0 === UO ? void 0 : UO.tileState(SO)) && void 0 !== DO ? DO : null, iO = (0, EO.h)((0, LO.q)(MO)), YO = (0, rO.y)(), WO = "superGemBonus" === MO.kind && "claimed" === yO ? MO.bun … [truncated]
+         bonuses: NO,
+ ... (69 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L132-L133` → after: `L414-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L414-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/306.js#L414-L434) · [Before (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/306.js#L132-L133)

```diff
-       var uw;
-       for (uw = 0; uw < Dw; uw++) Uw[Fw + uw] = ww[Pw + uw]
+       let {
+         tier: HO,
+         track: IO
+       } = MO;
+       const uO = "hyper" === IO && !DO.state.hasHyperRank;
+       switch (TO) {
+         case "held":
+           return "superGemBonus" === SO.kind ? OO("superGemBonuses:previewHeld", {
+             bonus: SO.bonusGems.toLocaleString()
+           }) : OO("seasonPass:claimed");
+         case "claimed":
+           return OO("seasonPass:claimed");
+         case "claimable":
+           return "superGemBonus" === SO.kind ? OO("superGemBonuses:previewClaimable") : OO("seasonPass:previewClaimable");
+         case "needsHyper":
+           return OO("seasonPass:previewNeedsHyper");
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L136-L138` → after: `L437-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L437-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/306.js#L437-L439) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/306.js#L136-L138)

```diff
-     function Dw(ww, Pw, Uw, Fw) {
-       var Dw;
-       for (Dw = 0; Dw < Fw; Dw++) ww[Pw + Dw] = ww[Pw - Uw + Dw]
+     function VO(OO) {
+       return void 0 !== OO && !((DO = OO).endsWith("_none") || DO === kO.f);
+       var DO
```

#### 14. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L142-L236` → after: `L443-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L443-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/306.js#L443-L470) · [Before (L142-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/306.js#L142-L236)

```diff
-       this.array = ww, this.pos = 0
-     }
-     uw.prototype.readUncompressedLength = function() {
-       for (var ww, Pw, Uw = 0, Fw = 0; Fw < 32 && this.pos < this.array.length;) {
-         if (ww = this.array[this.pos], this.pos += 1, (Pw = 127 & ww) << Fw >>> Fw !== Pw) return -1;
-         if (Uw |= Pw << Fw, ww < 128) return Uw;
-         Fw += 7
-       }
-       return -1
-     }, uw.prototype.uncompressToBuffer = function(ww) {
-       for (var Pw, uw, jw, pw, ow = this.array, Lw = ow.length, Kw = this.pos, tw = 0; Kw < ow.length;)
-         if (Pw = ow[Kw], Kw += 1, 0 === (3 & Pw)) {
-           if ((uw = 1 + (Pw >>> 2)) > 60) {
-             if (Kw + 3 >= Lw) return !1;
-             jw = uw - 60, uw = 1 + ((uw = ow[Kw] + (ow[Kw + 1] << 8) + (ow[Kw + 2] << 16) + (ow[Kw + 3] << 24)) & Uw[jw]), Kw += jw
-           }
- ... (79 more removed lines; see GitHub link above)
+       let {
+         outfit: DO,
+         fallback: MO
+       } = OO;
+       const {
+         userContext: SO
+       } = (0, wO.d)(), HO = (0, TO.useRef)(null), {
+         previewEmote: IO,
+         playEmote: kO
+       } = (0, CO.e)(), [aO, QO] = (0, TO.useState)(!1), LO = DO.emote, gO = VO(DO.cosmetics.cape) || VO(DO.cosmetics.back) ? uO.e.showcase.yaw : null;
+       return aO && void 0 !== MO ? MO : (0, fO.jsx)("div", {
+         className: "SeasonPassRewardPreviewCharacter",
+         children: (0, fO.jsx)(XO.e, {
+           ref: HO,
+           framing: "showcase",
+           forcedCosmetics: DO.cosmetics,
+ ... (12 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L423-L2682` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/306.js#L473) · [Before (L423-L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/306.js#L423-L2682)

```diff
-       },
-       Qw = function*(ww, Pw) {
-         let Uw = 0;
-         const Fw = new DataView(ww.buffer, ww.byteOffset, ww.byteLength);
-         for (; Uw + Pw <= ww.length;) {
-           let ww;
-           1 === Pw ? ww = Fw.getUint8(Uw) : 2 === Pw ? ww = Fw.getUint16(Uw, !1) : 3 === Pw ? ww = (0, Dw.wb)(Fw, Uw, !1) : ((0, Dw.M)(4 === Pw), ww = Fw.getUint32(Uw, !1)), Uw += Pw, yield {
-             offset: Uw,
-             length: ww
-           }, Uw += ww
-         }
-       },
-       hw = ww => 31 & ww,
-       Ew = ww => {
-         const Pw = [],
-           Uw = ww.length;
- ... (2244 more removed lines; see GitHub link above)
+       })
```

#### 16. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L2752` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/306.js#L476) · [Before (L2752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/306.js#L2752)

```diff
-   42538: (ww, Pw, Uw) => {
+   39121: (OO, DO, MO) => {
```

#### 17. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L2756-L2786` → after: `L481-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L481-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/306.js#L481-L517) · [Before (L2756-L2786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/306.js#L2756-L2786)

```diff
-     var Fw, Dw = Uw(42509);
-     ! function(ww) {
-       ww[ww.Silent = 0] = "Silent", ww[ww.Errors = 1] = "Errors", ww[ww.Warnings = 2] = "Warnings", ww[ww.Info = 3] = "Info"
-     }(Fw || (Fw = {}));
-     class uw {
-       constructor() {}
-       static get level() {
-         return uw._level
-       }
-       static set level(ww) {
-         if (ww !== Fw.Silent && ww !== Fw.Errors && ww !== Fw.Warnings && ww !== Fw.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
-         uw._level = ww
-       }
-       static get _emitter() {
-         return uw._emitterInstance ??= new Dw.l
-       }
- ... (15 more removed lines; see GitHub link above)
+     MO(5234);
+     var TO = MO(1960),
+       SO = MO(4571),
+       HO = MO(5034),
+       IO = MO(5257),
+       uO = MO(4645),
+       kO = MO(5086),
+       aO = MO(1386);
+ 
+     function QO(OO, DO, MO, TO, SO) {
+       const IO = (0, aO.jsxs)(aO.Fragment, {
+         children: [(0, aO.jsx)("div", {
+           className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
+           children: (0, aO.jsx)(kO.c, {
+             reward: MO
+           })
+ ... (21 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L2790` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/306.js#L520) · [Before (L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/306.js#L2790)

```diff
-   42576: (ww, Pw, Uw) => {
+   39115: (OO, DO, MO) => {
```

#### 19. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L2792-L2796` → after: `L522-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L522-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/306.js#L522-L523) · [Before (L2792-L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/306.js#L2792-L2796)

```diff
-       d: () => Lw,
-       e: () => Kw,
-       f: () => ow,
-       h: () => tw,
-       i: () => jw
+       c: () => uO,
+       f: () => IO
```

#### 20. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L2798-L2804` → after: `L525-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L525-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/306.js#L525-L527) · [Before (L2798-L2804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/306.js#L2798-L2804)

```diff
-     Uw(42520);
-     var Fw = Uw(42530);
-     Uw(42509), Uw(42548);
-     var Dw = Uw(42568);
-     Uw(42573), Uw(42570);
-     Uw(42534), Uw(42538), "function" === typeof SuppressedError && SuppressedError;
-     class uw {
+     var TO = MO(2601),
+       SO = MO(1989);
+     const HO = new class {
```

#### 21. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L2806-L2829` → after: `L529-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L529-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/306.js#L529-L563) · [Before (L2806-L2829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/306.js#L2806-L2829)

```diff
-         this._connectedTrack = null, this._closingPromise = null, this._closed = !1, this._nominalBitrate = null
-       }
-       _ensureValidAdd() {
-         if (!this._connectedTrack) throw new Error("Source is not connected to an output track.");
-         if ("canceled" === this._connectedTrack.output.state) throw new Error("Output has been canceled.");
-         if ("finalizing" === this._connectedTrack.output.state || "finalized" === this._connectedTrack.output.state) throw new Error("Output has been finalized.");
-         if ("pending" === this._connectedTrack.output.state) throw new Error("Output has not started.");
-         if (this._closed) throw new Error("Source is closed.")
-       }
-       async _start() {}
-       async _flushAndClose(ww) {}
-       close() {
-         if (this._closingPromise) return;
-         const ww = this._connectedTrack;
-         if (!ww) throw new Error("Cannot call close without connecting the source to an output track.");
-         if ("pending" === ww.output.state) throw new Error("Cannot call close before output has been started.");
- ... (8 more removed lines; see GitHub link above)
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
+       }
+       save(OO, DO) {
+         OO !== this.userContext && this.sendHeld(), this.userContext = OO;
+         for (const [TO, SO] of DO) this.pending.set(TO, SO);
+         if (null !== this.timer) return;
+         const MO = this.lastSentAt + 1100 - Date.now();
+         MO <= 0 ? this.send(OO) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), MO), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
+       }
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       }
+ ... (19 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L2831-L2835` → after: `L565-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L565-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/306.js#L565-L568) · [Before (L2831-L2835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/306.js#L2831-L2835)

```diff
-     }
-     class jw extends uw {
-       constructor(ww) {
-         if (super(), !Fw.o.includes(ww)) throw new TypeError(`Invalid video codec '${ww}'. Must be one of: ${Fw.o.join(", ")}.`);
-         this._codec = ww
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((OO => {
+           this.heldWaiters.push(OO)
+         }))
```

#### 23. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L2841-L2890` → after: `L571-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L571-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/306.js#L571-L573) · [Before (L2841-L2890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/306.js#L2841-L2890)

```diff
-     class ow extends jw {
-       constructor(ww) {
-         super(ww)
-       }
-       add(ww, Pw) {
-         if (!(ww instanceof Dw.d)) throw new TypeError("packet must be an EncodedPacket.");
-         if (ww.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
-         if (void 0 !== Pw && (!Pw || "object" !== typeof Pw)) throw new TypeError("meta, when provided, must be an object.");
-         return this._ensureValidAdd(), pw(this._connectedTrack, ww), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, ww, Pw)
-       }
-     }
-     class Lw extends uw {
-       constructor(ww) {
-         if (super(), !Fw.b.includes(ww)) throw new TypeError(`Invalid audio codec '${ww}'. Must be one of: ${Fw.b.join(", ")}.`);
-         this._codec = ww
-       }
- ... (34 more removed lines; see GitHub link above)
+ 
+     function IO() {
+       return HO.whenSaved()
```

#### 24. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L2892-L2898` → after: `L575-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L575-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/306.js#L575-L583) · [Before (L2892-L2898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/306.js#L2892-L2898)

```diff
-     class uw {
-       constructor(ww, Pw, Uw, Fw) {
-         if (this.data = ww, this.mimeType = Pw, this.name = Uw, this.description = Fw, !(ww instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
-         if (void 0 !== Pw && "string" !== typeof Pw) throw new TypeError("mimeType, when provided, must be a string.");
-         if (void 0 !== Uw && "string" !== typeof Uw) throw new TypeError("name, when provided, must be a string.");
-         if (void 0 !== Fw && "string" !== typeof Fw) throw new TypeError("description, when provided, must be a string.")
-       }
+ 
+     function uO(OO, DO) {
+       for (const [MO, TO] of DO) OO.setPlayerCosmetics(MO, TO);
+       if (null === TO.gameBridge.latest("connectedGame").websocketUrl) HO.save(OO, DO);
+       else
+         for (const [MO, SO] of DO) TO.gameBridge.send("updateMyCosmetic", {
+           lD: MO,
+           dD: SO
+         })
```

#### 25. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L2952-L8305` → after: `L586-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L586-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/306.js#L586-L587) · [Before (L2952-L8305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/306.js#L2952-L8305)

```diff
-   42509: (ww, Pw, Uw) => {
-     function Fw(ww) {
-       if (!ww) throw new Error("Assertion failed.")
-     }
-     Uw.d(Pw, {
-       $: () => Vw,
-       Bb: () => sP,
-       Bd: () => fP,
-       C: () => Xw,
-       Dc: () => UP,
-       E: () => MP,
-       Ed: () => CP,
-       Fb: () => Sw,
-       Fc: () => vw,
-       H: () => qP,
-       Hc: () => nw,
- ... (5338 more removed lines; see GitHub link above)
+   39140: () => {},
+   39148: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 1. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/307.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/307.js#L4)

```diff
-   45689: (ww, Pw, Uw) => {
+   55430: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/307.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/307.js#L6)

```diff
-       default: () => uw
+       CharacterCustomisationUI: () => ZD
```

#### 3. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L8-L12` → after: `L8-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L8-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/307.js#L8-L61) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/307.js#L8-L12)

```diff
-     var Fw = Uw(41109),
-       Dw = Uw.n(Fw);
- 
-     function uw() {
-       return Dw()('/*! For license information please see replayMoments.worker.2226b344.worker.js.LICENSE.txt */\n(()=>{var ww={5:(ww,Pw,Uw)=>{var Fw=Uw(7),Dw=Uw(27);ww.exports={Protocol:Fw.Service,assemble:Fw.assembleProtocol},Dw.copyOwnProperties(Fw,ww.exports)},7:(ww,Pw,Uw)=>{ … [truncated]
+     var TO = MO(63),
+       SO = MO(3928),
+       HO = MO(6451),
+       IO = MO(6404),
+       uO = MO(1410),
+       kO = MO(1415),
+       aO = MO(1348),
+       QO = MO.n(aO),
+       LO = MO(706),
+       gO = MO(654),
+       zO = MO(647),
+       EO = MO(383),
+       PO = MO(1489),
+       xO = MO(3269),
+       XO = MO(2048),
+       pO = MO(4513),
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L14-L20` → after: `L63-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L63-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/307.js#L63-L92) · [Before (L14-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/307.js#L14-L20)

```diff
-   },
-   41109: ww => {
-     ww.exports = function(ww, Pw, Uw, Fw) {
-       var Dw = self || window;
-       try {
-         try {
-           var uw;
+     class hO extends NO.c {
+       constructor() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new qO;
+         super("saved outfits", (async DO => {
+           const MO = OO.isFor(DO.whamm),
+             TO = new Map(OO.slots),
+             SO = await lO.d.getSavedOutfits(DO);
+           return MO ? OO.overlay(SO, TO) : SO
+         })), this.unsaved = OO, this.started = !1, this.sending = !1
+       }
+       ensureLoaded() {
+         if (this.started) {
+           if (!this.getState().failed) return
+         } else this.started = !0, this.watchAccount();
+         this.refresh()
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L22` → after: `L94-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L94-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/307.js#L94-L107) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/307.js#L22)

```diff
-             uw = new Dw.Blob([ww])
+             const OO = await kO.userContextManager.getCurrentUserContext();
+             if (TO = OO.whamm, this.unsaved.moveTo(OO.whamm), 0 === this.unsaved.slots.size) {
+               this.refresh();
+               break
+             }
+             const {
+               accountId: DO,
+               data: SO
+             } = this.getState();
+             let HO = SO;
+             DO === OO.whamm && null !== HO || (HO = this.unsaved.overlay(await lO.d.getSavedOutfits(OO)), this.refresh()), await lO.d.setSavedOutfits(OO, HO), this.unsaved.isFor(OO.whamm) && HO.forEach(((OO, DO) => {
+               const TO = this.unsaved.slots.get(DO);
+               void 0 === TO || TO === MO.get(DO) ? this.unsaved.before.delete(DO) : this.unsaved.before.set(DO, OO)
+             }))
```

#### 6. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L24` → after: `L109-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L109-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/307.js#L109-L296) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/307.js#L24)

```diff
-             (uw = new(Dw.BlobBuilder || Dw.WebKitBlobBuilder || Dw.MozBlobBuilder || Dw.MSBlobBuilder)).append(ww), uw = uw.getBlob()
+             if (console.error("Failed to save outfits", DO), this.getState().accountId === TO && [...this.unsaved.slots].every((OO => {
+                 let [DO, TO] = OO;
+                 return MO.get(DO) === TO
+               }))) {
+               const DO = [...MO.values()].every(wO.h);
+               dO.g.showMessage({
+                 translationKey: DO ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
+               });
+               const TO = new Map(this.unsaved.before);
+               this.unsaved.before.clear(), this.update((OO => OO.map(((OO, DO) => {
+                 var MO;
+                 return null !== (MO = TO.get(DO)) && void 0 !== MO ? MO : OO
+               })))), OO = !0
+             }
+           }
+           for (const [OO, DO] of MO) this.unsaved.slots.get(OO) === DO && this.unsaved.slots.delete(OO)
+ ... (172 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L26-L31` → after: `L298-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L298-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/307.js#L298-L445) · [Before (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/307.js#L26-L31)

```diff
-           var jw = Dw.URL || Dw.webkitURL,
-             pw = jw.createObjectURL(uw),
-             ow = new Dw[Pw](pw, Uw);
-           return jw.revokeObjectURL(pw), ow
-         } catch (Lw) {
-           return new Dw[Pw]("data:application/javascript,".concat(encodeURIComponent(ww)), Uw)
+         } : {
+           text: "general:ok",
+           onClick: IO
+         },
+         cancel: pO ? {
+           text: "general:cancel",
+           onClick: IO
+         } : void 0,
+         children: (0, JO.jsx)("div", {
+           className: "RankLockedCosmeticPicture",
+           children: (0, JO.jsx)(WO.c, {
+             lD: DO,
+             dD: MO
+           })
+         })
+       })
+ ... (132 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 1. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L4-L7)

```diff
-   66075: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       loadGlbAsset: () => MP,
-       loadGlbTree: () => qP
+   39231: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => SO,
+       e: () => HO
```

#### 2. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L9-L42` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L9) · [Before (L9-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L9-L42)

```diff
-     var Fw = Uw(43131),
-       Dw = Uw(868),
-       uw = Uw(1541);
- 
-     function jw(ww) {
-       return (0, Dw.isThroughDiscordProxy)() ? `https://${uw.b.discordDomain}/${ww.href}` : ww.href
-     }
-     const pw = {
-       scriptUrl: jw(new Uw.U(Uw(66079))),
-       wasmBinaryUrl: jw(new Uw.U(Uw(66085)))
-     };
-     var ow = Uw(3395),
-       Lw = Uw(41109),
-       Kw = Uw.n(Lw);
- 
-     function tw() {
- ... (18 more removed lines; see GitHub link above)
+     var TO = MO(6173);
```

#### 3. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L45-L345` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L12-L13) · [Before (L45-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L45-L345)

```diff
-       if (!gw) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
-       const {
-         scriptUrl: ww,
-         wasmBinaryUrl: Pw
-       } = gw;
-       return Ww ??= (0, ow.z)(Pw), Ww.catch((() => {
-         Ww = null
-       })), Aw.workersStarted++, Promise.all([Ww, (0, hw.i)()]).then((Pw => {
-         let [Uw] = Pw;
-         return new Promise(((Pw, Fw) => {
-           const Dw = new tw;
-           Dw.onerror = ww => {
-             Dw.onmessage = null, Dw.onerror = null, Dw.terminate(), Fw(new Error("Draco: the decode worker failed to start" + (ww.message ? `: ${ww.message}` : " (its script did not load)")))
-           }, Dw.onmessage = ww => {
-             let {
-               data: Uw
- ... (285 more removed lines; see GitHub link above)
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const OO = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
```

#### 4. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L347-L359` → after: `L15-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L15-L20) · [Before (L347-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L347-L359)

```diff
-         uw = await Pw(Dw.bufferView.bytes, Dw.attributeIds, Dw.expected)
-       } catch (Lw) {
-         throw new zw.l(`Draco decoding failed: ${Lw instanceof Error?Lw.message:String(Lw)}`)
-       }
-       const {
-         vertices: jw,
-         indices: pw,
-         components: ow
-       } = Dw.expected;
-       if (uw.totalVertices !== jw || (null !== (Uw = null === (Fw = uw.indices) || void 0 === Fw ? void 0 : Fw.length) && void 0 !== Uw ? Uw : 0) !== pw || uw.attributes.some((ww => ww.size !== ow[ww.kind] || ww.data.length !== jw * ww.size))) throw new zw.l("Draco decoding gave  … [truncated]
-       for (const Kw of uw.attributes) {
-         const ww = Dw.normalized[Kw.kind];
-         void 0 !== ww && (Kw.normalized = ww)
+         const DO = new BroadcastChannel(TO.l);
+         DO.postMessage({
+           stored: OO
+         }), DO.close()
+       } catch {
+         return null
```

#### 5. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L372-L376` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L26-L27) · [Before (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L372-L376)

```diff
-       const Pw = ww.bufferView,
-         Uw = 5125 === ww.componentType ? Uint32Array : Uint16Array,
-         Fw = Pw.bytes.buffer,
-         Dw = Pw.bytes.byteOffset + (ww.byteOffset || 0);
-       return Dw % Uw.BYTES_PER_ELEMENT !== 0 ? new Uw(Fw.slice(Dw, Dw + ww.count * Uw.BYTES_PER_ELEMENT), 0) : new Uw(Fw, Dw, ww.count)
+       const DO = "object" === typeof OO && null !== OO ? OO.stored : null;
+       return "string" === typeof DO ? DO : null
```

#### 6. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L378-L388` → after: `L29-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L29-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L29-L47) · [Before (L378-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L378-L388)

```diff
- 
-     function Cw(ww, Pw) {
-       if (ww.min && ww.max) return [new Float64Array(ww.min), new Float64Array(ww.max)];
-       const Uw = Pw.find((ww => {
-           let {
-             kind: Pw
-           } = ww;
-           return "position" === Pw
-         })),
-         Fw = Uw ? (0, Bw.e)(Uw, ww.count) : new Float32Array(0);
-       return (0, Bw.q)(Fw.length / 3, ((ww, Pw) => Fw[3 * ww + Pw]))
+   },
+   39222: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => IO,
+       g: () => SO,
+       h: () => HO
+     });
+     var TO = MO(6173);
+     async function SO(OO, DO, MO) {
+       let SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
+       const HO = IO(await OO.getItem(TO.h, DO));
+       if (null === HO || SO()) return null;
+       const uO = await OO.getItem(TO.k, DO);
+       return SO() ? null : (await async function(OO) {
+         await Promise.all([OO.removeItem(TO.h), OO.removeItem(TO.k)])
+       }(OO).catch(MO), {
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L392-L427` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L51-L53) · [Before (L392-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L392-L427)

```diff
-       const Pw = ww.attributes.map((ww => {
-           var Pw, Uw;
-           let {
-             kind: Fw,
-             accessor: Dw
-           } = ww;
-           const {
-             bufferView: uw,
-             numComponents: jw
-           } = Dw;
-           if (!uw) {
-             return {
-               kind: Fw,
-               data: Gw(Dw, (() => new Float32Array(jw * Dw.count))),
-               offset: 0,
-               stride: 4 * jw,
- ... (20 more removed lines; see GitHub link above)
+       return (0, TO.s)() ? Promise.resolve(null) : SO(OO, !1, (OO => {
+         console.error("Error removing temporary texture pack: ", OO)
+       }), TO.s)
```

#### 8. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L431-L451` → after: `L56-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L56-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L56-L59) · [Before (L431-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L431-L451)

```diff
-     function Ow(ww, Pw) {
-       const Uw = Pw.attributes.map((ww => {
-         let {
-           kind: Pw,
-           data: Uw,
-           size: Fw,
-           byteOffset: Dw,
-           byteStride: uw,
-           normalized: jw
-         } = ww;
-         return {
-           kind: Pw,
-           data: Uw,
-           offset: Dw,
-           stride: uw,
-           components: Fw,
- ... (5 more removed lines; see GitHub link above)
+     function IO(OO) {
+       if ("object" !== typeof OO || null === OO) return null;
+       const DO = OO.metaData;
+       return "object" !== typeof DO || null === DO || "string" !== typeof DO.id ? null : OO
```

#### 9. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L453` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L61-L62) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L453)

```diff
- 
+   },
+   56543: (OO, DO, MO) => {
```

#### 10. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L455-L456` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L64) · [Before (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L455-L456)

```diff
-       const Pw = ww.lastIndexOf("/");
-       return Pw < 0 ? ww : ww.substring(Pw + 1)
+       return null === OO.gameSource ? "player" : "customGame"
```

#### 11. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L460-L461` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L75) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L460-L461)

```diff
-       const Pw = ww.lastIndexOf("/");
-       return Pw < 0 ? "" : ww.substring(0, Pw + 1)
+       return "" === OO || "string" === typeof OO && SO.test(OO)
```

#### 12. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L465-L485` → after: `L79-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L79-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L79-L89) · [Before (L465-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L465-L485)

```diff
-       return ww.name || `node${ww.index}`
-     }
-     const rw = {
-         rotation: [0, 1, 0, 0],
-         scale: [1, 1, -1]
-       },
-       Iw = {
-         9728: 12,
-         9729: 2,
-         9984: 9,
-         9985: 11,
-         9986: 10
-       },
-       Xw = {
-         9728: 1,
-         9729: 7,
- ... (5 more removed lines; see GitHub link above)
+       return "object" === typeof OO && null !== OO && ("earth" === OO.type || Object.entries(OO).every((OO => {
+         let [DO, MO] = OO;
+         return "type" === DO || HO(MO)
+       })))
+     }
+     const uO = /(?:src|image|image-set|cross-fade)\(/i,
+       kO = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
+       aO = /url\(/gi,
+       QO = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
+       LO = new Set([...QO.map((OO => new URL(OO).origin)), "https://fonts.gstatic.com"]),
+       gO = new Set(["https://i.imgur.com/MEcjBFQ.png"]);
```

#### 13. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L488-L490` → after: `L92-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L92-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L92-L110) · [Before (L488-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L488-L490)

```diff
-       var Pw, Uw, Fw, Dw;
-       const uw = null !== (Pw = ww.minFilter) && void 0 !== Pw ? Pw : 9987;
-       return 9729 === (null !== (Uw = ww.magFilter) && void 0 !== Uw ? Uw : 9729) ? null !== (Fw = Iw[uw]) && void 0 !== Fw ? Fw : 3 : null !== (Dw = Xw[uw]) && void 0 !== Dw ? Dw : 4
+       var DO, MO;
+       if (OO.includes("\\") || uO.test(OO)) return !0;
+       const TO = [...OO.matchAll(kO)];
+       return TO.length !== (null !== (DO = null === (MO = OO.match(aO)) || void 0 === MO ? void 0 : MO.length) && void 0 !== DO ? DO : 0) || !TO.every((OO => {
+         var DO, MO, TO;
+         let {
+           groups: SO
+         } = OO;
+         return function(OO) {
+           try {
+             return QO.every((DO => {
+               const MO = new URL(OO, DO);
+               return "data:" === MO.protocol || LO.has(MO.origin) || gO.has(MO.href)
+             }))
+           } catch {
+             return !1
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L498-L499` → after: `L114-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L114-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L114-L117) · [Before (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L498-L499)

```diff
-       var Pw;
-       return null !== (Pw = bw[null !== ww && void 0 !== ww ? ww : 10497]) && void 0 !== Pw ? Pw : 1
+       var DO, MO, TO, SO, uO, kO, aO;
+       const QO = [...Object.values(null !== (DO = OO.textureOverrides) && void 0 !== DO ? DO : {}), ...Object.values(null !== (MO = OO.modelOverrides) && void 0 !== MO ? MO : {})],
+         LO = [...Object.values(null !== (TO = null === (SO = OO.customCss) || void 0 === SO ? void 0 : SO.fontFaces) && void 0 !== TO ? TO : {}), ...Object.values(null !== (uO = null === (kO = OO.customCss) || void 0 === kO ? void 0 : kO.classStyles) && void 0 !== uO ? uO : {})]. … [truncated]
+       return !QO.every(HO) || !Object.values(null !== (aO = OO.skyBoxes) && void 0 !== aO ? aO : {}).every(IO) || LO.some((OO => "string" === typeof OO && zO(OO)))
```

#### 15. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L502-L503` → after: `L120-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L120-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L120-L137) · [Before (L502-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L502-L503)

```diff
-     function PP(ww) {
-       return 9728 === ww.minFilter || 9729 === ww.minFilter
+     function PO(OO, DO) {
+       if (null === OO || "player" === DO || !EO(OO)) return OO;
+       const MO = {
+         ...OO
+       };
+       return OO.textureOverrides && (MO.textureOverrides = XO(OO.textureOverrides, HO, "texture")), OO.modelOverrides && (MO.modelOverrides = XO(OO.modelOverrides, HO, "model")), OO.skyBoxes && (MO.skyBoxes = XO(OO.skyBoxes, IO, "sky")), OO.customCss && (MO.customCss = function(O … [truncated]
+         const DO = OO => XO(OO, (OO => "string" === typeof OO && !zO(OO)), "CSS"),
+           {
+             fontFaces: MO,
+             classStyles: TO
+           } = xO(OO) ? OO : {},
+           SO = {};
+         for (const [HO, IO] of Object.entries(xO(TO) ? TO : {})) SO[HO] = DO(IO);
+         return {
+           fontFaces: (Array.isArray(MO) ? MO : []).map(DO),
+           classStyles: SO
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L507-L513` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L141) · [Before (L507-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L507-L513)

```diff
-       var Pw, Uw, Fw;
-       const Dw = Float64Array.from(null !== (Pw = ww.scale) && void 0 !== Pw ? Pw : [1, 1, 1]);
-       return ww.hasCamera && (Dw[0] = -1), {
-         translation: Float64Array.from(null !== (Uw = ww.translation) && void 0 !== Uw ? Uw : [0, 0, 0]),
-         rotation: Float64Array.from(null !== (Fw = ww.rotation) && void 0 !== Fw ? Fw : [0, 0, 0, 1]),
-         scale: Dw
-       }
+       return "object" === typeof OO && null !== OO && !Array.isArray(OO)
```

#### 17. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L516-L523` → after: `L144-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L144-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L144-L160) · [Before (L516-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L516-L523)

```diff
-     function FP(ww, Pw) {
-       let {
-         translation: Uw,
-         rotation: Fw,
-         scale: Dw
-       } = ww;
-       const uw = new Float32Array(16);
-       return (0, fw.c)(Dw, 0, Fw, 0, Uw, 0, uw), Pw && (0, fw.l)(uw, Pw, 0, uw), uw
+     function XO(OO, DO, MO) {
+       const TO = Object.entries(xO(OO) ? OO : {}),
+         SO = TO.filter((OO => {
+           let [, MO] = OO;
+           return !DO(MO)
+         }));
+       if (SO.length > 0) {
+         const OO = SO.map((OO => {
+           let [DO] = OO;
+           return DO
+         }));
+         console.warn(`Ignoring a custom game texture pack's ${MO} files that name another site: ${OO.join(", ")}`)
+       }
+       return Object.fromEntries(TO.filter((OO => {
+         let [, MO] = OO;
+         return DO(MO)
+ ... (1 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L526-L553` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L184-L185) · [Before (L526-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L526-L553)

```diff
-       constructor(ww, Pw, Uw, Fw) {
-         this.model = ww, this.decode = Pw, this.fileInfo = Uw, this.uniqueRootUrl = Fw, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
-         const Dw = new Set,
-           uw = (Pw, Uw) => {
-             const Fw = ww.nodes[Pw];
-             if (this.parents.has(Fw)) throw new zw.l(`/nodes/${Pw}: Invalid recursive node hierarchy`);
-             this.parents.set(Fw, Uw);
-             const jw = null === Fw.mesh ? [] : ww.meshes[Fw.mesh].primitives,
-               pw = jw.map((ww => {
-                 const Pw = jw.length > 1;
-                 return {
-                   name: Pw ? `${Vw(Fw)}_primitive${ww.index}` : Vw(Fw),
-                   node: Fw,
-                   primitive: ww,
-                   part: Pw,
-                   geometry: null
- ... (12 more removed lines; see GitHub link above)
+       constructor(OO) {
+         this.host = OO, this.ready = void 0, this.state = zO, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks =  … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L555-L563` → after: `L187-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L187-L190) · [Before (L555-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L555-L563)

```diff
-       decodeGeometries() {
-         const ww = new Map;
-         return Promise.all(this.primitives.map((async Pw => {
-           const {
-             primitive: Uw
-           } = Pw, Fw = Uw.draco;
-           let Dw = Fw ? ww.get(Fw.bufferView.index) : Promise.resolve(yw(Uw));
-           Dw || (Dw = kw(Uw, this.decode).then((ww => Ow(Uw, ww))), ww.set(Fw.bufferView.index, Dw)), Pw.geometry = await Dw
-         })))
+       readyWithin(OO) {
+         return Promise.race([this.ready, new Promise((DO => {
+           setTimeout(DO, OO)
+         }))])
```

#### 20. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L565-L595` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L192-L193) · [Before (L565-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L565-L595)

```diff
-       parentOf(ww) {
-         var Pw;
-         return null !== (Pw = this.parents.get(ww)) && void 0 !== Pw ? Pw : null
-       }
-       meshesUnder(ww) {
-         const Pw = this.model.nodes.filter((ww => this.uses.has(ww)));
-         for (const Fw of Pw) {
-           const Pw = this.uses.get(Fw),
-             Uw = Pw.find((Pw => Pw.name === ww));
-           if (Uw) return 1 === Pw.length ? this.subtree(Fw) : this.own.get(Fw).includes(Uw) ? [Uw] : []
-         }
-         const Uw = Pw.find((Pw => 1 !== this.uses.get(Pw).length && Vw(Pw) === ww));
-         return Uw ? this.subtree(Uw) : null
-       }
-       subtree(ww) {
-         return [...this.own.get(ww), ...ww.children.flatMap((ww => this.subtree(this.model.nodes[ww])))]
- ... (15 more removed lines; see GitHub link above)
+       current() {
+         return this.state
```

#### 21. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L597-L632` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L195) · [Before (L597-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L597-L632)

```diff
-       imageUrl(ww) {
-         return function(ww, Pw, Uw) {
-           let {
-             name: Fw
-           } = Pw;
-           return `data:${ww}${Fw}#image${Uw}`
-         }(this.uniqueRootUrl, this.fileInfo, ww)
-       }
-       textureDesc(ww, Pw) {
-         var Uw;
-         let {
-           texture: Fw,
-           transform: Dw
-         } = ww;
-         const {
-           sampler: uw,
- ... (20 more removed lines; see GitHub link above)
+       playerState() {
```

#### 22. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L634-L650` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L197-L198) · [Before (L634-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L634-L650)

```diff
-           url: this.imageUrl(jw),
-           noMipmap: PP(uw),
-           invertY: !1,
-           samplingMode: Nw(uw),
-           data: {
-             bytes: pw.bytes,
-             mimeType: ow,
-             label: Lw,
-             context: `/textures/${Fw}`
-           },
-           sets: {
-             wrapU: wP(uw.wrapS),
-             wrapV: wP(uw.wrapT),
-             ...Kw,
-             coordinatesIndex: null !== (Uw = null === Dw || void 0 === Dw ? void 0 : Dw.texCoord) && void 0 !== Uw ? Uw : 0,
-             hasAlpha: Pw
- ... (1 more removed lines; see GitHub link above)
+           pack: this.playerPack,
+           gameSource: null
```

#### 23. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L653-L715` → after: `L201-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L201-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L201-L204) · [Before (L653-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L653-L715)

```diff
-     }
-     async function uP(ww, Pw, Uw, Fw, Dw, uw) {
-       let jw = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
-       const pw = function(ww, Pw, Uw) {
-           return "string" !== typeof Pw ? {
-             url: "",
-             rootUrl: ww,
-             name: Uw()
-           } : Pw ? Pw.startsWith("data:") ? {
-             url: Pw,
-             rootUrl: ww,
-             name: ""
-           } : ww ? {
-             url: ww + Pw,
-             rootUrl: ww,
-             name: Pw
- ... (47 more removed lines; see GitHub link above)
+       onPlayerPackChange(OO) {
+         return this.ownListeners.add(OO), () => {
+           this.ownListeners.delete(OO)
+         }
```

#### 24. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L717-L719` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L206-L207) · [Before (L717-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L717-L719)

```diff
-       viewBytes(ww) {
-         let Pw = this.viewData.get(ww.index);
-         return Pw || (Pw = this.bufferData.then((() => ww.bytes)), this.viewData.set(ww.index, Pw)), Pw
+       isUsingCustomGameTexturePack(OO) {
+         return (0, LO.h)(this.state, OO)
```

#### 25. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L721-L723` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L209-L210) · [Before (L721-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L721-L723)

```diff
-       viewBuffer(ww) {
-         let Pw = this.viewBuffers.get(ww.index);
-         return Pw || (Pw = this.viewBytes(ww).then((ww => new((0, jP.d)().tt)(this.OF.jW(), ww, !1))), this.viewBuffers.set(ww.index, Pw)), Pw
+       setGamePackConfirm(OO) {
+         this.confirmGamePack = OO
```

#### 26. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L725-L733` → after: `L212-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L212-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L212-L216) · [Before (L725-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L725-L733)

```diff
-       vertexBuffer(ww, Pw) {
-         const {
-           kind: Uw,
-           data: Fw
-         } = Pw, Dw = `${ww.index}:${Uw}`;
-         let uw = this.vertexBuffers.get(Dw);
-         if (!uw) {
-           const jw = ww.bufferView;
-           uw = jw ? this.viewBuffer(jw).then((ww => this.layoutVertexBuffer(ww, Pw))) : Promise.resolve(Fw).then((ww => new((0, jP.d)().VertexBuffer)(this.OF.jW(), ww, Uw, !1))), this.vertexBuffers.set(Dw, uw)
+       subscribe(OO) {
+         return this.listeners.set(OO, null), this.ready.then((() => {
+           this.deliver(OO)
+         })), () => {
+           this.listeners.delete(OO)
```

#### 27. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L737-L752` → after: `L219-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L219-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L219-L234) · [Before (L737-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L737-L752)

```diff
-       layoutVertexBuffer(ww, Pw) {
-         let {
-           kind: Uw,
-           offset: Fw,
-           stride: Dw,
-           components: uw,
-           glType: jw,
-           isNormalized: pw
-         } = Pw;
-         const ow = this.OF.jW();
-         return new((0, jP.d)().VertexBuffer)(ow, ww, Uw, !1, void 0, Dw, void 0, Fw, uw, jw, pw, !0, void 0, !0)
-       }
-       load(ww, Pw, Uw) {
-         const Fw = (0, pP.f)(Uw),
-           Dw = ww => {
-             Fw || (Uw._delayInfo = Uw._delayInfo || [], -1 === Uw._delayInfo.indexOf(ww) && Uw._delayInfo.push(ww))
+       async setPlayerPack(OO) {
+         const DO = xO(OO) ? null : OO;
+         this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(DO), this.change({
+           pack: DO,
+           gameSource: null
+         }, !1);
+         const MO = await this.storePlayerPack(DO);
+         return MO && this.announce(), MO
+       }
+       async packForGame(OO, DO, MO) {
+         let SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
+         await this.readyWithin(Math.max(0, (null !== MO && void 0 !== MO ? MO : performance.now() + QO.c) - performance.now()));
+         const HO = ++this.picks,
+           IO = () => this.Vg || this.picks !== HO || !SO(),
+           uO = () => {
+             this.Vg || this.picks !== HO || SO() || this.usePlayerPack()
```

#### 28. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L754-L763` → after: `L236-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L236-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L236-L250) · [Before (L754-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L754-L763)

```diff
-           uw = Pw.draco;
-         if (uw) {
-           for (const ww in uw.attributeIds) Dw(ww);
-           let jw = this.dracoGeometry.get(uw.bufferView.index);
-           return jw || (jw = this.viewBytes(uw.bufferView).then((async () => {
-             let Dw;
-             try {
-               Dw = await kw(Pw, this.decode)
-             } catch (ow) {
-               throw new zw.l(`${ww}: ${ow instanceof Error?ow.message:String(ow)}`)
+           kO = (0, TO.m)(OO) ? (0, TO.w)(OO) : null;
+         if (null === kO) return void this.usePlayerPack();
+         let LO = null,
+           zO = null;
+         const EO = function(OO) {
+           let DO;
+           const MO = new Promise(((MO, TO) => {
+             DO = setTimeout((() => {
+               TO(new Error(`no answer in ${OO} ms`))
+             }), OO)
+           }));
+           return MO.catch((() => {})), {
+             passed: MO,
+             clear: () => {
+               clearTimeout(DO)
```

#### 29. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L792-L833` → after: `L253-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L253-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L253-L262) · [Before (L792-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L792-L833)

```diff
-           ow.setVerticesBuffer(ww, pw.vertexCount)
-         })));
-         return (0, oP.f)(Pw) && (Uw.hasVertexAlpha = !0), Promise.all(jw).then((() => (ow.link(pw), ow)))
-       }
-     }
-     var eP, QP = Uw(44850),
-       hP = Uw(43508),
-       EP = Uw(45194),
-       ZP = Uw(44767),
-       gP = Uw(44836),
-       WP = Uw(3381),
-       nP = Uw(44798);
- 
-     function sP(ww, Pw) {
-       ww.metadata = ww.metadata || {};
-       const Uw = ww._internalMetadata = ww._internalMetadata || {},
- ... (26 more removed lines; see GitHub link above)
+         }(2e4);
+         try {
+           const OO = await Promise.race([DO.packKey(kO), EO.passed]);
+           if (null !== OO && this.onGamePack && this.state.gameSource === OO) return void uO();
+           if (null !== OO && OO === this.skippedKey) return void(this.Vg || this.picks !== HO || this.usePlayerPack());
+           LO = null === OO ? null : await Promise.race([PO(kO, OO, DO), EO.passed])
+         } catch (pO) {
+           const OO = !this.Vg && this.picks === HO && this.holdsOtherGamePack(kO);
+           this.host.warn(`the texture pack of ${kO} didn't load: ${OO?"the player's own shows":"the pack in play stays"}`, pO), OO && this.usePlayerPack(), uO(), zO = {
+             error: pO
```

#### 30. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L836-L847` → after: `L267-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L267-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L267-L289) · [Before (L836-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L836-L847)

```diff
-       }
-       getNodes() {
-         return [...this.meshes, ...this.transformNodes]
-       }
-       addAllToScene() {
-         if (this.release) {
-           this.release(), this.release = null;
-           for (const ww of this.meshes) this.OF.YUw(ww);
-           for (const ww of this.materials) this.OF.addMaterial(ww);
-           for (const ww of this.geometries) this.OF.addGeometry(ww);
-           for (const ww of this.transformNodes) this.OF.addTransformNode(ww);
-           for (const ww of this.textures) this.OF.addTexture(ww)
+         if (null !== zO) return void(IO() || this.isUsingCustomGameTexturePack(kO) || !await this.retryAfterFailure(kO, zO.error) || IO() || await this.packForGame(OO, DO, void 0, SO));
+         if (IO()) return void uO();
+         null !== LO && (0, aO.f)(LO.pack) && (this.host.warn(`the texture pack of ${kO} names files on other sites: the player's own shows`, null), LO = null);
+         const xO = null !== LO && null !== this.playerPack && (0, gO.e)(LO.pack, this.playerPack),
+           XO = null === LO || xO || await this.confirmed(LO.pack, kO) ? null : LO.key;
+         IO() ? uO() : (null !== XO && (this.skippedKey = XO, LO = null), null === LO ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
+           pack: LO.pack,
+           gameSource: LO.key
+         }, !0)))
+       }
+       endGamePack() {
+         this.picks++, this.usePlayerPack()
+       }
+       holdsOtherGamePack(OO) {
+         return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(OO)
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L850` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L292) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L850)

```diff
-       dispose() {
+       async retryAfterFailure(OO, DO) {
```

#### 32. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L852-L854` → after: `L294-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L294-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L294-L299) · [Before (L852-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L852-L854)

```diff
-         for (const Pw of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
-           for (const ww of Pw.slice()) ww.dispose();
-           Pw.length = 0
+         const TO = null === (MO = this.confirmGamePack) || void 0 === MO ? void 0 : MO.failed;
+         if (void 0 === TO) return !1;
+         try {
+           return await TO(OO, DO)
+         } catch (DO) {
+           return this.host.warn(`the texture pack failure prompt of ${OO} failed: the pack is skipped`, DO), !1
```

#### 33. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L858-L866` → after: `L302-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L302-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L302-L307) · [Before (L858-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L858-L866)

```diff
-     }
-     class dP {
-       constructor(ww, Pw, Uw, Fw, Dw, uw, jw) {
-         this.asset = ww, this.OF = Pw, this.tree = Uw, this.geometryData = Dw, this.materials = uw, this.lite = jw, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = Fw ? Uw : null
-       }
-       create(ww) {
-         if (this.lite) return ww();
-         const Pw = this.OF;
-         Pw._blockEntityCollection = !!this.container;
+       async readPlayerPack() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (null !== OO && this.ownAnnouncements.delete(OO)) return;
+         await this.ready;
+         const DO = this.ownChanges;
+         let MO;
```

#### 34. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L868-L871` → after: `L309-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L309-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L309-L311) · [Before (L868-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L868-L871)

```diff
-           const Pw = ww();
-           return this.container && (Pw._parentContainer = this.container), Pw
-         } finally {
-           Pw._blockEntityCollection = !1
+           MO = await this.host.store.getItem(IO.d, !0)
+         } catch (SO) {
+           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", SO)
```

#### 35. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L874-L875` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L323-L324) · [Before (L874-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L874-L875)

```diff
-       node(ww, Pw) {
-         return this.create((() => this.lite ? Pw ? (0, EP.e)(this.lite, ww) : (0, EP.k)(this.lite, ww) : Pw ? new((0, jP.d)().Mesh)(ww, this.OF) : new((0, jP.d)().TransformNode)(ww, this.OF)))
+       dispose() {
+         this.Vg = !0, this.listeners.clear()
```

#### 36. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L877` → after: `L326-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L326-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L326-L343) · [Before (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L877)

```diff
-       async load() {
+       async readStored() {
+         const {
+           store: OO,
+           warn: DO
+         } = this.host;
+         await Promise.all([!1 === this.host.oneShot ? void 0 : (0, kO.g)(OO, !0, (OO => {
+           DO("the custom game's texture pack wasn't removed from storage", OO)
+         })).then((OO => {
+           this.takeOneShot(OO)
+         }), (OO => {
+           DO("the custom game's texture pack didn't read: the player's own shows", OO)
+         })), OO.getItem(IO.d, !0).then((OO => {
+           this.takeStoredOwn(OO)
+         }), (OO => {
+           DO("the stored texture pack didn't read: the default pack shows", OO), this.takeStoredOwn(null)
+         }))]), this.update()
+ ... (2 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L879-L881` → after: `L345-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L345-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L345-L364) · [Before (L879-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L879-L881)

```diff
-         this.asset.model.json.nodes && this.createRoot();
-         const Pw = this.lite ? null : this.OF,
-           Uw = null !== (ww = null === Pw || void 0 === Pw ? void 0 : Pw.blockMaterialDirtyMechanism) && void 0 !== ww && ww;
+         null === OO || this.Vg || this.changes > 0 || this.picks > 0 || ((0, aO.f)(OO.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
+           pack: OO.pack,
+           gameSource: null !== (DO = OO.source) && void 0 !== DO ? DO : ""
+         }))
+       }
+       takeStoredOwn(OO) {
+         if (this.playerPicked || this.Vg) return;
+         if (this.ownChanges++, this.setOwn(XO(OO)), this.onGamePack) return;
+         const DO = {
+           pack: this.playerPack,
+           gameSource: null
+         };
+         0 === this.changes ? this.state = DO : this.change(DO, !1)
+       }
+       async update() {
+         const OO = this.playerPack,
+ ... (4 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L885-L887` → after: `L367-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L367-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L367-L369) · [Before (L885-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L885-L887)

```diff
-           Fw = this.loadScene()
-         } finally {
-           null === Pw || void 0 === Pw || Pw._forceBlockMaterialDirtyMechanism(Uw)
+           TO = XO(await this.host.fetchLatest(DO))
+         } catch (HO) {
+           return void this.host.warn(`texture pack ${DO} didn't update to version ${MO}`, HO)
```

#### 39. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L889-L903` → after: `L371-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L371-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L371-L385) · [Before (L889-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L889-L903)

```diff
-         await Fw;
-         const {
-           root: Dw,
-           tree: uw
-         } = this;
-         Dw && (Dw.XM(!0), uw.meshes.push(Dw), uw.rootNodes.push(Dw));
-         for (const pw of this.asset.model.nodes) {
-           const ww = this.nodeObjects.get(pw.index);
-           ww && ["TransformNode", "LiteNode"].includes(ww.getClassName()) && uw.transformNodes.push(ww);
-           for (const Pw of null !== (jw = this.nodePrimitives.get(pw.index)) && void 0 !== jw ? jw : []) {
-             var jw;
-             uw.meshes.push(Pw);
-             const ww = Pw.geometry;
-             ww && !uw.geometries.includes(ww) && uw.geometries.push(ww)
-           }
+         null === TO || this.Vg || this.playerPack !== OO || (this.ownChanges++, this.setOwn(TO), this.onGamePack || this.change({
+           pack: TO,
+           gameSource: null
+         }, !1), await this.storePlayerPack(TO) && this.announce())
+       }
+       announce() {
+         const OO = (0, uO.d)();
+         null !== OO && this.ownAnnouncements.add(OO)
+       }
+       setOwn(OO) {
+         this.playerPack = OO;
+         for (const MO of [...this.ownListeners]) try {
+           MO()
+         } catch (DO) {
+           this.host.warn("a texture pack listener threw", DO)
```

#### 40. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L906-L947` → after: `L388-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L388-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L388-L392) · [Before (L906-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L906-L947)

```diff
-       createRoot() {
-         const ww = this.node("__root__", !0);
-         this.root = ww, ww.XM(!1), this.OF.useRightHandedSystem || AP(rw, ww)
-       }
-       loadScene() {
-         const ww = [];
-         for (const Pw of this.asset.model.rootNodes) ww.push(this.loadNode(this.asset.model.nodes[Pw], (ww => {
-           ww.parent = this.root
-         })));
-         return ww.push(Promise.resolve()), Promise.all(ww).then((() => {}))
-       }
-       loadNode(ww, Pw) {
-         const Uw = `/nodes/${ww.index}`,
-           Fw = [],
-           Dw = Dw => {
-             if (sP(Dw, Uw), AP(ww, Dw), ww.hasCamera && !this.OF.useRightHandedSystem) {
- ... (26 more removed lines; see GitHub link above)
+       usePlayerPack() {
+         this.onGamePack && this.change({
+           pack: this.playerPack,
+           gameSource: null
+         }, !1)
```

#### 41. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L949-L964` → after: `L394-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L394-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L394-L398) · [Before (L949-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L949-L964)

```diff
-       loadMesh(ww, Pw, Uw, Fw) {
-         const Dw = [],
-           uw = Vw(Pw);
-         if (1 === Uw.primitives.length) {
-           const Fw = Uw.primitives[0];
-           Dw.push(this.loadPrimitive(`${ww}/primitives/${Fw.index}`, uw, Fw, (ww => {
-             this.nodeObjects.set(Pw.index, ww), this.nodePrimitives.set(Pw.index, [ww])
-           })))
-         } else {
-           const Fw = this.node(uw, !1);
-           this.nodeObjects.set(Pw.index, Fw);
-           const jw = [];
-           this.nodePrimitives.set(Pw.index, jw);
-           for (const Pw of Uw.primitives) Dw.push(this.loadPrimitive(`${ww}/primitives/${Pw.index}`, `${uw}_primitive${Pw.index}`, Pw, (ww => {
-             ww.parent = Fw, jw.push(ww)
-           })))
+       async storePlayerPack(OO) {
+         try {
+           return null === OO ? (await this.host.store.removeItem(IO.d), !0) : await this.host.store.setItem(IO.d, OO)
+         } catch (DO) {
+           return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", DO), !1
```

#### 42. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L969-L983` → after: `L401-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L401-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L401-L404) · [Before (L969-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L969-L983)

```diff
-       loadPrimitive(ww, Pw, Uw, Fw) {
-         const Dw = [],
-           uw = this.node(Pw, !0);
-         if (uw.sideOrientation = this.OF.useRightHandedSystem ? ZP.c.CounterClockWiseSideOrientation : ZP.c.ClockWiseSideOrientation, Dw.push(this.geometryData.load(ww, Uw, uw).then((ww => {
-             if ((0, pP.f)(uw)) {
-               var Pw, Uw;
-               const Fw = ww;
-               uw.replaceModel(Fw, Int32Array.of(0, null !== (Pw = null === (Uw = Fw.indexData) || void 0 === Uw ? void 0 : Uw.length) && void 0 !== Pw ? Pw : Fw.vertexCount, 0, Fw.vertexCount))
-             } else this.create((() => (ww.applyToMesh(uw), ww)))
-           }))), this.materials) {
-           const ww = 0 === Uw.mode ? ZP.c.PointListDrawMode : ZP.c.TriangleFillMode,
-             Pw = null === Uw.material ? null : this.asset.model.materials[Uw.material];
-           Dw.push(this.loadMaterial(Pw, ww, (ww => {
-             uw.material = ww
-           })))
+       change(OO, DO) {
+         if (!this.Vg) {
+           this.changes++, this.onGamePack = DO, this.state = OO;
+           for (const OO of [...this.listeners.keys()]) this.deliver(OO)
```

#### 43. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L993-L1019` → after: `L407-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L407-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L407-L413) · [Before (L993-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L993-L1019)

```diff
-       createMaterial(ww, Pw) {
-         const Uw = ww ? ww.name || `material${ww.index}` : "__GLTFLoader._default",
-           {
-             style: Fw,
-             unlit: Dw
-           } = this.materials;
-         let uw;
-         const jw = this.create((() => {
-           const jw = (0, nP.g)({
-             name: Uw,
-             OF: this.OF,
-             sets: {
-               ...(0, oP.d)(this.asset, ww, Fw, Dw),
-               fillMode: Pw
-             },
-             unrendered: !0
- ... (11 more removed lines; see GitHub link above)
+       deliver(OO) {
+         if (!this.Vg && this.listeners.has(OO) && this.listeners.get(OO) !== this.state) {
+           this.listeners.set(OO, this.state);
+           try {
+             OO(this.state)
+           } catch (DO) {
+             this.host.warn("a texture pack listener threw", DO)
```

#### 44. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1030-L1031` → after: `L434-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L434-L435) · [Before (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L1030-L1031)

```diff
-     function HP() {
-       QP.c.dracoDecodes = Aw.decodes, QP.c.dracoWorkersStarted = Aw.workersStarted, QP.c.dracoMostWorkers = Aw.mostWorkers
+     function xO(OO) {
+       return null === OO || OO.metaData.id === SO.d
```

#### 45. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1033-L1045` → after: `L437-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L437-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L437-L440) · [Before (L1033-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L1033-L1045)

```diff
-     async function qP(ww, Pw, Uw, Dw, uw) {
-       try {
-         return await async function(ww, Pw, Uw, Dw, uw, jw) {
-           var pw;
-           let ow;
-           const Lw = null === (pw = (0, WP.f)()) || void 0 === pw ? void 0 : pw.vt,
-             Kw = null !== Lw && void 0 !== Lw && Lw.Qk && Pw === Lw.K4() ? Lw : null,
-             tw = uw && !Kw;
-           return await uP(ww, Pw, Uw, Dw, Fw.d, (ww => (ow = new lP(Pw, tw), new dP(ww, Pw, ow, tw, new tP(Pw, Dw), jw, Kw).load())), !uw), ow
-         }(ww, Pw, Uw, mw, Dw, uw)
-       } finally {
-         HP()
-       }
+ 
+     function XO(OO) {
+       const DO = (0, kO.d)(OO);
+       return xO(DO) ? null : DO
```

#### 46. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1047-L1052` → after: `L442-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L442-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L442-L448) · [Before (L1047-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L1047-L1052)

```diff
-     async function MP(ww, Pw, Uw, Dw) {
-       try {
-         return await uP(ww, Pw, Uw, mw, Fw.d, (ww => Dw(ww, new tP(Pw, mw))))
-       } finally {
-         HP()
-       }
+     async function pO(OO) {
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HO.c;
+       if (null === OO.pack) return null;
+       const {
+         packAssets: TO
+       } = await MO.e(64).then((() => MO(67277)));
+       return TO(OO, DO)
```

#### 47. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1054-L1080` → after: `L450-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L450-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/308.js#L450-L457) · [Before (L1054-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/308.js#L1054-L1080)

```diff
-     eP = pw, gw || (gw = {
-       scriptUrl: new URL(eP.scriptUrl, location.href).href,
-       wasmBinaryUrl: new URL(eP.wasmBinaryUrl, location.href).href
-     })
-   },
-   41109: ww => {
-     ww.exports = function(ww, Pw, Uw, Fw) {
-       var Dw = self || window;
-       try {
-         try {
-           var uw;
-           try {
-             uw = new Dw.Blob([ww])
-           } catch (Lw) {
-             (uw = new(Dw.BlobBuilder || Dw.WebKitBlobBuilder || Dw.MozBlobBuilder || Dw.MSBlobBuilder)).append(ww), uw = uw.getBlob()
-           }
- ... (11 more removed lines; see GitHub link above)
+ 
+     function wO(OO) {
+       const DO = (0, IO.t)();
+       return null === DO ? () => {} : (DO.onmessage = DO => {
+         OO.readPlayerPack((0, uO.e)(DO.data))
+       }, () => {
+         DO.close()
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/309.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/309.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868)

#### 1. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/309.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/309.js#L4)

```diff
-   66092: (ww, Pw, Uw) => {
+   39233: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/309.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/309.js#L6)

```diff
-       default: () => uw
+       packDisplayName: () => PO,
+       packModelMessage: () => xO,
+       packModelSummary: () => pO,
+       refusedPackModels: () => XO
```

#### 3. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L8-L9` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/309.js#L11-L18) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/309.js#L8-L9)

```diff
-     var Fw = Uw(41109),
-       Dw = Uw.n(Fw);
+     var TO = MO(6105),
+       SO = MO(6113);
+     const HO = "DRACO",
+       IO = 0,
+       uO = 1,
+       kO = 0,
+       aO = 1,
+       QO = 32768;
```

#### 4. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L11-L17` → after: `L20-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L20-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/309.js#L20-L39) · [Before (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/309.js#L11-L17)

```diff
-     function uw() {
-       return Dw()('/*! For license information please see awn0ps.procGen.worker.1423ede5.worker.js.LICENSE.txt */\n(()=>{var ww={61:ww=>{const Pw="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,Uw=()=>Pw.now(),Fw=ww=>ww===1/0||(ww= … [truncated]
-     }
-   },
-   41109: ww => {
-     ww.exports = function(ww, Pw, Uw, Fw) {
-       var Dw = self || window;
+     function LO(OO) {
+       const DO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength);
+       let MO = 0;
+       const TO = () => {
+           if (MO >= OO.byteLength) throw new RangeError("past the stream");
+           return OO[MO++]
+         },
+         SO = () => {
+           if (MO + 4 > OO.byteLength) throw new RangeError("past the stream");
+           const TO = DO.getUint32(MO, !0);
+           return MO += 4, TO
+         },
+         LO = () => {
+           let OO = 0;
+           for (let DO = 0; DO < 35; DO += 7) {
+             const MO = TO();
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L19-L24` → after: `L41-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L41-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/309.js#L41-L81) · [Before (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/309.js#L19-L24)

```diff
-         try {
-           var uw;
-           try {
-             uw = new Dw.Blob([ww])
-           } catch (Lw) {
-             (uw = new(Dw.BlobBuilder || Dw.WebKitBlobBuilder || Dw.MozBlobBuilder || Dw.MSBlobBuilder)).append(ww), uw = uw.getBlob()
+         for (let OO = 0; OO < HO.length; OO++)
+           if (TO() !== HO.charCodeAt(OO)) return null;
+         const DO = TO(),
+           gO = TO(),
+           zO = TO(),
+           EO = TO(),
+           PO = TO() | TO() << 8;
+         if (2 !== DO) return null;
+         0 !== (PO & QO) && function(OO, DO, MO) {
+           const TO = () => {
+               DO(MO())
+             },
+             SO = () => {
+               let MO = 1,
+                 SO = !0;
+               for (; MO > 0;) {
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L33-L35` → after: `L84-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L84-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/309.js#L84-L93) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/309.js#L33-L35)

```diff
-       } catch (Lw) {
-         if (!Fw) throw Error("Inline worker is not supported");
-         return new Dw[Pw](Fw, Uw)
+         if (EO !== aO) return null;
+         TO(), gO < 2 && LO();
+         const XO = LO();
+         return {
+           faces: LO(),
+           vertices: XO,
+           minor: gO
+         }
+       } catch {
+         return null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/310.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/310.js` (102 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d)

#### 1. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4-L8` → after: `L5-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L5-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L5-L7) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L4-L8)

```diff
-   41179: (ww, Pw, Uw) => {
-     function Fw(ww, Pw, Uw) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ww, Pw).getContext("2d", Uw);
-       const Fw = document.createElement("canvas");
-       return Fw.width = ww, Fw.height = Pw, Fw.getContext("2d", Uw)
+   42469: (OO, DO, MO) => {
+     function TO() {
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
```

#### 2. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L11-L12` → after: `L10-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L10-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L10-L37) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L11-L12)

```diff
-     function Dw(ww, Pw) {
-       return ww.getContext("2d", Pw)
+     function SO(OO) {
+       return OO instanceof Uint8Array && (!TO() || !Buffer.isBuffer(OO))
+     }
+ 
+     function HO(OO) {
+       return OO instanceof ArrayBuffer
+     }
+ 
+     function IO(OO) {
+       return !!TO() && Buffer.isBuffer(OO)
+     }
+     var uO = MO(42473).c,
+       kO = MO(42477).c,
+       aO = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
+     DO.e = function(OO) {
+       if (!SO(OO) && !HO(OO) && !IO(OO)) throw new TypeError(aO);
+ ... (12 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L19-L26` → after: `L40-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L40-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L40-L49) · [Before (L19-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L19-L26)

```diff
-   41429: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       e: () => pw
-     });
-     const Fw = 1 << 20,
-       Dw = 1 << 21,
-       uw = 1024,
-       jw = 2048;
+   42477: (OO, DO) => {
+     var MO = new Array(15);
+ 
+     function TO(OO, DO) {
+       return 506832829 * OO >>> DO
+     }
+ 
+     function SO(OO, DO) {
+       return OO[DO] + (OO[DO + 1] << 8) + (OO[DO + 2] << 16) + (OO[DO + 3] << 24)
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L29-L32` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L52) · [Before (L29-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L29-L32)

```diff
-       const pw = ww + Fw,
-         ow = Pw + uw,
-         Lw = Uw + Fw;
-       return pw < 0 || pw >= Dw || Lw < 0 || Lw >= Dw || ow < 0 || ow >= jw ? -1 : (pw * Dw + Lw) * jw + ow
+       return OO[DO] === OO[MO] && OO[DO + 1] === OO[MO + 1] && OO[DO + 2] === OO[MO + 2] && OO[DO + 3] === OO[MO + 3]
```

#### 5. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L49` → after: `L55-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L55-L61) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L49)

```diff
-     function Fw(ww) {}
+     function IO(OO, DO, MO, TO, SO) {
+       return MO <= 60 ? (TO[SO] = MO - 1 << 2, SO += 1) : MO < 256 ? (TO[SO] = 240, TO[SO + 1] = MO - 1, SO += 2) : (TO[SO] = 244, TO[SO + 1] = MO - 1 & 255, TO[SO + 2] = MO - 1 >>> 8, SO += 3),
+         function(OO, DO, MO, TO, SO) {
+           var HO;
+           for (HO = 0; HO < SO; HO++) MO[TO + HO] = OO[DO + HO]
+         }(OO, DO, TO, SO, MO), SO + MO
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L51` → after: `L63-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L63-L65) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L51)

```diff
-     function Dw(ww) {}
+     function uO(OO, DO, MO, TO) {
+       return TO < 12 && MO < 2048 ? (OO[DO] = 1 + (TO - 4 << 2) + (MO >>> 8 << 5), OO[DO + 1] = 255 & MO, DO + 2) : (OO[DO] = 2 + (TO - 1 << 2), OO[DO + 1] = 255 & MO, OO[DO + 2] = MO >>> 8, DO + 3)
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L53` → after: `L67-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L67-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L67-L70) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L53)

```diff
-     function uw(ww) {}
+     function kO(OO, DO, MO, TO) {
+       for (; TO >= 68;) DO = uO(OO, DO, MO, 64), TO -= 64;
+       return TO > 64 && (DO = uO(OO, DO, MO, 60), TO -= 60), uO(OO, DO, MO, TO)
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L55` → after: `L72-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L72-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L72-L106) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L55)

```diff
-     function jw(ww) {}
+     function aO(OO, DO, uO, aO, QO) {
+       for (var LO = 1; 1 << LO <= uO && LO <= 14;) LO += 1;
+       var gO = 32 - (LO -= 1);
+       "undefined" === typeof MO[LO] && (MO[LO] = new Uint16Array(1 << LO));
+       var zO, EO = MO[LO];
+       for (zO = 0; zO < EO.length; zO++) EO[zO] = 0;
+       var PO, xO, XO, pO, wO, CO, ZO, KO, UO, sO, AO = DO + uO,
+         RO = DO,
+         jO = DO,
+         eO = !0;
+       if (uO >= 15)
+         for (PO = AO - 15, XO = TO(SO(OO, DO += 1), gO); eO;) {
+           CO = 32, pO = DO;
+           do {
+             if (xO = XO, ZO = CO >>> 5, CO += 1, pO = (DO = pO) + ZO, DO > PO) {
+               eO = !1;
+ ... (19 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L57` → after: `L108-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L108-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L108-L129) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L57)

```diff
-     function pw(ww) {}
+     function QO(OO) {
+       this.array = OO
+     }
+     QO.prototype.maxCompressedLength = function() {
+       var OO = this.array.length;
+       return 32 + OO + Math.floor(OO / 6)
+     }, QO.prototype.compressToBuffer = function(OO) {
+       var DO, MO = this.array,
+         TO = MO.length,
+         SO = 0,
+         HO = 0;
+       for (HO = function(OO, DO, MO) {
+           do {
+             DO[MO] = 127 & OO, (OO >>>= 7) > 0 && (DO[MO] += 128), MO += 1
+           } while (OO > 0);
+           return MO
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L59` → after: `L131-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L131-L134) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L59)

```diff
-     function ow(ww, Pw, Uw) {}
+     function TO(OO, DO, MO, TO, SO) {
+       var HO;
+       for (HO = 0; HO < SO; HO++) MO[TO + HO] = OO[DO + HO]
+     }
```

#### 11. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L61` → after: `L136-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L136-L139) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L61)

```diff
-     function Lw(ww) {}
+     function SO(OO, DO, MO, TO) {
+       var SO;
+       for (SO = 0; SO < TO; SO++) OO[DO + SO] = OO[DO - MO + SO]
+     }
```

#### 12. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L63` → after: `L141-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L141-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L141-L200) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L63)

```diff
-     function Kw(ww) {}
+     function HO(OO) {
+       this.array = OO, this.pos = 0
+     }
+     HO.prototype.readUncompressedLength = function() {
+       for (var OO, DO, MO = 0, TO = 0; TO < 32 && this.pos < this.array.length;) {
+         if (OO = this.array[this.pos], this.pos += 1, (DO = 127 & OO) << TO >>> TO !== DO) return -1;
+         if (MO |= DO << TO, OO < 128) return MO;
+         TO += 7
+       }
+       return -1
+     }, HO.prototype.uncompressToBuffer = function(OO) {
+       for (var DO, HO, IO, uO, kO = this.array, aO = kO.length, QO = this.pos, LO = 0; QO < kO.length;)
+         if (DO = kO[QO], QO += 1, 0 === (3 & DO)) {
+           if ((HO = 1 + (DO >>> 2)) > 60) {
+             if (QO + 3 >= aO) return !1;
+             IO = HO - 60, HO = 1 + ((HO = kO[QO] + (kO[QO + 1] << 8) + (kO[QO + 2] << 16) + (kO[QO + 3] << 24)) & MO[IO]), QO += IO
+ ... (44 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L65` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L202) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L65)

```diff
-   41411: (ww, Pw, Uw) => {
+   42637: (OO, DO, MO) => {
```

#### 14. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L68-L70` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L206) · [Before (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L68-L70)

```diff
-       d: () => Zw,
-       e: () => Nw,
-       h: () => fw,
+       g: () => aO,
```

#### 15. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L72-L83` → after: `L208-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L208-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L208-L306) · [Before (L72-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L72-L83)

```diff
-       l: () => Yw,
-       o: () => Sw,
-       q: () => sw,
-       t: () => Ww,
-       u: () => nw,
-       v: () => mw,
-       z: () => Ow,
-       C: () => dw,
-       D: () => vw,
-       E: () => Xw,
-       G: () => iw,
-       J: () => xw
+       k: () => IO,
+       n: () => EO
+     });
+     var TO = MO(42646);
+     const SO = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
+       HO = [-1, 1, 2, 3, 4, 5, 6, 8],
+       IO = OO => {
+         if (!OO || OO.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
+         const DO = new TO.c(OO),
+           MO = uO(DO),
+           {
+             frequencyIndex: SO,
+             sampleRate: IO
+           } = kO(DO),
+           aO = DO.readBits(4);
+         let QO = null;
+ ... (83 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L89-L162` → after: `L309-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L309-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L309-L310) · [Before (L89-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L89-L162)

```diff
-       constructor(ww, Pw) {
-         this.memory = ww, this.access = Pw, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new uw.i(0), this.f32 = new uw.f(0), this.u8 = new uw.d(0), this.dataView = new uw.h(new ArrayBuffer(0)), this.refresh()
-       }
-       refresh() {
-         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, uw.E)(this.memory()), this.u32 = new uw.i(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new uw.f(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new uw.d(this.buffer,  … [truncated]
-       }
-       ensureViews() {
-         (0, uw.E)(this.memory()) !== this.buffer && this.refresh()
-       }
-       get view() {
-         return this.ensureViews(), this.dataView
-       }
-       room(ww) {
-         return !!this.fits(ww) || (this.dropped++, !1)
-       }
-       fits(ww) {
- ... (58 more removed lines; see GitHub link above)
+       constructor(OO) {
+         this.bytes = OO, this.pos = 0
```

#### 17. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L164-L170` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L312-L313) · [Before (L164-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L164-L170)

```diff
-       zt(ww, Pw, Uw) {
-         const Dw = Fw.q + (0, Fw.we)(Uw);
-         if (!this.room(Dw)) return -1;
-         const uw = this.cursor;
-         this.u32[uw >>> 2] = 65535 & ww | (65535 & Pw) << 16, this.u32[1 + (uw >>> 2)] = Uw;
-         const jw = uw + Fw.q;
-         return this.u8.fill(0, jw, uw + Dw), this.cursor += Dw, jw
+       seekToByte(OO) {
+         this.pos = 8 * OO
```

#### 18. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L172-L173` → after: `L315-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L315-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L315-L320) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L172-L173)

```diff
-       growForCmd(ww) {
-         return this.fits(Fw.q + (0, Fw.we)(ww), 0)
+       readBit() {
+         const OO = Math.floor(this.pos / 8),
+           DO = this.bytes[OO] ?? 0,
+           MO = 7 - (7 & this.pos),
+           TO = (DO & 1 << MO) >> MO;
+         return this.pos++, TO
```

#### 19. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L175-L177` → after: `L322-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L322-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L322-L326) · [Before (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L175-L177)

```diff
-       writeCmd(ww, Pw, Uw) {
-         const Fw = this.zt(ww, Pw, Uw.byteLength);
-         return !(Fw < 0) && (this.u8.set(Uw, Fw), !0)
+       readBits(OO) {
+         if (1 === OO) return this.readBit();
+         let DO = 0;
+         for (let MO = 0; MO < OO; MO++) DO <<= 1, DO |= this.readBit();
+         return DO
```

#### 20. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L179-L180` → after: `L328-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L328-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L328-L358) · [Before (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L179-L180)

```diff
-       copyWritten(ww, Pw) {
-         return this.ensureViews(), this.u8.slice(ww, ww + Pw)
+       writeBits(OO, DO) {
+         const MO = this.pos + OO;
+         for (let TO = this.pos; TO < MO; TO++) {
+           const OO = Math.floor(TO / 8);
+           let SO = this.bytes[OO];
+           const HO = 7 - (7 & TO);
+           SO &= ~(1 << HO), SO |= (DO & 1 << MO - TO - 1) >> MO - TO - 1 << HO, this.bytes[OO] = SO
+         }
+         this.pos = MO
+       }
+       copyBits(OO, DO) {
+         let MO = 0;
+         for (; MO < OO - 7; MO += 8) this.writeBits(8, DO.readBits(8));
+         const TO = OO - MO;
+         TO > 0 && this.writeBits(TO, DO.readBits(TO))
+       }
+ ... (15 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L183-L208` → after: `L361-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L361-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L361-L421) · [Before (L183-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L183-L208)

```diff
-     const pw = new uw.d(0);
- 
-     function ow(ww) {
-       if (0 === ww) return pw;
-       const Pw = new uw.d(Fw.$b);
-       for (let Uw = 0; Uw < Fw.$b; Uw++) Pw[Uw] = ww >>> 8 * Uw & 255;
-       return Pw
-     }
-     class Lw {
-       constructor(ww, Pw) {
-         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new jw(Pw, {
-           ptr: () => ww.xe(),
-           capacity: () => ww.Kww(),
-           reserve: Pw => ww.iww(Pw)
-         }), this.net = new jw(Pw, {
-           ptr: () => ww.sww(),
- ... (10 more removed lines; see GitHub link above)
+   },
+   42653: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => nO,
+       f: () => kO,
+       j: () => OD,
+       k: () => VO,
+       l: () => aO,
+       m: () => BO,
+       o: () => ED,
+       r: () => XO,
+       v: () => pO,
+       x: () => bO,
+       B: () => ZO,
+       C: () => dO,
+       G: () => vO,
+ ... (45 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L210-L244` → after: `L423-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L423-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L423-L501) · [Before (L210-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L210-L244)

```diff
-       }
-       reset(ww, Pw, Uw) {
-         this.input.consume(ww), this.worker.consume(Pw), this.cmd.consume(Uw)
-       }
-     }
-     var Kw = Uw(5901),
-       tw = Uw(41119),
-       ew = Uw(4308),
-       Qw = Uw(7767),
-       hw = Uw(41437);
-     const Ew = 1 << 24,
-       Zw = "coreFrame",
-       gw = "fatalStatus",
-       Ww = "otherCall",
-       nw = "coreRings",
-       sw = "netIn",
- ... (19 more removed lines; see GitHub link above)
+       },
+       zO = function*(OO, DO) {
+         let MO = 0;
+         const TO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength);
+         for (; MO + DO <= OO.length;) {
+           let OO;
+           1 === DO ? OO = TO.getUint8(MO) : 2 === DO ? OO = TO.getUint16(MO, !1) : 3 === DO ? OO = (0, SO.wb)(TO, MO, !1) : ((0, SO.Q)(4 === DO), OO = TO.getUint32(MO, !1)), MO += DO, yield {
+             offset: MO,
+             length: OO
+           }, MO += OO
+         }
+       },
+       EO = OO => 31 & OO,
+       PO = OO => {
+         const DO = [],
+           MO = OO.length;
+ ... (63 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L246-L249` → after: `L503-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L503-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L503-L577) · [Before (L246-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L246-L249)

```diff
-           ww.crash(dw, ow)
-         } else try {
-           var pw;
-           null === (pw = Pw.mesh) || void 0 === pw || pw.take(Uw, Dw, uw)
+           return HO.d._error("Error building AVC Decoder Configuration Record:", DO), null
+         }
+       },
+       CO = OO => {
+         const DO = [];
+         DO.push(OO.configurationVersion), DO.push(OO.avcProfileIndication), DO.push(OO.profileCompatibility), DO.push(OO.avcLevelIndication), DO.push(252 | 3 & OO.lengthSizeMinusOne), DO.push(224 | 31 & OO.sequenceParameterSets.length);
+         for (const MO of OO.sequenceParameterSets) {
+           const OO = MO.byteLength;
+           DO.push(OO >> 8), DO.push(255 & OO);
+           for (let TO = 0; TO < OO; TO++) DO.push(MO[TO])
+         }
+         DO.push(OO.pictureParameterSets.length);
+         for (const MO of OO.pictureParameterSets) {
+           const OO = MO.byteLength;
+           DO.push(OO >> 8), DO.push(255 & OO);
+           for (let TO = 0; TO < OO; TO++) DO.push(MO[TO])
+ ... (59 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L251` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L579) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L251)

```diff
-           ww.crash(Sw, ow)
+           return HO.d._error("Error deserializing AVC Decoder Configuration Record:", DO), null
```

#### 25. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L253-L277` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L581) · [Before (L253-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L253-L277)

```diff
-       }))
-     }
-     const kw = 1048576;
- 
-     function xw(ww, Pw) {
-       let Uw = !1;
-       const Fw = () => {
-         Uw = !1, Pw()
-       };
-       return () => {
-         !Uw && ww.cursor >= kw && (Uw = !0, queueMicrotask(Fw))
-       }
-     }
-     const Gw = new Set([gw, Ww, dw, Sw]);
- 
-     function vw(ww) {
- ... (9 more removed lines; see GitHub link above)
+       },
```

#### 26. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L279-L281` → after: `L583-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L583-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L583-L646) · [Before (L279-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L279-L281)

```diff
-         Home: 0,
-         Play: 1,
-         Joined: 2
+         1: {
+           num: 1,
+           den: 1
+         },
+         2: {
+           num: 12,
+           den: 11
+         },
+         3: {
+           num: 10,
+           den: 11
+         },
+         4: {
+           num: 16,
+           den: 11
+         },
+ ... (48 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L283-L322` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L648) · [Before (L283-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L283-L322)

```diff
-       Iw = new TextDecoder;
- 
-     function Xw(ww, Pw) {
-       const {
-         site: Uw,
-         error: Dw,
-         header: uw
-       } = ww, jw = uw ? (0, Fw.$d)(uw.lastError) : "noFrame", pw = `CORE-${Uw===gw?jw:Uw}`, ow = null === Dw || void 0 === Dw ? "" : ` ${(0,tw.j)(Dw)}`, Lw = {
-         site: Uw,
-         wasmBuild: Pw.wasm,
-         clientVersion: Pw.client
-       };
-       return uw && (Lw.status = String(uw.status), Lw.lastError = jw, Lw.lastErrorCode = String(uw.lastError), Lw.lastErrorDetail = String(uw.lastErrorDetail), Lw.errorCount = String(uw.errorCount), Lw.frameIndex = String(uw.frameIndex), Lw.tickIndex = String(uw.tickIndex)), {
-         code: pw,
-         message: `core ${Uw}, last error ${jw};${ow}`,
-         details: Lw
- ... (24 more removed lines; see GitHub link above)
+       UO = OO => {
```

#### 28. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L324` → after: `L650-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L650-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L650-L776) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L324)

```diff
-           return this.core.pww(ww)
+           const DO = PO(OO),
+             MO = new QO.c(DO);
+           MO.skipBits(1), MO.skipBits(2);
+           if (7 !== MO.readBits(5)) return null;
+           const HO = MO.readAlignedByte(),
+             IO = MO.readAlignedByte(),
+             uO = MO.readAlignedByte();
+           (0, SO.Nc)(MO);
+           let kO = 1,
+             aO = 0,
+             LO = 0,
+             gO = 0;
+           if (100 === HO || 110 === HO || 122 === HO || 244 === HO || 44 === HO || 83 === HO || 86 === HO || 118 === HO || 128 === HO) {
+             kO = (0, SO.Nc)(MO), 3 === kO && (gO = MO.readBits(1)), aO = (0, SO.Nc)(MO), LO = (0, SO.Nc)(MO), MO.skipBits(1);
+             if (MO.readBits(1))
+               for (let OO = 0; OO < (3 !== kO ? 8 : 12); OO++) {
+ ... (111 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L326` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L778) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L326)

```diff
-           return this.crash(Zw, Pw), !1
+           return HO.d._error("Error parsing AVC SPS:", DO), null
```

#### 30. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L328-L330` → after: `L780-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L780-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L780-L795) · [Before (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L328-L330)

```diff
-       }
-       renderMid(ww) {
-         if (this.stopped || this.drawsHeld || !this.writePendingInput()) return Fw.Lb.Refused;
+       },
+       sO = OO => {
+         const DO = (0, SO.Nc)(OO);
+         OO.skipBits(4), OO.skipBits(4);
+         for (let MO = 0; MO <= DO; MO++)(0, SO.Nc)(OO), (0, SO.Nc)(OO), OO.skipBits(1);
+         OO.skipBits(5), OO.skipBits(5), OO.skipBits(5), OO.skipBits(5)
+       },
+       AO = (OO, DO) => {
+         if (DO.description) {
+           const MO = 3 & (0, SO.Bd)(DO.description)[21];
+           return zO(OO, MO + 1)
+         }
+         return gO(OO)
+       },
+       RO = OO => OO >> 1 & 63,
+       jO = OO => {
```

#### 31. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L332` → after: `L797-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L797-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L797-L937) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L332)

```diff
-           return this.core.Re(ww, this.rings.input.cursor)
+           const DO = [],
+             MO = [],
+             TO = [],
+             IO = [];
+           for (const SO of gO(OO)) {
+             const HO = OO.subarray(SO.offset, SO.offset + SO.length),
+               uO = RO(HO[0]);
+             uO === aO.VPS_NUT ? DO.push(HO) : uO === aO.SPS_NUT ? MO.push(HO) : uO === aO.PPS_NUT ? TO.push(HO) : uO !== aO.PREFIX_SEI_NUT && uO !== aO.SUFFIX_SEI_NUT || IO.push(HO)
+           }
+           if (0 === MO.length || 0 === TO.length) return null;
+           const uO = (OO => {
+             try {
+               const DO = new QO.c(PO(OO));
+               DO.skipBits(16), DO.readBits(4);
+               const MO = DO.readBits(3),
+                 TO = DO.readBits(1),
+ ... (125 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L334` → after: `L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L939) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L334)

```diff
-           return this.crash(Zw, Pw), Fw.Lb.Refused
+           return HO.d._error("Error building HEVC Decoder Configuration Record:", DO), null
```

#### 33. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L336-L338` → after: `L941-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L941-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L941-L1065) · [Before (L336-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L336-L338)

```diff
-       }
-       midRefusal(ww) {
-         if (this.stopped || this.drawsHeld || void 0 === this.core.Www) return Ew;
+       },
+       eO = (OO, DO) => {
+         const MO = OO.readBits(2),
+           TO = OO.readBits(1),
+           SO = OO.readBits(5);
+         let HO = 0;
+         for (let QO = 0; QO < 32; QO++) HO = HO << 1 | OO.readBits(1);
+         const IO = new Uint8Array(6);
+         for (let QO = 0; QO < 6; QO++) IO[QO] = OO.readBits(8);
+         const uO = OO.readBits(8),
+           kO = [],
+           aO = [];
+         for (let QO = 0; QO < DO; QO++) kO.push(OO.readBits(1)), aO.push(OO.readBits(1));
+         if (DO > 0)
+           for (let QO = DO; QO < 8; QO++) OO.skipBits(2);
+         for (let QO = 0; QO < DO; QO++) kO[QO] && OO.skipBits(88), aO[QO] && OO.skipBits(8);
+ ... (109 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L340` → after: `L1067-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1067-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L1067-L1129) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L340)

```diff
-           return this.core.Www(ww)
+           const DO = (0, SO.Ad)(OO);
+           let MO = 0;
+           const TO = DO.getUint8(MO++),
+             HO = DO.getUint8(MO++),
+             IO = HO >> 6 & 3,
+             uO = HO >> 5 & 1,
+             kO = 31 & HO,
+             aO = DO.getUint32(MO, !1);
+           MO += 4;
+           const QO = OO.subarray(MO, MO + 6);
+           MO += 6;
+           const LO = DO.getUint8(MO++),
+             gO = (15 & DO.getUint8(MO++)) << 8 | DO.getUint8(MO++),
+             zO = 3 & DO.getUint8(MO++),
+             EO = 3 & DO.getUint8(MO++),
+             PO = 7 & DO.getUint8(MO++),
+ ... (47 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L342` → after: `L1131-L1389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1131-L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L1131-L1389) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L342)

```diff
-           return this.crash(Zw, Pw), Ew
+           return HO.d._error("Error deserializing HEVC Decoder Configuration Record:", DO), null
+         }
+       };
+     var qO;
+     ! function(OO) {
+       OO[OO.audAllowed = 0] = "audAllowed", OO[OO.beforeFirstVcl = 1] = "beforeFirstVcl", OO[OO.afterFirstVcl = 2] = "afterFirstVcl", OO[OO.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", OO[OO.noMoreDataAllowed = 4] = "noMoreDataAllowed"
+     }(qO || (qO = {}));
+     const hO = {
+         1: {
+           colourPrimaries: 5,
+           transferCharacteristics: 6,
+           matrixCoefficients: 5
+         },
+         2: {
+           colourPrimaries: 1,
+           transferCharacteristics: 1,
+ ... (243 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L345-L346` → after: `L6962-L6963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR6962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L6962-L6963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L6962-L6963) · [Before (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L345-L346)

```diff
-       get isStopped() {
-         return this.stopped
+       close() {
+         this._closed || (aO?.unregister(this), this._data instanceof QO ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : wO(this._data) ? this._data.close() : this._data = null, this._closed = !0)
```

#### 37. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L348-L372` → after: `L6965-L7003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR6965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L6965-L7003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L6965-L7003) · [Before (L348-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L348-L372)

```diff
-       frame(ww, Pw) {
-         var Uw;
-         let uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.stopped) return !1;
-         if (!this.writePendingInput()) return !1;
-         const {
-           input: jw,
-           net: pw,
-           worker: ow,
-           cmd: Lw
-         } = this.rings, Kw = pw.cursor, tw = Pw && !this.drawsHeld;
-         let ew = Fw.J.Fatal;
-         const Ew = jw.cursor,
-           Ww = ow.cursor,
-           nw = Lw.cursor;
-         let aw, Aw = null;
- ... (9 more removed lines; see GitHub link above)
+       allocationSize() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         if (KO(OO), this._closed) throw new Error("VideoSample is closed.");
+         if (null == (OO.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
+         if (wO(this._data)) return this._data.allocationSize(OO);
+         return AO(this, OO).allocationSize
+       }
+       async copyTo(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         if (!(0, TO.Eb)(OO)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
+         if (KO(DO), this._closed) throw new Error("VideoSample is closed.");
+         if (null == (DO.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
+         if ((0, TO.Q)(null !== this._data), wO(this._data)) return this._data.copyTo(OO, DO);
+         if (DO.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(DO.format)) {
+           if (!(this._data instanceof QO)) {
+             if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
+ ... (23 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L419-L425` → after: `L7007-L7021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7007-L7021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7007-L7021) · [Before (L419-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L419-L425)

```diff
-         for (const Fw of Gw) {
-           if (this.stopped) return !1;
-           try {
-             var Cw, Rw;
-             null === (Cw = (Rw = this.handlers).onNetEvent) || void 0 === Cw || Cw.call(Rw, Fw)
-           } catch (Ow) {
-             return this.crashOn(qw, Ow), !1
+         const MO = AO(this, DO);
+         (0, TO.Q)(this.format);
+         const SO = (0, TO.Bd)(OO);
+         if (SO.byteLength < MO.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${MO.allocationSize}, Available: ${SO.byteLength}`);
+         const uO = sO(this.format);
+         let kO;
+         if (this._data instanceof QO) {
+           let OO = this._data.getDataPlanes();
+           if ((0, TO.ac)(OO) && (OO = await OO), !Array.isArray(OO) || OO.some((OO => !(OO.data instanceof Uint8Array) || !Number.isInteger(OO.stride) || OO.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a  … [truncated]
+           kO = OO
+         } else if (this._data instanceof Uint8Array)(0, TO.Q)(this._layout), (0, TO.Q)(this._layout.length === uO.length), kO = this._layout.map(((OO, DO) => {
+           const MO = Math.ceil(this.codedHeight / uO[DO].heightDivisor);
+           return {
+             data: this._data.subarray(OO.offset, OO.offset + OO.stride * MO),
+             stride: OO.stride
```

#### 39. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L428-L437` → after: `L7033-L7051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7033-L7051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7033-L7051) · [Before (L428-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L428-L437)

```diff
-         return this.handEnvEvents()
-       }
-       handEnvEvents() {
-         for (const uw of this.graceEvents) {
-           if (this.stopped) return !1;
-           try {
-             var ww, Pw;
-             null === (ww = (Pw = this.handlers).onReconnectGrace) || void 0 === ww || ww.call(Pw, uw)
-           } catch (Dw) {
-             return this.crashOn(qw, Dw), !1
+         const aO = [],
+           LO = uO.length;
+         for (let TO = 0; TO < LO; TO++) {
+           const OO = MO.computedLayouts[TO],
+             DO = kO[TO].stride,
+             HO = kO[TO].data;
+           let IO = OO.sourceTop * DO;
+           IO += OO.sourceLeftBytes;
+           let uO = OO.destinationOffset;
+           const QO = OO.sourceWidthBytes,
+             LO = {
+               offset: uO,
+               stride: OO.destinationStride
+             };
+           for (let MO = 0; MO < OO.sourceHeight; MO++) {
+             if (IO + QO > HO.byteLength) throw new Error("Source buffer OOB read.");
+ ... (3 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L440-L447` → after: `L7055-L7066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7055-L7066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7055-L7066) · [Before (L440-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L440-L447)

```diff
-         for (const uw of this.envEvents) {
-           if (this.stopped) return !1;
-           try {
-             var Uw, Fw;
-             null === (Uw = (Fw = this.handlers).onEnvEvent) || void 0 === Uw || Uw.call(Fw, uw)
-           } catch (Dw) {
-             return this.crashOn(Mw, Dw), !1
-           }
+         if (void 0 !== DO.format) {
+           const OO = this.format.startsWith("RGB") !== DO.format.startsWith("RGB"),
+             TO = this.format.includes("X") && DO.format.includes("A");
+           if (OO || TO)
+             for (let DO = 0; DO < MO.allocationSize; DO += 4) {
+               if (OO) {
+                 const OO = SO[DO],
+                   MO = SO[DO + 2];
+                 SO[DO] = MO, SO[DO + 2] = OO
+               }
+               TO && (SO[DO + 3] = 255)
+             }
```

#### 41. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L449-L452` → after: `L7068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7068) · [Before (L449-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L449-L452)

```diff
-         return !this.stopped
-       }
-       setEventWalker(ww) {
-         this.eventWalker = ww
+         return aO
```

#### 42. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L454-L465` → after: `L7070-L7077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7070-L7077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7070-L7077) · [Before (L454-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L454-L465)

```diff
-       writePendingInput() {
-         if (this.stopped) return !1;
-         const {
-           input: ww
-         } = this.rings;
-         try {
-           const Pw = this.unsentUiPrefs;
-           Pw && ww.writeRecord(Fw.qb.UiPrefs, 0, Pw.nametagCutDistance, 0, (0, Fw.Be)(Pw)) && (this.unsentUiPrefs = null);
-           const Uw = this.unsentEnvPrefs;
-           Uw && ww.writeRecord(Fw.qb.EnvPrefs, (0, Fw.de)(Uw), Uw.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
-           const Dw = this.unsentLookPrefs;
-           Dw && ww.writeRecord(Fw.qb.Sensitivity, 0, Dw.mouse, Dw.touch, (0, ew.g)(Dw.fovPercent)) && (this.unsentLookPrefs = null);
+       toVideoFrame() {
+         if (this._closed) throw new Error("VideoSample is closed.");
+         if ((0, TO.Q)(null !== this._data), this._data instanceof QO) {
+           if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
+           const OO = this._data.getDataPlanes();
+           if ((0, TO.ac)(OO)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
+           const DO = OO.reduce(((OO, DO) => OO + DO.data.byteLength), 0),
+             MO = new Uint8Array(DO);
```

#### 43. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L467-L480` → after: `L7079-L7095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7079-L7095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7079-L7095) · [Before (L467-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L467-L480)

```diff
-           for (const {
-               aux: Fw,
-               payload: jw
-             }
-             of this.unsentOptions) {
-             if (!ww.writeOptions(Fw, jw)) {
-               if (ww.cursor > 0) break;
-               this.optionsDropped++
-             }
-             uw++
-           }
-           uw > 0 && this.unsentOptions.splice(0, uw)
-         } catch (Pw) {
-           return this.crash(nw, Pw), !1
+           const HO = [];
+           for (const TO of OO) MO.set(TO.data, SO), HO.push(SO), SO += TO.data.byteLength;
+           return new VideoFrame(MO, {
+             format: this.format,
+             layout: OO.map(((OO, DO) => ({
+               offset: HO[DO],
+               stride: OO.stride
+             }))),
+             codedWidth: this.codedWidth,
+             codedHeight: this.codedHeight,
+             timestamp: this.microsecondTimestamp,
+             duration: this.microsecondDuration,
+             colorSpace: this.colorSpace,
+             visibleRect: this.visibleRect,
+             displayWidth: this.squarePixelWidth,
+             displayHeight: this.squarePixelHeight
+ ... (1 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L482` → after: `L7097-L7114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7097-L7114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7097-L7114) · [Before (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L482)

```diff
-         return !0
+         return wO(this._data) ? new VideoFrame(this._data, {
+           timestamp: this.microsecondTimestamp,
+           duration: this.microsecondDuration || void 0
+         }) : this._data instanceof Uint8Array ? ((0, TO.Q)(this._layout), new VideoFrame(this._data, {
+           format: this.format,
+           codedWidth: this.codedWidth,
+           codedHeight: this.codedHeight,
+           layout: this._layout,
+           timestamp: this.microsecondTimestamp,
+           duration: this.microsecondDuration || void 0,
+           colorSpace: this.colorSpace,
+           visibleRect: this.visibleRect,
+           displayWidth: this.squarePixelWidth,
+           displayHeight: this.squarePixelHeight
+         })) : new VideoFrame(this._data, {
+           timestamp: this.microsecondTimestamp,
+ ... (2 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L484-L485` → after: `L7116-L7147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7116-L7147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7116-L7147) · [Before (L484-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L484-L485)

```diff
-       setHoldDraws(ww) {
-         this.drawsHeld = ww
+       draw(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
+         let aO = 0,
+           QO = 0,
+           LO = this.displayWidth,
+           gO = this.displayHeight,
+           zO = 0,
+           EO = 0,
+           PO = this.displayWidth,
+           xO = this.displayHeight;
+         if (void 0 !== HO ? (aO = DO, QO = MO, LO = TO, gO = SO, zO = HO, EO = IO, void 0 !== uO ? (PO = uO, xO = kO) : (PO = LO, xO = gO)) : (zO = DO, EO = MO, void 0 !== TO && (PO = TO, xO = SO)), !("undefined" !== typeof CanvasRenderingContext2D && OO instanceof CanvasRenderin … [truncated]
+         if (!Number.isFinite(aO)) throw new TypeError("sx must be a number.");
+         if (!Number.isFinite(QO)) throw new TypeError("sy must be a number.");
+         if (!Number.isFinite(LO) || LO < 0) throw new TypeError("sWidth must be a non-negative number.");
+         if (!Number.isFinite(gO) || gO < 0) throw new TypeError("sHeight must be a non-negative number.");
+         if (!Number.isFinite(zO)) throw new TypeError("dx must be a number.");
+         if (!Number.isFinite(EO)) throw new TypeError("dy must be a number.");
+ ... (16 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L487-L489` → after: `L7149-L7172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7149-L7172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7149-L7172) · [Before (L487-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L487-L489)

```diff
-       setUiPrefs(ww) {
-         this.unsentUiPrefs = {
-           ...ww
+       drawWithFit(OO, DO) {
+         if (!("undefined" !== typeof CanvasRenderingContext2D && OO instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && OO instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D … [truncated]
+         if (!DO || "object" !== typeof DO) throw new TypeError("options must be an object.");
+         if (!["fill", "contain", "cover"].includes(DO.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
+         if (void 0 !== DO.rotation && ![0, 90, 180, 270].includes(DO.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
+         if (void 0 !== DO.flip && "boolean" !== typeof DO.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
+         void 0 !== DO.crop && ZO(DO.crop, "options.");
+         const MO = OO.canvas.width,
+           TO = OO.canvas.height,
+           SO = DO.rotation ?? this.rotation,
+           HO = DO.flip ?? this.flip,
+           [IO, uO] = SO % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
+         let kO, aO, QO, LO, gO = DO.crop;
+         gO && (gO = CO(gO, IO, uO));
+         const {
+           sx: zO,
+ ... (8 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L492-L494` → after: `L7178-L7180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7178-L7180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7178-L7180) · [Before (L492-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L492-L494)

```diff
-       setEnvPrefs(ww) {
-         this.unsentEnvPrefs = {
-           ...ww
+       _unmapSourceRegion(OO, DO, MO, TO, SO, HO) {
+         if (HO) {
+           OO = (SO % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - OO - MO
```

#### 48. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L496-L499` → after: `L7182-L7186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7182-L7186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7182-L7186) · [Before (L496-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L496-L499)

```diff
-       }
-       setLookPrefs(ww) {
-         this.unsentLookPrefs = {
-           ...ww
+         return 90 === SO ? [OO, DO, MO, TO] = [DO, this.squarePixelHeight - OO - MO, TO, MO] : 180 === SO ? [OO, DO] = [this.squarePixelWidth - OO - MO, this.squarePixelHeight - DO - TO] : 270 === SO && ([OO, DO, MO, TO] = [this.squarePixelWidth - DO - TO, OO, TO, MO]), {
+           sx: OO,
+           sy: DO,
+           sWidth: MO,
+           sHeight: TO
```

#### 49. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L502-L506` → after: `L7189-L7219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7189-L7219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7189-L7219) · [Before (L502-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L502-L506)

```diff
-       queueOptions(ww, Pw) {
-         return !this.isStopped && (Pw.byteLength > Fw.ec.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
-           aux: ww,
-           payload: Pw
-         }), !0))
+       _drawWithFitAndMipmapping(OO, DO, MO) {
+         const TO = OO.width,
+           SO = OO.height,
+           [HO, IO] = MO.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
+           uO = MO.crop ? MO.crop.width : HO,
+           kO = MO.crop ? MO.crop.height : IO;
+         let aO = 0;
+         2 * TO < uO && 2 * SO < kO && (aO = Math.floor(Math.log2(Math.min(uO / TO, kO / SO))));
+         const QO = TO * 2 ** aO,
+           LO = SO * 2 ** aO,
+           {
+             canvas: gO,
+             context: zO,
+             isNew: EO
+           } = aO > 0 ? XO(QO, LO) : {
+             canvas: OO,
+ ... (15 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L508-L509` → after: `L7221-L7227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7221-L7227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7221-L7227) · [Before (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L508-L509)

```diff
-       setChunkCap(ww) {
-         return this.callCore("setChunkCap", null, (Pw => Pw.Tww(ww)))
+       toCanvasImageSource() {
+         if (this._closed) throw new Error("VideoSample is closed.");
+         if ((0, TO.Q)(null !== this._data), this._data instanceof QO || this._data instanceof Uint8Array) {
+           const OO = this.toVideoFrame();
+           return queueMicrotask((() => OO.close())), OO
+         }
+         return this._data
```

#### 51. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L511-L513` → after: `L7229-L7285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7229-L7285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7229-L7285) · [Before (L511-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L511-L513)

```diff
-       shedMemory(ww) {
-         const Pw = this.callCore("shedMemory", null, (Pw => Pw.UPw(ww)));
-         return 0 === Pw ? null : Pw
+       async transform(OO) {
+         if (!OO || "object" !== typeof OO) throw new TypeError("options must be an object.");
+         if (void 0 !== OO.width && (!Number.isInteger(OO.width) || OO.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
+         if (void 0 !== OO.height && (!Number.isInteger(OO.height) || OO.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
+         if (void 0 !== OO.roundDimensionsTo && (!Number.isInteger(OO.roundDimensionsTo) || OO.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
+         if (void 0 !== OO.fit && !["fill", "contain", "cover"].includes(OO.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
+         if (void 0 !== OO.width && void 0 !== OO.height && void 0 === OO.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
+         if (void 0 !== OO.rotate && ![0, 90, 180, 270].includes(OO.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
+         if (void 0 !== OO.flip && "boolean" !== typeof OO.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
+         if (void 0 !== OO.crop && ZO(OO.crop, "options."), void 0 !== OO.alpha && !["keep", "discard"].includes(OO.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
+         const {
+           rotation: DO,
+           flip: MO
+         } = (0, TO.qb)(this.rotation, this.flip, OO.rotate ?? 0, OO.flip ?? !1), [SO, HO] = DO % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
+         let IO = OO.crop;
+         IO && (IO = CO(IO, SO, HO));
+ ... (41 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L515-L518` → after: `L7287-L7289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7287-L7289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7287-L7289) · [Before (L515-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L515-L518)

```diff
-       releaseLeftGame() {
-         this.callCore("releaseLeftGame", void 0, (ww => {
-           ww.Mww()
-         }))
+       setRotation(OO) {
+         if (![0, 90, 180, 270].includes(OO)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
+         this.rotation = OO
```

#### 53. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L520-L522` → after: `L7291-L7293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7291-L7293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7291-L7293) · [Before (L520-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L520-L522)

```diff
-       addDistanceInUse() {
-         const ww = this.callCore("addDistanceInUse", null, (ww => ww.k_()));
-         return 0 === ww ? null : ww
+       setFlip(OO) {
+         if ("boolean" !== typeof OO) throw new TypeError("newFlip must be a boolean.");
+         this.flip = OO
```

#### 54. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L524-L525` → after: `L7295-L7297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7295-L7297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7295-L7297) · [Before (L524-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L524-L525)

```diff
-       setChunkAddDistance(ww, Pw) {
-         return this.callCore("setChunkAddDistance", !1, (Uw => Uw.cww(ww, Pw)))
+       setTimestamp(OO) {
+         if (!Number.isFinite(OO)) throw new TypeError("newTimestamp must be a number.");
+         this.timestamp = OO
```

#### 55. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L527-L528` → after: `L7299-L7301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7299-L7301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7299-L7301) · [Before (L527-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L527-L528)

```diff
-       setGameHost(ww) {
-         return this.callCore("setGameHost", !1, (Pw => (Pw.jww(ww), this.gameHost = ww, !0)))
+       setDuration(OO) {
+         if (!Number.isFinite(OO) || OO < 0) throw new TypeError("newDuration must be a non-negative number.");
+         this.duration = OO
```

#### 56. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L530-L531` → after: `L7303-L7307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7303-L7307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7303-L7307) · [Before (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L530-L531)

```diff
-       setAntiCheatProbes(ww) {
-         return this.callCore("setAntiCheatProbes", !1, (Pw => Pw.Rww(ww)))
+       setEncodeOptions(OO) {
+         if (!OO || "object" !== typeof OO) throw new TypeError("newEncodeOptions must be an object.");
+         this.encodeOptions = OO
+       } [Symbol.dispose]() {
+         this.close()
```

#### 57. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L533-L536` → after: `L7309-L7324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7309-L7324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7309-L7324) · [Before (L533-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L533-L536)

```diff
-       setAmbientOcclusion(ww) {
-         this.callCore("setAmbientOcclusion", void 0, (Pw => {
-           Pw.yww(ww)
-         }))
+     }
+     const EO = [],
+       PO = [];
+     let xO = 0;
+     const XO = (OO, DO) => {
+       for (const TO of PO)
+         if (TO.canvas.width === OO && TO.canvas.height === DO) return TO.age = xO++, {
+           canvas: TO.canvas,
+           context: TO.context,
+           isNew: !1
+         };
+       let MO;
+       if ("undefined" !== typeof OffscreenCanvas) MO = new OffscreenCanvas(OO, DO);
+       else {
+         if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideo … [truncated]
+         MO = document.createElement("canvas"), MO.width = OO, MO.height = DO
```

#### 58. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L538-L541` → after: `L7326-L7338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7326-L7338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7326-L7338) · [Before (L538-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L538-L541)

```diff
-       setPoseLod(ww) {
-         this.callCore("setPoseLod", void 0, (Pw => {
-           Pw.Iww(ww)
-         }))
+       const SO = MO.getContext("2d", {
+         alpha: !0,
+         willReadFrequently: !1
+       });
+       if (!SO) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
+       return PO.length >= 3 && PO.splice((0, TO.I)(PO, (OO => OO.age)), 1), PO.push({
+         canvas: MO,
+         context: SO,
+         age: xO++
+       }), {
+         canvas: MO,
+         context: SO,
+         isNew: !0
```

#### 59. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L543-L546` → after: `L7340-L7353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7340-L7353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7340-L7353) · [Before (L543-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L543-L546)

```diff
-       setReleaseHiddenDayNight(ww) {
-         this.callCore("setReleaseHiddenDayNight", void 0, (Pw => {
-           Pw.HJ(ww)
-         }))
+     };
+     class pO {
+       constructor(OO) {
+         if (void 0 !== OO) {
+           if (!OO || "object" !== typeof OO) throw new TypeError("init.colorSpace, when provided, must be an object.");
+           const DO = Object.keys(TO.h);
+           if (null != OO.primaries && !DO.includes(OO.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${DO.join(", ")}.`);
+           const MO = Object.keys(TO.z);
+           if (null != OO.transfer && !MO.includes(OO.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${MO.join(", ")}.`);
+           const SO = Object.keys(TO.u);
+           if (null != OO.matrix && !SO.includes(OO.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${SO.join(", ")}.`);
+           if (null != OO.fullRange && "boolean" !== typeof OO.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
+         }
+         this.primaries = OO?.primaries ?? null, this.transfer = OO?.transfer ?? null, this.matrix = OO?.matrix ?? null, this.fullRange = OO?.fullRange ?? null
```

#### 60. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L548-L551` → after: `L7355-L7361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7355-L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7355-L7361) · [Before (L548-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L548-L551)

```diff
-       setDebugLog(ww, Pw) {
-         this.callCore(Rw, void 0, (Uw => {
-           Uw.ce(ww, Pw)
-         }))
+       toJSON() {
+         return {
+           primaries: this.primaries,
+           transfer: this.transfer,
+           matrix: this.matrix,
+           fullRange: this.fullRange
+         }
```

#### 61. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L553-L554` → after: `L7363-L7579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7363-L7579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7363-L7579) · [Before (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L553-L554)

```diff
-       takeDebugLog(ww) {
-         return this.callCore(Rw, [], (Pw => Pw.Te(ww)))
+     }
+     const wO = OO => "undefined" !== typeof VideoFrame && OO instanceof VideoFrame,
+       CO = (OO, DO, MO) => {
+         const SO = Math.min(OO.left, DO),
+           HO = Math.min(OO.top, MO),
+           IO = Math.min(OO.width, DO - SO),
+           uO = Math.min(OO.height, MO - HO);
+         return (0, TO.Q)(IO >= 0), (0, TO.Q)(uO >= 0), {
+           left: SO,
+           top: HO,
+           width: IO,
+           height: uO
+         }
+       },
+       ZO = (OO, DO) => {
+         if (!OO || "object" !== typeof OO) throw new TypeError(DO + "crop, when provided, must be an object.");
+ ... (201 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L556-L557` → after: `L7581-L7584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7581-L7584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7581-L7584) · [Before (L556-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L556-L557)

```diff
-       setTextureLayers(ww) {
-         return this.callCore("setTextureLayers", !1, (Pw => Pw.bww(ww)))
+     }
+     class YO {
+       get microsecondTimestamp() {
+         return Math.trunc(TO.y * this.timestamp)
```

#### 63. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L559-L565` → after: `L7586-L7587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7586-L7587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7586-L7587) · [Before (L559-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L559-L565)

```diff
-       setBlockColours(ww) {
-         let {
-           blocks: Pw,
-           counts: Uw,
-           values: Fw
-         } = ww;
-         return this.callCore("setBlockColours", !1, (ww => ww.LJ(Pw, Uw, Fw)))
+       get microsecondDuration() {
+         return Math.trunc(TO.y * this.duration)
```

#### 64. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L567-L568` → after: `L7589-L7621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7589-L7621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7589-L7621) · [Before (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L567-L568)

```diff
-       terrainTextureNames() {
-         return this.callCore(Ow, [], (ww => ww.pPw()))
+       constructor(OO) {
+         if (this._closed = !1, dO(OO)) {
+           if (null === OO.format) throw new TypeError("AudioData with null format is not supported.");
+           this._data = OO, this.format = OO.format, this.sampleRate = OO.sampleRate, this.numberOfFrames = OO.numberOfFrames, this.numberOfChannels = OO.numberOfChannels, this.timestamp = OO.timestamp / 1e6, this.duration = OO.numberOfFrames / OO.sampleRate
+         } else if (OO instanceof iO) {
+           if (this._data = OO, OO._referenceCount++, this.format = OO.getFormat(), !yO.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
+           if (this.sampleRate = OO.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
+           if (this.numberOfFrames = OO.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
+           if (this.numberOfChannels = OO.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
+           if (this.timestamp = OO.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
+           this.duration = this.numberOfFrames / this.sampleRate
+         } else {
+           if (!OO || "object" !== typeof OO) throw new TypeError("Invalid AudioDataInit: must be an object.");
+           if (!yO.has(OO.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
+           if (!Number.isFinite(OO.sampleRate) || OO.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
+           if (!Number.isInteger(OO.numberOfChannels) || 0 === OO.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
+ ... (17 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L570-L571` → after: `L7623-L7639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7623-L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7623-L7639) · [Before (L570-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L570-L571)

```diff
-       setTerrainTextures(ww, Pw, Uw, Fw) {
-         return this.callCore(Ow, !1, (Dw => Dw.oV(ww, Uw, Pw, Fw)))
+       allocationSize(OO) {
+         if (!OO || "object" !== typeof OO) throw new TypeError("options must be an object.");
+         if (!Number.isInteger(OO.planeIndex) || OO.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
+         if (void 0 !== OO.format && !yO.has(OO.format)) throw new TypeError("Invalid format.");
+         if (void 0 !== OO.frameOffset && (!Number.isInteger(OO.frameOffset) || OO.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
+         if (void 0 !== OO.frameCount && (!Number.isInteger(OO.frameCount) || OO.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
+         if (this._closed) throw new Error("AudioSample is closed.");
+         const DO = OO.format ?? this.format,
+           MO = OO.frameOffset ?? 0;
+         if (MO >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
+         const TO = void 0 !== OO.frameCount ? OO.frameCount : this.numberOfFrames - MO;
+         if (TO > this.numberOfFrames - MO) throw new RangeError("frameCount out of range");
+         const SO = WO(DO),
+           HO = fO(DO);
+         if (HO && OO.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
+         if (!HO && 0 !== OO.planeIndex) throw new RangeError("planeIndex out of range");
+ ... (1 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L573-L577` → after: `L7641-L7738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7641-L7738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7641-L7738) · [Before (L573-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L573-L577)

```diff
-       setShaderPack(ww, Pw, Uw, Fw, Dw, uw) {
-         return this.callCore(Tw, !1, (jw => {
-           var pw, ow;
-           return null !== (pw = null === (ow = jw.QV) || void 0 === ow ? void 0 : ow.call(jw, ww, Pw, Uw, Fw, Dw, uw)) && void 0 !== pw && pw
-         }))
+       copyTo(OO, DO) {
+         if (!(0, TO.Eb)(OO)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
+         if (!DO || "object" !== typeof DO) throw new TypeError("options must be an object.");
+         if (!Number.isInteger(DO.planeIndex) || DO.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
+         if (void 0 !== DO.format && !yO.has(DO.format)) throw new TypeError("Invalid format.");
+         if (void 0 !== DO.frameOffset && (!Number.isInteger(DO.frameOffset) || DO.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
+         if (void 0 !== DO.frameCount && (!Number.isInteger(DO.frameCount) || DO.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
+         if (this._closed) throw new Error("AudioSample is closed.");
+         const {
+           format: MO,
+           frameCount: SO,
+           frameOffset: HO
+         } = DO;
+         let {
+           planeIndex: IO
+         } = DO, uO = this.format;
+ ... (82 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L579-L583` → after: `L7740-L7757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7740-L7757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7740-L7757) · [Before (L579-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L579-L583)

```diff
-       setShaderPackPreset(ww, Pw) {
-         return this.callCore(Tw, !1, (Uw => {
-           var Fw, Dw;
-           return null !== (Fw = null === (Dw = Uw.zk) || void 0 === Dw ? void 0 : Dw.call(Uw, ww, Pw)) && void 0 !== Fw && Fw
-         }))
+       clone() {
+         if (this._closed) throw new Error("AudioSample is closed.");
+         if (this._data instanceof iO) {
+           const OO = new YO(this._data);
+           return OO.setTimestamp(this.timestamp), OO
+         }
+         if (dO(this._data)) {
+           const OO = new YO(this._data.clone());
+           return OO.setTimestamp(this.timestamp), OO
+         }
+         return new YO({
+           format: this.format,
+           sampleRate: this.sampleRate,
+           numberOfFrames: this.numberOfFrames,
+           numberOfChannels: this.numberOfChannels,
+           timestamp: this.timestamp,
+ ... (2 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L585-L589` → after: `L7759-L7791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7759-L7791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7759-L7791) · [Before (L585-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L585-L589)

```diff
-       warmBeforeJoin(ww, Pw) {
-         Pw !== rw.Joined && (0, Kw.f)(this.webGpu) || this.callCore(Vw, void 0, (Uw => {
-           var Fw;
-           null === (Fw = Uw.uww) || void 0 === Fw || Fw.call(Uw, ww, Pw)
-         }))
+       trim(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
+         if (!Number.isInteger(OO) || OO < 0) throw new TypeError("startFrame must be a non-negative integer.");
+         if (!Number.isInteger(DO) || DO < 0) throw new TypeError("endFrame must be a non-negative integer.");
+         if (OO > this.numberOfFrames) throw new RangeError("startFrame out of range.");
+         if (DO > this.numberOfFrames) throw new RangeError("endFrame out of range.");
+         if (DO < OO) throw new RangeError("endFrame must not be less than startFrame.");
+         if (this._closed) throw new Error("AudioSample is closed.");
+         const MO = DO - OO,
+           TO = WO(this.format);
+         let SO;
+         if (fO(this.format)) {
+           const DO = MO * TO;
+           if (SO = new Uint8Array(DO * this.numberOfChannels), MO > 0)
+             for (let TO = 0; TO < this.numberOfChannels; TO++) this.copyTo(SO.subarray(TO * DO, (TO + 1) * DO), {
+               planeIndex: TO,
+ ... (17 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L591-L595` → after: `L7793-L7794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7793-L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7793-L7794) · [Before (L591-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L591-L595)

```diff
-       firstViewTerrainCodes() {
-         return this.callCore(Vw, null, (ww => {
-           var Pw, Uw;
-           return null !== (Pw = null === (Uw = ww.bJ) || void 0 === Uw ? void 0 : Uw.call(ww)) && void 0 !== Pw ? Pw : null
-         }))
+       close() {
+         this._closed || (aO?.unregister(this), this._data instanceof iO ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : dO(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
```

#### 70. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L597-L601` → after: `L7796-L7805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7796-L7805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7796-L7805) · [Before (L597-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L597-L601)

```diff
-       sunShadowWantedTextures() {
-         return this.callCore(Jw, null, (ww => {
-           var Pw, Uw;
-           return null !== (Pw = null === (Uw = ww.FPw) || void 0 === Uw ? void 0 : Uw.call(ww)) && void 0 !== Pw ? Pw : null
-         }))
+       toAudioData() {
+         if (this._closed) throw new Error("AudioSample is closed.");
+         return this._data instanceof iO ? this._createAudioDataFromData() : dO(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
+           format: this.format,
+           sampleRate: this.sampleRate,
+           numberOfFrames: this.numberOfFrames,
+           numberOfChannels: this.numberOfChannels,
+           timestamp: this.microsecondTimestamp,
+           data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
+         })
```

#### 71. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L603-L607` → after: `L7807-L7842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7807-L7842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7807-L7842) · [Before (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L603-L607)

```diff
-       setSunShadowTexture(ww, Pw, Uw, Fw, Dw) {
-         this.callCore(Jw, void 0, (uw => {
-           var jw;
-           null === (jw = uw.Nww) || void 0 === jw || jw.call(uw, ww, Pw, Uw, Fw, Dw)
-         }))
+       _createAudioDataFromData() {
+         if (fO(this.format)) {
+           const OO = this.allocationSize({
+               planeIndex: 0,
+               format: this.format
+             }),
+             DO = new ArrayBuffer(OO * this.numberOfChannels);
+           for (let MO = 0; MO < this.numberOfChannels; MO++) this.copyTo(new Uint8Array(DO, MO * OO, OO), {
+             planeIndex: MO,
+             format: this.format
+           });
+           return new AudioData({
+             format: this.format,
+             sampleRate: this.sampleRate,
+             numberOfFrames: this.numberOfFrames,
+             numberOfChannels: this.numberOfChannels,
+ ... (20 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L609-L613` → after: `L7844-L7859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7844-L7859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7844-L7859) · [Before (L609-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L609-L613)

```diff
-       takeSunShadowWarnings() {
-         return this.callCore(Jw, [], (ww => {
-           var Pw, Uw;
-           return null !== (Pw = null === (Uw = ww.uPw) || void 0 === Uw ? void 0 : Uw.call(ww)) && void 0 !== Pw ? Pw : []
-         }))
+       toAudioBuffer() {
+         if (this._closed) throw new Error("AudioSample is closed.");
+         const OO = new AudioBuffer({
+             numberOfChannels: this.numberOfChannels,
+             length: this.numberOfFrames,
+             sampleRate: this.sampleRate
+           }),
+           DO = new Float32Array(this.allocationSize({
+             planeIndex: 0,
+             format: "f32-planar"
+           }) / 4);
+         for (let MO = 0; MO < this.numberOfChannels; MO++) this.copyTo(DO, {
+           planeIndex: MO,
+           format: "f32-planar"
+         }), OO.copyToChannel(DO, MO);
+         return OO
```

#### 73. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L615-L619` → after: `L7861-L7865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7861-L7865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7861-L7865) · [Before (L615-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L615-L619)

```diff
-       sunShadowsHeld() {
-         return this.callCore(Jw, null, (ww => {
-           var Pw, Uw;
-           return null !== (Pw = null === (Uw = ww.DPw) || void 0 === Uw ? void 0 : Uw.call(ww)) && void 0 !== Pw ? Pw : null
-         }))
+       setTimestamp(OO) {
+         if (!Number.isFinite(OO)) throw new TypeError("newTimestamp must be a number.");
+         this.timestamp = OO
+       } [Symbol.dispose]() {
+         this.close()
```

#### 74. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L621-L625` → after: `L7867-L7887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7867-L7887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7867-L7887) · [Before (L621-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L621-L625)

```diff
-       shaderPackSpotFrames() {
-         return this.callCore(Ww, null, (ww => {
-           var Pw, Uw;
-           return null !== (Pw = null === (Uw = ww.PPw) || void 0 === Uw ? void 0 : Uw.call(ww)) && void 0 !== Pw ? Pw : null
-         }))
+       static * _fromAudioBuffer(OO, DO) {
+         if (!(OO instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
+         const MO = OO.numberOfChannels,
+           TO = OO.sampleRate,
+           SO = OO.length,
+           HO = Math.floor(24e4 / MO);
+         let IO = 0,
+           uO = SO;
+         for (; uO > 0;) {
+           const SO = Math.min(HO, uO),
+             kO = new Float32Array(MO * SO);
+           for (let DO = 0; DO < MO; DO++) OO.copyFromChannel(kO.subarray(DO * SO, (DO + 1) * SO), DO, IO);
+           yield new YO({
+             format: "f32-planar",
+             sampleRate: TO,
+             numberOfFrames: SO,
+ ... (5 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L627-L632` → after: `L7889-L7910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7889-L7910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7889-L7910) · [Before (L627-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L627-L632)

```diff
-       callCore(ww, Pw, Uw) {
-         if (this.stopped) return Pw;
-         try {
-           return Uw(this.core)
-         } catch (Fw) {
-           return this.crash(ww, Fw), Pw
+       static fromAudioBuffer(OO, DO) {
+         if (!(OO instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
+         const MO = OO.numberOfChannels,
+           TO = OO.sampleRate,
+           SO = OO.length,
+           HO = Math.floor(24e4 / MO);
+         let IO = 0,
+           uO = SO;
+         const kO = [];
+         for (; uO > 0;) {
+           const SO = Math.min(HO, uO),
+             aO = new Float32Array(MO * SO);
+           for (let DO = 0; DO < MO; DO++) OO.copyFromChannel(aO.subarray(DO * SO, (DO + 1) * SO), DO, IO);
+           const QO = new YO({
+             format: "f32-planar",
+             sampleRate: TO,
+ ... (6 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L635-L676` → after: `L7914-L8004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR7914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L7914-L8004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L7914-L8004) · [Before (L635-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L635-L676)

```diff
-       readEvents(ww) {
-         this.netOffsets.length = 0;
-         const Pw = this.headerView(),
-           Uw = Pw[Fw.hb.EventsPtr],
-           Dw = Pw[Fw.hb.EventsLen];
-         if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === Dw) return yw;
-         const uw = [],
-           jw = this.memory().buffer;
-         if (Uw % 4 !== 0 || Uw + Dw > jw.byteLength) return this.crash(Cw, `events of ${Dw} bytes at ${Uw} outside ${jw.byteLength} bytes of memory`), yw;
-         const pw = new DataView(jw, Uw, Dw),
-           ow = this.rings.net,
-           Lw = (Pw, Uw) => Pw + Uw <= ww ? ow.copyWritten(Pw, Uw) : null;
-         let Kw = 0;
-         for (; Kw < Dw;) {
-           const ww = Kw + Fw.T,
-             Pw = ww <= Dw ? pw.getUint32(Kw, !0) : -1,
- ... (26 more removed lines; see GitHub link above)
+     }
+     const WO = OO => {
+         switch (OO) {
+           case "u8":
+           case "u8-planar":
+             return 1;
+           case "s16":
+           case "s16-planar":
+             return 2;
+           case "s32":
+           case "s32-planar":
+           case "f32":
+           case "f32-planar":
+             return 4;
+           default:
+             throw new Error("Unknown AudioSampleFormat")
+ ... (75 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L678-L736` → after: `L8006-L8034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8006-L8034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L8006-L8034) · [Before (L678-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L678-L736)

```diff
-             null === (tw = (ew = this.handlers).onCoreErrors) || void 0 === tw || tw.call(ew, Pw, mw(1 + 2 * ww))
-           } else if (Mw === Fw.U.RenderReload) {
-             var Qw, hw;
-             if (ow !== Fw.Sc.BYTES) return this.crash(Cw, `RenderReload at ${Kw} of ${ow} bytes`), yw;
-             null === (Qw = (hw = this.handlers).onRenderReload) || void 0 === Qw || Qw.call(hw, mw(0), mw(1), mw(2))
-           } else if (Mw === Fw.U.JoinPreloadEnded) {
-             var Ew, Zw;
-             if (ow !== Fw.vb.BYTES) return this.crash(Cw, `JoinPreloadEnded at ${Kw} of ${ow} bytes`), yw;
-             null === (Ew = (Zw = this.handlers).onJoinPreloadEnded) || void 0 === Ew || Ew.call(Zw, {
-               chunks: mw(Fw.vb.CHUNKS),
-               bytes: mw(Fw.vb.BYTES_HELD),
-               asked: mw(Fw.vb.ASKED),
-               replaced: mw(Fw.vb.REPLACED),
-               dropped: mw(Fw.vb.DROPPED)
-             })
-           } else if (Mw === Fw.U.Images) {
- ... (43 more removed lines; see GitHub link above)
+             for (let OO = 0; OO < kO; OO++) {
+               QO(DO, OO * gO, aO(HO, OO * LO))
+             }
+           } else {
+             const SO = new ArrayBuffer(kO * HO * LO),
+               zO = (0, TO.Ad)(SO);
+             OO.copyTo(SO, {
+               planeIndex: 0,
+               frameOffset: uO,
+               frameCount: kO,
+               format: MO
+             });
+             for (let OO = 0; OO < kO; OO++) {
+               QO(DO, OO * gO, aO(zO, (OO * HO + IO) * LO))
+             }
+           }
+ ... (13 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L738` → after: `L8036-L8049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8036-L8049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L8036-L8049) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L738)

```diff
-           Kw = ww + (0, Fw.we)(ow)
+         } else {
+           const SO = new ArrayBuffer(kO * HO * LO),
+             IO = (0, TO.Ad)(SO);
+           OO.copyTo(SO, {
+             planeIndex: 0,
+             frameOffset: uO,
+             frameCount: kO,
+             format: MO
+           });
+           for (let OO = 0; OO < kO; OO++)
+             for (let MO = 0; MO < HO; MO++) {
+               const TO = OO * HO + MO;
+               QO(DO, TO * gO, aO(IO, TO * LO))
+             }
```

#### 79. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L740` → after: `L8051-L8068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8051-L8068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L8051-L8068) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L740)

```diff
-         return uw
+       },
+       rO = (OO, DO) => {
+         const MO = OO.allocationSize({
+             format: DO,
+             planeIndex: 0
+           }),
+           TO = new ArrayBuffer(MO);
+         return OO.copyTo(TO, {
+           format: DO,
+           planeIndex: 0
+         }), new YO({
+           data: TO,
+           format: DO,
+           numberOfChannels: OO.numberOfChannels,
+           sampleRate: OO.sampleRate,
+           timestamp: OO.timestamp,
+ ... (2 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L742-L749` → after: `L8070-L8116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8070-L8116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L8070-L8116) · [Before (L742-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L742-L749)

```diff
-       takeSends(ww) {
-         this.atSendsStop = !0;
-         try {
-           ww()
-         } catch (Pw) {
-           this.crashOn(Bw, Pw)
-         } finally {
-           this.atSendsStop = !1
+   },
+   42673: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => IO,
+       f: () => aO,
+       g: () => HO,
+       h: () => kO
+     });
+     const TO = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
+       SO = /^WEBVTT(.|\n)*?\n{2}/,
+       HO = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
+     class IO {
+       constructor(OO) {
+         this.preambleText = null, this.preambleEmitted = !1, this.options = OO
+       }
+       parse(OO) {
+ ... (31 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L753-L757` → after: `L8119-L8131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8119-L8131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L8119-L8131) · [Before (L753-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L753-L757)

```diff
-       forEachNetOut(ww) {
-         this.forEachOut(Aw, "net-out", Fw.hb.NetOutPtr, Fw.hb.NetOutLen, Fw.bc, 0, ((Pw, Uw, Dw, uw) => {
-           const jw = (0, Fw.le)(Uw);
-           jw === Fw.cc.Frame ? ww((0, Fw.ie)(Uw), Dw) : this.crash(Aw, `net-out record at ${uw} is kind ${jw}, not a frame`)
-         }))
+     }
+     const uO = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
+       kO = OO => {
+         const DO = uO.exec(OO);
+         if (!DO) throw new Error("Expected match.");
+         return 36e5 * Number(DO[1] || "0") + 6e4 * Number(DO[2]) + 1e3 * Number(DO[3]) + Number(DO[4])
+       },
+       aO = OO => {
+         const DO = Math.floor(OO / 36e5),
+           MO = Math.floor(OO % 36e5 / 6e4),
+           TO = Math.floor(OO % 6e4 / 1e3),
+           SO = OO % 1e3;
+         return DO.toString().padStart(2, "0") + ":" + MO.toString().padStart(2, "0") + ":" + TO.toString().padStart(2, "0") + "." + SO.toString().padStart(3, "0")
```

#### 82. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L759-L764` → after: `L8133-L8147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8133-L8147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L8133-L8147) · [Before (L759-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L759-L764)

```diff
-       forEachWorkerOut(ww) {
-         this.forEachOut(lw, "worker-out", Fw.hb.WorkerOutPtr, Fw.hb.WorkerOutLen, Fw.Ed, 4, ((Pw, Uw, Dw, uw) => {
-           const jw = 255 & Pw,
-             pw = jw === Fw.Sd.Init ? this.initOf(Dw, uw) : Dw;
-           null !== pw && ww(jw, Pw >>> 8 & 16777215, pw)
-         }))
+   },
+   42684: (OO, DO, MO) => {
+     var TO;
+     MO.d(DO, {
+       d: () => aO,
+       f: () => QO,
+       j: () => gO,
+       n: () => IO
+     });
+     var SO = MO(42689),
+       HO = MO(42614);
+     "undefined" !== typeof(TO || (TO = MO.t(SO, 2))) && (TO || (TO = MO.t(SO, 2)));
+     class IO extends HO.m {
+       constructor() {
+         super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
```

#### 83. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L766-L807` → after: `L8149-L8189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8149-L8189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L8149-L8189) · [Before (L766-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L766-L807)

```diff
-       initOf(ww, Pw) {
-         const Uw = this.memory().buffer;
-         if (ww.byteLength !== Fw.jb) return this.crash(lw, `worker-out Init record at ${Pw} is ${ww.byteLength} bytes, not a view`), null;
-         const Dw = new DataView(ww.buffer, ww.byteOffset, Fw.jb),
-           uw = Dw.getUint32(0, !0),
-           jw = Dw.getUint32(4, !0);
-         return uw + jw > Uw.byteLength ? (this.crash(lw, `worker-out Init record at ${Pw} names ${jw} bytes at ${uw} outside ${Uw.byteLength} bytes of memory`), null) : new Uint8Array(Uw, uw, jw)
-       }
-       forEachOut(ww, Pw, Uw, Dw, uw, jw, pw) {
-         if (!this.headerReadable()) return;
-         const ow = this.headerView(),
-           Lw = ow[Uw],
-           Kw = ow[Dw];
-         if (0 === Kw) return;
-         const tw = this.memory().buffer;
-         if (Lw % 4 !== 0 || Lw + Kw > tw.byteLength) return void this.crash(ww, `${Pw} of ${Kw} bytes at ${Lw} outside ${tw.byteLength} bytes of memory`);
- ... (26 more removed lines; see GitHub link above)
+       _setMonotonicity(OO) {
+         !1 !== this._monotonicity && (this._monotonicity = OO)
+       }
+       _dispatchWrite(OO, DO) {
+         this.onwrite?.(OO, DO), this._emit("write", {
+           start: OO,
+           end: DO
+         })
+       }
+       slice(OO) {
+         if (!Number.isInteger(OO) || OO < 0) throw new TypeError("offset must be a non-negative integer.");
+         return new LO(this, OO)
+       }
+     }
+     const uO = 65536,
+       kO = 2 ** 32;
+ ... (25 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L810-L811` → after: `L8192-L8194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8192-L8194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L8192-L8194) · [Before (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L810-L811)

```diff
-       crashOn(ww, Pw) {
-         Pw instanceof Dw.e ? this.crash(Cw, Pw.message) : this.crash(ww, Pw)
+       _start() {}
+       _write(OO, DO) {
+         this._ensureSize(DO + OO.byteLength), this._bytes.set(OO, DO), this._maxPos = Math.max(this._maxPos, DO + OO.byteLength), this._dispatchWrite(DO, DO + OO.byteLength)
```

#### 85. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L813-L814` → after: `L8196-L8198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8196-L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L8196-L8198) · [Before (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L813-L814)

```diff
-       retire() {
-         this.stopped = !0
+       async _flush() {}
+       async _finalize() {
+         this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
```

#### 86. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L816-L821` → after: `L8200-L8202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8200-L8202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L8200-L8202) · [Before (L816-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L816-L821)

```diff
-       crash(ww, Pw) {
-         this.stopped || (this.stopped = !0, this.handlers.onCrash({
-           site: ww,
-           error: Pw,
-           header: this.lastHeader
-         }))
+       async _close() {}
+       _getSlice(OO, DO) {
+         return this._bytes.slice(OO, DO)
```

#### 87. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L823-L824` → after: `L8204-L8208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8204-L8208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L8204-L8208) · [Before (L823-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L823-L824)

```diff
-       headerWord(ww) {
-         return this.headerReadable() ? this.headerView()[ww] : 0
+     }
+     class QO extends IO {
+       _start() {}
+       _write(OO, DO) {
+         this._dispatchWrite(DO, DO + OO.byteLength)
```

#### 88. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L826-L827` → after: `L8210-L8212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8210-L8212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L8210-L8212) · [Before (L826-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L826-L827)

```diff
-       headerReadable() {
-         return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
+       async _flush() {}
+       async _finalize() {
+         this._emit("finalized")
```

#### 89. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L829-L831` → after: `L8214-L8218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8214-L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L8214-L8218) · [Before (L829-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L829-L831)

```diff
-       readLoadCounts(ww) {
-         const Pw = this.loadCountWords();
-         return null !== Pw && (ww.chunksReceived = Pw[Fw.Eb.ChunksReceived], ww.chunksCancelled = this.headerView()[Fw.hb.ChunksCancelled], ww.chunksStored = Pw[Fw.Eb.ChunksStored], ww.jobsSent = Pw[Fw.Eb.JobsSent], ww.jobsDone = Pw[Fw.Eb.JobsDone], ww.jobsInFlight = Pw[Fw.Eb.Job … [truncated]
+       async _close() {}
+     }
+     class LO extends IO {
+       constructor(OO, DO) {
+         super(), this._baseTarget = OO, this._offset = DO
```

#### 90. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L833-L836` → after: `L8220-L8222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8220-L8222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L8220-L8222) · [Before (L833-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L833-L836)

```diff
-       readViewQueuedPrograms() {
-         var ww, Pw;
-         const Uw = null !== (ww = null === (Pw = this.loadCountWords()) || void 0 === Pw ? void 0 : Pw[Fw.Eb.ViewQueuedPrograms]) && void 0 !== ww ? ww : 0;
-         return 0 === Uw ? null : Uw - 1
+       _start() {}
+       _write(OO, DO) {
+         this._baseTarget._write(OO, this._offset + DO), this._dispatchWrite(DO, DO + OO.byteLength)
```

#### 91. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L838-L840` → after: `L8224-L8225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8224-L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L8224-L8225) · [Before (L838-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L838-L840)

```diff
-       readFirstViewWait(ww, Pw) {
-         const Uw = this.loadCountWords();
-         return null === Uw ? null : [Uw[Fw.Eb.FirstViewLinkMs], Uw[Fw.Eb.FirstViewTerrainMs], Uw[Fw.Eb.FirstViewHeldMs], Uw[Fw.Eb.FirstViewOtherMs], Uw[Fw.Eb.FirstViewGaps], Uw[Fw.Eb.FirstViewGapMs], ww, Pw]
+       _flush() {
+         return this._baseTarget._flush()
```

#### 92. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L842-L847` → after: `L8227-L8228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8227-L8228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L8227-L8228) · [Before (L842-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L842-L847)

```diff
-       loadCountWords() {
-         if (this.stopped || null === this.lastHeader) return null;
-         const ww = this.core.Oe();
-         if (0 === ww) return null;
-         const Pw = this.memory().buffer;
-         return Pw !== this.loadCountsBuffer && (this.loadCountsBuffer = Pw, this.loadCounts = new Uint32Array(Pw, ww, Fw.yb)), this.loadCounts
+       async _finalize() {
+         this._emit("finalized")
```

#### 93. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L849-L851` → after: `L8230-L8232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8230-L8232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L8230-L8232) · [Before (L849-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L849-L851)

```diff
-       headerView() {
-         const ww = this.memory().buffer;
-         return ww !== this.headerBuffer && (this.headerBuffer = ww, this.header = new Uint32Array(ww, this.core.sE(), Fw.db)), this.header
+       async _close() {}
+       _setMonotonicity(OO) {
+         super._setMonotonicity(OO), this._baseTarget._setMonotonicity(OO)
```

#### 94. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L854-L870` → after: `L8235-L8238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8235-L8238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L8235-L8238) · [Before (L854-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L854-L870)

```diff
-   },
-   41437: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => jw,
-       g: () => uw
-     });
-     var Fw = Uw(7592);
-     let Dw = null;
- 
-     function uw(ww) {
-       Dw = {
-         scanned: !1
-       };
-       try {
-         return ww()
-       } finally {
- ... (1 more removed lines; see GitHub link above)
+     class gO {
+       constructor(OO, DO) {
+         if (this.rootPath = OO, this.getTarget = DO, "string" !== typeof OO) throw new TypeError("rootPath must be a string.");
+         if ("function" !== typeof DO) throw new TypeError("getTarget must be a function.")
```

#### 95. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L881` → after: `L8242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L8242) · [Before (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L881)

```diff
-   41570: (ww, Pw, Uw) => {
+   42664: (OO, DO, MO) => {
```

#### 96. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L885-L889` → after: `L8246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L8246) · [Before (L885-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L885-L889)

```diff
-     const Fw = {
-       webgpu: "rust_webgpu",
-       webgl: "rust_webgl2",
-       webgl1: "rust_webgl1"
-     }
+     const TO = "Mediabunny v1.61.3"
```

#### 97. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L891` → after: `L8248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L8248) · [Before (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L891)

```diff
-   41510: (ww, Pw, Uw) => {
+   42681: (OO, DO, MO) => {
```

#### 98. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L893-L895` → after: `L8250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L8250) · [Before (L893-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L893-L895)

```diff
-       b: () => ow,
-       c: () => uw,
-       g: () => jw
+       c: () => SO
```

#### 99. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L897-L907` → after: `L8252-L8281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8252-L8281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L8252-L8281) · [Before (L897-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L897-L907)

```diff
-     var Fw = Uw(5715),
-       Dw = Uw(5708);
- 
-     function uw(ww, Pw) {
-       if (void 0 === ww.builtIn) return function(ww, Pw) {
-         const Uw = ww.filter((ww => (0, Fw.q)([ww], Pw))),
-           Dw = ww => Uw.some((Pw => Pw[ww]));
-         return {
-           sceneDepth: Dw("sceneDepth"),
-           sunShadow: Dw("sunShadow"),
-           airShadow: Dw("airShadow")
+     var TO = MO(42614);
+     class SO {
+       constructor(OO, DO) {
+         if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, OO._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
+         this.target = OO, OO._setMonotonicity(DO), OO._writerAcquired = !0
+       }
+       start() {
+         (0, TO.Q)(!this.started), this.target._start(), this.started = !0
+       }
+       write(OO) {
+         (0, TO.Q)(this.started && !this.finalized), this.maybeTrackWrites(OO), this.target._write(OO, this.pos), this.pos += OO.byteLength
+       }
+       seek(OO) {
+         this.pos = OO
+       }
+       getPos() {
+ ... (14 more added lines; see GitHub link above)
```

#### 100. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L909-L913` → after: `L8283-L8290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8283-L8290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L8283-L8290) · [Before (L909-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L909-L913)

```diff
-       }(ww.variants, Pw);
-       return {
-         sceneDepth: (0, Dw.o)(Pw) && Dw.e[ww.builtIn].sceneDepth,
-         sunShadow: !1,
-         airShadow: !1
+         const MO = DO + OO.byteLength - this.trackedStart;
+         let TO = this.trackedWrites.byteLength;
+         for (; TO < MO;) TO *= 2;
+         if (TO !== this.trackedWrites.byteLength) {
+           const OO = new Uint8Array(TO);
+           OO.set(this.trackedWrites, 0), this.trackedWrites = OO
+         }
+         this.trackedWrites.set(OO, DO - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, DO + OO.byteLength)
```

#### 101. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L915-L955` → after: `L8292-L8293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8292-L8293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L8292-L8293) · [Before (L915-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L915-L955)

```diff
-     }
- 
-     function jw(ww, Pw) {
-       return Pw && function(ww) {
-         return pw.test(ww)
-       }(ww) ? `${ww}_spot` : ww
-     }
-     const pw = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);
- 
-     function ow(ww) {
-       if (void 0 === ww.builtIn) return "compiled";
-       const Pw = ww.plantless ? "builtin_plantless" : "builtin",
-         Uw = (0, Dw.k)(ww.builtIn);
-       return 0 === Uw ? Pw : `${Pw}_levers${Uw}`
-     }
-   },
- ... (25 more removed lines; see GitHub link above)
+       startTrackingWrites() {
+         this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
```

#### 102. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L957-L970` → after: `L8295-L8302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8295-L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/310.js#L8295-L8302) · [Before (L957-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/310.js#L957-L970)

```diff
-     }
-     const ow = 500;
- 
-     function Lw(ww) {
-       let Pw = "[object Object]";
-       try {
-         Pw = String(ww)
-       } catch {}
-       if ("[object Object]" !== Pw) return Pw;
-       try {
-         var Uw, Fw;
-         return null !== (Uw = null === (Fw = JSON.stringify(ww)) || void 0 === Fw ? void 0 : Fw.slice(0, ow)) && void 0 !== Uw ? Uw : Pw
-       } catch {
-         return Pw
+       stopTrackingWrites() {
+         if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
+         const OO = {
+           data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
+           start: this.trackedStart,
+           end: this.trackedEnd
+         };
+         return this.trackedWrites = null, OO
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/311.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/311.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab)

#### 1. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/311.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/311.js#L4)

```diff
-   41131: (ww, Pw, Uw) => {
+   45753: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/311.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/311.js#L6-L10)

```diff
-       ITEM_FILES_WITHOUT_SPRITE: () => pw,
-       ITEM_SPRITES: () => uw,
-       ITEM_SPRITES_WITHOUT_FILE: () => jw,
-       ITEM_SPRITE_RUNS: () => Dw,
-       MAX_SPRITE_ITEM_ID: () => Fw
+       default: () => HO
```

#### 3. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L12-L16` → after: `L8-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/311.js#L8-L37) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/311.js#L12-L16)

```diff
-     const Fw = 10404,
-       Dw = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       uw = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       jw = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       pw = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     var TO = MO(41154),
+       SO = MO.n(TO);
+ 
+     function HO() {
+       return SO()('/*! For license information please see replayMoments.worker.63743e73.worker.js.LICENSE.txt */\n(()=>{var OO={11:(OO,DO,MO)=>{var TO=MO(15),SO=MO(27);OO.exports={Protocol:TO.Service,assemble:TO.assembleProtocol},SO.copyOwnProperties(TO,OO.exports)},15:(OO,DO,MO) … [truncated]
+     }
+   },
+   41154: OO => {
+     OO.exports = function(OO, DO, MO, TO) {
+       var SO = self || window;
+       try {
+         try {
+           var HO;
+           try {
+             HO = new SO.Blob([OO])
+           } catch (aO) {
+ ... (14 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/312.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/312.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986)

#### 1. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/312.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/312.js#L4)

```diff
-   41167: (ww, Pw, Uw) => {
+   66316: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/312.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/312.js#L6)

```diff
-       rasterNametag: () => jw
+       loadGlbAsset: () => RD,
+       loadGlbTree: () => AD
```

#### 3. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L8-L11` → after: `L9-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L9-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/312.js#L9-L365) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/312.js#L8-L11)

```diff
-     var Fw = Uw(41169),
-       Dw = Uw(41175),
-       uw = Uw(41250);
-     async function jw(ww) {
+     var TO = MO(43232),
+       SO = MO(761),
+       HO = MO(1510);
+ 
+     function IO(OO) {
+       return (0, SO.isThroughDiscordProxy)() ? `https://${HO.e.discordDomain}/${OO.href}` : OO.href
+     }
+     const uO = {
+       scriptUrl: IO(new MO.U(MO(66324))),
+       wasmBinaryUrl: IO(new MO.U(MO(66332)))
+     };
+     var kO = MO(3338),
+       aO = MO(41154),
+       QO = MO.n(aO);
+ 
+     function LO() {
+ ... (341 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L13-L33` → after: `L367-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L367-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/312.js#L367-L512) · [Before (L13-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/312.js#L13-L33)

```diff
-       await uw.k.load();
-       const Uw = {
-           name: ww.name,
-           info: null,
-           colour: null !== (Pw = ww.nameColour) && void 0 !== Pw ? Pw : "default",
-           ranks: ww.ranks,
-           effects: [],
-           health: null,
-           rK: null,
-           hideNameSeed: null,
-           player: !ww.isYou && void 0 === ww.relation
-         },
-         jw = document.createElement("canvas");
-       jw.getContext("2d", {
-         willReadFrequently: !0
-       });
- ... (5 more removed lines; see GitHub link above)
+       const TO = null !== (MO = dO.get(OO)) && void 0 !== MO ? MO : DO(OO);
+       return dO.set(OO, TO), TO
+     }
+ 
+     function hO(OO) {
+       const DO = OO.bufferView,
+         MO = 5125 === OO.componentType ? Uint32Array : Uint16Array,
+         TO = DO.bytes.buffer,
+         SO = DO.bytes.byteOffset + (OO.byteOffset || 0);
+       return SO % MO.BYTES_PER_ELEMENT !== 0 ? new MO(TO.slice(SO, SO + OO.count * MO.BYTES_PER_ELEMENT), 0) : new MO(TO, SO, OO.count)
+     }
+ 
+     function rO(OO, DO) {
+       if (OO.min && OO.max) return [new Float64Array(OO.min), new Float64Array(OO.max)];
+       const MO = DO.find((OO => {
+           let {
+ ... (130 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L60-L62` → after: `L518-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/312.js#L518-L520) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/312.js#L60-L62)

```diff
-         canvas: Uw,
-         x: Fw,
-         width: Dw
+         translation: MO,
+         rotation: TO,
+         scale: SO
```

#### 6. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L64-L124` → after: `L522-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L522-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/312.js#L522-L541) · [Before (L64-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/312.js#L64-L124)

```diff
-       if (0 === Dw || 0 === Uw.height) return null;
-       if (Qw ??= document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         }), null === Qw) return null;
-       const uw = Qw.canvas;
-       uw.height = Math.min(Uw.height, Pw), uw.width = Math.max(1, Math.round(Dw * uw.height / Uw.height));
-       const jw = Qw;
-       return jw.imageSmoothingQuality = "high", jw.drawImage(Uw, Fw, 0, Dw, Uw.height, 0, 0, uw.width, uw.height), {
-         cols: uw.width,
-         rows: uw.height,
-         pixels: jw.getImageData(0, 0, uw.width, uw.height).data
-       }
-     }
-     var Ew = Uw(824),
-       Zw = Uw(4619);
-     const gw = 30,
- ... (45 more removed lines; see GitHub link above)
+       const HO = new Float32Array(16);
+       return (0, yO.b)(SO, 0, TO, 0, MO, 0, HO), DO && (0, yO.i)(HO, DO, 0, HO), HO
+     }
+     class TD {
+       constructor(OO, DO, MO, TO) {
+         this.model = OO, this.decode = DO, this.fileInfo = MO, this.uniqueRootUrl = TO, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
+         const SO = new Set,
+           HO = (DO, MO) => {
+             const TO = OO.nodes[DO];
+             if (this.parents.has(TO)) throw new YO.i(`/nodes/${DO}: Invalid recursive node hierarchy`);
+             this.parents.set(TO, MO);
+             const IO = null === TO.mesh ? [] : OO.meshes[TO.mesh].primitives,
+               uO = IO.map((OO => {
+                 const DO = IO.length > 1;
+                 return {
+                   name: DO ? `${tO(TO)}_primitive${OO.index}` : tO(TO),
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L126-L188` → after: `L543-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L543-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/312.js#L543-L547) · [Before (L126-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/312.js#L126-L188)

```diff
-               }))
-             };
-             Uw()
-           })));
-         var Fw, Dw, jw, pw;
-         return !Pw || nw || sw || (sw = !0, Uw(!0)), Pw
-       };
-       return Qw.ready.then((() => !nw && function(ww, Pw, Uw) {
-         for (const jw of Ew.o) {
-           var Fw;
-           ww.setCosmetic(jw, null !== (Fw = Pw.cosmetics[jw]) && void 0 !== Fw ? Fw : (0, Zw.e)(jw))
-         }
-         const Dw = Promise.all(Ew.o.map((Pw => ww.untilDrawn(Pw)))).then((() => !0)),
-           uw = new Promise((ww => {
-             setTimeout((() => {
-               Uw((() => {
- ... (47 more removed lines; see GitHub link above)
+               }));
+             this.uses.set(TO, uO);
+             const kO = null !== TO.mesh && SO.has(TO.mesh);
+             SO.add(TO.mesh), this.own.set(TO, kO ? [] : uO);
+             for (const OO of TO.children) HO(OO, TO)
```

#### 8. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L190-L193` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/312.js#L549-L550) · [Before (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/312.js#L190-L193)

```diff
-           Pw(gw)
-         },
-         hitMask: () => dw,
-         close: () => {
+         for (const IO of OO.rootNodes) HO(IO, null);
+         this.primitives = OO.nodes.flatMap((OO => {
```

#### 9. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L195` → after: `L552-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L552-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/312.js#L552-L650) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/312.js#L195)

```diff
-           nw = !0, null === (ww = qw) || void 0 === ww || ww(), Qw.close()
+           return null !== (DO = this.own.get(OO)) && void 0 !== DO ? DO : []
+         }))
+       }
+       decodeGeometries() {
+         const OO = new Map;
+         return Promise.all(this.primitives.map((async DO => {
+           const {
+             primitive: MO
+           } = DO, TO = MO.draco;
+           let SO = TO ? OO.get(TO.bufferView.index) : Promise.resolve(cO(MO));
+           SO || (SO = lO(MO, this.decode).then((OO => BO(MO, OO))), OO.set(TO.bufferView.index, SO)), DO.geometry = await SO
+         })))
+       }
+       parentOf(OO) {
+         var DO;
+         return null !== (DO = this.parents.get(OO)) && void 0 !== DO ? DO : null
+ ... (83 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L201-L210` → after: `L806-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L806-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/312.js#L806-L809) · [Before (L201-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/312.js#L201-L210)

```diff
-       return new Promise((Uw => {
-         const Fw = Dw => {
-           (0, uw.e)((() => {
-             if (!Pw()) return void Uw(null);
-             const uw = ww.isConnected ? (0, Lw.j)((0, Lw.d)(ww)) : null;
-             null !== uw || Dw <= 1 || !ww.isConnected ? Uw(uw) : Fw(Dw - 1)
-           }))
-         };
-         Fw(gw)
-       }))
+       OO.metadata = OO.metadata || {};
+       const MO = OO._internalMetadata = OO._internalMetadata || {},
+         TO = MO.Uy = MO.Uy || {};
+       (TO.pointers = TO.pointers || []).push(DO)
```

#### 11. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L221-L224` → after: `L812-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L812-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/312.js#L812-L816) · [Before (L221-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/312.js#L221-L224)

```diff
-     function uw(ww, Pw, Uw) {
-       let [uw, jw] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ww, Pw], pw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Fw, ow = Math.min(Number.isFinite(Uw) && Uw > 0 ? Uw : 1, Dw);
-       const Lw = Math.max(0, uw, ww) * Math.max(0, jw, Pw) * ow * ow;
-       return Lw > pw && (ow *= Math.sqrt(pw / Lw)), [Math.max(1, Math.floor(Math.max(0, ww) * ow)), Math.max(1, Math.floor(Math.max(0, Pw) * ow))]
+     function CD(OO, DO) {
+       if (DO && Object.keys(DO).length > 0) {
+         const MO = OO.metadata = OO.metadata || {};
+         (MO.Uy = MO.Uy || {}).extras = DO
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/313.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/313.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333)

#### 1. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/313.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/313.js#L4-L7)

```diff
-   43979: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => jw,
-       f: () => uw
+   66335: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       default: () => HO
```

#### 2. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9-L10` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/313.js#L8-L9) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/313.js#L9-L10)

```diff
-     var Fw = Uw(3040),
-       Dw = Uw(810);
+     var TO = MO(41154),
+       SO = MO.n(TO);
```

#### 3. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L12-L19` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/313.js#L11-L12) · [Before (L12-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/313.js#L12-L19)

```diff
-     function uw(ww, Pw) {
-       return null !== ww.gameSource && (0, Fw.k)(Pw, ww.gameSource)
-     }
- 
-     function jw(ww, Pw) {
-       if (null === ww.gameSource || "" === ww.gameSource || null === Pw) return !0;
-       const Uw = (0, Dw.j)(Pw) ? (0, Dw.s)(Pw) : null;
-       return null !== Uw && uw(ww, Uw)
+     function HO() {
+       return SO()('/*! For license information please see kq0h7.procGen.worker.733b1ffa.worker.js.LICENSE.txt */\n(()=>{var OO={65:OO=>{const DO="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,MO=()=>DO.now(),TO=OO=>OO===1/0||(OO=> … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L22-L36` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/313.js#L15-L17) · [Before (L22-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/313.js#L22-L36)

```diff
-   43923: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       d: () => pw
-     });
-     var Fw = Uw(785),
-       Dw = Uw(43931),
-       uw = Uw(41545);
-     async function jw(ww) {
-       const Pw = await (0, Dw.g)({
-         Helmet: Uw(43934),
-         Chestplate: Uw(43940),
-         Gauntlets: Uw(43948),
-         Leggings: Uw(43956),
-         Boots: Uw(43962)
-       } [Fw.b[ww]]);
+   41154: OO => {
+     OO.exports = function(OO, DO, MO, TO) {
+       var SO = self || window;
```

#### 5. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L68-L322` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/313.js#L20) · [Before (L68-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/313.js#L68-L322)

```diff
-           ow = await createImageBitmap(pw, {
-             premultiplyAlpha: "none",
-             colorSpaceConversion: "none"
-           })
-         } catch (Lw) {
-           throw new Dw.e("decode", `grayscale armour ${Fw.b[ww]}`, {
-             cause: Lw
-           })
-         }
-         return {
-           id: this.register(ow),
-           width: Uw,
-           height: uw
-         }
-       }
-       part(ww) {
- ... (239 more removed lines; see GitHub link above)
+           var HO;
```

#### 6. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L324` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/313.js#L22) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/313.js#L324)

```diff
-             Uw = dw(await this.fetchFile(Fw))
+             HO = new SO.Blob([OO])
```

#### 7. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L326-L328` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/313.js#L24) · [Before (L326-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/313.js#L326-L328)

```diff
-             throw new jw.e("fetch", Fw, {
-               cause: Dw
-             })
+             (HO = new(SO.BlobBuilder || SO.WebKitBlobBuilder || SO.MozBlobBuilder || SO.MSBlobBuilder)).append(OO), HO = HO.getBlob()
```

#### 8. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L330-L556` → after: `L26-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/313.js#L26-L29) · [Before (L330-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/313.js#L330-L556)

```diff
-           this.glbTakenCount.get(ww.word) === Pw && this.glbImages.set(ww.word, Uw)
-         }
-         const Fw = null === (Pw = Uw) || void 0 === Pw ? void 0 : Pw[ww.index];
-         if (!Fw) throw new jw.e("decode", `image ${ww.index} of file ${2147483647&ww.word}`, {
-           cause: null
-         });
-         return Fw
-       }
-     }
- 
-     function Ww(ww) {
-       let {
-         kind: Pw,
-         index: Uw,
-         word: Fw
-       } = ww;
- ... (211 more removed lines; see GitHub link above)
+           var IO = SO.URL || SO.webkitURL,
+             uO = IO.createObjectURL(HO),
+             kO = new SO[DO](uO, MO);
+           return IO.revokeObjectURL(uO), kO
```

#### 9. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L558` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/313.js#L31) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/313.js#L558)

```diff
-           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", Fw), window.onbeforeunload = null
+           return new SO[DO]("data:application/javascript,".concat(encodeURIComponent(OO)), MO)
```

#### 10. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L824-L881` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/313.js#L34-L35) · [Before (L824-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/313.js#L824-L881)

```diff
-         throw new Lw("fetch", ww, {
-           cause: Uw
-         })
-       }
-     }
-     let ew = null;
- 
-     function Qw(ww) {
-       ew = ww
-     }
-     async function hw(ww, Pw, Uw) {
-       const Fw = ew,
-         Dw = null === Fw ? 0 : performance.now();
-       let uw, jw = 0;
-       try {
-         const Pw = new Blob([ww.slice()], {
- ... (42 more removed lines; see GitHub link above)
+         if (!TO) throw Error("Inline worker is not supported");
+         return new SO[DO](TO, MO)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/314.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/314.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65)

#### 1. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L4-L11` → after: `L4-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L4-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/314.js#L4-L219) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/314.js#L4-L11)

```diff
-   41167: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       rasterNametag: () => jw
-     });
-     var Fw = Uw(41169),
-       Dw = Uw(41175),
-       uw = Uw(41250);
-     async function jw(ww) {
+   44190: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => HO,
+       e: () => IO
+     });
+     var TO = MO(2612);
+     let SO = !1;
+ 
+     function HO() {
+       SO = !0
+     }
+ 
+     function IO() {
+       SO && (SO = !1, (0, TO.b)())
+     }
+   },
+ ... (200 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L13-L23` → after: `L221-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L221-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/314.js#L221-L544) · [Before (L13-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/314.js#L13-L23)

```diff
-       await uw.k.load();
-       const Uw = {
-           name: ww.name,
-           info: null,
-           colour: null !== (Pw = ww.nameColour) && void 0 !== Pw ? Pw : "default",
-           ranks: ww.ranks,
-           effects: [],
-           health: null,
-           rK: null,
-           hideNameSeed: null,
-           player: !ww.isYou && void 0 === ww.relation
+       return null === (MO = aO.get(OO)) || void 0 === MO ? void 0 : MO[DO]
+     }(0, IO.n)(TO.ic.NewOtherEntitySettings, (OO => {
+       OO.payloadKind === SO.hc.Msgpack && kO.some((DO => function(OO, DO) {
+         const MO = DO[0];
+         for (let TO = OO.indexOf(MO); - 1 !== TO && TO + DO.length <= OO.length; TO = OO.indexOf(MO, TO + 1)) {
+           let MO = 1;
+           for (; MO < DO.length && OO[TO + MO] === DO[MO];) MO++;
+           if (MO === DO.length) return !0
+         }
+         return !1
+       }(OO.payload, DO))) && function(OO) {
+         if (null === OO || "object" !== typeof OO || null === OO.settings || "object" !== typeof OO.settings) return;
+         const DO = String(OO.eId),
+           MO = OO.settings;
+         let TO = aO.get(DO);
+         for (const SO in MO) {
+ ... (308 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L25-L50` → after: `L546-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L546-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/314.js#L546-L631) · [Before (L25-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/314.js#L25-L50)

```diff
-         jw = document.createElement("canvas");
-       jw.getContext("2d", {
-         willReadFrequently: !0
-       });
-       const [pw, ow] = (0, Dw.d)((0, Dw.e)(Fw.d.Nametag, Uw), jw, !0);
-       return 0 === pw || 0 === ow ? null : {
-         src: jw.toDataURL("image/png"),
-         width: pw,
-         height: ow
-       }
-     }
-   },
-   41179: (ww, Pw, Uw) => {
-     function Fw(ww, Pw, Uw) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ww, Pw).getContext("2d", Uw);
-       const Fw = document.createElement("canvas");
- ... (10 more removed lines; see GitHub link above)
+         targetedBlockPos() {
+           const OO = (0, aO.l)();
+           if (null === OO || uO.q.targetBlockId(OO.api.apiView, 0) === uO.Uc) return null;
+           for (let DO = 0; DO < 3; DO++) iO[DO] = uO.q.targetBlock(OO.api.apiView, 0, DO);
+           return iO
+         }
+       }
+   },
+   41160: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => TO,
+       d: () => SO,
+       f: () => HO
+     });
+     const TO = 1024,
+       SO = 1024 * TO;
+ ... (70 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/315.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/315.js` (86 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b)

#### 1. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L4` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L4-L19) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L4)

```diff
-   44437: (ww, Pw, Uw) => {
+   41232: (OO, DO, MO) => {
+     function TO(OO, DO, MO) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(OO, DO).getContext("2d", MO);
+       const TO = document.createElement("canvas");
+       return TO.width = OO, TO.height = DO, TO.getContext("2d", MO)
+     }
+ 
+     function SO(OO, DO) {
+       return OO.getContext("2d", DO)
+     }
+     MO.d(DO, {
+       b: () => SO,
+       c: () => TO
+     })
+   },
+   41504: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L8-L11` → after: `L23-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L23-L26) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L8-L11)

```diff
-     var Fw = Uw(38047),
-       Dw = Uw(2652),
-       uw = Uw(5144);
-     const jw = 1e3;
+     const TO = 1 << 20,
+       SO = 1 << 21,
+       HO = 1024,
+       IO = 2048;
```

#### 3. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L13-L27` → after: `L28-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L28-L32) · [Before (L13-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L13-L27)

```diff
-     function pw(ww) {
-       let Pw;
-       const Uw = () => {
-           clearTimeout(Pw);
-           const ww = (0, uw.A)(),
-             Uw = (0, Fw.i)(ww);
-           null !== Uw && (Pw = setTimeout(pw, Math.min(Uw - ww + jw, Dw.d)))
-         },
-         pw = () => {
-           ww(), Uw()
-         },
-         ow = (0, uw.r)(pw);
-       return Uw(), () => {
-         clearTimeout(Pw), ow()
-       }
+     function uO(OO, DO, MO) {
+       const uO = OO + TO,
+         kO = DO + HO,
+         aO = MO + TO;
+       return uO < 0 || uO >= SO || aO < 0 || aO >= SO || kO < 0 || kO >= IO ? -1 : (uO * SO + aO) * IO + kO
```

#### 4. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L30` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L35) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L30)

```diff
-   44431: (ww, Pw, Uw) => {
+   41500: (OO, DO, MO) => {
```

#### 5. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L33-L34` → after: `L38-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L38-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L38-L83) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L33-L34)

```diff
-       d: () => jw,
-       g: () => Dw
+       f: () => IO,
+       g: () => SO,
+       i: () => HO,
+       l: () => QO,
+       n: () => aO,
+       q: () => kO,
+       u: () => uO
+     });
+     MO(5639);
+     MO(41504);
+ 
+     function TO(OO) {}
+ 
+     function SO(OO) {}
+ 
+     function HO(OO) {}
+ ... (30 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L36` → after: `L85-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L85-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L85-L183) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L36)

```diff
-     var Fw = Uw(41190);
+     var TO = MO(7734),
+       SO = MO(41494),
+       HO = (MO(41500), MO(6));
+     class IO {
+       constructor(OO, DO) {
+         this.memory = OO, this.access = DO, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new HO.k(0), this.f32 = new HO.f(0), this.u8 = new HO.b(0), this.dataView = new HO.j(new ArrayBuffer(0)), this.refresh()
+       }
+       refresh() {
+         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, HO.G)(this.memory()), this.u32 = new HO.k(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new HO.f(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new HO.b(this.buffer,  … [truncated]
+       }
+       ensureViews() {
+         (0, HO.G)(this.memory()) !== this.buffer && this.refresh()
+       }
+       get view() {
+         return this.ensureViews(), this.dataView
+       }
+ ... (83 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L39-L42` → after: `L186-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L186-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L186-L209) · [Before (L39-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L39-L42)

```diff
-       const Pw = new Map;
-       for (const Fw of ww) {
-         var Uw;
-         if (Fw) Pw.set(Fw.currency, (null !== (Uw = Pw.get(Fw.currency)) && void 0 !== Uw ? Uw : 0) + Fw.amount)
+       if (0 === OO) return uO;
+       const DO = new HO.b(TO.Xb);
+       for (let MO = 0; MO < TO.Xb; MO++) DO[MO] = OO >>> 8 * MO & 255;
+       return DO
+     }
+     class aO {
+       constructor(OO, DO) {
+         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new IO(DO, {
+           ptr: () => OO.Ag(),
+           capacity: () => OO.J_(),
+           reserve: DO => OO.pOO(DO)
+         }), this.net = new IO(DO, {
+           ptr: () => OO.DOO(),
+           capacity: () => OO.q4(),
+           reserve: DO => OO.wOO(DO)
+         }), this.worker = new IO(DO, {
+ ... (8 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L44-L48` → after: `L211-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L211-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L211-L251) · [Before (L44-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L44-L48)

```diff
-       return [...Pw].map((ww => {
-         let [Pw, Uw] = ww;
-         return {
-           currency: Pw,
-           amount: Uw
+       reset(OO, DO, MO) {
+         this.input.consume(OO), this.worker.consume(DO), this.cmd.consume(MO)
+       }
+     }
+     var QO = MO(5853),
+       LO = MO(41164),
+       gO = MO(4209),
+       zO = MO(7729),
+       EO = MO(41509);
+     const PO = 1 << 24,
+       xO = "coreFrame",
+       XO = "fatalStatus",
+       pO = "otherCall",
+       wO = "coreRings",
+       CO = "netIn",
+       ZO = "abi",
+ ... (25 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L53-L73` → after: `L257-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L257-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L257-L263) · [Before (L53-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L53-L73)

```diff
-     function uw(ww) {
-       let Pw = 0;
-       for (const Uw of ww.achClaims) Pw += Uw.achXp;
-       return {
-         keys: ww.achClaims.map((ww => {
-           let {
-             achKey: Pw
-           } = ww;
-           return Pw
-         })),
-         xp: Pw,
-         rewards: Dw(ww.achClaims.map((ww => {
-           let {
-             achReward: Pw
-           } = ww;
-           return Pw && {
- ... (5 more removed lines; see GitHub link above)
+     function dO(OO, DO) {
+       let MO = !1;
+       const TO = () => {
+         MO = !1, DO()
+       };
+       return () => {
+         !MO && OO.cursor >= lO && (MO = !0, queueMicrotask(TO))
```

#### 10. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L78-L83` → after: `L286-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L286-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L286-L298) · [Before (L78-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L78-L83)

```diff
-       const Uw = [ww.newLevel, Pw.newLevel].filter((ww => null !== ww));
-       return {
-         keys: [...ww.keys, ...Pw.keys],
-         xp: ww.xp + Pw.xp,
-         rewards: Dw([...ww.rewards, ...Pw.rewards]),
-         newLevel: 0 === Uw.length ? null : Math.max(...Uw)
+       const {
+         site: MO,
+         error: SO,
+         header: HO
+       } = OO, IO = HO ? (0, TO.be)(HO.lastError) : "noFrame", uO = `CORE-${MO===XO?IO:MO}`, kO = null === SO || void 0 === SO ? "" : ` ${(0,LO.l)(SO)}`, aO = {
+         site: MO,
+         wasmBuild: DO.wasm,
+         clientVersion: DO.client
+       };
+       return HO && (aO.status = String(HO.status), aO.lastError = IO, aO.lastErrorCode = String(HO.lastError), aO.lastErrorDetail = String(HO.lastErrorDetail), aO.errorCount = String(HO.errorCount), aO.frameIndex = String(HO.frameIndex), aO.tickIndex = String(HO.tickIndex)), {
+         code: uO,
+         message: `core ${MO}, last error ${IO};${kO}`,
+         details: aO
```

#### 11. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L102-L117` → after: `L302-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L302-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L302-L327) · [Before (L102-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L102-L117)

```diff
-       constructor(ww, Pw) {
-         let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
-           Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, pw.e)(Pw, "all");
-         this.record = ww, this.st = Pw, this.isScopeUnlockable = Uw, this.releaseNow = Fw
-       }
-       get release() {
-         return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
-       }
-       isUnlocked(ww) {
-         return Object.hasOwn(this.record.unlocks, ww)
-       }
-       isClaimed(ww) {
-         return Object.hasOwn(this.record.claims, ww)
-       }
-       isUnclaimed(ww) {
-         return this.isUnlocked(ww) && !this.isClaimed(ww) && null !== this.st.getDefinition(ww) && this.release.isKeyShown(ww)
+       constructor(OO, DO, MO) {
+         let TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         this.core = OO, this.memory = DO, this.handlers = MO, this.webGpu = TO, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new … [truncated]
+           ptr: 0,
+           len: 0,
+           net: cO,
+           netOffsets: this.netOffsets,
+           kind: "none"
+         }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new aO(OO, DO)
+       }
+       get netKeptFrames() {
+         return this.keptFrames
+       }
+       get netWrittenSinceFrame() {
+         return this.rings.net.cursor - this.netKept
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L119-L120` → after: `L329-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L329-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L329-L335) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L119-L120)

```diff
-       isClaimable(ww, Pw) {
-         return this.isUnclaimed(ww) && this.st.givesClaimAt(ww, Pw)
+       renderMid(OO) {
+         if (this.stopped || this.drawsHeld || !this.writePendingInput()) return TO.Nb.Refused;
+         try {
+           return this.core.ig(OO, this.rings.input.cursor)
+         } catch (DO) {
+           return this.crash(xO, DO), TO.Nb.Refused
+         }
```

#### 13. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L122-L127` → after: `L337-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L337-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L337-L343) · [Before (L122-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L122-L127)

```diff
-       getUnclaimedKeys() {
-         let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         return Object.keys(this.record.unlocks).filter((Pw => {
-           var Uw;
-           return this.isUnclaimed(Pw) && (null === ww || (null === (Uw = (0, Fw.l)(Pw)) || void 0 === Uw ? void 0 : Uw.scope) === ww)
-         })).sort(((ww, Pw) => this.record.unlocks[ww] - this.record.unlocks[Pw]))
+       midRefusal(OO) {
+         if (this.stopped || this.drawsHeld || void 0 === this.core.K4) return PO;
+         try {
+           return this.core.K4(OO)
+         } catch (DO) {
+           return this.crash(xO, DO), PO
+         }
```

#### 14. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L129-L131` → after: `L345-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L345-L346) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L129-L131)

```diff
-       getClaimableKeys(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         return this.getUnclaimedKeys(Pw).filter((Pw => this.st.givesClaimAt(Pw, ww)))
+       get isStopped() {
+         return this.stopped
```

#### 15. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L133` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L348) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L133)

```diff
-       getCounter(ww, Pw) {
+       frame(OO, DO) {
```

#### 16. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L135-L137` → after: `L350-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L350-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L350-L352) · [Before (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L135-L137)

```diff
-         return ww === Dw.cb && Dw.z.includes(Pw) ? this.getDerivedCounters()[Pw] : null !== (Uw = this.record.counters[(0, Fw.f)(ww, Pw)]) && void 0 !== Uw ? Uw : 0
-       }
-       getDerivedCounters() {
+         let HO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (this.stopped) return !1;
+         if (!this.writePendingInput()) return !1;
```

#### 17. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L139-L148` → after: `L354-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L354-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L354-L379) · [Before (L139-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L139-L148)

```diff
-           shown: ww
-         } = this.release;
-         let Pw = 0;
-         for (const Fw in this.record.unlocks) !Fw.startsWith(`${Dw.cb}/`) && ww.getDefinition(Fw) && Pw++;
-         const Uw = ww.sets.filter((Pw => Pw !== ww.globalSet && this.isSetMastered(Pw))).length;
-         return {
-           modes_played: this.record.modesPlayed.length,
-           achievements_unlocked: Pw,
-           achievement_xp: this.getAchievementXp(),
-           games_mastered: Uw
+           input: IO,
+           net: uO,
+           worker: kO,
+           cmd: aO
+         } = this.rings, QO = uO.cursor, LO = DO && !this.drawsHeld;
+         let gO = TO.K.Fatal;
+         const PO = IO.cursor,
+           pO = kO.cursor,
+           wO = aO.cursor;
+         let ZO, KO = null;
+         const UO = this.handlers.onSends;
+         try {
+           const DO = (LO ? TO.ab.Draws : 0) | (HO ? TO.ab.NetAll : 0) | (UO ? TO.ab.StopForSends : 0);
+           gO = (0, EO.f)((() => {
+             let MO = this.core.frame(OO, PO, uO.cursor, pO, DO, wO);
+             for (; MO === TO.nd && UO;) {
+ ... (10 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L151-L156` → after: `L430-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L430-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L430-L438) · [Before (L151-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L151-L156)

```diff
-       getShownDerivedCounters() {
-         const ww = this.getDerivedCounters(),
-           Pw = {};
-         for (const Uw of Dw.z) {
-           const uw = (0, Fw.f)(Dw.cb, Uw);
-           this.release.isCounterShown(uw) && (Pw[uw] = ww[Uw])
+       handEnvEvents() {
+         for (const HO of this.graceEvents) {
+           if (this.stopped) return !1;
+           try {
+             var OO, DO;
+             null === (OO = (DO = this.handlers).onReconnectGrace) || void 0 === OO || OO.call(DO, HO)
+           } catch (SO) {
+             return this.crashOn(RO, SO), !1
+           }
```

#### 19. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L158` → after: `L440-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L440-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L440-L449) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L158)

```diff
-         return Pw
+         for (const HO of this.envEvents) {
+           if (this.stopped) return !1;
+           try {
+             var MO, TO;
+             null === (MO = (TO = this.handlers).onEnvEvent) || void 0 === MO || MO.call(TO, HO)
+           } catch (SO) {
+             return this.crashOn(jO, SO), !1
+           }
+         }
+         return !this.stopped
```

#### 20. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L160-L164` → after: `L451-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L451-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L451-L480) · [Before (L160-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L160-L164)

```diff
-       getAchievementXp() {
-         let ww = 0;
-         for (const Pw in this.record.claims) {
-           const Uw = this.st.getDefinition(Pw);
-           Uw && this.isUnlocked(Pw) && (ww += (0, Dw.$)(Uw))
+       setEventWalker(OO) {
+         this.eventWalker = OO
+       }
+       writePendingInput() {
+         if (this.stopped) return !1;
+         const {
+           input: OO
+         } = this.rings;
+         try {
+           const DO = this.unsentUiPrefs;
+           DO && OO.writeRecord(TO.rb.UiPrefs, 0, DO.nametagCutDistance, 0, (0, TO.ye)(DO)) && (this.unsentUiPrefs = null);
+           const MO = this.unsentEnvPrefs;
+           MO && OO.writeRecord(TO.rb.EnvPrefs, (0, TO.ce)(MO), MO.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
+           const SO = this.unsentLookPrefs;
+           SO && OO.writeRecord(TO.rb.Sensitivity, 0, SO.mouse, SO.touch, (0, gO.i)(SO.fovPercent)) && (this.unsentLookPrefs = null);
+           let HO = 0;
+ ... (14 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L166` → after: `L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L482) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L166)

```diff
-         return ww
+         return !0
```

#### 22. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L168-L170` → after: `L484-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L484-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L484-L485) · [Before (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L168-L170)

```diff
-       getPlayXp() {
-         var ww;
-         return Math.floor(null !== (ww = this.record.counters[Fw.c]) && void 0 !== ww ? ww : 0) * ow.b
+       setHoldDraws(OO) {
+         this.drawsHeld = OO
```

#### 23. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L172-L173` → after: `L487-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L487-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L487-L490) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L172-L173)

```diff
-       getXp() {
-         return this.getPlayXp() + this.getAchievementXp()
+       setUiPrefs(OO) {
+         this.unsentUiPrefs = {
+           ...OO
+         }
```

#### 24. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L175-L176` → after: `L492-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L492-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L492-L495) · [Before (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L175-L176)

```diff
-       getLevel() {
-         return (0, Kw.h)(this.getXp())
+       setEnvPrefs(OO) {
+         this.unsentEnvPrefs = {
+           ...OO
+         }
```

#### 25. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L178-L180` → after: `L497-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L497-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L497-L500) · [Before (L178-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L178-L180)

```diff
-       isSetMastered(ww) {
-         const Pw = (0, Dw.bb)(ww);
-         return (0, Dw.bb)(ww, Number.POSITIVE_INFINITY).length > 0 && Pw.length > 0 && Pw.every((Pw => this.isUnlocked((0, Fw.f)(ww.scope, Pw))))
+       setLookPrefs(OO) {
+         this.unsentLookPrefs = {
+           ...OO
+         }
```

#### 26. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L182-L184` → after: `L502-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L502-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L502-L506) · [Before (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L182-L184)

```diff
-       applyIncrement(ww, Pw, Uw, Fw) {
-         const Dw = this.addToSum(ww, Pw, Uw);
-         return Dw ? this.unlockReachedTargets(Dw, Pw, Fw) : []
+       queueOptions(OO, DO) {
+         return !this.isStopped && (DO.byteLength > TO.dc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
+           aux: OO,
+           payload: DO
+         }), !0))
```

#### 27. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L186-L188` → after: `L508-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L508-L509) · [Before (L186-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L186-L188)

```diff
-       unlockCounterTargets(ww, Pw, Uw) {
-         const Fw = this.getStoredCounterSet(ww, Pw, "sum");
-         return Fw ? this.unlockReachedTargets(Fw, Pw, Uw) : []
+       setChunkCap(OO) {
+         return this.callCore("setChunkCap", null, (DO => DO.yOO(OO)))
```

#### 28. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L190-L191` → after: `L511-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L511-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L511-L513) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L190-L191)

```diff
-       applyMax(ww, Pw, Uw, Fw) {
-         return this.raiseCounter(this.getStoredCounterSet(ww, Pw, "max"), ww, Pw, Uw, Fw)
+       shedMemory(OO) {
+         const DO = this.callCore("shedMemory", null, (DO => DO.cOO(OO)));
+         return 0 === DO ? null : DO
```

#### 29. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L193-L195` → after: `L515-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L515-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L515-L518) · [Before (L193-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L193-L195)

```diff
-       seedCounter(ww, Pw, Uw, Fw) {
-         var Dw;
-         return this.raiseCounter(null !== (Dw = this.getStoredCounterSet(ww, Pw, "sum")) && void 0 !== Dw ? Dw : this.getStoredCounterSet(ww, Pw, "max"), ww, Pw, Uw, Fw)
+       releaseLeftGame() {
+         this.callCore("releaseLeftGame", void 0, (OO => {
+           OO.QOO()
+         }))
```

#### 30. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L197-L201` → after: `L520-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L520-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L520-L522) · [Before (L197-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L197-L201)

```diff
-       raiseCounter(ww, Pw, Uw, Dw, uw) {
-         var jw;
-         if (!ww || !(Number.isSafeInteger(Dw) && Dw >= 0)) return console.warn(`Ignored achievement counter ${Pw}/${Uw} raised to ${Dw}`), [];
-         const pw = (0, Fw.f)(Pw, Uw);
-         return Dw <= (null !== (jw = this.record.counters[pw]) && void 0 !== jw ? jw : 0) ? [] : (this.record.counters[pw] = Dw, this.unlockReachedTargets(ww, Uw, uw))
+       addDistanceInUse() {
+         const OO = this.callCore("addDistanceInUse", null, (OO => OO.Y1()));
+         return 0 === OO ? null : OO
```

#### 31. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L203-L204` → after: `L524-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L524-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L524-L525) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L203-L204)

```diff
-       unlock(ww, Pw, Uw) {
-         return this.unlockWithoutMeta(ww, Pw, Uw) ? [(0, Fw.f)(ww, Pw), ...this.evaluateDerivedUnlocks(Uw)] : []
+       setChunkAddDistance(OO, DO) {
+         return this.callCore("setChunkAddDistance", !1, (MO => MO.eOO(OO, DO)))
```

#### 32. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L206-L209` → after: `L527-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L527-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L527-L528) · [Before (L206-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L206-L209)

```diff
-       unlockWithoutMeta(ww, Pw, Uw) {
-         const uw = (0, Fw.f)(ww, Pw),
-           jw = this.st.getDefinition(uw);
-         return !jw || jw.progress || (0, Dw.fb)(jw, 1e3 * Uw) ? (console.warn(`Ignored direct unlock of achievement ${uw}`), !1) : !(this.isUnlocked(uw) || !this.isScopeUnlockable(ww)) && (this.record.unlocks[uw] = Uw, !0)
+       setGameHost(OO) {
+         return this.callCore("setGameHost", !1, (DO => (DO.N_(OO), this.gameHost = OO, !0)))
```

#### 33. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L211-L230` → after: `L530-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L530-L531) · [Before (L211-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L211-L230)

```diff
-       takeUnannouncedOutOfGame() {
-         const {
-           announcedOutOfGame: ww
-         } = this.record, Pw = ew.g.filter((Pw => this.isUnlocked(Pw) && !ww.includes(Pw)));
-         return this.record.announcedOutOfGame = (0, jw.j)([...ww, ...Pw]), Pw
-       }
-       markModePlayed(ww, Pw) {
-         const Uw = this.st.getModeKey(ww);
-         return !this.record.modesPlayed.includes(Uw) && this.record.modesPlayed.length < jw.c && this.record.modesPlayed.push(Uw), this.evaluateDerivedUnlocks(Pw)
-       }
-       evaluateDerivedUnlocks(ww) {
-         const Pw = this.release.shown.globalSet,
-           Uw = [];
-         let Fw;
-         do {
-           Fw = Uw.length;
- ... (4 more removed lines; see GitHub link above)
+       setAntiCheatProbes(OO) {
+         return this.callCore("setAntiCheatProbes", !1, (DO => DO.ROO(OO)))
```

#### 34. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L232-L239` → after: `L533-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L533-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L533-L535) · [Before (L232-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L232-L239)

```diff
-       getUnlockSteps(ww) {
-         return ww.map((ww => {
-           const Pw = this.st.getDefinition(ww);
-           return {
-             key: ww,
-             unlockedAt: this.record.unlocks[ww],
-             xp: Pw ? (0, Dw.$)(Pw) : 0
-           }
+       setAmbientOcclusion(OO) {
+         this.callCore("setAmbientOcclusion", void 0, (DO => {
+           DO.AOO(OO)
```

#### 35. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L242-L262` → after: `L538-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L538-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L538-L540) · [Before (L242-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L242-L262)

```diff
-       claimWithoutMeta(ww, Pw) {
-         const Uw = (0, Fw.l)(ww);
-         return !!(Uw && this.isClaimable(ww, 1e3 * Pw) && this.isScopeUnlockable(Uw.scope)) && (this.record.claims[ww] = Pw, !0)
-       }
-       getClaimSteps(ww) {
-         const Pw = ww.map((ww => this.st.getDefinition(ww))),
-           Uw = Pw.map((ww => ww ? (0, Dw.$)(ww) : 0));
-         let Fw = this.getXp();
-         for (const Dw of Uw) Fw -= Dw;
-         let uw = (0, Kw.h)(Fw).level;
-         return ww.map(((ww, Dw) => {
-           var jw;
-           Fw += Uw[Dw];
-           const pw = (0, Kw.h)(Fw).level,
-             ow = Pw[Dw],
-             tw = {
- ... (5 more removed lines; see GitHub link above)
+       setPoseLod(OO) {
+         this.callCore("setPoseLod", void 0, (DO => {
+           DO.fOO(OO)
```

#### 36. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L265-L268` → after: `L543-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L543-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L543-L546) · [Before (L265-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L265-L268)

```diff
-       setShowcase(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-         const Uw = ww.length <= jw.d && new Set(ww).size === ww.length && ww.every((ww => this.isUnlocked(ww) && null !== this.st.getDefinition(ww) && this.release.isKeyShown(ww)));
-         return Uw && (this.record.showcase = [...ww], this.record.showcaseChosenAt = Math.max(Pw, this.record.showcaseChosenAt + 1)), Uw
+       setReleaseHiddenDayNight(OO) {
+         this.callCore("setReleaseHiddenDayNight", void 0, (DO => {
+           DO.RJ(OO)
+         }))
```

#### 37. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L270-L272` → after: `L548-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L548-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L548-L551) · [Before (L270-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L270-L272)

```diff
-       unlockStoredTargets(ww, Pw) {
-         const Uw = this.st.getAchievementSet(ww);
-         return Uw ? Object.keys(Uw.counters).flatMap((ww => "derived" === (0, Dw.D)(Uw, ww) ? [] : this.unlockReachedTargets(Uw, ww, Pw))) : []
+       setDebugLog(OO, DO) {
+         this.callCore(JO, void 0, (MO => {
+           MO.Wg(OO, DO)
+         }))
```

#### 38. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L274-L276` → after: `L553-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L553-L554) · [Before (L274-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L274-L276)

```diff
-       getStoredCounterSet(ww, Pw, Uw) {
-         const Fw = this.st.getAchievementSet(ww);
-         return Fw && Object.hasOwn(Fw.counters, Pw) && (0, Dw.D)(Fw, Pw) === Uw ? Fw : null
+       takeDebugLog(OO) {
+         return this.callCore(JO, [], (DO => DO.fg(OO)))
```

#### 39. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L278-L378` → after: `L556-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L556-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L556-L557) · [Before (L278-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L278-L378)

```diff
-       addToSum(ww, Pw, Uw) {
-         var Dw;
-         const uw = this.getStoredCounterSet(ww, Pw, "sum");
-         if (!uw || !(Number.isSafeInteger(Uw) && Uw > 0)) return console.warn(`Ignored achievement increment of ${ww}/${Pw} by ${Uw}`), null;
-         const jw = (0, Fw.f)(ww, Pw);
-         return this.record.counters[jw] = (null !== (Dw = this.record.counters[jw]) && void 0 !== Dw ? Dw : 0) + Uw, uw
-       }
-       unlockReachedTargets(ww, Pw, Uw) {
-         const Dw = this.unlockTargetsAt(ww, Pw, this.record.counters[(0, Fw.f)(ww.scope, Pw)], Uw);
-         return Dw.length > 0 ? [...Dw, ...this.evaluateDerivedUnlocks(Uw)] : []
-       }
-       unlockTargetsAt(ww, Pw, Uw, uw) {
-         const jw = [];
-         if (!this.isScopeUnlockable(ww.scope)) return jw;
-         for (const pw of (0, Dw.L)(ww, Pw)) {
-           const Pw = (0, Fw.f)(ww.scope, pw),
- ... (85 more removed lines; see GitHub link above)
+       setTextureLayers(OO) {
+         return this.callCore("setTextureLayers", !1, (DO => DO.hOO(OO)))
```

#### 40. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L380-L381` → after: `L559-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L559-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L559-L565) · [Before (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L380-L381)

```diff
-       emit(ww) {
-         0 === this.listeners.size ? this.held.push(ww) : this.tell(ww)
+       setBlockColours(OO) {
+         let {
+           blocks: DO,
+           counts: MO,
+           values: TO
+         } = OO;
+         return this.callCore("setBlockColours", !1, (OO => OO.gJ(DO, MO, TO)))
```

#### 41. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L383-L384` → after: `L567-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L567-L568) · [Before (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L383-L384)

```diff
-       dropHeld() {
-         this.held = []
+       terrainTextureNames() {
+         return this.callCore(BO, [], (OO => OO.oOO()))
```

#### 42. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L386-L387` → after: `L570-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L570-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L570-L571) · [Before (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L386-L387)

```diff
-       tell(ww) {
-         for (const Pw of this.listeners) Pw(ww)
+       setTerrainTextures(OO, DO, MO, TO) {
+         return this.callCore(BO, !1, (SO => SO.qOO(OO, MO, DO, TO)))
```

#### 43. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L389-L393` → after: `L573-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L573-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L573-L577) · [Before (L389-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L389-L393)

```diff
-     }
-     class Ww {
-       constructor(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uw.f;
-         this.sender = ww, this.st = Pw, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new gw, this.backfills = new gw, this.claimed = new gw, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(nw())
+       setShaderPack(OO, DO, MO, TO, SO, HO) {
+         return this.callCore(mO, !1, (IO => {
+           var uO, kO;
+           return null !== (uO = null === (kO = IO.lOO) || void 0 === kO ? void 0 : kO.call(IO, OO, DO, MO, TO, SO, HO)) && void 0 !== uO && uO
+         }))
```

#### 44. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L395-L396` → after: `L579-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L579-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L579-L583) · [Before (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L395-L396)

```diff
-       getSnapshot() {
-         return this.snapshot
+       setShaderPackPreset(OO, DO) {
+         return this.callCore(mO, !1, (MO => {
+           var TO, SO;
+           return null !== (TO = null === (SO = MO.iR) || void 0 === SO ? void 0 : SO.call(MO, OO, DO)) && void 0 !== TO && TO
+         }))
```

#### 45. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L398-L401` → after: `L585-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L585-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L585-L586) · [Before (L398-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L398-L401)

```diff
-       subscribe(ww) {
-         return this.listeners.add(ww), this.stopWatchingClaimXp ??= (0, ew.c)((() => {
-           this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
-         })), () => {
+       warmBeforeJoin(OO, DO) {
+         DO !== oO.Joined && (0, QO.d)(this.webGpu) || this.callCore(tO, void 0, (MO => {
```

#### 46. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L403-L404` → after: `L588-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L588-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L588-L589) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L403-L404)

```diff
-           (this.listeners.delete(ww), 0 === this.listeners.size) && (null === (Pw = this.stopWatchingClaimXp) || void 0 === Pw || Pw.call(this), this.stopWatchingClaimXp = null)
-         }
+           null === (TO = MO.i_) || void 0 === TO || TO.call(MO, OO, DO)
+         }))
```

#### 47. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L406-L407` → after: `L591-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L591-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L591-L595) · [Before (L406-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L406-L407)

```diff
-       onUnlock(ww) {
-         return this.unlocks.subscribe(ww)
+       firstViewTerrainCodes() {
+         return this.callCore(tO, null, (OO => {
+           var DO, MO;
+           return null !== (DO = null === (MO = OO.Y_) || void 0 === MO ? void 0 : MO.call(OO)) && void 0 !== DO ? DO : null
+         }))
```

#### 48. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L409-L410` → after: `L597-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L597-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L597-L601) · [Before (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L409-L410)

```diff
-       onBackfill(ww) {
-         return this.backfills.subscribe(ww)
+       sunShadowWantedTextures() {
+         return this.callCore(FO, null, (OO => {
+           var DO, MO;
+           return null !== (DO = null === (MO = OO.BOO) || void 0 === MO ? void 0 : MO.call(OO)) && void 0 !== DO ? DO : null
+         }))
```

#### 49. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L412-L413` → after: `L603-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L603-L607) · [Before (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L412-L413)

```diff
-       onClaimed(ww) {
-         return this.claimed.subscribe(ww)
+       setSunShadowTexture(OO, DO, MO, TO, SO) {
+         this.callCore(FO, void 0, (HO => {
+           var IO;
+           null === (IO = HO.dOO) || void 0 === IO || IO.call(HO, OO, DO, MO, TO, SO)
+         }))
```

#### 50. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L415-L417` → after: `L609-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L609-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L609-L613) · [Before (L415-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L415-L417)

```diff
-       setRequestSender(ww) {
-         const Pw = this.sender;
-         return this.sender = ww, Pw
+       takeSunShadowWarnings() {
+         return this.callCore(FO, [], (OO => {
+           var DO, MO;
+           return null !== (DO = null === (MO = OO.FOO) || void 0 === MO ? void 0 : MO.call(OO)) && void 0 !== DO ? DO : []
+         }))
```

#### 51. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L419-L421` → after: `L615-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L615-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L615-L619) · [Before (L419-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L419-L421)

```diff
-       applyServerMessage(ww) {
-         const Pw = (0, jw.m)(ww);
-         Pw && this.apply(Pw)
+       sunShadowsHeld() {
+         return this.callCore(FO, null, (OO => {
+           var DO, MO;
+           return null !== (DO = null === (MO = OO.mOO) || void 0 === MO ? void 0 : MO.call(OO)) && void 0 !== DO ? DO : null
+         }))
```

#### 52. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L423-L430` → after: `L621-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L621-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L621-L625) · [Before (L423-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L423-L430)

```diff
-       setShowcase(ww) {
-         return ww.length <= pw.d && new Set(ww).size === ww.length && ww.every((ww => Object.hasOwn(this.snapshot.unlocks, ww) && null !== this.snapshot.shown.getDefinition(ww))) && this.sendShown({
-           achKind: "setShowcase",
-           achKeys: [...ww]
-         }, {
-           ...this.snapshot,
-           showcase: [...ww]
-         })
+       shaderPackSpotFrames() {
+         return this.callCore(pO, null, (OO => {
+           var DO, MO;
+           return null !== (DO = null === (MO = OO.rOO) || void 0 === MO ? void 0 : MO.call(OO)) && void 0 !== DO ? DO : null
+         }))
```

#### 53. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L432-L441` → after: `L627-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L627-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L627-L632) · [Before (L432-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L432-L441)

```diff
-       claim(ww) {
-         const Pw = [...new Set(ww)].filter((ww => this.snapshot.claimable.includes(ww)));
-         let Uw = !1;
-         for (let Fw = 0; Fw < Pw.length; Fw += jw.e) {
-           const ww = Pw.slice(Fw, Fw + jw.e);
-           if (!this.sendShown({
-               achKind: "claim",
-               achKeys: ww
-             }, this.withClaimed(ww))) break;
-           Uw = !0
+       callCore(OO, DO, MO) {
+         if (this.stopped) return DO;
+         try {
+           return MO(this.core)
+         } catch (TO) {
+           return this.crash(OO, TO), DO
```

#### 54. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L445-L482` → after: `L635-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L635-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L635-L676) · [Before (L445-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L445-L482)

```diff
-       claimAll(ww) {
-         const Pw = this.snapshot.claimable.filter((Pw => {
-           var Uw;
-           return null === ww || (null === (Uw = (0, ow.l)(Pw)) || void 0 === Uw ? void 0 : Uw.scope) === ww
-         }));
-         return Pw.length > 0 && this.sendShown({
-           achKind: "claimAll",
-           achScope: ww
-         }, this.withClaimed(Pw))
-       }
-       sendShown(ww, Pw) {
-         const Uw = this.snapshot;
-         return this.snapshot = Pw, this.notify(), !!this.sender.send(ww) || (this.snapshot === Pw && (this.snapshot = Uw, this.notify()), !1)
-       }
-       apply(ww) {
-         switch (ww.achKind) {
- ... (22 more removed lines; see GitHub link above)
+       readEvents(OO) {
+         this.netOffsets.length = 0;
+         const DO = this.headerView(),
+           MO = DO[TO.gb.EventsPtr],
+           SO = DO[TO.gb.EventsLen];
+         if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === SO) return cO;
+         const HO = [],
+           IO = this.memory().buffer;
+         if (MO % 4 !== 0 || MO + SO > IO.byteLength) return this.crash(rO, `events of ${SO} bytes at ${MO} outside ${IO.byteLength} bytes of memory`), cO;
+         const uO = new DataView(IO, MO, SO),
+           kO = this.rings.net,
+           aO = (DO, MO) => DO + MO <= OO ? kO.copyWritten(DO, MO) : null;
+         let QO = 0;
+         for (; QO < SO;) {
+           const OO = QO + TO.W,
+             DO = OO <= SO ? uO.getUint32(QO, !0) : -1,
+ ... (26 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L484-L487` → after: `L678-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L678-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L678-L738) · [Before (L484-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L484-L487)

```diff
-           case "levelUp":
-             return;
-           case "ui":
-             return void this.applyShown(ww.achShown)
+             null === (LO = (gO = this.handlers).onCoreErrors) || void 0 === LO || LO.call(gO, DO, eO(1 + 2 * OO))
+           } else if (jO === TO.Y.RenderReload) {
+             var zO, EO;
+             if (kO !== TO.Wc.BYTES) return this.crash(rO, `RenderReload at ${QO} of ${kO} bytes`), cO;
+             null === (zO = (EO = this.handlers).onRenderReload) || void 0 === zO || zO.call(EO, eO(0), eO(1), eO(2))
+           } else if (jO === TO.Y.JoinPreloadEnded) {
+             var PO, xO;
+             if (kO !== TO.vb.BYTES) return this.crash(rO, `JoinPreloadEnded at ${QO} of ${kO} bytes`), cO;
+             null === (PO = (xO = this.handlers).onJoinPreloadEnded) || void 0 === PO || PO.call(xO, {
+               chunks: eO(TO.vb.CHUNKS),
+               bytes: eO(TO.vb.BYTES_HELD),
+               asked: eO(TO.vb.ASKED),
+               replaced: eO(TO.vb.REPLACED),
+               dropped: eO(TO.vb.DROPPED)
+             })
+           } else if (jO === TO.Y.Images) {
+ ... (45 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L490-L500` → after: `L742-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L742-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L742-L749) · [Before (L490-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L490-L500)

```diff
-       applyShown(ww) {
-         const Pw = !ww;
-         if (Pw !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
-           if (this.announced.clear(), Pw)
-             for (const ww of [this.unlocks, this.backfills, this.claimed]) ww.dropHeld();
-           this.snapshot = this.buildSnapshot({
-             ...nw(),
-             ...Pw ? {
-               hidden: !0
-             } : {}
-           }), this.notify()
+       takeSends(OO) {
+         this.atSendsStop = !0;
+         try {
+           OO()
+         } catch (DO) {
+           this.crashOn(iO, DO)
+         } finally {
+           this.atSendsStop = !1
```

#### 57. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L503-L551` → after: `L753-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L753-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L753-L757) · [Before (L503-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L503-L551)

```diff
-       applySnapshot(ww) {
-         var Pw;
-         const Uw = ww.achCreatorSet;
-         for (const Fw of this.announced) Object.hasOwn(ww.achUnlocks, Fw) || this.announced.delete(Fw);
-         this.snapshot = this.buildSnapshot({
-           hasRecord: !0,
-           releasedScopes: null !== (Pw = ww.achReleasedScopes) && void 0 !== Pw ? Pw : [],
-           scopes: ww.achScopes,
-           rewardScopes: ww.achRewardScopes,
-           unlocks: sw(ww.achUnlocks),
-           claims: sw(ww.achClaims),
-           counters: sw(ww.achCounters),
-           companions: sw(ww.achCompanions),
-           showcase: ww.achShowcase,
-           creatorGames: ww.achCreatorGames.map((ww => {
-             let {
- ... (33 more removed lines; see GitHub link above)
+       forEachNetOut(OO) {
+         this.forEachOut(KO, "net-out", TO.gb.NetOutPtr, TO.gb.NetOutLen, TO.Zb, 0, ((DO, MO, SO, HO) => {
+           const IO = (0, TO.ke)(MO);
+           IO === TO.$b.Frame ? OO((0, TO.ge)(MO), SO) : this.crash(KO, `net-out record at ${HO} is kind ${IO}, not a frame`)
+         }))
```

#### 58. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L553-L581` → after: `L759-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L759-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L759-L764) · [Before (L553-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L553-L581)

```diff
-       applyUnlock(ww) {
-         const {
-           achKey: Pw
-         } = ww;
-         if (this.announced.has(Pw)) return;
-         this.announced.add(Pw);
-         const Uw = {
-             ...this.snapshot.unlocks,
-             [Pw]: ww.achUnlockedAt
-           },
-           Fw = (0, Lw.e)(this.st, Pw, this.snapshot.showcase),
-           Dw = this.withCreatorGameFirst(Pw, ww.achUnlockedAt),
-           uw = ww.achWith,
-           jw = null === uw ? this.snapshot.companions : {
-             ...this.snapshot.companions,
-             [Pw]: uw
- ... (13 more removed lines; see GitHub link above)
+       forEachWorkerOut(OO) {
+         this.forEachOut(UO, "worker-out", TO.gb.WorkerOutPtr, TO.gb.WorkerOutLen, TO.Fd, 4, ((DO, MO, SO, HO) => {
+           const IO = 255 & DO,
+             uO = IO === TO.Wd.Init ? this.initOf(SO, HO) : SO;
+           null !== uO && OO(IO, DO >>> 8 & 16777215, uO)
+         }))
```
