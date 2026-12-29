# Changed — Bundle Modifications Report (Part 023 / 093)

- **Updated at**: `2026-12-30T01:09 JST`
- **Part**: `23 / 93` (**299** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 022](part-022.md) · [Part 024 →](part-024.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/319.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/319.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9)

#### 13. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L603` → after: `L712-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L712-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L712-L713) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/319.js#L603)

```diff
-     let aZ = null;
+     var xh = Bh(2038),
+       Vh = Bh(5052);
```

#### 14. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L606` → after: `L716-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L716-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L716-L726) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/319.js#L606)

```diff
-       aZ = ZZ
+       return null !== function(hh) {
+         return (0, xh.e)(hh)
+       }(hh)
+     }
+ 
+     function Oh(hh, bh) {
+       return kh(bh) ? (0, Vh.mb)(hh) : 0
+     }
+ 
+     function vh(hh, bh, Bh) {
+       return null !== bh || Oh(hh, Bh) > 0
```

#### 15. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L610-L615` → after: `L730-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L730-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L730-L737) · [Before (L610-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/319.js#L610-L615)

```diff
-       aZ === ZZ && (aZ = null)
-     }
- 
-     function pZ() {
-       var ZZ;
-       null === (ZZ = aZ) || void 0 === ZZ || ZZ()
+       let bh = null;
+       for (const {
+           startsAtMs: Bh,
+           endsAtMs: Vh
+         }
+         of xh.m)
+         for (const xh of [Bh, Vh]) xh > hh && (null === bh || xh < bh) && (bh = xh);
+       return bh
```

#### 16. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L618-L620` → after: `L740-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L740-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L740-L806) · [Before (L618-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/319.js#L618-L620)

```diff
-   44684: (ZZ, fZ, QZ) => {
-     function aZ(ZZ, fZ) {
-       if (!Object.prototype.hasOwnProperty.call(ZZ, fZ)) throw new TypeError("attempted to use private field on non-instance");
+   42542: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => vh,
+       e: () => Zh
+     });
+     var xh = Bh(5049),
+       Vh = Bh(5052),
+       kh = Bh(42551),
+       Oh = Bh(42555);
+     class vh {
+       constructor(hh) {
+         this.sets = hh, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
+         const bh = hh.filter((hh => hh.games === Vh.G));
+         if (1 !== bh.length) throw new Error(`Expected one global achievement set, got ${bh.length}`);
+         this.globalSet = bh[0];
+         for (const Bh of hh) this.add(Bh);
+ ... (51 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L622-L635` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L808) · [Before (L622-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/319.js#L622-L635)

```diff
-     }
-     QZ.d(fZ, {
-       b: () => aZ
-     })
-   },
-   44693: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => sZ
-     });
-     var aZ = 0;
- 
-     function sZ(ZZ) {
-       return "__private_" + aZ++ + "_" + ZZ
-     }
+     })).sort(((hh, bh) => Number(bh.games === Vh.G) - Number(hh.games === Vh.G) || (hh.scope < bh.scope ? -1 : hh.scope > bh.scope ? 1 : 0))))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/320.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/320.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d)

#### 1. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/320.js#L4-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/320.js#L4-L6)

```diff
-   42640: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       showInterestPopup: () => rZ
+   42568: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       getPlayerAchievementsRequest: () => lh,
+       invalidatePlayerAchievements: () => th,
+       prefetchPlayerAchievements: () => Ch,
+       usePlayerAchievements: () => ih
```

#### 2. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L8-L13` → after: `L11-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L11-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/320.js#L11-L25) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/320.js#L8-L13)

```diff
-     QZ(7550);
-     var aZ = QZ(74),
-       sZ = QZ(1782),
-       GZ = QZ(7555),
-       pZ = QZ(7175),
-       yZ = QZ(1395);
+     var xh = Bh(52),
+       Vh = Bh(2185),
+       kh = Bh.n(Vh),
+       Oh = Bh(395),
+       vh = Bh(419),
+       Zh = Bh(2419),
+       Rh = Bh(1965),
+       nh = Bh(2198),
+       oh = Bh(2192),
+       Wh = Bh(1388);
+     const Th = new(kh())({
+         ttl: 6e4,
+         max: 100
+       }),
+       Hh = new Set;
```

#### 3. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L16-L32` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/320.js#L28-L29) · [Before (L16-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/320.js#L16-L32)

```diff
-       const ZZ = {
-         saved: !1
-       };
-       return sZ.NotificationProvider.showCustomPopup({
-         body: fZ => (0, yZ.jsx)(NZ, {
-           onSave: QZ => {
-             ZZ.saved = !0, (0, pZ.m)(QZ), fZ()
-           },
-           onSkip: fZ
-         }),
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           ZZ.saved || (0, pZ.q)("popup")
-         }
- ... (1 more removed lines; see GitHub link above)
+       Th.clear();
+       for (const hh of Hh) hh()
```

#### 4. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L36-L39` → after: `L33-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L33-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/320.js#L33-L97) · [Before (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/320.js#L36-L39)

```diff
-       let {
-         onSave: fZ,
-         onSkip: QZ
-       } = ZZ;
+       var bh, Bh, xh;
+       return `${null!==(bh=hh.playerUrlId)&&void 0!==bh?bh:""}|${null!==(Bh=hh.playerLowerCaseName)&&void 0!==Bh?Bh:""}|${null!==(xh=hh.achScope)&&void 0!==xh?xh:""}|${!0===hh.achAll}`
+     }
+     const Xh = new Set([420, 435]),
+       Kh = new WeakSet;
+     const mh = 1500;
+ 
+     function wh(hh, bh) {
+       const Bh = fh(bh),
+         xh = Th.get(Bh);
+       if ((null === xh || void 0 === xh ? void 0 : xh.userContext) === hh) return xh.response;
+       const Vh = async function(hh, bh) {
+         try {
+           return await hh()
+         } catch (xh) {
+           var Bh;
+ ... (49 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L41-L46` → after: `L99-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L99-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/320.js#L99-L141) · [Before (L41-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/320.js#L41-L46)

```diff
-         (0, pZ.l)()
-       }), []), (0, yZ.jsx)(GZ.b, {
-         onSave: fZ,
-         onSkip: QZ,
-         padDefaultFocus: !0
-       })
+         const hh = () => {
+           Th((hh => hh + 1))
+         };
+         return Hh.add(hh), () => {
+           Hh.delete(hh)
+         }
+       }), []), (0, xh.useEffect)((() => {
+         if (null === Zh || Bh) return;
+         let hh = !0;
+         return nh((hh => hh.key === Zh && hh.userContext === bh && "loaded" === hh.state.status ? hh : {
+           key: Zh,
+           userContext: bh,
+           state: {
+             status: "loading"
+           }
+         })), wh(bh, {
+ ... (27 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/321.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/321.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49)

#### 1. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/321.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/321.js#L2)

```diff
- export const ids = [321];
+ export const ids = [320, 321];
```

#### 2. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/321.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/321.js#L4-L6)

```diff
-   42678: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       PartyStripFigures: () => nZ
+   44911: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => Zh,
+       f: () => vh
```

#### 3. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L8-L128` → after: `L9-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L9-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/321.js#L9-L18) · [Before (L8-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/321.js#L8-L128)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(7618),
-       GZ = QZ(39895),
-       pZ = QZ(42682),
-       yZ = QZ(42698),
-       rZ = QZ(7610),
-       NZ = QZ(42087),
-       gZ = QZ(42100),
-       IZ = QZ(7615);
- 
-     function CZ(ZZ) {
-       return (0, NZ.d)(ZZ)
-     }
-     class KZ {
-       constructor(ZZ, fZ, QZ) {
-         this.container = ZZ, this.onDone = QZ, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.oC = () => {
- ... (105 more removed lines; see GitHub link above)
+     var xh = Bh(5052),
+       Vh = Bh(1467),
+       kh = Bh(42561),
+       Oh = Bh(1364);
+ 
+     function vh(hh) {
+       return `AchievementDifficulty-${hh}`
+     }
+ 
+     function Zh(hh) {
```

#### 4. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L130-L132` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/321.js#L20-L21) · [Before (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/321.js#L130-L132)

```diff
-         people: fZ,
-         onShown: QZ,
-         onStills: NZ
+         difficulty: bh,
+         labelShown: Bh = !0
```

#### 5. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L134-L175` → after: `L23-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L23-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/321.js#L23-L37) · [Before (L134-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/321.js#L134-L175)

```diff
-       const gZ = (0, aZ.useRef)(null),
-         IZ = (0, aZ.useRef)(QZ);
-       IZ.current = QZ;
-       const CZ = (0, aZ.useRef)(!1),
-         vZ = (0, aZ.useRef)(null),
-         uZ = fZ.map((ZZ => Object.entries((0, sZ.m)(ZZ.cosmetics)))),
-         qZ = JSON.stringify(uZ),
-         zZ = (0, aZ.useMemo)((() => {
-           const ZZ = uZ.map(((ZZ, fZ) => ({
-             cosmetics: ZZ,
-             size: 0 === fZ ? rZ.h : rZ.i,
-             WH: null,
-             animation: pZ.g,
-             lift: rZ.d
-           })));
-           return {
- ... (26 more removed lines; see GitHub link above)
+       const {
+         t: Zh
+       } = (0, Vh.D)(), Rh = xh.g.indexOf(bh) + 1;
+       return (0, Oh.jsxs)("span", {
+         className: `AchievementDifficultyPips ${vh(bh)}`,
+         children: [(0, Oh.jsx)("span", {
+           className: "AchievementDifficultyPipRow",
+           "aria-hidden": !0,
+           children: xh.g.map(((hh, bh) => (0, Oh.jsx)("span", {
+             className: bh < Rh ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
+           }, hh)))
+         }), (0, Oh.jsx)("span", {
+           className: Bh ? "AchievementDifficultyLabel" : "VisuallyHidden",
+           children: (0, kh.j)(Zh, bh)
+         })]
```

#### 6. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L177` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/321.js#L39) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/321.js#L177)

```diff
-     }))
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L179` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/321.js#L41) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/321.js#L179)

```diff
-   42698: (ZZ, fZ, QZ) => {
+   44902: (hh, bh, Bh) => {
```

#### 8. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L183-L184` → after: `L45-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L45-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/321.js#L45-L441) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/321.js#L183-L184)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(6141);
+     var xh = Bh(1326),
+       Vh = Bh.n(xh),
+       kh = Bh(1467),
+       Oh = Bh(1364);
+ 
+     function vh(hh) {
+       let {
+         value: bh,
+         target: Bh,
+         compact: xh = !1
+       } = hh;
+       const {
+         t: vh,
+         selectedLanguage: Zh
+       } = (0, kh.D)(), Rh = vh("achievements:progress", {
+         value: bh.toLocaleString(Zh.code),
+ ... (381 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L187-L201` → after: `L444-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L444-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/321.js#L444-L484) · [Before (L187-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/321.js#L187-L201)

```diff
-       const GZ = (0, aZ.useRef)(null),
-         {
-           width: pZ,
-           height: yZ
-         } = (0, sZ.b)(ZZ);
-       (0, aZ.useEffect)((() => {
-         const QZ = fZ(ZZ.current);
-         return GZ.current = QZ, () => {
-           QZ.close(), GZ.current = null
-         }
-       }), [ZZ, fZ]), (0, aZ.useEffect)((() => {
-         pZ <= 0 || yZ <= 0 || GZ.current.resize(pZ, yZ)
-       }), [pZ, yZ]), (0, aZ.useEffect)((() => {
-         GZ.current.show(QZ)
-       }), [QZ])
+       const xh = Object.keys(bh.achievements).filter((hh => (0, Vh.ub)(bh.achievements[hh], Bh))).map((Bh => (0, vh.l)(hh, bh, Bh))).filter((hh => null !== hh.unlockedAt)),
+         Oh = Object.keys(bh.counters).map((hh => ({
+           counter: hh,
+           ids: (0, Vh.T)(bh, hh)
+         })));
+       return (0, kh.g)(xh, Oh)
+     }
+ 
+     function wh(hh, bh) {
+       const Bh = [],
+         xh = [];
+       for (const Vh of hh.shown.sets) {
+         const Oh = mh(hh, Vh, bh);
+         0 !== Oh.length && ((0, kh.B)(Vh, bh) ? Bh.push(...Oh) : xh.push({
+           set: Vh,
+           badges: Oh
+ ... (25 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L204` → after: `L487-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L487-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/321.js#L487-L821) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/321.js#L204)

```diff
-   42682: (ZZ, fZ, QZ) => {
+   44923: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       A: () => Qh,
+       c: () => Hh,
+       f: () => ih,
+       j: () => Xh,
+       l: () => Th,
+       m: () => fh,
+       o: () => mh,
+       s: () => th,
+       w: () => Ch,
+       y: () => wh
+     });
+     var xh = Bh(119),
+       Vh = Bh(5052),
+       kh = Bh(5049),
+ ... (319 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L210-L262` → after: `L827-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L827-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/321.js#L827-L839) · [Before (L210-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/321.js#L210-L262)

```diff
-     var aZ = QZ(42695),
-       sZ = QZ(42688);
- 
-     function GZ(ZZ, fZ) {
-       let [QZ, aZ, sZ] = ZZ;
-       return [0, .5, 1].map((ZZ => ({
-         timeFraction: ZZ,
-         rotation: {
-           hG: "catmull-rom-spline",
-           point: [QZ, aZ, sZ + (.5 === ZZ ? fZ : 0)]
-         }
-       })))
-     }
- 
-     function pZ(ZZ, fZ, QZ) {
-       return {
- ... (37 more removed lines; see GitHub link above)
+     const xh = "Plugin|Achievements",
+       Vh = 8,
+       kh = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
+ 
+     function Oh(hh) {
+       return "object" === typeof hh && null !== hh && !Array.isArray(hh)
+     }
+ 
+     function vh(hh) {
+       return Oh(hh) && kh.includes(hh.achKind) ? hh : (console.warn("Ignored a malformed achievements message"), null)
+     }
+   },
+   44905: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/322.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/322.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c)

#### 1. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L4-L18` → after: `L4-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L4-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/322.js#L4-L453) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/322.js#L4-L18)

```diff
-   55088: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       PostMatchWinners: () => KZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ),
-       pZ = QZ(39895),
-       yZ = QZ(42682),
-       rZ = QZ(42698),
-       NZ = QZ(2696),
-       gZ = QZ(10630),
-       IZ = QZ(10621),
-       CZ = QZ(1395);
-     const KZ = (0, aZ.memo)((function(ZZ) {
+   44616: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Oh
+     });
+     var xh = Bh(1876),
+       Vh = Bh(845);
+ 
+     function kh() {
+       return Date.now() - performance.now()
+     }
+     class Oh {
+       constructor() {
+         this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = kh(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null … [truncated]
+           for (const bh of hh) this.viewChanges.push([bh.time, bh.isIntersecting]);
+           this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
+         }, this.onHeartbeat = () => {
+ ... (434 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L20-L41` → after: `L455-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L455-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/322.js#L455-L478) · [Before (L20-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/322.js#L20-L41)

```diff
-       let {
-         view: sZ
-       } = ZZ;
-       const KZ = (0, NZ.i)("players"),
-         vZ = (0, aZ.useRef)(null),
-         uZ = sZ.winners.slice(0, (0, gZ.s)(sZ)),
-         qZ = sZ.winners.length - uZ.length,
-         zZ = (0, aZ.useMemo)((() => uZ.map((ZZ => ({
-           cosmetics: (0, gZ.f)(ZZ, KZ.byId),
-           size: 1.15,
-           WH: null,
-           animation: yZ.g
-         })))), [sZ.report]),
-         hZ = (0, aZ.useMemo)((() => ({
-           figures: zZ,
-           shown: zZ.map((() => !0))
- ... (6 more removed lines; see GitHub link above)
+       return null === (hh = null === (bh = (0, kh.h)()) || void 0 === bh ? void 0 : bh.localPlayerAlive()) || void 0 === hh || hh
+     }
+ 
+     function oh() {
+       var hh, bh;
+       return null !== (hh = null === (bh = (0, kh.h)()) || void 0 === bh ? void 0 : bh.localDeaths()) && void 0 !== hh ? hh : null
+     }
+     const Wh = {
+         current: nh,
+         watch: hh => {
+           let bh = nh(),
+             Bh = oh();
+           return (0, Vh.r)((() => {
+             const xh = nh(),
+               Vh = oh(),
+               kh = null !== Vh && null !== Bh && Vh !== Bh;
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L43-L69` → after: `L480-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L480-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/322.js#L480-L623) · [Before (L43-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/322.js#L43-L69)

```diff
-         children: [(0, CZ.jsx)("div", {
-           className: "PostMatchWinnersStage",
-           children: (0, CZ.jsx)("div", {
-             className: "PostMatchWinnersFigures MobPreview",
-             ref: vZ
-           })
-         }), (0, CZ.jsx)("div", {
-           className: "PostMatchWinnersNames",
-           children: uZ.map((ZZ => (0, CZ.jsxs)("div", {
-             className: GZ()("PostMatchWinnersName", {
-               IsLocal: ZZ.isLocal
-             }),
-             children: [(0, CZ.jsx)("span", {
-               className: "PostMatchWinnersNameText SmallTextBold",
-               children: ZZ.name
-             }), (0, CZ.jsx)(IZ.b, {
- ... (11 more removed lines; see GitHub link above)
+         events: {
+           ...Rh("events"),
+           localPlayerAliveSet: {
+             watch: Wh.watch
+           }
+         },
+         commands: {
+           ...Rh("commands"),
+           respawn: () => {
+             var hh;
+             null === (hh = (0, kh.h)()) || void 0 === hh || hh.respawn()
+           },
+           playEmote: hh => {
+             var bh;
+             null === (bh = (0, kh.h)()) || void 0 === bh || bh.send(vh.c.PlayEmote, (0, vh.J)({
+               EZ: hh
+ ... (128 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L72-L151` → after: `L626-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L626-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/322.js#L626-L636) · [Before (L72-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/322.js#L72-L151)

```diff
-     });
-     var aZ = QZ(74),
-       sZ = QZ(6141);
- 
-     function GZ(ZZ, fZ, QZ) {
-       const GZ = (0, aZ.useRef)(null),
-         {
-           width: pZ,
-           height: yZ
-         } = (0, sZ.b)(ZZ);
-       (0, aZ.useEffect)((() => {
-         const QZ = fZ(ZZ.current);
-         return GZ.current = QZ, () => {
-           QZ.close(), GZ.current = null
-         }
-       }), [ZZ, fZ]), (0, aZ.useEffect)((() => {
- ... (64 more removed lines; see GitHub link above)
+     })
+   },
+   44625: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Vh
+     });
+     var xh = 0;
+ 
+     function Vh(hh) {
+       return "__private_" + xh++ + "_" + hh
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/323.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/323.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3)

#### 1. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/323.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/323.js#L4)

```diff
-   42688: (ZZ, fZ, QZ) => {
+   42603: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/323.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/323.js#L6-L7)

```diff
-       c: () => sZ,
-       g: () => GZ
+       showInterestPopup: () => Zh
```

#### 3. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L9` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/323.js#L8-L13) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/323.js#L9)

```diff
-     const aZ = new WeakMap;
+     Bh(7593);
+     var xh = Bh(52),
+       Vh = Bh(1804),
+       kh = Bh(7597),
+       Oh = Bh(7236),
+       vh = Bh(1364);
```

#### 4. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L11-L12` → after: `L15-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L15-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/323.js#L15-L32) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/323.js#L11-L12)

```diff
-     function sZ(ZZ, fZ) {
-       return aZ.set(ZZ, fZ), ZZ
+     function Zh() {
+       const hh = {
+         saved: !1
+       };
+       return Vh.NotificationProvider.showCustomPopup({
+         body: bh => (0, vh.jsx)(Rh, {
+           onSave: Bh => {
+             hh.saved = !0, (0, Oh.l)(Bh), bh()
+           },
+           onSkip: bh
+         }),
+         middleScreenPopupClassName: "InterestPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         onClose: () => {
+           hh.saved || (0, Oh.n)("popup")
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L16-L17` → after: `L36-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L36-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/323.js#L36-L46) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/323.js#L16-L17)

```diff
-       var fZ;
-       return null !== (fZ = aZ.get(ZZ)) && void 0 !== fZ ? fZ : null
+       let {
+         onSave: bh,
+         onSkip: Bh
+       } = hh;
+       return (0, xh.useEffect)((() => {
+         (0, Oh.k)()
+       }), []), (0, vh.jsx)(kh.b, {
+         onSave: bh,
+         onSkip: Bh,
+         padDefaultFocus: !0
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/324.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/324.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2)

#### 1. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L4` → after: `L4-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L4-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/324.js#L4-L179) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/324.js#L4)

```diff
-   42716: (ZZ, fZ, QZ) => {
+   42638: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       PartyStripFigures: () => wh
+     });
+     var xh = Bh(52),
+       Vh = Bh(7659),
+       kh = Bh(39863),
+       Oh = Bh(42646),
+       vh = Bh(42665),
+       Zh = Bh(7650),
+       Rh = Bh(42027),
+       nh = Bh(42041),
+       oh = Bh(7655);
+ 
+     function Wh(hh) {
+       return (0, Rh.c)(hh)
+ ... (160 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L6` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/324.js#L181) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/324.js#L6)

```diff
-       settleGuestBackupConflict: () => KZ
+       d: () => kh
```

#### 3. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L8-L39` → after: `L183-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L183-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/324.js#L183-L251) · [Before (L8-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/324.js#L8-L39)

```diff
-     var aZ = QZ(1203),
-       sZ = QZ(2559),
-       GZ = QZ(1621),
-       pZ = QZ(2497),
-       yZ = QZ(20),
-       rZ = QZ(3020),
-       NZ = QZ(1514),
-       gZ = QZ(1138),
-       IZ = QZ(1428),
-       CZ = QZ(3031);
-     async function KZ() {
-       try {
-         await pZ.b;
-         const fZ = await IZ.userContextManager.getCurrentUserContext(),
-           QZ = gZ.b.heldConflict();
-         if (null === QZ) return;
- ... (16 more removed lines; see GitHub link above)
+     var xh = Bh(52),
+       Vh = Bh(6195);
+ 
+     function kh(hh, bh, Bh) {
+       const kh = (0, xh.useRef)(null),
+         {
+           width: Oh,
+           height: vh
+         } = (0, Vh.d)(hh);
+       (0, xh.useEffect)((() => {
+         const Bh = bh(hh.current);
+         return kh.current = Bh, () => {
+           Bh.close(), kh.current = null
+         }
+       }), [hh, bh]), (0, xh.useEffect)((() => {
+         Oh <= 0 || vh <= 0 || kh.current.resize(Oh, vh)
+ ... (53 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L41-L80` → after: `L253-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L253-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/324.js#L253-L261) · [Before (L41-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/324.js#L41-L80)

```diff
-           if (!vZ(await IZ.userContextManager.getCurrentUserContext(), ZZ)) return void uZ("held", ZZ);
-           const {
-             backup: aZ
-           } = ZZ;
-           uZ("yielded", ZZ);
-           const {
-             gameAccountReleased: sZ
-           } = fZ, GZ = await (0, CZ.g)(aZ, {
-             leftKeepsGameAccount: !sZ,
-             gameAccountReleased: sZ
-           });
-           if (GZ !== aZ.accountId) return void console.error(`The app's guest backup gave the device ${aZ.accountId}, but it signed in as ${GZ}`);
-           (0, rZ.i)(await IZ.userContextManager.getCurrentUserContext(), "welcomeBack")
-         }(QZ, aZ)
-       } catch (ZZ) {
-         console.error("Failed to settle the app's guest backup's conflict:", ZZ)
- ... (24 more removed lines; see GitHub link above)
+         }
+       }
+     }
+     const vh = Oh([0, 0, 0], [0, 0, 0], .07),
+       Zh = (0, Vh.c)((0, xh.c)(vh), "mobIdle"),
+       Rh = Oh([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       nh = Oh([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       oh = (0, Vh.c)((0, xh.c)(Rh), "gunReady"),
+       Wh = (0, Vh.c)((0, xh.c)(nh), "gunAimed")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/325.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/325.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5)

#### 1. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/325.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/325.js#L4)

```diff
-   44609: (ZZ, fZ, QZ) => {
+   55232: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/325.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/325.js#L6-L9)

```diff
-       reportLowDroppedToClassic: () => KZ,
-       reportShaderPackCouldntRun: () => IZ,
-       reportShaderPackFailedInGame: () => CZ,
-       reportShaderPackSession: () => vZ
+       PostMatchWinners: () => Th
```

#### 3. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L11-L18` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/325.js#L8-L74) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/325.js#L11-L18)

```diff
-     var aZ = QZ(459),
-       sZ = QZ(904),
-       GZ = QZ(1946),
-       pZ = QZ(2379),
-       yZ = QZ(1957),
-       rZ = QZ(42741),
-       NZ = QZ(1230),
-       gZ = QZ(42725);
+     var xh = Bh(52),
+       Vh = Bh(1326),
+       kh = Bh.n(Vh),
+       Oh = Bh(39863),
+       vh = Bh(42646),
+       Zh = Bh(42665),
+       Rh = Bh(2706),
+       nh = Bh(10657),
+       oh = Bh(10654),
+       Wh = Bh(1364);
+     const Th = (0, xh.memo)((function(hh) {
+       var bh, Bh;
+       let {
+         view: Vh
+       } = hh;
+       const Th = (0, Rh.m)("players"),
+ ... (51 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L20-L21` → after: `L76-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L76-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/325.js#L76-L111) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/325.js#L20-L21)

```diff
-     function IZ(ZZ) {
-       (0, pZ.reportClientError)("matchmake_failed", ZZ, aZ.n[aZ.n.SHADER_PACK])
+     function kh(hh, bh, Bh) {
+       const kh = (0, xh.useRef)(null),
+         {
+           width: Oh,
+           height: vh
+         } = (0, Vh.d)(hh);
+       (0, xh.useEffect)((() => {
+         const Bh = bh(hh.current);
+         return kh.current = Bh, () => {
+           Bh.close(), kh.current = null
+         }
+       }), [hh, bh]), (0, xh.useEffect)((() => {
+         Oh <= 0 || vh <= 0 || kh.current.resize(Oh, vh)
+       }), [Oh, vh]), (0, xh.useEffect)((() => {
+         kh.current.show(Bh)
+       }), [Bh])
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L24-L35` → after: `L114-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L114-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/325.js#L114-L142) · [Before (L24-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/325.js#L24-L35)

```diff
-     function CZ() {
-       IZ("shaderPack:failedToCompile"), gZ.shaderPackPage.loadActivePreset().then((async ZZ => {
-         if (null !== ZZ && void 0 !== ZZ && ZZ.presetCopy) {
-           const {
-             turnOffFailedPreset: fZ
-           } = await QZ.e(201).then((() => QZ(10884)));
-           await fZ(ZZ.presetCopy)
-         } else if (null !== ZZ && void 0 !== ZZ && ZZ.fromTestArm) {
-           const {
-             noteShaderPackPresetV2LowFailed: ZZ
-           } = await Promise.resolve().then((() => QZ(6261)));
-           ZZ()
+     function Oh(hh, bh, Bh) {
+       return {
+         qx: 3200,
+         loop: !0,
+         Dx: {
+           Root: {
+             timeline: [0, .5, 1].map((hh => ({
+               timeFraction: hh,
+               position: {
+                 yx: "catmull-rom-spline",
+                 point: [0, .5 === hh ? .18 : 0, 0]
+               }
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((hh => ({
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L37-L39` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/325.js#L144) · [Before (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/325.js#L37-L39)

```diff
-       })).catch((ZZ => {
-         console.error("Failed to turn off the shader pack preset", ZZ)
-       }))
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L41-L126` → after: `L146-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L146-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/325.js#L146-L151) · [Before (L41-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/325.js#L41-L126)

```diff
- 
-     function KZ() {
-       IZ("shaderPack:lowDroppedToClassic"), gZ.shaderPackPage.loadActivePreset().then((async ZZ => {
-         if (null !== ZZ && void 0 !== ZZ && ZZ.presetCopy) {
-           const {
-             turnOffFailedPreset: fZ
-           } = await QZ.e(201).then((() => QZ(10884)));
-           await fZ(ZZ.presetCopy)
-         } else if (null !== ZZ && void 0 !== ZZ && ZZ.fromTestArm) {
-           const {
-             noteShaderPackPresetV2LowDroppedOnGl: ZZ
-           } = await Promise.resolve().then((() => QZ(6261)));
-           ZZ()
-         }
-       })).catch((ZZ => {
-         console.error("Failed to turn off the Low WebGL2 dropped", ZZ)
- ... (70 more removed lines; see GitHub link above)
+     const vh = Oh([0, 0, 0], [0, 0, 0], .07),
+       Zh = (0, Vh.c)((0, xh.c)(vh), "mobIdle"),
+       Rh = Oh([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       nh = Oh([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       oh = (0, Vh.c)((0, xh.c)(Rh), "gunReady"),
+       Wh = (0, Vh.c)((0, xh.c)(nh), "gunAimed")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/326.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/326.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a)

#### 1. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L4-L138` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/326.js#L4-L7) · [Before (L4-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/326.js#L4-L138)

```diff
-   54711: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       CLASSIC_MAX_PLAYERS: () => tZ.b,
-       DOCS_AGENT_PART_CHARS: () => Df.c,
-       DOCS_LLMS_FULL_TXT_PATH: () => Df.g,
-       DOCS_LLMS_TXT_PATH: () => Df.j,
-       DOCS_LLMS_TXT_URL: () => Df.k,
-       DOCS_SLUG_PATTERN: () => Df.m,
-       ROOT_LLMS_TXT_PATH: () => Df.n,
-       allGamemodeSettings: () => aZ.e,
-       arcadeModeStaticConfig: () => qZ.b,
-       arenaStaticConfig: () => yf,
-       backroomsStaticConfig: () => pf.d,
-       battleBoxStaticConfig: () => If,
-       bedwarsStaticConfig: () => XZ.c,
-       bloxdAggregatorConfig: () => rZ.d,
- ... (119 more removed lines; see GitHub link above)
+   42648: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Vh,
+       e: () => kh
```

#### 2. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L140-L409` → after: `L9-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/326.js#L9-L270) · [Before (L140-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/326.js#L140-L409)

```diff
-     var aZ = QZ(143),
-       sZ = QZ(1306),
-       GZ = QZ(42753),
-       pZ = QZ(1323),
-       yZ = QZ(1343),
-       rZ = QZ(1317),
-       NZ = QZ(1299),
-       gZ = QZ(1312),
-       IZ = QZ(1291),
-       CZ = QZ(1286),
-       KZ = QZ(502),
-       vZ = QZ(526),
-       uZ = QZ(504),
-       qZ = QZ(511),
-       zZ = QZ(519),
-       hZ = QZ(522),
- ... (254 more removed lines; see GitHub link above)
+     const xh = new WeakMap;
+ 
+     function Vh(hh, bh) {
+       return xh.set(hh, bh), hh
+     }
+ 
+     function kh(hh) {
+       var bh;
+       return null !== (bh = xh.get(hh)) && void 0 !== bh ? bh : null
+     }
+   },
+   42657: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => vh
+     });
+     let xh = function(hh) {
+ ... (246 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L411-L470` → after: `L272-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L272-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/326.js#L272-L316) · [Before (L411-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/326.js#L411-L470)

```diff
-     var bf = QZ(2027),
-       Af = QZ(2044),
-       Wf = QZ(6932),
-       Sf = QZ(6940),
-       Lf = QZ(2036),
-       ef = QZ(5600),
-       Mf = QZ(2003),
-       Xf = QZ(2062);
- 
-     function df(ZZ, fZ, QZ) {
-       return `<${ZZ}><h2>${(0,Mf.e)(fZ)}</h2>${QZ}</${ZZ}>`
-     }
- 
-     function Ef(ZZ) {
-       return ZZ.map((ZZ => `<p>${(0,Mf.e)(ZZ)}</p>`)).join("")
-     }
- ... (44 more removed lines; see GitHub link above)
+       return {
+         Px: Rh,
+         Ux: oh
+       }
+     }
+ 
+     function th(hh) {
+       return fh("number" === typeof hh ? [hh, hh, hh] : hh)
+     }
+ 
+     function fh(hh) {
+       return [Xh(hh[0]), Xh(hh[1]), Xh(hh[2])]
+     }
+ 
+     function Xh(hh) {
+       return Number.isFinite(hh) ? Math.min(16, Math.max(-16, hh)) : hh
+ ... (29 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/327.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/327.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042)

#### 1. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/327.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/327.js#L4-L6)

```diff
-   43806: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       default: () => mZ
+   42681: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       settleGuestBackupConflict: () => Th
```

#### 2. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8-L194` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/327.js#L8-L24) · [Before (L8-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/327.js#L8-L194)

```diff
-     QZ(10049);
-     var aZ = QZ(74),
-       sZ = QZ(43811),
-       GZ = QZ(44100),
-       pZ = QZ(44194),
-       yZ = QZ(44229),
-       rZ = QZ(44238),
-       NZ = QZ(44310),
-       gZ = QZ(44319),
-       IZ = QZ(44325),
-       CZ = QZ(44362),
-       KZ = (QZ(44371), QZ(746)),
-       vZ = QZ(913),
-       uZ = QZ(1509),
-       qZ = QZ(20),
-       zZ = QZ(6141),
- ... (171 more removed lines; see GitHub link above)
+     var xh = Bh(1167),
+       Vh = Bh(2576),
+       kh = Bh(1600),
+       Oh = Bh(2324),
+       vh = Bh(19),
+       Zh = Bh(2996),
+       Rh = Bh(1473),
+       nh = Bh(1086),
+       oh = Bh(1391),
+       Wh = Bh(3014);
+     async function Th() {
+       try {
+         await Oh.b;
+         const bh = await oh.userContextManager.getCurrentUserContext(),
+           Bh = nh.e.heldConflict();
+         if (null === Bh) return;
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L197-L247` → after: `L27-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/327.js#L27-L32) · [Before (L197-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/327.js#L197-L247)

```diff
-           fZ = function(ZZ, fZ) {
-             const QZ = new sZ.d(ZZ, !0, {
-                 stencil: !1
-               }, !0),
-               aZ = new GZ.b(QZ),
-               [KZ, vZ, uZ] = nZ.T;
-             aZ.clearColor = new NZ.e(KZ / 255, vZ / 255, uZ / 255, 1);
-             const qZ = new pZ.e("Heatmap3DCamera", gZ.c.Zero(), aZ);
-             qZ.fov = fZ, qZ.minZ = .05;
-             const zZ = new yZ.e("Heatmap3DLight", new gZ.c(.4, 1, -.6), aZ);
-             zZ.diffuse = NZ.c.White(), zZ.groundColor = NZ.c.Black(), zZ.specular = NZ.c.Black();
-             const hZ = new rZ.d("Heatmap3DCellMaterial", aZ);
-             hZ.diffuseColor = new NZ.c(.4, .4, .4), hZ.emissiveColor = new NZ.c(.62, .62, .62), hZ.specularColor = NZ.c.Black();
-             const oZ = (0, IZ.c)("Heatmap3DCells", {
-               size: 1
-             }, aZ);
- ... (35 more removed lines; see GitHub link above)
+           xh = await (0, oh.postJsonWithMetricsCookiesAndJsonResponse)(`${Rh.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
+             token: Bh.backup.token,
+             unread: Bh.unread
+           }, {
+             retries: 2
+           }, bh.getMetricsCookies())
```

#### 4. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L249` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/327.js#L34) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/327.js#L249)

```diff
-           return console.error("Failed to start the 3D heatmap", QZ), void Kf(!0)
+           return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", hh), void th("held", Bh)
```

#### 5. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L251-L300` → after: `L36-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/327.js#L36-L39) · [Before (L251-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/327.js#L251-L300)

```diff
-         return gf.current = fZ, fZ.engine.runRenderLoop((() => {
-           const ZZ = fZ.camera;
-           ZZ.fov !== fZ.targetFieldOfView && (ZZ.fov += (fZ.targetFieldOfView - ZZ.fov) * (ZZ.fov > fZ.targetFieldOfView ? .3 : .2), Math.abs(fZ.targetFieldOfView - ZZ.fov) < 5e-4 && (ZZ.fov = fZ.targetFieldOfView), fZ.needsRender = !0), fZ.needsRender && (fZ.ip.render(), fZ.need … [truncated]
-         })), () => {
-           gf.current = null, fZ.engine.dispose()
-         }
-       }), []), (0, aZ.useEffect)((() => {
-         const ZZ = Nf.current;
-         if (!ZZ) return;
-         const fZ = () => {
-             hf.current = !1, uf(document.pointerLockElement === ZZ)
-           },
-           QZ = () => {
-             hf.current && (hf.current = !1, zf(!1))
-           },
-           aZ = fZ => {
- ... (34 more removed lines; see GitHub link above)
+         await async function(hh, bh) {
+           if ("reason" in bh) {
+             var Bh;
+             return "hasProgress" === bh.reason && (null === (Bh = nh.e.heldConflict()) || void 0 === Bh ? void 0 : Bh.pageAccountId) !== hh.pageAccountId ? void th("held", hh) : (await nh.e.settle(), void th("hasProgress" === bh.reason ? "ZW" : bh.reason, hh))
```

#### 6. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L302-L336` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/327.js#L41) · [Before (L302-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/327.js#L302-L336)

```diff
-           wZ(ZZ.cells, Float32Array.from(sZ), Float32Array.from(GZ), GZ.length / 4), ZZ.translucent = {
-             RP: Float32Array.from(pZ),
-             colours: Float32Array.from(yZ),
-             count: yZ.length / 4
-           }, ZZ.translucentSortedFrom = null, jZ(ZZ), ZZ.needsRender = !0
-         }(ZZ, tf, QZ, EZ)
-       }), [tf, QZ, EZ]), (0, aZ.useEffect)((() => {
-         const ZZ = gf.current;
-         null !== ZZ && function(ZZ, fZ) {
-           ZZ.chunkGridOrigin = fZ, ZZ.chunkGridCentre = null, xZ(ZZ)
-         }(ZZ, UZ.min)
-       }), [UZ]), (0, aZ.useEffect)((() => {
-         const ZZ = gf.current;
-         null !== ZZ && function(ZZ, fZ, QZ) {
-           const aZ = [],
-             sZ = [];
- ... (19 more removed lines; see GitHub link above)
+           if (!Hh(await oh.userContextManager.getCurrentUserContext(), hh)) return void th("held", hh);
```

#### 7. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L338` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/327.js#L43) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/327.js#L338)

```diff
-             camera: aZ
+             backup: xh
```

#### 8. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L340-L609` → after: `L45-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L45-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/327.js#L45-L56) · [Before (L340-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/327.js#L340-L609)

```diff
-           aZ.position.set(fZ.position[0], fZ.position[1], fZ.position[2]), aZ.rotation.set(fZ.pitch, fZ.heading, 0);
-           const sZ = (tZ + 1) * vZ.h.IC * Math.sqrt(3);
-           aZ.maxZ = Math.max(sZ, Math.hypot(...pf(fZ.position, yf(sf({
-             min: [0, 0, 0],
-             max: QZ
-           }), -1))) + 2 * Math.hypot(...QZ)), xZ(ZZ), jZ(ZZ), ZZ.needsRender = !0
-         }(ZZ, Vf, Ef)
-       }), [Vf, Ef]), (0, aZ.useEffect)((() => {
-         const ZZ = gf.current;
-         null !== ZZ && (ZZ.targetOutline.isVisible = null !== Yf, null !== Yf && ZZ.targetOutline.position.set(Yf.x - Mf[0] + .5, Yf.y - Mf[1] + .5, Yf.z - Mf[2] + .5), ZZ.needsRender = !0)
-       }), [Yf, Mf]);
-       return (0, AZ.jsxs)("div", {
-         className: "StudioHeatmapMap StudioHeatmap3D",
-         ref: rf,
-         children: [(0, AZ.jsx)("canvas", {
-           className: "StudioHeatmapMapCanvas",
- ... (254 more removed lines; see GitHub link above)
+           th("yielded", hh);
+           const {
+             gameAccountReleased: Vh
+           } = bh, kh = await (0, Wh.f)(xh, {
+             leftKeepsGameAccount: !Vh,
+             gameAccountReleased: Vh
+           });
+           if (kh !== xh.accountId) return void console.error(`The app's guest backup gave the device ${xh.accountId}, but it signed in as ${kh}`);
+           (0, Zh.e)(await oh.userContextManager.getCurrentUserContext(), "welcomeBack")
+         }(Bh, xh)
+       } catch (hh) {
+         console.error("Failed to settle the app's guest backup's conflict:", hh)
```

#### 9. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L620-L680` → after: `L61-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/327.js#L61-L65) · [Before (L620-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/327.js#L620-L680)

```diff
-       const QZ = (QZ, aZ, sZ) => new gZ.c(0 === QZ ? ZZ[0] : fZ[0], 0 === aZ ? ZZ[1] : fZ[1], 0 === sZ ? ZZ[2] : fZ[2]),
-         aZ = [];
-       for (const sZ of [0, 1])
-         for (const ZZ of [0, 1]) aZ.push([QZ(0, sZ, ZZ), QZ(1, sZ, ZZ)], [QZ(sZ, 0, ZZ), QZ(sZ, 1, ZZ)], [QZ(sZ, ZZ, 0), QZ(sZ, ZZ, 1)]);
-       return aZ
-     }
- 
-     function Zf(ZZ) {
-       return [Math.sin(ZZ.heading) * Math.cos(ZZ.pitch), -Math.sin(ZZ.pitch), Math.cos(ZZ.heading) * Math.cos(ZZ.pitch)]
-     }
- 
-     function ff(ZZ) {
-       return [Math.cos(ZZ), 0, -Math.sin(ZZ)]
-     }
- 
-     function Qf(ZZ, fZ, QZ) {
- ... (45 more removed lines; see GitHub link above)
+       let {
+         whamm: Bh,
+         type: kh
+       } = hh;
+       return Bh === bh.pageAccountId && null !== kh && (kh === xh.c.ANONYMOUS || (0, Vh.c)(kh)) && !(0, vh.f)(vh.d.get("gameState"))
```

#### 10. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L684-L771` → after: `L69-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L69-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/327.js#L69-L79) · [Before (L684-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/327.js#L684-L771)

```diff
-       return [ZZ[0] + fZ[0], ZZ[1] + fZ[1], ZZ[2] + fZ[2]]
-     }
- 
-     function yf(ZZ, fZ) {
-       return [ZZ[0] * fZ, ZZ[1] * fZ, ZZ[2] * fZ]
-     }
- 
-     function rf(ZZ, fZ) {
-       return ZZ[0] * fZ[0] + ZZ[1] * fZ[1] + ZZ[2] * fZ[2]
-     }
- 
-     function Nf(ZZ, fZ) {
-       return [ZZ[1] * fZ[2] - ZZ[2] * fZ[1], ZZ[2] * fZ[0] - ZZ[0] * fZ[2], ZZ[0] * fZ[1] - ZZ[1] * fZ[0]]
-     }
-   },
-   42924: (ZZ, fZ, QZ) => {
- ... (72 more removed lines; see GitHub link above)
+       let {
+         unread: Bh,
+         pageAccountId: xh,
+         backup: Vh
+       } = bh;
+       (0, kh.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: hh,
+         unread: Bh ? "1" : "0",
+         page: xh,
+         backup: Vh.accountId
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/328.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/328.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81)

#### 1. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L4-L177` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/328.js#L4) · [Before (L4-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/328.js#L4-L177)

```diff
-   44519: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => aZ,
-       g: () => sZ
-     });
-     const aZ = "The world isn't loaded, so no blocks can be seen.",
-       sZ = "The world isn't loaded, so nothing in it can be seen."
-   },
-   43167: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => cZ,
-       g: () => JZ
-     });
-     var aZ = QZ(4022),
-       sZ = QZ(1900),
-       GZ = QZ(74),
- ... (158 more removed lines; see GitHub link above)
+   44544: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L179` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/328.js#L6-L9) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/328.js#L179)

```diff
-       startWasmPadGameplay: () => lf
+       reportLowDroppedToClassic: () => Th,
+       reportShaderPackCouldntRun: () => oh,
+       reportShaderPackFailedInGame: () => Wh,
+       reportShaderPackSession: () => Hh
```

#### 3. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L181-L935` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/328.js#L11-L18) · [Before (L181-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/328.js#L181-L935)

```diff
-     var aZ = QZ(13510);
-     var sZ = QZ(23),
-       GZ = QZ(13416),
-       pZ = QZ(13428),
-       yZ = QZ(12800),
-       rZ = QZ(12829),
-       NZ = QZ(12812),
-       gZ = QZ(12772);
-     class IZ {
-       constructor() {
-         this.fullTiltSinceMs = null
-       }
-       update(ZZ, fZ, QZ) {
-         const aZ = (0, gZ.j)(ZZ, fZ.lookDeadzone);
-         if (Math.hypot(aZ.x, aZ.y) < .9 || Math.abs(aZ.x) < Math.abs(aZ.y)) return this.fullTiltSinceMs = null, 1;
-         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = QZ);
- ... (739 more removed lines; see GitHub link above)
+     var xh = Bh(395),
+       Vh = Bh(886),
+       kh = Bh(1958),
+       Oh = Bh(2419),
+       vh = Bh(1965),
+       Zh = Bh(42704),
+       Rh = Bh(1189),
+       nh = Bh(42699);
```

#### 4. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L938-L941` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/328.js#L21) · [Before (L938-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/328.js#L938-L941)

```diff
-       return {
-         current: () => ZZ,
-         watch: () => () => {}
-       }
+       (0, Oh.reportClientError)("matchmake_failed", hh, xh.j[xh.j.SHADER_PACK])
```

#### 5. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L944-L1178` → after: `L24-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L24-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/328.js#L24-L35) · [Before (L944-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/328.js#L944-L1178)

```diff
-     function pZ() {}
-     const yZ = Object.freeze([0, 0, 0]),
-       rZ = {
-         states: {
-           health: GZ({
-             health: null,
-             maxHealth: null,
-             shield: null,
-             maxShield: null
-           }),
-           inventory: GZ({
-             player: [],
-             chestOrCreative: [],
-             chest: null,
-             creative: !1,
-             selectedSlot: 0,
- ... (219 more removed lines; see GitHub link above)
+     function Wh() {
+       oh("shaderPack:failedToCompile"), nh.shaderPackPage.loadActivePreset().then((async hh => {
+         if (null !== hh && void 0 !== hh && hh.presetCopy) {
+           const {
+             turnOffFailedPreset: bh
+           } = await Bh.e(202).then((() => Bh(10911)));
+           await bh(hh.presetCopy)
+         } else if (null !== hh && void 0 !== hh && hh.fromTestArm) {
+           const {
+             noteShaderPackPresetV2LowFailed: hh
+           } = await Promise.resolve().then((() => Bh(6304)));
+           hh()
```

#### 6. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L1180-L1195` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/328.js#L37-L39) · [Before (L1180-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/328.js#L1180-L1195)

```diff
-       }
-   },
-   44534: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => pZ,
-       g: () => GZ,
-       k: () => sZ
-     });
-     let aZ = null;
- 
-     function sZ(ZZ) {
-       aZ = ZZ
-     }
- 
-     function GZ(ZZ) {
-       aZ === ZZ && (aZ = null)
+       })).catch((hh => {
+         console.error("Failed to turn off the shader pack preset", hh)
+       }))
```

#### 7. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L1200` → after: `L61-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L61-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/328.js#L61-L69) · [Before (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/328.js#L1200)

```diff
-       null === (ZZ = aZ) || void 0 === ZZ || ZZ()
+       const xh = null === (Bh = await nh.shaderPackPage.preload()) || void 0 === Bh ? void 0 : Bh.listing,
+         Oh = (0, Zh.c)();
+       xh && null !== Oh && await vh.c.reportShaderPackSession(hh, {
+         packId: xh.packId,
+         sourceHash: xh.sourceHash,
+         game: (0, kh.e)(bh, Vh.K, "other"),
+         playSessionId: Oh,
+         visitSessionId: (0, Rh.m)()
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L1203` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/328.js#L72) · [Before (L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/328.js#L1203)

```diff
-   44466: (ZZ, fZ, QZ) => {
+   42704: (hh, bh, Bh) => {
```

#### 9. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L1222-L1229` → after: `L75-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/328.js#L75-L77) · [Before (L1222-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/328.js#L1222-L1229)

```diff
-       g: () => EZ,
-       j: () => XZ,
-       m: () => KZ,
-       n: () => uZ,
-       r: () => eZ,
-       t: () => HZ,
-       w: () => AZ,
-       z: () => iZ
+       d: () => nh,
+       f: () => Th,
+       i: () => oh
```

#### 10. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L1231` → after: `L79-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/328.js#L79-L82) · [Before (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/328.js#L1231)

```diff
-     var aZ = QZ(3957);
+     var xh = Bh(133),
+       Vh = Bh(1088),
+       kh = Bh(1194),
+       Oh = Bh(34);
```

#### 11. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L1233-L1424` → after: `L84-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L84-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/328.js#L84-L89) · [Before (L1233-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/328.js#L1233-L1424)

```diff
-       Chat: 49,
-       UiRequestResponded: 91,
-       CodeCollab: 89,
-       SetCustomLobbyBlock: 60,
-       UpdateBook: 56,
-       UpdateBoard: 33,
-       UpdateMyCosmetic: 45,
-       PlayEmote: 90,
-       ReqDiscordReportKey: 9,
-       UserReport: 11,
-       LobbyReport: 12,
-       CustomGameReport: 13,
-       IgnoreUser: 34,
-       ShopMenuChanged: 26,
-       GeneralCookieSet: 72,
-       CompleteTask: 69,
- ... (176 more removed lines; see GitHub link above)
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
+       },
+       Zh = "playSessionGameNameWithVariation",
+       Rh = "wasMatchmakePlayer";
```

#### 12. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L1426-L1427` → after: `L91-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/328.js#L91-L93) · [Before (L1426-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/328.js#L1426-L1427)

```diff
-     function GZ(ZZ) {
-       return ZZ.includes(" Strongbed")
+     function nh() {
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g;
+       (0, kh.i)(hh, vh)
```

#### 13. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L1430-L1431` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/328.js#L96-L97) · [Before (L1430-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/328.js#L1430-L1431)

```diff
-     function pZ(ZZ) {
-       return aZ(ZZ) || sZ(ZZ) || GZ(ZZ)
+     function oh() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g).setItem(Rh, !0)
```

#### 14. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L1449-L1461` → after: `L101-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L101-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/328.js#L101-L125) · [Before (L1449-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/328.js#L1449-L1461)

```diff
-       if (null !== GZ) return GZ;
-       const ZZ = [],
-         fZ = [],
-         QZ = [],
-         pZ = [];
-       for (const GZ of Object.keys(sZ.l))(0, aZ.h)(GZ) ? ZZ.push(GZ) : (0, aZ.p)(GZ) && fZ.push(GZ), (0, aZ.l)(GZ) && QZ.push(GZ), (GZ.includes(" Bed Head") || GZ.includes(" Strongbed Head")) && pZ.push(GZ);
-       return GZ = {
-         leafBeds: ZZ,
-         woolBeds: fZ,
-         strongBeds: QZ,
-         beds: [...ZZ, ...fZ, ...QZ],
-         bedHeads: pZ
-       }, GZ
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g;
+       return (0, kh.d)(hh, vh)
+     }
+ 
+     function Th(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Oh.g;
+       const Bh = (0, kh.d)(bh, vh),
+         nh = function(hh) {
+           const bh = hh.getItem(Zh);
+           return "string" !== typeof bh ? null : bh
+         }(bh),
+         oh = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g).getItem(Rh)
+         }(bh);
+       let Wh;
+       return Wh = null !== Bh && null !== nh && (0, kh.e)(bh, vh) && function(hh, bh, Bh) {
+ ... (9 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/329.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/329.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab)

#### 1. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L4-L7` → after: `L4-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L4-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L4-L138) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/329.js#L4-L7)

```diff
-   43203: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => qa,
-       ungzip: () => ua
+   54832: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       CLASSIC_MAX_PLAYERS: () => Nh.e,
+       DOCS_AGENT_PART_CHARS: () => zb.d,
+       DOCS_LLMS_FULL_TXT_PATH: () => zb.f,
+       DOCS_LLMS_TXT_PATH: () => zb.g,
+       DOCS_LLMS_TXT_URL: () => zb.k,
+       DOCS_SLUG_PATTERN: () => zb.m,
+       ROOT_LLMS_TXT_PATH: () => zb.q,
+       allGamemodeSettings: () => xh.e,
+       arcadeModeStaticConfig: () => fh.c,
+       arenaStaticConfig: () => vb,
+       backroomsStaticConfig: () => Ob.e,
+       battleBoxStaticConfig: () => ob,
+       bedwarsStaticConfig: () => Jh.b,
+       bloxdAggregatorConfig: () => Zh.c,
+ ... (119 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L9-L96` → after: `L140-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L140-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L140-L207) · [Before (L9-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/329.js#L9-L96)

```diff
- 
-     function aZ(ZZ) {
-       let fZ = ZZ.length;
-       for (; --fZ >= 0;) ZZ[fZ] = 0
-     }
-     const sZ = 256,
-       GZ = 286,
-       pZ = 30,
-       yZ = 15,
-       rZ = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0]),
-       NZ = new Uint8Array([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13]),
-       gZ = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7]),
-       IZ = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
-       CZ = new Array(576);
-     aZ(CZ);
-     const KZ = new Array(60);
- ... (72 more removed lines; see GitHub link above)
+     var xh = Bh(104),
+       Vh = Bh(1275),
+       kh = Bh(42718),
+       Oh = Bh(1296),
+       vh = Bh(1313),
+       Zh = Bh(1293),
+       Rh = Bh(1272),
+       nh = Bh(1284),
+       oh = Bh(1265),
+       Wh = Bh(1257),
+       Th = Bh(443),
+       Hh = Bh(467),
+       th = Bh(450),
+       fh = Bh(454),
+       Xh = Bh(462),
+       Kh = Bh(465),
+ ... (52 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L98-L130` → after: `L209-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L209-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L209-L221) · [Before (L98-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/329.js#L98-L130)

```diff
-       iZ = (ZZ, fZ) => {
-         const QZ = fZ.dyn_tree,
-           aZ = fZ.stat_desc.static_tree,
-           sZ = fZ.stat_desc.has_stree,
-           GZ = fZ.stat_desc.elems;
-         let pZ, rZ, NZ, gZ = -1;
-         for (ZZ.heap_len = 0, ZZ.heap_max = 573, pZ = 0; pZ < GZ; pZ++) 0 !== QZ[2 * pZ] ? (ZZ.heap[++ZZ.heap_len] = gZ = pZ, ZZ.depth[pZ] = 0) : QZ[2 * pZ + 1] = 0;
-         for (; ZZ.heap_len < 2;) NZ = ZZ.heap[++ZZ.heap_len] = gZ < 2 ? ++gZ : 0, QZ[2 * NZ] = 1, ZZ.depth[NZ] = 0, ZZ.opt_len--, sZ && (ZZ.static_len -= aZ[2 * NZ + 1]);
-         for (fZ.max_code = gZ, pZ = ZZ.heap_len >> 1; pZ >= 1; pZ--) EZ(ZZ, QZ, pZ);
-         NZ = GZ;
-         do {
-           pZ = ZZ.heap[1], ZZ.heap[1] = ZZ.heap[ZZ.heap_len--], EZ(ZZ, QZ, 1), rZ = ZZ.heap[1], ZZ.heap[--ZZ.heap_max] = pZ, ZZ.heap[--ZZ.heap_max] = rZ, QZ[2 * NZ] = QZ[2 * pZ] + QZ[2 * rZ], ZZ.depth[NZ] = (ZZ.depth[pZ] >= ZZ.depth[rZ] ? ZZ.depth[pZ] : ZZ.depth[rZ]) + 1, QZ[2 *  … [truncated]
-         } while (ZZ.heap_len >= 2);
-         ZZ.heap[--ZZ.heap_max] = ZZ.heap[1], ((ZZ, fZ) => {
-           const QZ = fZ.dyn_tree,
-             aZ = fZ.max_code,
- ... (17 more removed lines; see GitHub link above)
+       Zb = {
+         type: "Arena",
+         title: "Goldrush",
+         description: "Who is the best miner?\nMine gold and deposit it at your spawn, but beware of others killing you",
+         smallPicture: "goldrushThumbnail",
+         largePicture: "goldrushThumbnailLarge",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 4. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L132-L138` → after: `L223-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L223-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L223-L232) · [Before (L132-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/329.js#L132-L138)

```diff
-       HZ = (ZZ, fZ, QZ) => {
-         let aZ, sZ, GZ = -1,
-           pZ = fZ[1],
-           yZ = 0,
-           rZ = 7,
-           NZ = 4;
-         for (0 === pZ && (rZ = 138, NZ = 3), fZ[2 * (QZ + 1) + 1] = 65535, aZ = 0; aZ <= QZ; aZ++) sZ = pZ, pZ = fZ[2 * (aZ + 1) + 1], ++yZ < rZ && sZ === pZ || (yZ < NZ ? ZZ.bl_tree[2 * sZ] += yZ : 0 !== sZ ? (sZ !== GZ && ZZ.bl_tree[2 * sZ]++, ZZ.bl_tree[32]++) : yZ <= 10 ? ZZ. … [truncated]
+       Rb = {
+         type: "Arena",
+         title: "Walls",
+         description: "Prepare with your team before the walls comes down and you need to fight to the death!",
+         smallPicture: "wallsThumbnail2",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 5. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L140-L180` → after: `L234-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L234-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L234-L251) · [Before (L140-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/329.js#L140-L180)

```diff
-       PZ = (ZZ, fZ, QZ) => {
-         let aZ, sZ, GZ = -1,
-           pZ = fZ[1],
-           yZ = 0,
-           rZ = 7,
-           NZ = 4;
-         for (0 === pZ && (rZ = 138, NZ = 3), aZ = 0; aZ <= QZ; aZ++)
-           if (sZ = pZ, pZ = fZ[2 * (aZ + 1) + 1], !(++yZ < rZ && sZ === pZ)) {
-             if (yZ < NZ)
-               do {
-                 SZ(ZZ, sZ, ZZ.bl_tree)
-               } while (0 !== --yZ);
-             else 0 !== sZ ? (sZ !== GZ && (SZ(ZZ, sZ, ZZ.bl_tree), yZ--), SZ(ZZ, 16, ZZ.bl_tree), WZ(ZZ, yZ - 3, 2)) : yZ <= 10 ? (SZ(ZZ, 17, ZZ.bl_tree), WZ(ZZ, yZ - 3, 3)) : (SZ(ZZ, 18, ZZ.bl_tree), WZ(ZZ, yZ - 11, 7));
-             yZ = 0, GZ = sZ, 0 === pZ ? (rZ = 138, NZ = 3) : sZ === pZ ? (rZ = 6, NZ = 3) : (rZ = 7, NZ = 4)
-           }
-       };
- ... (25 more removed lines; see GitHub link above)
+       nb = {
+         type: "Arena",
+         title: "Dodge Bow",
+         description: "Runners use speed and cover to survive until the timer ends. Hunters use bows, trying to eliminate all runners before time runs out.",
+         smallPicture: "image-c",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         firebaseConfig: {
+           apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+           projectId: "bloxd-ee1aa",
+           storageBucket: "bloxd-ee1aa.appspot.com",
+           messagingSenderId: "758847442742",
+           appId: "1:758847442742:web:65e726de81c0cd0bf02d97",
+           measurementId: "G-KYV287K7XD"
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L183-L200` → after: `L254-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L254-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L254-L267) · [Before (L183-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/329.js#L183-L200)

```diff
-         _tr_init: ZZ => {
-           UZ || ((() => {
-             let ZZ, fZ, QZ, aZ, sZ;
-             const IZ = new Array(16);
-             for (QZ = 0, aZ = 0; aZ < 28; aZ++)
-               for (qZ[aZ] = QZ, ZZ = 0; ZZ < 1 << rZ[aZ]; ZZ++) uZ[QZ++] = aZ;
-             for (uZ[QZ - 1] = aZ, sZ = 0, aZ = 0; aZ < 16; aZ++)
-               for (zZ[aZ] = sZ, ZZ = 0; ZZ < 1 << NZ[aZ]; ZZ++) vZ[sZ++] = aZ;
-             for (sZ >>= 7; aZ < pZ; aZ++)
-               for (zZ[aZ] = sZ << 7, ZZ = 0; ZZ < 1 << NZ[aZ] - 7; ZZ++) vZ[256 + sZ++] = aZ;
-             for (fZ = 0; fZ <= yZ; fZ++) IZ[fZ] = 0;
-             for (ZZ = 0; ZZ <= 143;) CZ[2 * ZZ + 1] = 8, ZZ++, IZ[8]++;
-             for (; ZZ <= 255;) CZ[2 * ZZ + 1] = 9, ZZ++, IZ[9]++;
-             for (; ZZ <= 279;) CZ[2 * ZZ + 1] = 7, ZZ++, IZ[7]++;
-             for (; ZZ <= 287;) CZ[2 * ZZ + 1] = 8, ZZ++, IZ[8]++;
-             for (eZ(CZ, 287, IZ), ZZ = 0; ZZ < pZ; ZZ++) KZ[2 * ZZ + 1] = 5, KZ[2 * ZZ] = LZ(ZZ, 5);
- ... (2 more removed lines; see GitHub link above)
+         type: "Arena",
+         title: "BattleBox",
+         description: "Battle other teams in rounds!",
+         largePicture: "bloxd_battlebox_thumbnail_large",
+         smallPicture: "bloxd_battlebox_thumbnail_small",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         countdownInformation: {
+           type: "releaseCountdown",
+           previewText: "general:comingSoon",
+           countdownStartTime: new Date("2025-08-13T12:00:00Z"),
+           countdownToTime: new Date("2025-08-18T13:30:00Z")
```

#### 7. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L202-L238` → after: `L269-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L269-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L269-L271) · [Before (L202-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/329.js#L202-L238)

```diff
-         _tr_stored_block: kZ,
-         _tr_flush_block: VZ,
-         _tr_tally: (ZZ, fZ, QZ) => (ZZ.pending_buf[ZZ.d_buf + 2 * ZZ.last_lit] = fZ >>> 8 & 255, ZZ.pending_buf[ZZ.d_buf + 2 * ZZ.last_lit + 1] = 255 & fZ, ZZ.pending_buf[ZZ.l_buf + ZZ.last_lit] = 255 & QZ, ZZ.last_lit++, 0 === fZ ? ZZ.dyn_ltree[2 * QZ]++ : (ZZ.matches++, fZ--, Z … [truncated]
-         _tr_align: ZZ => {
-           WZ(ZZ, 2, 3), SZ(ZZ, 256, CZ), (ZZ => {
-             16 === ZZ.bi_valid ? (AZ(ZZ, ZZ.bi_buf), ZZ.bi_buf = 0, ZZ.bi_valid = 0) : ZZ.bi_valid >= 8 && (ZZ.pending_buf[ZZ.pending++] = 255 & ZZ.bi_buf, ZZ.bi_buf >>= 8, ZZ.bi_valid -= 8)
-           })(ZZ)
-         }
-       };
-     var YZ = (ZZ, fZ, QZ, aZ) => {
-       let sZ = 65535 & ZZ,
-         GZ = ZZ >>> 16 & 65535,
-         pZ = 0;
-       for (; 0 !== QZ;) {
-         pZ = QZ > 2e3 ? 2e3 : QZ, QZ -= pZ;
-         do {
- ... (21 more removed lines; see GitHub link above)
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: ""
```

#### 8. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L241-L249` → after: `L274-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L274-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L274-L285) · [Before (L241-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/329.js#L241-L249)

```diff
-         2: "need dictionary",
-         1: "stream end",
-         0: "",
-         "-1": "file error",
-         "-2": "stream error",
-         "-3": "data error",
-         "-4": "insufficient memory",
-         "-5": "buffer error",
-         "-6": "incompatible version"
+         type: "Simulator",
+         title: "game:petSim",
+         description: "game:petSimDescription",
+         smallPicture: "bloxd_pet_sim_thumbnail_small_1",
+         largePicture: "bloxd_pet_sim_thumbnail_large_1",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 9. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L252-L314` → after: `L288-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L288-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L288-L296) · [Before (L252-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/329.js#L252-L314)

```diff
-         Z_NO_FLUSH: 0,
-         Z_PARTIAL_FLUSH: 1,
-         Z_SYNC_FLUSH: 2,
-         Z_FULL_FLUSH: 3,
-         Z_FINISH: 4,
-         Z_BLOCK: 5,
-         Z_TREES: 6,
-         Z_OK: 0,
-         Z_STREAM_END: 1,
-         Z_NEED_DICT: 2,
-         Z_ERRNO: -1,
-         Z_STREAM_ERROR: -2,
-         Z_DATA_ERROR: -3,
-         Z_MEM_ERROR: -4,
-         Z_BUF_ERROR: -5,
-         Z_NO_COMPRESSION: 0,
- ... (47 more removed lines; see GitHub link above)
+         type: "Shooting",
+         title: "Defusal",
+         description: "Defuse or detonate the spike!",
+         smallPicture: "thumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 10. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L316-L317` → after: `L298-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L298-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L298-L306) · [Before (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/329.js#L316-L317)

```diff
-       ef = (ZZ, fZ) => {
-         xZ(ZZ, ZZ.block_start >= 0 ? ZZ.block_start : -1, ZZ.strstart - ZZ.block_start, fZ), ZZ.block_start = ZZ.strstart, Lf(ZZ.strm)
+       Hb = {
+         type: "Arena",
+         title: "Capture the Flag",
+         description: "Classic 'Capture the Flag' with kits.",
+         smallPicture: "ctf",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: []
```

#### 11. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L319-L320` → after: `L308-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L308-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L308-L325) · [Before (L319-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/329.js#L319-L320)

```diff
-       Mf = (ZZ, fZ) => {
-         ZZ.pending_buf[ZZ.pending++] = fZ
+       tb = {
+         type: "Arena",
+         title: "Conqueror",
+         description: "Make tactical choices to conquer your enemies!",
+         smallPicture: "duos_combined_pic",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         firebaseConfig: {
+           apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+           projectId: "bloxd-ee1aa",
+           storageBucket: "bloxd-ee1aa.appspot.com",
+           messagingSenderId: "758847442742",
+           appId: "1:758847442742:web:c3d095738f8bde05f02d97",
+           measurementId: "G-SCYFMGGGEW"
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L322-L323` → after: `L327-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L327-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L327-L338) · [Before (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/329.js#L322-L323)

```diff
-       Xf = (ZZ, fZ) => {
-         ZZ.pending_buf[ZZ.pending++] = fZ >>> 8 & 255, ZZ.pending_buf[ZZ.pending++] = 255 & fZ
+       fb = {
+         type: "Arena",
+         title: "Capture the Flag",
+         description: "Capture the flag to win! It's that simple!",
+         smallPicture: "bloxd_capture_the_flag_thumbnail_small",
+         largePicture: "bloxd_capture_the_flag_thumbnail_large",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: []
```

#### 13. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L325-L327` → after: `L340-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L340-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L340-L349) · [Before (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/329.js#L325-L327)

```diff
-       df = (ZZ, fZ, QZ, aZ) => {
-         let sZ = ZZ.avail_in;
-         return sZ > aZ && (sZ = aZ), 0 === sZ ? 0 : (ZZ.avail_in -= sZ, fZ.set(ZZ.input.subarray(ZZ.next_in, ZZ.next_in + sZ), QZ), 1 === ZZ.state.wrap ? ZZ.adler = YZ(ZZ.adler, fZ, sZ, QZ) : 2 === ZZ.state.wrap && (ZZ.adler = FZ(ZZ.adler, fZ, sZ, QZ)), ZZ.next_in += sZ, ZZ.total … [truncated]
+       Xb = {
+         type: "Survival",
+         title: "Survival Royale",
+         description: "Fortnite but way better ofc ;)",
+         smallPicture: "survivalRoyale",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 14. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L329-L352` → after: `L351-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L351-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L351-L366) · [Before (L329-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/329.js#L329-L352)

```diff
-       Ef = (ZZ, fZ) => {
-         let QZ, aZ, sZ = ZZ.max_chain_length,
-           GZ = ZZ.strstart,
-           pZ = ZZ.prev_length,
-           yZ = ZZ.nice_match;
-         const rZ = ZZ.strstart > ZZ.w_size - hf ? ZZ.strstart - (ZZ.w_size - hf) : 0,
-           NZ = ZZ.window,
-           gZ = ZZ.w_mask,
-           IZ = ZZ.prev,
-           CZ = ZZ.strstart + zf;
-         let KZ = NZ[GZ + pZ - 1],
-           vZ = NZ[GZ + pZ];
-         ZZ.prev_length >= ZZ.good_match && (sZ >>= 2), yZ > ZZ.lookahead && (yZ = ZZ.lookahead);
-         do {
-           if (QZ = fZ, NZ[QZ + pZ] === vZ && NZ[QZ + pZ - 1] === KZ && NZ[QZ] === NZ[GZ] && NZ[++QZ] === NZ[GZ + 1]) {
-             GZ += 2, QZ++;
- ... (8 more removed lines; see GitHub link above)
+       Kb = {
+         type: "Parkour",
+         title: "Parkour Builder",
+         description: "Race through a parkour map with a twist - each round, you get to add a new block to the course!",
+         smallPicture: "uchThumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         visibleBetweenDates: {
+           startDate: new Date("2025-10-24T14:00:00Z"),
+           endDate: new Date("2025-10-25T14:00:00Z")
+         },
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 15. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L354-L372` → after: `L368-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L368-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L368-L377) · [Before (L354-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/329.js#L354-L372)

```diff
-       tf = ZZ => {
-         const fZ = ZZ.w_size;
-         let QZ, aZ, sZ, GZ, pZ;
-         do {
-           if (GZ = ZZ.window_size - ZZ.lookahead - ZZ.strstart, ZZ.strstart >= fZ + (fZ - hf)) {
-             ZZ.window.set(ZZ.window.subarray(fZ, fZ + fZ), 0), ZZ.match_start -= fZ, ZZ.strstart -= fZ, ZZ.block_start -= fZ, aZ = ZZ.hash_size, QZ = aZ;
-             do {
-               sZ = ZZ.head[--QZ], ZZ.head[QZ] = sZ >= fZ ? sZ - fZ : 0
-             } while (--aZ);
-             aZ = fZ, QZ = aZ;
-             do {
-               sZ = ZZ.prev[--QZ], ZZ.prev[QZ] = sZ >= fZ ? sZ - fZ : 0
-             } while (--aZ);
-             GZ += fZ
-           }
-           if (0 === ZZ.strm.avail_in) break;
- ... (3 more removed lines; see GitHub link above)
+       mb = {
+         type: "Arena",
+         title: "The Pit",
+         description: "Jump in the pit, beat everyone else!",
+         smallPicture: "thePitThumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 16. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L374-L392` → after: `L379-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L379-L390) · [Before (L374-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/329.js#L374-L392)

```diff
-       Hf = (ZZ, fZ) => {
-         let QZ, aZ;
-         for (;;) {
-           if (ZZ.lookahead < hf) {
-             if (tf(ZZ), ZZ.lookahead < hf && fZ === BZ) return 1;
-             if (0 === ZZ.lookahead) break
-           }
-           if (QZ = 0, ZZ.lookahead >= 3 && (ZZ.ins_h = Sf(ZZ, ZZ.ins_h, ZZ.window[ZZ.strstart + 3 - 1]), QZ = ZZ.prev[ZZ.strstart & ZZ.w_mask] = ZZ.head[ZZ.ins_h], ZZ.head[ZZ.ins_h] = ZZ.strstart), 0 !== QZ && ZZ.strstart - QZ <= ZZ.w_size - hf && (ZZ.match_length = Ef(ZZ, QZ)),  … [truncated]
-             if (aZ = wZ(ZZ, ZZ.strstart - ZZ.match_start, ZZ.match_length - 3), ZZ.lookahead -= ZZ.match_length, ZZ.match_length <= ZZ.max_lazy_match && ZZ.lookahead >= 3) {
-               ZZ.match_length--;
-               do {
-                 ZZ.strstart++, ZZ.ins_h = Sf(ZZ, ZZ.ins_h, ZZ.window[ZZ.strstart + 3 - 1]), QZ = ZZ.prev[ZZ.strstart & ZZ.w_mask] = ZZ.head[ZZ.ins_h], ZZ.head[ZZ.ins_h] = ZZ.strstart
-               } while (0 !== --ZZ.match_length);
-               ZZ.strstart++
-             } else ZZ.strstart += ZZ.match_length, ZZ.match_length = 0, ZZ.ins_h = ZZ.window[ZZ.strstart], ZZ.ins_h = Sf(ZZ, ZZ.ins_h, ZZ.window[ZZ.strstart + 1]);
-           else aZ = wZ(ZZ, 0, ZZ.window[ZZ.strstart]), ZZ.lookahead--, ZZ.strstart++;
- ... (3 more removed lines; see GitHub link above)
+       wb = {
+         type: "Racing",
+         title: "Rush Racing",
+         description: "Compete against other players in a fast-paced racing game!",
+         smallPicture: "racing_thumbnail_compressed",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 17. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L394-L411` → after: `L392-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L392-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L392-L409) · [Before (L394-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/329.js#L394-L411)

```diff
-       Pf = (ZZ, fZ) => {
-         let QZ, aZ, sZ;
-         for (;;) {
-           if (ZZ.lookahead < hf) {
-             if (tf(ZZ), ZZ.lookahead < hf && fZ === BZ) return 1;
-             if (0 === ZZ.lookahead) break
-           }
-           if (QZ = 0, ZZ.lookahead >= 3 && (ZZ.ins_h = Sf(ZZ, ZZ.ins_h, ZZ.window[ZZ.strstart + 3 - 1]), QZ = ZZ.prev[ZZ.strstart & ZZ.w_mask] = ZZ.head[ZZ.ins_h], ZZ.head[ZZ.ins_h] = ZZ.strstart), ZZ.prev_length = ZZ.match_length, ZZ.prev_match = ZZ.match_start, ZZ.match_length  … [truncated]
-             sZ = ZZ.strstart + ZZ.lookahead - 3, aZ = wZ(ZZ, ZZ.strstart - 1 - ZZ.prev_match, ZZ.prev_length - 3), ZZ.lookahead -= ZZ.prev_length - 1, ZZ.prev_length -= 2;
-             do {
-               ++ZZ.strstart <= sZ && (ZZ.ins_h = Sf(ZZ, ZZ.ins_h, ZZ.window[ZZ.strstart + 3 - 1]), QZ = ZZ.prev[ZZ.strstart & ZZ.w_mask] = ZZ.head[ZZ.ins_h], ZZ.head[ZZ.ins_h] = ZZ.strstart)
-             } while (0 !== --ZZ.prev_length);
-             if (ZZ.match_available = 0, ZZ.match_length = 2, ZZ.strstart++, aZ && (ef(ZZ, !1), 0 === ZZ.strm.avail_out)) return 1
-           } else if (ZZ.match_available) {
-             if (aZ = wZ(ZZ, 0, ZZ.window[ZZ.strstart - 1]), aZ && ef(ZZ, !1), ZZ.strstart++, ZZ.lookahead--, 0 === ZZ.strm.avail_out) return 1
-           } else ZZ.match_available = 1, ZZ.strstart++, ZZ.lookahead--
- ... (2 more removed lines; see GitHub link above)
+       lb = {
+         title: "Prison",
+         type: "Roleplay",
+         description: "Survive in maximum security prison!",
+         smallPicture: "prison_thumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         firebaseConfig: {
+           apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+           projectId: "bloxd-ee1aa",
+           storageBucket: "bloxd-ee1aa.appspot.com",
+           messagingSenderId: "758847442742",
+           appId: "1:758847442742:web:bd6d1461bd147389f02d97",
+           measurementId: "G-3NHZG8TJSS"
+ ... (2 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L414-L415` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L420-L421) · [Before (L414-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/329.js#L414-L415)

```diff
-     function Uf(ZZ, fZ, QZ, aZ, sZ) {
-       this.good_length = ZZ, this.max_lazy = fZ, this.nice_length = QZ, this.max_chain = aZ, this.func = sZ
+     function Jb(hh, bh, Bh) {
+       return `<${hh}><h2>${(0,db.g)(bh)}</h2>${Bh}</${hh}>`
```

#### 19. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L432-L596` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L424-L425) · [Before (L432-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/329.js#L432-L596)

```diff
-     function Vf() {
-       this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = qf, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, thi … [truncated]
-     }
-     const Df = ZZ => {
-         if (!ZZ || !ZZ.state) return bf(ZZ, pf);
-         ZZ.total_in = ZZ.total_out = 0, ZZ.data_type = uf;
-         const fZ = ZZ.state;
-         return fZ.pending = 0, fZ.pending_out = 0, fZ.wrap < 0 && (fZ.wrap = -fZ.wrap), fZ.status = fZ.wrap ? 42 : nf, ZZ.adler = 2 === fZ.wrap ? 0 : 1, fZ.last_flush = BZ, mZ(fZ), sf
-       },
-       Yf = ZZ => {
-         const fZ = Df(ZZ);
-         var QZ;
-         return fZ === sf && ((QZ = ZZ.state).window_size = 2 * QZ.w_size, Wf(QZ.head), QZ.max_lazy_match = kf[QZ.level].max_lazy, QZ.good_match = kf[QZ.level].good_length, QZ.nice_match = kf[QZ.level].nice_length, QZ.max_chain_length = kf[QZ.level].max_chain, QZ.strstart = 0, QZ. … [truncated]
-       },
-       Of = (ZZ, fZ, QZ, aZ, sZ, GZ) => {
-         if (!ZZ) return pf;
- ... (149 more removed lines; see GitHub link above)
+     function Sb(hh) {
+       return hh.map((hh => `<p>${(0,db.g)(hh)}</p>`)).join("")
```

#### 20. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L657-L673` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L429) · [Before (L657-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/329.js#L657-L673)

```diff
-       this.options = Rf({
-         level: rQ,
-         method: gQ,
-         IC: 16384,
-         windowBits: 15,
-         memLevel: 8,
-         strategy: NQ
-       }, ZZ || {});
-       let fZ = this.options;
-       fZ.raw && fZ.windowBits > 0 ? fZ.windowBits = -fZ.windowBits : fZ.gzip && fZ.windowBits > 0 && fZ.windowBits < 16 && (fZ.windowBits += 16), this.err = 0, this.hg = "", this.ended = !1, this.chunks = [], this.strm = new ZQ, this.strm.avail_out = 0;
-       let QZ = Ff.deflateInit2(this.strm, fZ.level, fZ.method, fZ.windowBits, fZ.memLevel, fZ.strategy);
-       if (QZ !== pQ) throw new Error(TZ[QZ]);
-       if (fZ.header && Ff.deflateSetHeader(this.strm, fZ.header), fZ.dictionary) {
-         let ZZ;
-         if (ZZ = "string" === typeof fZ.dictionary ? wf(fZ.dictionary) : "[object ArrayBuffer]" === fQ.call(fZ.dictionary) ? new Uint8Array(fZ.dictionary) : fZ.dictionary, QZ = Ff.deflateSetDictionary(this.strm, ZZ), QZ !== pQ) throw new Error(TZ[QZ]);
-         this._dict_set = !0
- ... (1 more removed lines; see GitHub link above)
+       return `<ul>${hh.map((hh=>`<li>${hh}</li>`)).join("")}</ul>`
```

#### 21. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L676-L679` → after: `L432-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L432-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L432-L433) · [Before (L676-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/329.js#L676-L679)

```diff
-     function CQ(ZZ, fZ) {
-       const QZ = new IQ(fZ);
-       if (QZ.push(ZZ, !0), QZ.err) throw QZ.hg || TZ[QZ.err];
-       return QZ.result
+     function Nb(hh) {
+       return ab(hh.map(db.g))
```

#### 22. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L863-L864` → after: `L436-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L436-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L436-L441) · [Before (L863-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/329.js#L863-L864)

```diff
-     function HQ() {
-       this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = … [truncated]
+     function gb(hh, bh) {
+       return ab(hh.similarGames.map((hh => {
+         var Bh, Vh;
+         const kh = null !== (Bh = null === (Vh = Ib.e[hh]) || void 0 === Vh ? void 0 : Vh.name) && void 0 !== Bh ? Bh : bh(xh.e[hh].title);
+         return `<a href="${(0,db.g)((0,db.y)(hh))}">${(0,db.g)(kh)}</a>`
+       })))
```

#### 23. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L866-L1336` → after: `L443-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L443-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L443-L455) · [Before (L866-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/329.js#L866-L1336)

```diff
-     const PQ = ZZ => {
-         if (!ZZ || !ZZ.state) return LQ;
-         const fZ = ZZ.state;
-         return ZZ.total_in = ZZ.total_out = fZ.total = 0, ZZ.hg = "", fZ.wrap && (ZZ.adler = 1 & fZ.wrap), fZ.mode = 1, fZ.last = 0, fZ.havedict = 0, fZ.dmax = 32768, fZ.head = null, fZ.hold = 0, fZ.bits = 0, fZ.lencode = fZ.lendyn = new Int32Array(852), fZ.distcode = fZ.distdyn  … [truncated]
-       },
-       UQ = ZZ => {
-         if (!ZZ || !ZZ.state) return LQ;
-         const fZ = ZZ.state;
-         return fZ.wsize = 0, fZ.whave = 0, fZ.wnext = 0, PQ(ZZ)
-       },
-       kQ = (ZZ, fZ) => {
-         let QZ;
-         if (!ZZ || !ZZ.state) return LQ;
-         const aZ = ZZ.state;
-         return fZ < 0 ? (QZ = 0, fZ = -fZ) : (QZ = 1 + (fZ >> 4), fZ < 48 && (fZ &= 15)), fZ && (fZ < 8 || fZ > 15) ? LQ : (null !== aZ.window && aZ.wbits !== fZ && (aZ.window = null), aZ.wrap = QZ, aZ.wbits = fZ, UQ(ZZ))
-       },
- ... (455 more removed lines; see GitHub link above)
+     async function Fb(hh, bh) {
+       const Bh = (0, db.F)(hh);
+       if (!Bh) return null;
+       const xh = await (0, Ib.h)(Bh),
+         Vh = (0, Ib.g)(xh),
+         kh = xh.faq.map((hh => {
+           let {
+             question: bh,
+             answer: Bh
+           } = hh;
+           return `<h3>${(0,db.g)(bh)}</h3><p>${(0,db.g)(Bh)}</p>`
+         })).join("");
+       return `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><article>${[`<header><h1>${(0,db.g)(xh.name)}</h1><p>${(0,db.g)(xh.description)}</p></header>`,Jb("section",Vh.whatIs,Sb(xh.whatIs)),Jb("section",Vh.howToPlay,Sb(xh.howToPlay)) … [truncated]
```

#### 24. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1339-L1342` → after: `L467-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L467-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L467-L469) · [Before (L1339-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/329.js#L1339-L1342)

```diff
-     function Ga(ZZ, fZ) {
-       const QZ = new sa(fZ);
-       if (QZ.push(ZZ), QZ.err) throw QZ.hg || TZ[QZ.err];
-       return QZ.result
+     function Vh(hh) {
+       var bh, Bh;
+       return null !== (bh = null === (Bh = (0, xh.q)(hh)) || void 0 === Bh ? void 0 : Bh.defaultListedVariation) && void 0 !== bh ? bh : hh
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/330.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/330.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2)

#### 1. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/330.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/330.js#L4)

```diff
-   43281: (ZZ, fZ, QZ) => {
+   43722: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L8-L31` → after: `L8-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L8-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/330.js#L8-L81) · [Before (L8-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/330.js#L8-L31)

```diff
-     QZ(43275);
-     var aZ = QZ(74),
-       sZ = QZ(2006),
-       GZ = QZ(1509),
-       pZ = QZ(1782),
-       yZ = QZ(1506),
-       rZ = QZ(7682),
-       NZ = QZ(1970),
-       gZ = QZ(1581);
-     let IZ;
- 
-     function CZ() {
-       var ZZ;
-       void 0 === IZ && (IZ = null !== (ZZ = window.bloxdGiftCardCode) && void 0 !== ZZ ? ZZ : null, delete window.bloxdGiftCardCode);
-       return IZ
-     }
- ... (8 more removed lines; see GitHub link above)
+     Bh(10084);
+     var xh = Bh(52),
+       Vh = Bh(43730),
+       kh = Bh(43989),
+       Oh = Bh(44097),
+       vh = Bh(44126),
+       Zh = Bh(44133),
+       Rh = Bh(44217),
+       nh = Bh(44225),
+       oh = Bh(44234),
+       Wh = Bh(44272),
+       Th = (Bh(44279), Bh(734)),
+       Hh = Bh(889),
+       th = Bh(1467),
+       fh = Bh(19),
+       Xh = Bh(6195),
+ ... (58 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L34-L51` → after: `L84-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L84-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/330.js#L84-L148) · [Before (L34-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/330.js#L34-L51)

```diff
-       } = (0, GZ.J)(), [fZ] = (0, aZ.useState)(CZ);
-       return (0, aZ.useEffect)((() => KZ), []), (0, uZ.jsxs)(rZ.e, {
-         children: [(0, uZ.jsxs)("main", {
-           className: "GiftCardPageBody GiftCardRedeemPage",
-           children: [(0, uZ.jsx)("header", {
-             className: "GiftCardPageHeader",
-             children: (0, uZ.jsx)("h1", {
-               className: "FullyFancyText",
-               children: ZZ("giftCard:heading")
-             })
-           }), (0, uZ.jsx)(gZ.d, {
-             level: 2,
-             surface: "panel",
-             className: "GiftCardRedeemPanel",
-             children: (0, uZ.jsx)(vZ.c, {
-               initialCode: fZ,
- ... (2 more removed lines; see GitHub link above)
+       } = (0, th.D)(), {
+         clientEscMenuOptions: kb
+       } = (0, fh.m)(["clientEscMenuOptions"]), Zb = (0, xh.useRef)(null), Rb = (0, xh.useRef)(null), nb = (0, xh.useRef)(null), ob = (0, Xh.d)(Zb), [Wb, Tb] = (0, xh.useState)(!1), [Hb, tb] = (0, xh.useState)(!1), [fb, Xb] = (0, xh.useState)(!0), Kb = (0, xh.useRef)(!1), [mb, wb] … [truncated]
+       Ib[0] === db[0] && Ib[1] === db[1] && Ib[2] === db[2] || (Jb(db), null !== Lb && pb({
+         ...Lb,
+         position: Ob(Lb.position, Ob(Ib, vb(db, -1)))
+       }));
+       const Sb = (0, xh.useMemo)((() => function(hh) {
+           return [hh.max[0] - hh.min[0] + 1, hh.max[1] - hh.min[1] + 1, hh.max[2] - hh.min[2] + 1]
+         }(qh)), [qh]),
+         ab = (0, xh.useMemo)((() => function(hh, bh) {
+           const Bh = [],
+             xh = [];
+           for (const [Vh, kh] of Object.entries(hh.frequencies)) {
+             const hh = Number(Vh);
+             for (const [Vh, Oh] of Object.entries(kh)) {
+ ... (49 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L55` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/330.js#L447) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/330.js#L55)

```diff
-         }), (0, uZ.jsx)(pZ.PopupHost, {}), yZ.b]
+         })]
```

#### 5. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L59` → after: `L700-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L700-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/330.js#L700-L774) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/330.js#L59)

```diff
-   43275: () => {}
+   42866: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => xh,
+       e: () => Vh,
+       f: () => Wh,
+       i: () => oh,
+       j: () => vh,
+       n: () => Hh,
+       o: () => th,
+       r: () => Rh,
+       u: () => Zh,
+       v: () => nh
+     });
+     const xh = Math.PI / 2 - .001,
+       Vh = .0066 * Math.PI / 180,
+       kh = 2 * Math.PI,
+ ... (59 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/331.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/331.js` (67 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430)

#### 1. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L4)

```diff
-   43387: (ZZ, fZ, QZ) => {
+   44446: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L6)

```diff
-       d: () => NZ
+       e: () => xh,
+       i: () => Vh
```

#### 3. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L8-L19` → after: `L9-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L9-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L9-L35) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L8-L19)

```diff
-     var aZ = QZ(7736);
-     const sZ = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
- 
-     function GZ(ZZ) {
-       return new Promise(((fZ, QZ) => {
-         ZZ.onsuccess = () => {
-           fZ(ZZ.result)
-         }, ZZ.onerror = () => {
-           QZ(ZZ.error)
-         }
-       }))
-     }
+     const xh = "The world isn't loaded, so no blocks can be seen.",
+       Vh = "The world isn't loaded, so nothing in it can be seen."
+   },
+   43084: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Ch,
+       h: () => lh
+     });
+     var xh = Bh(4668),
+       Vh = Bh(1910),
+       kh = Bh(52),
+       Oh = Bh(43086),
+       vh = Bh(4615),
+       Zh = Bh(1578),
+       Rh = Bh(2639),
+       nh = Bh(2601),
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L21-L32` → after: `L37-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L37-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L37-L42) · [Before (L21-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L21-L32)

```diff
-     function pZ(ZZ) {
-       return new Promise(((fZ, QZ) => {
-         ZZ.oncomplete = () => {
-           fZ()
-         }, ZZ.onerror = () => {
-           QZ(ZZ.error)
-         }, ZZ.onabort = () => {
-           var fZ;
-           QZ(null !== (fZ = ZZ.error) && void 0 !== fZ ? fZ : new Error("IndexedDB transaction aborted"))
-         }
-       }))
-     }
+     function Ch() {
+       const {
+         t: hh
+       } = (0, Wh.D)(), {
+         hideAds: bh
+       } = (0, Xh.m)(["hideAds"]), [Bh, Hh] = (0, kh.useState)(!1), [Ch, Yh] = (0, kh.useState)(null), [Qh, Lh] = (0, kh.useState)(1), [ph, dh] = (0, kh.useState)(!1), [Ih, Jh] = (0, kh.useState)(!1), Sh = Ih || bh, ah = (0, kh.useRef)(0), Nh = (0, kh.useRef)(!1), gh = (0, kh.useR … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L34-L36` → after: `L44-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L44-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L44-L47) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L34-L36)

```diff
-     function yZ(ZZ) {
-       return IDBKeyRange.bound([ZZ], [ZZ, []])
-     }
+       function qh() {
+         const hh = Ih ? "Rested Speed" : null;
+         Rh.gameBridge.send("wakeUp", Sh ? null !== Ch && void 0 !== Ch ? Ch : hh : null), sh.current = null, Hh(!1), Yh(null), Lh(1), dh(!1), Jh(!1)
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L38-L39` → after: `L49-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L49-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L49-L155) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L38-L39)

```diff
-     function rZ(ZZ, fZ) {
-       return IDBKeyRange.bound([ZZ, fZ], [ZZ, fZ, []])
+       function zh() {
+         return !ph && (qh(), !0)
+       }
+       return (0, Vh.h)("PlayerPhysicsTypeUpdate", (hh => {
+         hh !== sh.current && (sh.current = hh, hh === Oh.r.SLEEPING ? (gh.current || (ah.current = Rh.gameBridge.lookup("cameraZoom", null), gh.current = !0), Nh.current = !0, Rh.gameBridge.send("setCameraZoom", 3), Hh(!0), Lh(function() {
+           for (const hh of Rh.gameBridge.lookup("blocksStandingOn", null)) {
+             if (Th.d.leafBeds.includes(hh)) return console.log(`Found leaf bed: ${hh}`), 1;
+             if (Th.d.woolBeds.includes(hh)) return console.log(`Found woold bed: ${hh}`), 2;
+             if (Th.d.strongBeds.includes(hh)) return console.log(`Found strong bed ${hh}`), 3
+           }
+           return 1
+         }())) : (gh.current = !1, Hh(!1), Yh(null), Lh(1)))
+       })), (0, kh.useEffect)((() => () => {
+         (0, Zh.y)(lh)
+       }), []), (0, kh.useEffect)((() => {
+         Bh ? (0, Zh.C)(lh) : ((0, Zh.y)(lh), Nh.current && (Rh.gameBridge.send("setCameraZoom", ah.current), Nh.current = !1))
+ ... (91 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L43-L46` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L192) · [Before (L43-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L43-L46)

```diff
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
-       }
-       get working() {
-         return !this.failed
+         this.fullTiltSinceMs = null
```

#### 8. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L48-L53` → after: `L194-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L194-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L194-L200) · [Before (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L48-L53)

```diff
-       static get supported() {
-         try {
-           return "undefined" !== typeof indexedDB
-         } catch {
-           return !1
-         }
+       update(hh, bh, Bh) {
+         const xh = (0, nh.h)(hh, bh.lookDeadzone);
+         if (Math.hypot(xh.x, xh.y) < .9 || Math.abs(xh.x) < Math.abs(xh.y)) return this.fullTiltSinceMs = null, 1;
+         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Bh);
+         const Vh = (kh = bh.lookSensitivityX, Math.min(1, 100 / kh));
+         var kh;
+         return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (Bh - this.fullTiltSinceMs - 250 * Vh) / (200 * Vh)))
```

#### 9. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L55-L58` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L202-L203) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L55-L58)

```diff
-       putRecording(ZZ) {
-         this.write(["recordings"], (fZ => {
-           fZ.objectStore("recordings").put(ZZ)
-         }))
+       reset() {
+         this.fullTiltSinceMs = null
```

#### 10. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L60-L65` → after: `L205-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L205-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L205-L225) · [Before (L60-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L60-L65)

```diff
-       putVideoSequence(ZZ, fZ, QZ) {
-         this.write(["recordings", "videoSequences"], (aZ => {
-           aZ.objectStore("recordings").put(ZZ), aZ.objectStore("videoSequences").put({
-             recordingId: ZZ.recordingId,
-             segmentId: fZ,
-             sequence: QZ
+     }
+     const Wh = (hh, bh, Bh, xh, Vh) => {
+         let kh = 1;
+         return "boost" === Bh.lookCurve ? kh = hh.update(bh, Bh, Vh) : hh.reset(),
+           function(hh, bh) {
+             let {
+               yawBoost: Bh = 1,
+               aiming: xh = !1
+             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+             const Vh = (0, nh.f)((0, nh.h)(hh, bh.lookDeadzone), bh.lookCurve),
+               kh = 220 * Math.PI / 180,
+               Oh = xh ? bh.aimLookSensitivity / 100 : 1,
+               vh = bh.lookSensitivityX / 100 * Oh,
+               Zh = bh.lookSensitivityY / 100 * Oh;
+             return {
+               yawRadPerSec: Vh.x * kh * vh * Bh * (bh.invertLookX ? -1 : 1),
+ ... (5 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L67-L74` → after: `L227-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L227-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L227-L310) · [Before (L67-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L67-L74)

```diff
-         }))
-       }
-       appendVideo(ZZ, fZ) {
-         this.write(["videoHeaders", "videoChunks"], (QZ => {
-           QZ.objectStore("videoHeaders").put(ZZ);
-           const aZ = QZ.objectStore("videoChunks");
-           for (const ZZ of fZ) aZ.put(ZZ)
-         }))
+       },
+       Th = (hh, bh) => bh ? {
+         move: hh.rightStick,
+         look: hh.leftStick
+       } : {
+         move: hh.leftStick,
+         look: hh.rightStick
+       };
+     var Hh = Bh(1578),
+       th = Bh(7089),
+       fh = Bh(43084),
+       Xh = Bh(2333),
+       Kh = Bh(1461),
+       mh = Bh(12927),
+       wh = Bh(13438),
+       lh = Bh(13553);
+ ... (68 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L76-L85` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L312-L313) · [Before (L76-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L76-L85)

```diff
-       putVideoProgress(ZZ, fZ) {
-         this.write(["videoProgress", "videoChunks"], (QZ => {
-           if (QZ.objectStore("videoProgress").put(ZZ), fZ > 0) {
-             const {
-               recordingId: aZ,
-               segmentId: sZ
-             } = ZZ;
-             QZ.objectStore("videoChunks").delete(IDBKeyRange.bound([aZ, sZ, 0], [aZ, sZ, fZ], !1, !0))
-           }
-         }))
+       update(hh, bh) {
+         return hh ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= bh, bh - this.lostAtMs >= 250)
```

#### 13. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L87-L90` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L315-L316) · [Before (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L87-L90)

```diff
-       removeVideoChunks(ZZ, fZ) {
-         this.write(["videoChunks"], (QZ => {
-           QZ.objectStore("videoChunks").delete(rZ(ZZ, fZ))
-         }))
+       reset() {
+         this.lostAtMs = null
```

#### 14. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L92-L95` → after: `L318-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L318-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L318-L321) · [Before (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L92-L95)

```diff
-       removeVideo(ZZ, fZ) {
-         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (QZ => {
-           QZ.objectStore("videoHeaders").delete([ZZ, fZ]), QZ.objectStore("videoChunks").delete(rZ(ZZ, fZ)), QZ.objectStore("videoSequences").delete([ZZ, fZ]), QZ.objectStore("videoProgress").delete([ZZ, fZ])
-         }))
+     }
+     class yh {
+       constructor(hh, bh) {
+         this.press = hh, this.release = bh, this.downAtMs = null, this.token = null, this.latched = !1
```

#### 15. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L97-L100` → after: `L323-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L323-L325) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L97-L100)

```diff
-       putTelemetry(ZZ) {
-         this.write(["telemetry"], (fZ => {
-           fZ.objectStore("telemetry").put(ZZ)
-         }))
+       update(hh, bh, Bh, xh) {
+         if (hh && null === this.downAtMs) return this.downAtMs = Bh, this.latched = xh, void(this.token = this.press(xh));
+         null !== this.downAtMs && (this.latched ? hh && this.end() : !bh && Bh - this.downAtMs >= 40 && this.end())
```

#### 16. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L102-L105` → after: `L327-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L327-L328) · [Before (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L102-L105)

```diff
-       removeTelemetry(ZZ, fZ) {
-         this.write(["telemetry"], (QZ => {
-           QZ.objectStore("telemetry").delete([ZZ, fZ])
-         }))
+       isLatched() {
+         return null !== this.downAtMs && this.latched
```

#### 17. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L107-L110` → after: `L330-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L330-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L330-L331) · [Before (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L107-L110)

```diff
-       putDom(ZZ) {
-         this.write(["dom"], (fZ => {
-           fZ.objectStore("dom").put(ZZ)
-         }))
+       unlatch() {
+         this.latched = !1
```

#### 18. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L112-L119` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L333-L334) · [Before (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L112-L119)

```diff
-       queueDom(ZZ, fZ, QZ) {
-         this.write(["recordings", "dom", "domTail"], (aZ => {
-           aZ.objectStore("recordings").put(ZZ), aZ.objectStore("dom").put(fZ), aZ.objectStore("domTail").delete(rZ(fZ.recordingId, QZ))
-         }), (aZ => {
-           console.warn(`Session replay couldn't journal page recording chunk ${fZ.sequence}; a closing tab may lose it.`, aZ), this.write(["recordings", "domTail"], (aZ => {
-             aZ.objectStore("recordings").put(ZZ), aZ.objectStore("domTail").delete(rZ(fZ.recordingId, QZ))
-           }))
-         }))
+       cancel() {
+         null !== this.downAtMs && this.end()
```

#### 19. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L121-L124` → after: `L336-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L336-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L336-L338) · [Before (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L121-L124)

```diff
-       putDomTail(ZZ) {
-         this.tailRecordings.add(ZZ.recordingId), this.write(["domTail"], (fZ => {
-           fZ.objectStore("domTail").put(ZZ)
-         }))
+       end() {
+         const hh = this.token;
+         this.downAtMs = null, this.token = null, this.latched = !1, this.release(hh)
```

#### 20. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L126-L129` → after: `L340-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L340-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L340-L430) · [Before (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L126-L129)

```diff
-       removeDomTail(ZZ, fZ) {
-         this.write(["domTail"], (QZ => {
-           QZ.objectStore("domTail").delete(rZ(ZZ, fZ))
-         }))
+     }
+     const Ph = {
+         kind: "specialAction",
+         action: "SpecialAction2"
+       },
+       rh = hh => {
+         let bh = null;
+         const Bh = new eh.e,
+           xh = () => {
+             bh && (((hh, bh, Bh) => {
+               switch (Bh.kind) {
+                 case "reload":
+                   return void bh.specialActionUp("SpecialAction1");
+                 case "specialAction":
+                   return void bh.specialActionUp(Bh.action);
+                 case "customButton":
+ ... (75 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L131-L134` → after: `L432-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L432-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L432-L439) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L131-L134)

```diff
-       removeDom(ZZ, fZ) {
-         this.write(["dom"], (QZ => {
-           QZ.objectStore("dom").delete([ZZ, fZ])
-         }))
+     }
+     var Bb = Bh(13602),
+       xb = Bh(13490),
+       Vb = Bh(13492),
+       kb = Bh(13496);
+     class Ob {
+       constructor(hh) {
+         this.bodies = hh, this.gesture = new eh.e, this.zoomBodies = null
```

#### 22. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L136-L139` → after: `L441-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L441-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L441-L445) · [Before (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L136-L139)

```diff
-       putTimeline(ZZ) {
-         this.write(["timeline"], (fZ => {
-           fZ.objectStore("timeline").put(ZZ)
-         }))
+       update(hh, bh, Bh, xh, Vh) {
+         if (!Vh) return this.release(), hh.wasPressed(bh);
+         if (null !== this.zoomBodies) return hh.isHeld(bh) || this.endZoom(), !1;
+         const kh = this.gesture.update(hh.wasPressed(bh), hh.isHeld(bh), Bh, xh);
+         return "hold" === kh && hh.isHeld(bh) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === kh
```

#### 23. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L141-L145` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L447-L448) · [Before (L141-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L141-L145)

```diff
-       removeTimeline(ZZ, fZ) {
-         0 !== fZ.length && this.write(["timeline"], (QZ => {
-           const aZ = QZ.objectStore("timeline");
-           for (const sZ of fZ) aZ.delete([ZZ, sZ])
-         }))
+       release() {
+         this.gesture.release(), this.endZoom()
```

#### 24. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L147-L149` → after: `L450-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L450-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L450-L452) · [Before (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L147-L149)

```diff
-       async listRecordings() {
-         const ZZ = await this.open();
-         return await GZ(ZZ.transaction("recordings", "readonly").objectStore("recordings").getAll())
+       endZoom() {
+         var hh;
+         null === (hh = this.zoomBodies) || void 0 === hh || hh.zoom(!1), this.zoomBodies = null
```

#### 25. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L151-L155` → after: `L454-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L454-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L454-L460) · [Before (L151-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L151-L155)

```diff
-       async read(ZZ) {
-         const fZ = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
-           QZ = yZ(ZZ.recordingId),
-           aZ = ZZ => GZ(fZ.objectStore(ZZ).getAll(QZ)),
-           [sZ, pZ, rZ, NZ, gZ, IZ, CZ, KZ] = await Promise.all([aZ("videoHeaders"), aZ("videoChunks"), aZ("videoSequences"), aZ("videoProgress"), aZ("telemetry"), aZ("dom"), aZ("domTail"), aZ("timeline")]);
+     }
+     var vb = Bh(13393),
+       Zb = Bh(13452);
+     const Rb = () => vb.e[(0, Rh.g)().tapHoldTime].wheelMs,
+       nb = () => ((0, Nh.c)(), (0, Zb.c)("controllerMenuKey")),
+       ob = (hh, bh, Bh) => new yh((Bh => {
+         const xh = hh.bodies();
```

#### 26. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L157-L168` → after: `L462-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L462-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L462-L692) · [Before (L157-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L157-L168)

```diff
-           recording: ZZ,
-           telemetry: gZ,
-           dom: IZ,
-           domTails: CZ,
-           timeline: KZ,
-           video: sZ.map((ZZ => {
-             var fZ, QZ, aZ;
-             return {
-               header: ZZ,
-               sequence: null !== (fZ = null === (QZ = rZ.find((fZ => fZ.segmentId === ZZ.segmentId))) || void 0 === QZ ? void 0 : QZ.sequence) && void 0 !== fZ ? fZ : null,
-               progress: null !== (aZ = NZ.find((fZ => fZ.segmentId === ZZ.segmentId))) && void 0 !== aZ ? aZ : null,
-               chunks: pZ.filter((fZ => fZ.segmentId === ZZ.segmentId))
+           bodies: xh,
+           press: bh(xh, Bh)
+         }
+       }), (hh => {
+         let {
+           bodies: bh,
+           press: xh
+         } = hh;
+         Bh(bh, xh)
+       })),
+       Wb = {
+         running: !1,
+         latchedAtMs: -1 / 0
+       },
+       Tb = hh => {
+         const bh = {
+ ... (215 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L170` → after: `L694-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L694-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L694-L696) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L170)

```diff
-           }))
+           })();
+         return () => {
+           lb(), hh.uninstall(), (0, Bb.f)(!1), (0, kb.i)(!1), Vh.i.unsubscribe(Oh), Vh.i.unsubscribe(Dh), pb(), db(), Ib(), dh.uninstall()
```

#### 28. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L172-L194` → after: `L698-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L698-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L698-L813) · [Before (L172-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L172-L194)

```diff
-       }
-       async deleteRecording(ZZ) {
-         const fZ = (await this.open()).transaction([...sZ], "readwrite");
-         fZ.objectStore("recordings").delete(ZZ);
-         for (const QZ of sZ.slice(1)) fZ.objectStore(QZ).delete(yZ(ZZ));
-         await pZ(fZ)
-       }
-       async forgetSent(ZZ, fZ) {
-         const QZ = (await this.open()).transaction([...sZ], "readwrite"),
-           {
-             recordingId: aZ
-           } = ZZ;
-         QZ.objectStore("recordings").put(ZZ);
-         for (const sZ of fZ.videoSegmentIds) QZ.objectStore("videoHeaders").delete([aZ, sZ]), QZ.objectStore("videoChunks").delete(rZ(aZ, sZ)), QZ.objectStore("videoSequences").delete([aZ, sZ]), QZ.objectStore("videoProgress").delete([aZ, sZ]);
-         for (const sZ of fZ.telemetrySequences) QZ.objectStore("telemetry").delete([aZ, sZ]);
-         for (const sZ of fZ.domSequences) QZ.objectStore("dom").delete([aZ, sZ]);
- ... (7 more removed lines; see GitHub link above)
+       };
+     var Hb = Bh(44466),
+       tb = Bh(2678),
+       fb = Bh(44382),
+       Xb = Bh(8393),
+       Kb = Bh(8378),
+       mb = Bh(44385),
+       wb = Bh(42390),
+       lb = Bh(8408),
+       Cb = Bh(44458),
+       ib = Bh(4843),
+       Yb = Bh(4922);
+     const Qb = hh => {
+         const bh = lb.b.indexOf(hh);
+         if (bh < 0) throw new Error(`No core action "${hh}"`);
+         return bh
+ ... (100 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L196-L198` → after: `L815-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L815-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L815-L852) · [Before (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L196-L198)

```diff
-         if (this.failed) return;
-         const aZ = aZ => {
-           try {
+         return {
+           bodies: () => hh,
+           look: eb(),
+           move: (hh, Bh) => {
+             var Vh;
+             xh();
+             const {
+               bits: kh,
+               flips: Oh
+             } = (hh => {
+               if (null === hh) return {
+                 bits: fb.Ad.Peek,
+                 flips: 0
+               };
+               const bh = hh.sneakHeld ? fb.Ad.SneakHeld : 0;
+               return "hold" === hh.mode ? {
+ ... (22 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L200-L203` → after: `L854-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L854-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L854-L889) · [Before (L200-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L200-L203)

```diff
-             const GZ = aZ.transaction(ZZ, "readwrite");
-             fZ(GZ), null === (sZ = GZ.commit) || void 0 === sZ || sZ.call(GZ), pZ(GZ).catch(QZ)
-           } catch (GZ) {
-             QZ(GZ)
+             return !1 === (null === (hh = cb()) || void 0 === hh ? void 0 : hh.localPlayerAlive())
+           },
+           isReplayMode: () => {
+             const hh = cb();
+             return null !== hh && 0 !== (Db(hh) & fb.Ld.Replay)
+           },
+           isFreeCameraOn: () => {
+             const hh = cb();
+             return null !== hh && 0 !== (Db(hh) & fb.Ld.FreeCam)
+           },
+           targetsBlock: () => jb(cb()),
+           selectedSlotEmpty: () => {
+             var hh;
+             return !(null !== (hh = cb()) && void 0 !== hh && hh.items.held())
+           },
+           pickBlockAllowed: () => (0, Hb.d)((hh => tb.c.get(hh))) && !!tb.c.get("canPickBlocks"),
+ ... (20 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L225-L248` → after: `L892-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L892-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L892-L924) · [Before (L225-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L225-L248)

```diff
-       }
-       open() {
-         return this.opening ??= new Promise(((ZZ, fZ) => {
-           const QZ = indexedDB.open(aZ.i, 5);
-           QZ.onupgradeneeded = ZZ => {
-             const fZ = QZ.result;
-             ZZ.oldVersion < 1 && (fZ.createObjectStore("recordings", {
-               keyPath: "recordingId"
-             }), fZ.createObjectStore("videoHeaders", {
-               keyPath: ["recordingId", "segmentId"]
-             }), fZ.createObjectStore("videoChunks", {
-               keyPath: ["recordingId", "segmentId", "index"]
-             }), fZ.createObjectStore("videoSequences", {
-               keyPath: ["recordingId", "segmentId"]
-             }), fZ.createObjectStore("telemetry", {
-               keyPath: ["recordingId", "sequence"]
- ... (8 more removed lines; see GitHub link above)
+       },
+       Pb = () => {
+         const hh = Tb(yb()),
+           bh = (() => {
+             let hh = null,
+               bh = !1,
+               Bh = !1;
+             return Zh.b.register({
+               name: "wheel",
+               isActive: () => null !== ph(),
+               peek: () => {
+                 const hh = ph();
+                 return hh && dh(hh) ? null : {
+                   over: "gameplay",
+                   stick: (0, Rh.g)().swapSticks ? "right" : "left"
+                 }
+ ... (17 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L250-L262` → after: `L926-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L926-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L926-L943) · [Before (L250-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L250-L262)

```diff
-           };
-           let sZ = !1;
-           QZ.onblocked = () => {
-             sZ = !0, fZ(new Error("An older tab holds the upload journal at an earlier version"))
-           }, QZ.onsuccess = () => {
-             sZ ? QZ.result.close() : (this.db = QZ.result, this.db.onversionchange = () => {
-               var ZZ;
-               this.dropTails(), null === (ZZ = this.db) || void 0 === ZZ || ZZ.close(), this.db = null, this.opening = null
-             }, ZZ(QZ.result))
-           }, QZ.onerror = () => {
-             fZ(QZ.error)
-           }
-         })), this.opening
+           })(),
+           Bh = null;
+         return () => {
+           hh(), bh(), null === Bh || void 0 === Bh || Bh()
+         }
+       }
+   },
+   44440: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Zh
+     });
+     var xh = Bh(44446),
+       Vh = Bh(42923);
+ 
+     function kh(hh) {
+       return {
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L266` → after: `L1185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1185) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L266)

```diff
-   43347: (ZZ, fZ, QZ) => {
+   44458: (hh, bh, Bh) => {
```

#### 34. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L272-L273` → after: `L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1191) · [Before (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L272-L273)

```diff
-     var aZ = QZ(43336);
-     const sZ = new TextEncoder;
+     let xh = null;
```

#### 35. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L275-L322` → after: `L1193-L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1193-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1193-L1194) · [Before (L275-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L275-L322)

```diff
-     function GZ(ZZ, fZ) {
-       return new Blob([sZ.encode(`${JSON.stringify(ZZ)}\n`), fZ], {
-         type: "text/plain"
-       })
-     }
-     class pZ {
-       constructor(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
-         this.token = ZZ, this.relay = fZ, this.nowMs = QZ, this.refused = !1, this.skipUntilMs = 0
-       }
-       async send(ZZ, fZ, QZ, sZ, pZ) {
-         if (this.goesDirect(fZ, QZ)) return null;
-         const yZ = GZ({
-             token: this.token,
-             contentType: QZ,
-             target: ZZ
- ... (32 more removed lines; see GitHub link above)
+     function Vh(hh) {
+       xh = hh
```

#### 36. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L326` → after: `L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1198) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L326)

```diff
-       return void 0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.relay) ? null : new pZ(ZZ.token, ZZ.relay)
+       xh === hh && (xh = null)
```

#### 37. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L328-L335` → after: `L1200-L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1200-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1200-L1203) · [Before (L328-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L328-L335)

```diff
-     class rZ {
-       constructor() {
-         this.relays = new Map
-       }
-       for (ZZ) {
-         let fZ = this.relays.get(ZZ.recordingId);
-         return void 0 === fZ && (fZ = yZ(ZZ.partJoiner), this.relays.set(ZZ.recordingId, fZ)), fZ
-       }
+ 
+     function Oh() {
+       var hh;
+       null === (hh = xh) || void 0 === hh || hh()
```

#### 38. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L338` → after: `L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1206) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L338)

```diff
-   43360: (ZZ, fZ, QZ) => {
+   44393: (hh, bh, Bh) => {
```

#### 39. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L341-L342` → after: `L1221-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1221-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1221-L1232) · [Before (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L341-L342)

```diff
-       h: () => KZ,
-       i: () => rZ
+       g: () => ah,
+       gb: () => Xh,
+       j: () => Jh,
+       jb: () => mh,
+       k: () => Th,
+       nb: () => Ch,
+       o: () => th,
+       q: () => dh,
+       s: () => Fh,
+       v: () => Yh,
+       x: () => gh,
+       z: () => ph
```

#### 40. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L344-L347` → after: `L1234-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1234-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1234-L1265) · [Before (L344-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L344-L347)

```diff
-     var aZ = QZ(43336),
-       sZ = QZ(1532),
-       GZ = QZ(43354);
-     const pZ = 1024;
+     var xh = Bh(4579);
+     const Vh = {
+       Chat: 49,
+       UiRequestResponded: 91,
+       CodeCollab: 89,
+       SetCustomLobbyBlock: 60,
+       UpdateBook: 56,
+       UpdateBoard: 33,
+       UpdateMyCosmetic: 45,
+       PlayEmote: 90,
+       ReqDiscordReportKey: 9,
+       UserReport: 11,
+       LobbyReport: 12,
+       CustomGameReport: 13,
+       IgnoreUser: 34,
+       ShopMenuChanged: 26,
+ ... (16 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L349-L350` → after: `L1267-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1267-L1268) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L349-L350)

```diff
-     function yZ(ZZ) {
-       return 6e4 + Math.ceil(ZZ / 16384 * 1e3)
+     function kh(hh, bh) {
+       return !ArrayBuffer.isView(hh) || hh instanceof DataView ? Array.isArray(hh) ? hh.map((hh => bh(hh))) : hh : Array.from(hh, (hh => bh(hh)))
```

#### 42. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L353-L361` → after: `L1271-L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1271-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1271-L1275) · [Before (L353-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L353-L361)

```diff
-     function rZ(ZZ, fZ, QZ) {
-       const sZ = new FormData;
-       let GZ = fZ.byteLength + pZ;
-       for (const [pZ, yZ] of Object.entries(ZZ.fields)) sZ.append(pZ, yZ), GZ += (0, aZ.f)(pZ) + (0, aZ.f)(yZ);
-       return sZ.append("file", new Blob([fZ], {
-         type: QZ
-       })), {
-         form: sZ,
-         byteLength: GZ
+     function Oh(hh) {
+       if ("string" !== typeof hh) return hh;
+       for (let bh = 0; bh < hh.length; bh++) {
+         const Bh = hh.charCodeAt(bh);
+         if (Bh >= 55296 && Bh <= 57343) return Zh.decode(vh.encode(hh))
```

#### 43. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L365-L366` → after: `L1282-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1282-L1283) · [Before (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L365-L366)

```diff
-     function NZ(ZZ, fZ, QZ) {
-       return new GZ.c(`Segment ${ZZ} failed with ${fZ}${null===QZ?"":` (${QZ})`}`, fZ, QZ)
+     function Rh(hh) {
+       return hh
```

#### 44. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L370` → after: `L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1288) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L370)

```diff
-       if (ZZ < 200 || ZZ > 299) throw NZ("POST", ZZ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
+       return null === hh || "object" !== typeof hh ? hh : [Oh(hh.policy), Oh(hh.lZ)]
```

#### 45. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L373-L385` → after: `L1291-L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1291-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1291-L1292) · [Before (L373-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L373-L385)

```diff
-     function IZ(ZZ, fZ) {
-       if ((ZZ < 200 || ZZ > 299) && (!fZ || 412 !== ZZ)) throw NZ("PUT", ZZ, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-     }
-     async function CZ(ZZ) {
-       var fZ, QZ;
-       if (ZZ.ok) return null;
-       let aZ;
-       try {
-         aZ = await ZZ.text()
-       } catch (sZ) {
-         return console.warn("Session replay couldn't read storage's error answer", sZ), null
-       }
-       return null !== (fZ = null === (QZ = /<Code>([^<]+)<\/Code>/.exec(aZ)) || void 0 === QZ ? void 0 : QZ[1]) && void 0 !== fZ ? fZ : null
+     function Wh(hh) {
+       return null === hh || "object" !== typeof hh ? hh : [kh(hh.yk, Rh), kh(hh.fZ, Rh)]
```

#### 46. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L387-L455` → after: `L1294-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1294-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1294-L1297) · [Before (L387-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L387-L455)

```diff
-     class KZ {
-       constructor(ZZ) {
-         var fZ;
-         let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this.segmentUploadUrl = ZZ, this.deadline = void 0, this.relay = void 0, this.deadline = QZ.deadline, this.relay = null !== (fZ = QZ.relay) && void 0 !== fZ ? fZ : null
-       }
-       requestPutUrl(ZZ) {
-         return this.presign(ZZ)
-       }
-       requestPostTargets(ZZ) {
-         return this.presign(ZZ)
-       }
-       async presign(ZZ) {
-         const fZ = await fetch(this.segmentUploadUrl, {
-           method: "POST",
-           headers: {
- ... (53 more removed lines; see GitHub link above)
+ 
+     function Th(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.kv), Oh(bh.Ov)];
+       var bh
```

#### 47. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L457-L480` → after: `L1299-L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1299-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1299-L1302) · [Before (L457-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L457-L480)

```diff
-     class vZ {
-       async requestPutUrl(ZZ) {
-         return {
-           uploadUrl: "",
-           ifNoneMatch: !1
-         }
-       }
-       async requestPostTargets(ZZ) {
-         return {
-           targets: Array.from({
-             length: ZZ.parts.count
-           }, (() => ({
-             url: "",
-             fields: {}
-           }))),
-           expiresInSecs: 900
- ... (8 more removed lines; see GitHub link above)
+ 
+     function Hh(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [bh.id, bh.accepted];
+       var bh
```

#### 48. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L490-L491` → after: `L1305-L1307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1305-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1305-L1307) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L490-L491)

```diff
-     function GZ() {
-       return sZ()('(()=>{var ZZ={16:(ZZ,fZ,QZ)=>{function aZ(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function sZ(ZZ){return ZZ instanceof Uint8Array&&(!aZ()||!Buffer.isBuffer(ZZ))}function GZ(ZZ){return ZZ  … [truncated]
+     function th(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [bh.Zx, Oh(bh.Rx), bh.nx, Oh(bh.Tx), bh.mx, bh.wx, bh.iR, Oh(bh.YR), Oh(bh.QR)];
+       var bh
```

#### 49. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L493-L565` → after: `L1309-L1312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1309-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1309-L1312) · [Before (L493-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L493-L565)

```diff
-     class pZ {
-       constructor() {
-         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
-         this.quietMs = ZZ, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
-       }
-       pack(ZZ) {
-         return new Promise(((fZ, QZ) => {
-           var aZ;
-           const sZ = null !== (aZ = this.worker) && void 0 !== aZ ? aZ : this.start();
-           if (null === sZ) return void QZ(this.failure);
-           const GZ = this.nextId++;
-           this.waiting.set(GZ, {
-             resolve: fZ,
-             reject: QZ
-           });
-           const pZ = {
- ... (57 more removed lines; see GitHub link above)
+ 
+     function fh(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [kh(bh.CZ, Rh), bh.iZ];
+       var bh
```

#### 50. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L575-L579` → after: `L1316-L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1316-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1316-L1317) · [Before (L575-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L575-L579)

```diff
-       const fZ = (new TextEncoder).encode(ZZ);
-       return {
-         bytes: (0, aZ.c)(fZ),
-         inflatedBytes: fZ.byteLength
-       }
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [kh(bh.Zv, (hh => Oh(hh))), Oh(bh.Rv), bh.nv];
+       var bh
```

#### 51. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L589-L592` → after: `L1320-L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1320-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1320-L1322) · [Before (L589-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L589-L592)

```diff
-     function GZ() {
-       const ZZ = performance.now(),
-         fZ = Date.now();
-       return Math.abs(fZ - (ZZ + sZ)) > aZ && (sZ = fZ - ZZ), ZZ + sZ
+     function Kh(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [kh(bh.jZ, Rh), Oh(bh.eZ), Oh(bh.GZ), bh.yZ];
+       var bh
```

#### 52. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L603-L612` → after: `L1325-L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1325-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1325-L1327) · [Before (L603-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L603-L612)

```diff
-     function pZ() {
-       return {
-         segmentUploadUrl: `${GZ.clientSideServerUrls.indexUrl}${aZ.k}`,
-         manifestUrl: `${GZ.clientSideServerUrls.indexUrl}${aZ.i}`,
-         timeline: {
-           url: `${GZ.clientSideServerUrls.indexUrl}${sZ.m}`,
-           maxEvents: sZ.g,
-           maxBodyBytes: sZ.d
-         }
-       }
+     function mh(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.RV), Oh(bh.nV)];
+       var bh
```

#### 53. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L625` → after: `L1331-L1332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1331-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1331-L1332) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L625)

```diff
-       return (new TextEncoder).encode(ZZ).byteLength
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.EZ)];
+       var bh
```

#### 54. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L627-L671` → after: `L1334-L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1334-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1334-L1336) · [Before (L627-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L627-L671)

```diff
-     const pZ = new class {
-       constructor() {
-         this.inFlightBytes = 0, this.inFlightLabels = new Map
-       }
-       async fetch(ZZ, fZ, QZ, sZ, GZ) {
-         if (this.inFlightBytes + QZ > 49152) return await fetch(ZZ, fZ);
-         this.inFlightBytes += QZ, this.countLabel(sZ, 1), null === GZ || void 0 === GZ || GZ(!0);
-         const pZ = () => {
-           this.inFlightBytes -= QZ, this.countLabel(sZ, -1)
-         };
-         let yZ;
-         try {
-           yZ = await fetch(ZZ, {
-             ...fZ,
-             keepalive: !0
-           })
- ... (29 more removed lines; see GitHub link above)
+ 
+     function lh(hh) {
+       return Oh(hh)
```

#### 55. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L673-L699` → after: `L1338-L1341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1338-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1338-L1341) · [Before (L673-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L673-L699)

```diff
-   },
-   43338: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => pZ
-     });
-     var aZ = QZ(43336),
-       sZ = QZ(1532);
-     const GZ = 6e4;
-     async function pZ(ZZ, fZ) {
-       const QZ = JSON.stringify(fZ);
-       try {
-         const fZ = await aZ.e.fetch(ZZ, {
-           method: "POST",
-           headers: {
-             "Content-Type": "text/plain"
-           },
- ... (11 more removed lines; see GitHub link above)
+ 
+     function Ch(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.pZ), Oh(bh.dZ), Oh(bh.policy), Oh(bh.lZ), kh(bh.IZ, (hh => Oh(hh)))];
+       var bh
```

#### 56. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L712-L745` → after: `L1344-L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1344-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1344-L1345) · [Before (L712-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L712-L745)

```diff
-     function yZ(ZZ, fZ) {
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sZ;
-       const {
-         domSegments: yZ,
-         ...rZ
-       } = ZZ.manifest, NZ = () => ({
-         ...ZZ,
-         manifest: {
-           ...rZ,
-           videoSegments: [],
-           telemetrySegments: [],
-           games: []
-         },
-         creatorGrants: []
-       }), gZ = (0, aZ.f)(JSON.stringify(NZ())), IZ = [];
-       let CZ = {
- ... (18 more removed lines; see GitHub link above)
+     function ih(hh) {
+       return oh(hh)
```

#### 57. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L749-L772` → after: `L1349-L1386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1349-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1349-L1386) · [Before (L749-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L749-L772)

```diff
-       let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sZ;
-       return yZ(ZZ, function(ZZ) {
-         var fZ;
-         return [...ZZ.creatorGrants.map((ZZ => ({
-           list: "creatorGrants",
-           value: ZZ
-         }))), ...ZZ.manifest.games.map((ZZ => ({
-           list: "games",
-           value: ZZ
-         }))), ...ZZ.manifest.videoSegments.map((ZZ => ({
-           list: "videoSegments",
-           value: ZZ
-         }))), ...ZZ.manifest.telemetrySegments.map((ZZ => ({
-           list: "telemetrySegments",
-           value: ZZ
-         }))), ...(null !== (fZ = ZZ.manifest.domSegments) && void 0 !== fZ ? fZ : []).map((ZZ => ({
- ... (8 more removed lines; see GitHub link above)
+       return oh(hh)
+     }
+ 
+     function Qh(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.vv)];
+       var bh
+     }
+ 
+     function Lh(hh) {
+       return hh
+     }
+ 
+     function ph(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.JZ), Oh(bh.SZ)];
+       var bh
+     }
+ ... (22 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L776` → after: `L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1409) · [Before (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L776)

```diff
-   43354: (ZZ, fZ, QZ) => {
+   44466: (hh, bh, Bh) => {
```

#### 59. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L778` → after: `L1411-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1411-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1411-L1412) · [Before (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L778)

```diff
-       c: () => aZ
+       c: () => xh,
+       d: () => Vh
```

#### 60. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L780-L784` → after: `L1414-L1417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1414-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1414-L1417) · [Before (L780-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L780-L784)

```diff
-     class aZ extends Error {
-       constructor(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         super(ZZ), this.status = fZ, this.storageCode = QZ
-       }
+     const xh = ["creative", "useCreativeInventory"];
+ 
+     function Vh(hh) {
+       return Boolean(hh("creative")) || Boolean(hh("useCreativeInventory"))
```

#### 61. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L787` → after: `L1420-L1435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1420-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1420-L1435) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L787)

```diff
-   43329: (ZZ, fZ, QZ) => {
+   43093: (hh, bh, Bh) => {
+     function xh(hh) {
+       return hh.includes("Leaf Bed")
+     }
+ 
+     function Vh(hh) {
+       return / Bed(?: Head)?(?:\||$)/.test(hh) && !xh(hh)
+     }
+ 
+     function kh(hh) {
+       return hh.includes(" Strongbed")
+     }
+ 
+     function Oh(hh) {
+       return xh(hh) || Vh(hh) || kh(hh)
+     }
```

#### 62. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L789` → after: `L1437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1437) · [Before (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L789)

```diff
-       d: () => sZ,
+       c: () => Oh,
```

#### 63. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L791-L793` → after: `L1439-L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1439-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1439-L1445) · [Before (L791-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L791-L793)

```diff
-       h: () => pZ,
-       i: () => yZ,
-       m: () => aZ
+       k: () => kh,
+       n: () => Vh
+     })
+   },
+   43091: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => vh
```

#### 64. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L795-L799` → after: `L1447-L1483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1447-L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1447-L1483) · [Before (L795-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L795-L799)

```diff
-     const aZ = "/index/replay/timeline",
-       sZ = 102400,
-       GZ = 100,
-       pZ = 64,
-       yZ = 32768
+     var xh = Bh(43093),
+       Vh = Bh(10287);
+     let kh = null;
+ 
+     function Oh() {
+       if (null !== kh) return kh;
+       const hh = [],
+         bh = [],
+         Bh = [],
+         Oh = [];
+       for (const kh of Object.keys(Vh.p))(0, xh.g)(kh) ? hh.push(kh) : (0, xh.n)(kh) && bh.push(kh), (0, xh.k)(kh) && Bh.push(kh), (kh.includes(" Bed Head") || kh.includes(" Strongbed Head")) && Oh.push(kh);
+       return kh = {
+         leafBeds: hh,
+         woolBeds: bh,
+         strongBeds: Bh,
+         beds: [...hh, ...bh, ...Bh],
+ ... (21 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L801` → after: `L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1485) · [Before (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L801)

```diff
-   43323: (ZZ, fZ, QZ) => {
+   43086: (hh, bh, Bh) => {
```

#### 66. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L808` → after: `L1491-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1491-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1491-L1493) · [Before (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L808)

```diff
-       l: () => pZ
+       o: () => Rh,
+       r: () => xh,
+       t: () => vh
```

#### 67. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L810-L821` → after: `L1495-L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1495-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/331.js#L1495-L1516) · [Before (L810-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/331.js#L810-L821)

```diff
-     const aZ = "/index/replay/segment-upload-url",
-       sZ = "/index/replay/manifest";
-     const GZ = 65536;
- 
-     function pZ(ZZ) {
-       return {
-         count: Math.ceil(ZZ.segmentDurationMs / ZZ.partDurationMs) + 1,
-         maxBytes: Math.ceil(1.5 * ZZ.bitrate / 8 * (ZZ.partDurationMs / 1e3)) + 32768
-       }
-     }
-     const yZ = 24576,
-       rZ = (Math.ceil(yZ / 3), 432e5)
+     let xh = function(hh) {
+         return hh[hh.DEFAULT = 0] = "DEFAULT", hh[hh.BOAT = 1] = "BOAT", hh[hh.GLIDER = 2] = "GLIDER", hh[hh.BALLOON = 3] = "BALLOON", hh[hh.SLEEPING = 4] = "SLEEPING", hh[hh.RIDING_MOB = 5] = "RIDING_MOB", hh[hh.CAR = 6] = "CAR", hh[hh.HOVERCRAFT = 7] = "HOVERCRAFT", hh
+       }({}),
+       Vh = function(hh) {
+         return hh[hh.WOOD = 0] = "WOOD", hh[hh.OBSIDIAN = 1] = "OBSIDIAN", hh[hh.SPEED = 2] = "SPEED", hh
+       }({}),
+       kh = function(hh) {
+         return hh[hh.WOOD = 0] = "WOOD", hh[hh.IRON = 1] = "IRON", hh[hh.GOLD = 2] = "GOLD", hh[hh.DIAMOND = 3] = "DIAMOND", hh
+       }({}),
+       Oh = function(hh) {
+         return hh[hh.YELLOW = 0] = "YELLOW", hh[hh.WHITE = 1] = "WHITE", hh[hh.RED = 2] = "RED", hh[hh.PURPLE = 3] = "PURPLE", hh[hh.PINK = 4] = "PINK", hh[hh.ORANGE = 5] = "ORANGE", hh[hh.MAGENTA = 6] = "MAGENTA", hh[hh.LIME = 7] = "LIME", hh[hh.LIGHT_GRAY = 8] = "LIGHT_GRAY", h … [truncated]
+       }({}),
+       vh = function(hh) {
+         return hh[hh.ROTATION_1 = 0] = "ROTATION_1", hh[hh.ROTATION_2 = 1] = "ROTATION_2", hh[hh.ROTATION_3 = 2] = "ROTATION_3", hh[hh.ROTATION_4 = 3] = "ROTATION_4", hh
+       }({}),
+       Zh = function(hh) {
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/332.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/332.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1)

#### 1. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/332.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/332.js#L4)

```diff
-   44519: (ZZ, fZ, QZ) => {
+   43112: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L6-L37` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/332.js#L6-L7) · [Before (L6-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/332.js#L6-L37)

```diff
-       e: () => aZ,
-       g: () => sZ
-     });
-     const aZ = "The world isn't loaded, so no blocks can be seen.",
-       sZ = "The world isn't loaded, so nothing in it can be seen."
-   },
-   44646: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       A: () => XZ,
-       D: () => lZ,
-       H: () => HZ,
-       L: () => kZ,
-       M: () => UZ,
-       P: () => rf,
-       S: () => iZ,
-       U: () => DZ,
- ... (16 more removed lines; see GitHub link above)
+       c: () => Hx,
+       ungzip: () => Tx
```

#### 3. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L83-L89` → after: `L11-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L11-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/332.js#L11-L37) · [Before (L83-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/332.js#L83-L89)

```diff
-       let fZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (ZZ !== LZ) {
-         LZ = ZZ;
-         for (const ZZ of [...MZ]) ZZ(LZ);
-         fZ && Qf()
-       }
-     }
+       let bh = hh.length;
+       for (; --bh >= 0;) hh[bh] = 0
+     }
+     const Vh = 256,
+       kh = 286,
+       Oh = 30,
+       vh = 15,
+       Zh = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0]),
+       Rh = new Uint8Array([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13]),
+       nh = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7]),
+       oh = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
+       Wh = new Array(576);
+     xh(Wh);
+     const Th = new Array(60);
+     xh(Th);
+     const Hh = new Array(512);
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L91-L93` → after: `L39-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L39-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/332.js#L39-L220) · [Before (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/332.js#L91-L93)

```diff
-     function HZ(ZZ) {
-       return MZ.add(ZZ), () => {
-         MZ.delete(ZZ)
+     function Ch(hh, bh) {
+       this.dyn_tree = hh, this.max_code = 0, this.stat_desc = bh
+     }
+     xh(Xh);
+     const ih = hh => hh < 256 ? Hh[hh] : Hh[256 + (hh >>> 7)],
+       Yh = (hh, bh) => {
+         hh.pending_buf[hh.pending++] = 255 & bh, hh.pending_buf[hh.pending++] = bh >>> 8 & 255
+       },
+       Qh = (hh, bh, Bh) => {
+         hh.bi_valid > 16 - Bh ? (hh.bi_buf |= bh << hh.bi_valid & 65535, Yh(hh, hh.bi_buf), hh.bi_buf = bh >> 16 - hh.bi_valid, hh.bi_valid += Bh - 16) : (hh.bi_buf |= bh << hh.bi_valid & 65535, hh.bi_valid += Bh)
+       },
+       Lh = (hh, bh, Bh) => {
+         Qh(hh, Bh[2 * bh], Bh[2 * bh + 1])
+       },
+       ph = (hh, bh) => {
+         let Bh = 0;
+ ... (166 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L95-L107` → after: `L222-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L222-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/332.js#L222-L229) · [Before (L95-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/332.js#L95-L107)

```diff
-     }
- 
-     function PZ() {
-       (0, rZ.e)(yZ.B.Menu, (0, pZ.v)() ? 0 : yZ.B.Menu)
-     }
- 
-     function UZ() {
-       cZ = !1, bZ = 0, PZ(), Qf()
-     }
- 
-     function kZ(ZZ) {
-       return eZ.add(ZZ), () => {
-         eZ.delete(ZZ)
+       return Vh | kh << 16
+     };
+     const eh = new Uint32Array((() => {
+       let hh, bh = [];
+       for (var Bh = 0; Bh < 256; Bh++) {
+         hh = Bh;
+         for (var xh = 0; xh < 8; xh++) hh = 1 & hh ? 3988292384 ^ hh >>> 1 : hh >>> 1;
+         bh[Bh] = hh
```

#### 6. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L122-L224` → after: `L232-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L232-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/332.js#L232-L308) · [Before (L122-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/332.js#L122-L224)

```diff
-     }
- 
-     function OZ() {
-       nZ = !0
-     }
- 
-     function FZ() {
-       nZ = !1, JZ.start()
-     }
- 
-     function TZ() {
-       document.fullscreenElement ? (cZ = !1, Qf()) : nZ = !1
-     }
- 
-     function RZ() {
-       nZ = !1, JZ.cancel()
- ... (87 more removed lines; see GitHub link above)
+     })());
+     var Gh = (hh, bh, Bh, xh) => {
+         const Vh = eh,
+           kh = xh + Bh;
+         hh ^= -1;
+         for (let Oh = xh; Oh < kh; Oh++) hh = hh >>> 8 ^ Vh[255 & (hh ^ bh[Oh])];
+         return ~hh
+       },
+       yh = {
+         2: "need dictionary",
+         1: "stream end",
+         0: "",
+         "-1": "file error",
+         "-2": "stream error",
+         "-3": "data error",
+         "-4": "insufficient memory",
+ ... (61 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L226-L264` → after: `L310-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L310-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/332.js#L310-L427) · [Before (L226-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/332.js#L226-L264)

```diff
-     let GZ = null,
-       pZ = null,
-       yZ = null,
-       rZ = sZ;
- 
-     function NZ(ZZ) {
-       GZ = ZZ
-     }
- 
-     function gZ() {
-       return GZ
-     }
- 
-     function IZ(ZZ) {
-       pZ = ZZ, rZ = null === ZZ ? sZ : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sZ
-     }
- ... (23 more removed lines; see GitHub link above)
+     let Qb = (hh, bh, Bh) => (bh << hh.hash_shift ^ Bh) & hh.hash_mask;
+     const Lb = hh => {
+         const bh = hh.state;
+         let Bh = bh.pending;
+         Bh > hh.avail_out && (Bh = hh.avail_out), 0 !== Bh && (hh.output.set(bh.pending_buf.subarray(bh.pending_out, bh.pending_out + Bh), hh.next_out), hh.next_out += Bh, bh.pending_out += Bh, hh.total_out += Bh, hh.avail_out -= Bh, bh.pending -= Bh, 0 === bh.pending && (bh.pend … [truncated]
+       },
+       pb = (hh, bh) => {
+         Ah(hh, hh.block_start >= 0 ? hh.block_start : -1, hh.strstart - hh.block_start, bh), hh.block_start = hh.strstart, Lb(hh.strm)
+       },
+       db = (hh, bh) => {
+         hh.pending_buf[hh.pending++] = bh
+       },
+       Ib = (hh, bh) => {
+         hh.pending_buf[hh.pending++] = bh >>> 8 & 255, hh.pending_buf[hh.pending++] = 255 & bh
+       },
+       Jb = (hh, bh, Bh, xh) => {
+ ... (102 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L266` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/332.js#L429-L430) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/332.js#L266)

```diff
-     }
+       return hh.insert = 0, bh === Bb ? (pb(hh, !0), 0 === hh.strm.avail_out ? 3 : 4) : (hh.strstart > hh.block_start && (pb(hh, !1), hh.strm.avail_out), 1)
+     })), new Fb(4, 4, 8, 4, Nb), new Fb(4, 5, 16, 8, Nb), new Fb(4, 6, 32, 32, Nb), new Fb(4, 4, 16, 16, gb), new Fb(8, 16, 32, 32, gb), new Fb(8, 16, 128, 128, gb), new Fb(8, 32, 128, 256, gb), new Fb(32, 128, 258, 1024, gb), new Fb(32, 258, 258, 4096, gb)];
```

#### 9. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L269-L278` → after: `L433-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L433-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/332.js#L433-L654) · [Before (L269-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/332.js#L269-L278)

```diff
-       var ZZ, fZ;
-       return qZ(null !== (ZZ = null === (fZ = pZ) || void 0 === fZ ? void 0 : fZ.recorder.current) && void 0 !== ZZ ? ZZ : null, rZ.busy(), rZ.memoryBytes())
-     }
-   },
-   44516: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => rZ
-     });
-     var aZ = QZ(44519),
-       sZ = QZ(42990);
+       this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = fb, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, thi … [truncated]
+     }
+     const zb = hh => {
+         if (!hh || !hh.state) return Cb(hh, Ob);
+         hh.total_in = hh.total_out = 0, hh.data_type = tb;
+         const bh = hh.state;
+         return bh.pending = 0, bh.pending_out = 0, bh.wrap < 0 && (bh.wrap = -bh.wrap), bh.status = bh.wrap ? 42 : wb, hh.adler = 2 === bh.wrap ? 0 : 1, bh.last_flush = uh, rh(bh), Vb
+       },
+       cb = hh => {
+         const bh = zb(hh);
+         var Bh;
+         return bh === Vb && ((Bh = hh.state).window_size = 2 * Bh.w_size, Yb(Bh.head), Bh.max_lazy_match = sb[Bh.level].max_lazy, Bh.good_match = sb[Bh.level].good_length, Bh.nice_match = sb[Bh.level].nice_length, Bh.max_chain_length = sb[Bh.level].max_chain, Bh.strstart = 0, Bh. … [truncated]
+       },
+       Db = (hh, bh, Bh, xh, Vh, kh) => {
+         if (!hh) return Ob;
+         let Oh = 1;
+ ... (206 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L281-L283` → after: `L657-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L657-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/332.js#L657-L672) · [Before (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/332.js#L281-L283)

```diff
-       return {
-         current: () => ZZ,
-         watch: () => () => {}
+       this.options = Gb({
+         level: OB,
+         method: ZB,
+         KW: 16384,
+         windowBits: 15,
+         memLevel: 8,
+         strategy: vB
+       }, hh || {});
+       let bh = this.options;
+       bh.raw && bh.windowBits > 0 ? bh.windowBits = -bh.windowBits : bh.gzip && bh.windowBits > 0 && bh.windowBits < 16 && (bh.windowBits += 16), this.err = 0, this.kv = "", this.ended = !1, this.chunks = [], this.strm = new Eb, this.strm.avail_out = 0;
+       let Bh = jb.deflateInit2(this.strm, bh.level, bh.method, bh.windowBits, bh.memLevel, bh.strategy);
+       if (Bh !== VB) throw new Error(yh[Bh]);
+       if (bh.header && jb.deflateSetHeader(this.strm, bh.header), bh.dictionary) {
+         let hh;
+         if (hh = "string" === typeof bh.dictionary ? Ub(bh.dictionary) : "[object ArrayBuffer]" === ub.call(bh.dictionary) ? new Uint8Array(bh.dictionary) : bh.dictionary, Bh = jb.deflateSetDictionary(this.strm, hh), Bh !== VB) throw new Error(yh[Bh]);
+         this._dict_set = !0
```

#### 11. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L287-L418` → after: `L676-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L676-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/332.js#L676-L790) · [Before (L287-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/332.js#L287-L418)

```diff
-     function pZ() {}
-     const yZ = Object.freeze([0, 0, 0]),
-       rZ = {
-         states: {
-           health: GZ({
-             health: null,
-             maxHealth: null,
-             shield: null,
-             maxShield: null
-           }),
-           inventory: GZ({
-             player: [],
-             chestOrCreative: [],
-             chest: null,
-             creative: !1,
-             selectedSlot: 0,
- ... (116 more removed lines; see GitHub link above)
+     function nB(hh, bh) {
+       const Bh = new RB(bh);
+       if (Bh.push(hh, !0), Bh.err) throw Bh.kv || yh[Bh.err];
+       return Bh.result
+     }
+     RB.prototype.push = function(hh, bh) {
+       const Bh = this.strm,
+         xh = this.options.KW;
+       let Vh, kh;
+       if (this.ended) return !1;
+       for (kh = bh === ~~bh ? bh : !0 === bh ? xB : hB, "string" === typeof hh ? Bh.input = Ub(hh) : "[object ArrayBuffer]" === ub.call(hh) ? Bh.input = new Uint8Array(hh) : Bh.input = hh, Bh.next_in = 0, Bh.avail_in = Bh.input.length;;)
+         if (0 === Bh.avail_out && (Bh.output = new Uint8Array(xh), Bh.next_out = 0, Bh.avail_out = xh), (kh === bB || kh === BB) && Bh.avail_out <= 6) this.onData(Bh.output.subarray(0, Bh.next_out)), Bh.avail_out = 0;
+         else {
+           if (Vh = jb.deflate(Bh, kh), Vh === kB) return Bh.next_out > 0 && this.onData(Bh.output.subarray(0, Bh.next_out)), Vh = jb.deflateEnd(this.strm), this.onEnd(Vh), this.ended = !0, Vh === VB;
+           if (0 !== Bh.avail_out) {
+             if (kh > 0 && Bh.next_out > 0) this.onData(Bh.output.subarray(0, Bh.next_out)), Bh.avail_out = 0;
+ ... (99 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L420-L521` → after: `L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/332.js#L792) · [Before (L420-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/332.js#L420-L521)

```diff
-         },
-         commands: {
-           selectHotbarSlot: pZ,
-           removeInventoryItem: () => !1,
-           swapInventorySlots: () => !1,
-           moveInventoryItem: () => !1,
-           quickMoveInventoryItem: () => null,
-           closeChest: pZ,
-           setInventoryOpen: pZ,
-           changeIronChestPasskey: pZ,
-           dragReplayCamera: pZ,
-           applyTemporaryThirdPerson: pZ,
-           holdEmoteWheel: pZ,
-           recordFlyingMiddleText: pZ,
-           focusCrafting: pZ,
-           craftRecipe: () => ({
- ... (86 more removed lines; see GitHub link above)
+           break
```

#### 13. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L523-L583` → after: `L794-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L794-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/332.js#L794-L795) · [Before (L523-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/332.js#L523-L583)

```diff
-       }
-   },
-   44466: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       $: () => oZ,
-       C: () => LZ,
-       D: () => WZ,
-       H: () => bZ,
-       J: () => MZ,
-       K: () => nZ,
-       L: () => JZ,
-       N: () => qZ,
-       R: () => SZ,
-       U: () => dZ,
-       V: () => vZ,
-       X: () => PZ,
- ... (45 more removed lines; see GitHub link above)
+       } while (Bh < xh && Vh < Oh);
+       wh = Th >> 3, Bh -= wh, Th -= wh << 3, Wh &= (1 << Th) - 1, hh.next_in = Bh, hh.next_out = Vh, hh.avail_in = Bh < xh ? xh - Bh + 5 : 5 - (Bh - xh), hh.avail_out = Vh < Oh ? Oh - Vh + 257 : 257 - (Vh - Oh), Lh.hold = Wh, Lh.bits = Th
```

#### 14. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L585-L594` → after: `L797-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L797-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/332.js#L797-L845) · [Before (L585-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/332.js#L585-L594)

```diff
- 
-     function GZ(ZZ, fZ) {
-       return !ArrayBuffer.isView(ZZ) || ZZ instanceof DataView ? Array.isArray(ZZ) ? ZZ.map((ZZ => fZ(ZZ))) : ZZ : Array.from(ZZ, (ZZ => fZ(ZZ)))
-     }
- 
-     function pZ(ZZ) {
-       if ("string" !== typeof ZZ) return ZZ;
-       for (let fZ = 0; fZ < ZZ.length; fZ++) {
-         const QZ = ZZ.charCodeAt(fZ);
-         if (QZ >= 55296 && QZ <= 57343) return rZ.decode(yZ.encode(ZZ))
+     const TB = 15,
+       HB = new Uint16Array([3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0]),
+       tB = new Uint8Array([16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78]),
+       fB = new Uint16Array([1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0]),
+       XB = new Uint8Array([16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64]);
+     var KB = (hh, bh, Bh, xh, Vh, kh, Oh, vh) => {
+       const Zh = vh.bits;
+       let Rh, nh, oh, Wh, Th, Hh, th = 0,
+         fh = 0,
+         Xh = 0,
+         Kh = 0,
+         mh = 0,
+         wh = 0,
+         lh = 0,
+         Ch = 0,
+         ih = 0,
+ ... (33 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L596-L711` → after: `L847-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L847-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/332.js#L847-L861) · [Before (L596-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/332.js#L596-L711)

```diff
-       return ZZ
-     }
-     const yZ = new TextEncoder,
-       rZ = new TextDecoder;
- 
-     function NZ(ZZ) {
-       return ZZ
-     }
-     let gZ;
- 
-     function IZ(ZZ) {
-       return null === ZZ || "object" !== typeof ZZ ? ZZ : [pZ(ZZ.policy), pZ(ZZ.Fp)]
-     }
- 
-     function CZ(ZZ) {
-       return null === ZZ || "object" !== typeof ZZ ? ZZ : [GZ(ZZ.Ds, NZ), GZ(ZZ.ty, NZ)]
- ... (100 more removed lines; see GitHub link above)
+       return 0 !== Yh && (Vh[Th + Yh] = th - lh << 24 | 64 << 16), vh.bits = mh, 0
+     };
+     const {
+       Z_FINISH: mB,
+       Z_BLOCK: wB,
+       Z_TREES: lB,
+       Z_OK: CB,
+       Z_STREAM_END: iB,
+       Z_NEED_DICT: YB,
+       Z_STREAM_ERROR: QB,
+       Z_DATA_ERROR: LB,
+       Z_MEM_ERROR: pB,
+       Z_BUF_ERROR: dB,
+       Z_DEFLATED: IB
+     } = Ph, JB = 12, SB = 30, aB = hh => (hh >>> 24 & 255) + (hh >>> 8 & 65280) + ((65280 & hh) << 8) + ((255 & hh) << 24);
```

#### 16. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L713-L716` → after: `L863-L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L863-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/332.js#L863-L1324) · [Before (L713-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/332.js#L713-L716)

```diff
-     function iZ(ZZ) {
-       return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [pZ(fZ.Py), pZ(fZ.Uy)];
-       var fZ
-     }
+     function NB() {
+       this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = … [truncated]
+     }
+     const gB = hh => {
+         if (!hh || !hh.state) return QB;
+         const bh = hh.state;
+         return hh.total_in = hh.total_out = bh.total = 0, hh.kv = "", bh.wrap && (hh.adler = 1 & bh.wrap), bh.mode = 1, bh.last = 0, bh.havedict = 0, bh.dmax = 32768, bh.head = null, bh.hold = 0, bh.bits = 0, bh.lencode = bh.lendyn = new Int32Array(852), bh.distcode = bh.distdyn  … [truncated]
+       },
+       FB = hh => {
+         if (!hh || !hh.state) return QB;
+         const bh = hh.state;
+         return bh.wsize = 0, bh.whave = 0, bh.wnext = 0, gB(hh)
+       },
+       sB = (hh, bh) => {
+         let Bh;
+         if (!hh || !hh.state) return QB;
+ ... (446 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L719-L720` → after: `L1327-L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1327-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/332.js#L1327-L1336) · [Before (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/332.js#L719-L720)

```diff
-       return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [pZ(fZ.tp), fZ.accepted, fZ.Hp];
-       var fZ
+       this.options = Gb({
+         KW: 65536,
+         windowBits: 15,
+         to: ""
+       }, hh || {});
+       const bh = this.options;
+       bh.raw && bh.windowBits >= 0 && bh.windowBits < 16 && (bh.windowBits = -bh.windowBits, 0 === bh.windowBits && (bh.windowBits = -15)), !(bh.windowBits >= 0 && bh.windowBits < 16) || hh && hh.windowBits || (bh.windowBits += 32), bh.windowBits > 15 && bh.windowBits < 48 && 0 = … [truncated]
+       let Bh = GB.inflateInit2(this.strm, bh.windowBits);
+       if (Bh !== AB) throw new Error(yh[Bh]);
+       if (this.header = new yB, GB.inflateGetHeader(this.strm, this.header), bh.dictionary && ("string" === typeof bh.dictionary ? bh.dictionary = Ub(bh.dictionary) : "[object ArrayBuffer]" === PB.call(bh.dictionary) && (bh.dictionary = new Uint8Array(bh.dictionary)), bh.raw && ( … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L723-L726` → after: `L1339-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1339-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/332.js#L1339-L1408) · [Before (L723-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/332.js#L723-L726)

```diff
-     function PZ(ZZ) {
-       return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [fZ.fI, fZ.QI, fZ.aI];
-       var fZ
-     }
+     function xx(hh, bh) {
+       const Bh = new Bx(bh);
+       if (Bh.push(hh), Bh.err) throw Bh.kv || yh[Bh.err];
+       return Bh.result
+     }
+     Bx.prototype.push = function(hh, bh) {
+       const Bh = this.strm,
+         xh = this.options.KW,
+         Vh = this.options.dictionary;
+       let kh, Oh, vh;
+       if (this.ended) return !1;
+       for (Oh = bh === ~~bh ? bh : !0 === bh ? UB : rB, "[object ArrayBuffer]" === PB.call(hh) ? Bh.input = new Uint8Array(hh) : Bh.input = hh, Bh.next_in = 0, Bh.avail_in = Bh.input.length;;) {
+         for (0 === Bh.avail_out && (Bh.output = new Uint8Array(xh), Bh.next_out = 0, Bh.avail_out = xh), kh = GB.inflate(Bh, Oh), kh === EB && Vh && (kh = GB.inflateSetDictionary(Bh, Vh), kh === AB ? kh = GB.inflate(Bh, Oh) : kh === hx && (kh = EB)); Bh.avail_in > 0 && kh === MB  … [truncated]
+         switch (kh) {
+           case uB:
+           case hx:
+ ... (54 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/333.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/333.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613)

#### 1. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/333.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/333.js#L4-L7)

```diff
-   43398: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => JN,
-       g: () => mK
+   43175: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       default: () => fh
```

#### 2. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9-L1340` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/333.js#L8-L16) · [Before (L9-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/333.js#L9-L1340)

```diff
-     const aZ = "0.9.4",
-       sZ = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: aZ
-       };
-     var GZ = sZ;
-     const pZ = "$early_access_features",
-       yZ = "$active_feature_flags",
-       rZ = "$feature_flag_details",
-       NZ = "$feature_flag_errors",
-       gZ = "$feature_flag_evaluated_at",
-       IZ = "$feature_flag_request_id",
-       CZ = "$minimal_flag_called_events",
-       KZ = "$enabled_feature_flags",
- ... (1316 more removed lines; see GitHub link above)
+     Bh(43173);
+     var xh = Bh(52),
+       Vh = Bh(2015),
+       kh = Bh(1467),
+       Oh = Bh(1804),
+       vh = Bh(1461),
+       Zh = Bh(7714),
+       Rh = Bh(1974),
+       nh = Bh(1546);
```

#### 3. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1549-L2391` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/333.js#L21) · [Before (L1549-L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/333.js#L1549-L2391)

```diff
-       const vZ = null === CZ ? IZ.value : `${IZ.value}?${CZ.value}`;
-       vZ !== GZ.hash.slice(1) && (GZ.hash = vZ, NZ = !0);
-       const uZ = yZ ? null != CZ ? CZ : IZ : gZ;
-       return (NZ ? Kp(GZ.toString()) : aZ) + (uZ.lastFieldSensitive ? "" : sZ)
-     }
- 
-     function Cp(ZZ, fZ) {
-       return ZZ.replace(VG, (QZ => function(ZZ, fZ) {
-         const QZ = function(ZZ) {
-           if (!ZZ.includes("://")) return [];
-           const fZ = [...ZZ.matchAll(TG)].map((ZZ => ZZ.index)),
-             QZ = [],
-             aZ = {
-               query: !1,
-               fragment: !1,
-               fragmentQuery: !1
- ... (827 more removed lines; see GitHub link above)
+       void 0 === oh && (oh = null !== (hh = window.bloxdGiftCardCode) && void 0 !== hh ? hh : null, delete window.bloxdGiftCardCode);
```

#### 4. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3651-L3774` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/333.js#L26) · [Before (L3651-L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/333.js#L3651-L3774)

```diff
-       try {
-         return Intl.DateTimeFormat().resolvedOptions().timeZone
-       } catch (aZ) {
-         return
-       }
-     }
-     const kr = () => {
-         try {
-           return "u" > typeof window && !1 !== window.navigator.onLine
-         } catch (aZ) {
-           return !1
-         }
-       },
-       Vr = (ZZ, fZ) => ZZ >= fZ && kr(),
-       Dr = (ZZ, fZ, QZ, aZ) => {
-         if (0 === ZZ) {
- ... (108 more removed lines; see GitHub link above)
+       oh = null
```

#### 5. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3802-L5921` → after: `L33-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L33-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/333.js#L33-L55) · [Before (L3802-L5921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/333.js#L3802-L5921)

```diff
-         r: aZ,
-         u: sZ
-       } = ZZ, GZ = fZ ? Cs(sZ) : sZ, pZ = {
-         $referrer: aZ,
-         $referring_domain: null == aZ ? void 0 : aZ == aN ? aN : null === (QZ = Or(aZ)) || void 0 === QZ ? void 0 : QZ.host
-       };
-       if (GZ) {
-         pZ.$current_url = GZ;
-         const ZZ = Or(GZ);
-         pZ.$host = null == ZZ ? void 0 : ZZ.host, pZ.$pathname = null == ZZ ? void 0 : ZZ.pathname;
-         const fZ = Br(GZ);
-         Rp(pZ, fZ)
-       }
-       if (aZ) {
-         const ZZ = ZN(aZ);
-         Rp(pZ, ZZ)
- ... (2104 more removed lines; see GitHub link above)
+         t: hh
+       } = (0, kh.D)(), [bh] = (0, xh.useState)(Wh);
+       return (0, xh.useEffect)((() => Th), []), (0, th.jsxs)(Zh.f, {
+         children: [(0, th.jsxs)("main", {
+           className: "GiftCardPageBody GiftCardRedeemPage",
+           children: [(0, th.jsx)("header", {
+             className: "GiftCardPageHeader",
+             children: (0, th.jsx)("h1", {
+               className: "FullyFancyText",
+               children: hh("giftCard:heading")
+             })
+           }), (0, th.jsx)(nh.c, {
+             level: 2,
+             surface: "panel",
+             className: "GiftCardRedeemPanel",
+             children: (0, th.jsx)(Hh.c, {
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5924-L12784` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/333.js#L58-L59) · [Before (L5924-L12784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/333.js#L5924-L12784)

```diff
-     const gI = "custom",
-       II = "i.posthog.com",
-       CI = /^\/static\//,
-       KI = ["/s/", "/e/", "/i/"];
-     var vI = class {
-       constructor(ZZ) {
-         this._regionCache = {}, this.instance = ZZ
-       }
-       get apiHost() {
-         const ZZ = this.instance.config.api_host.trim().replace(/\/$/, "");
-         return "https://app.posthog.com" === ZZ ? "https://us.i.posthog.com" : ZZ
-       }
-       get flagsApiHost() {
-         const ZZ = this.instance.config.flags_api_host;
-         return ZZ ? ZZ.trim().replace(/\/$/, "") : this.apiHost
-       }
- ... (6845 more removed lines; see GitHub link above)
+   },
+   43173: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/334.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/334.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069)

#### 1. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L4-L36` → after: `L4-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L4-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/334.js#L4-L723) · [Before (L4-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/334.js#L4-L36)

```diff
-   43529: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       playDocsSound: () => rZ
-     });
-     var aZ = QZ(8451),
-       sZ = QZ(13968),
-       GZ = QZ(1514),
-       pZ = QZ(13962);
-     const yZ = new Map;
- 
-     function rZ(ZZ, fZ, QZ, rZ, NZ) {
-       let gZ, IZ = 0;
-       if (fZ) gZ = new aZ.Howl({
-         src: [`${GZ.clientSideServerUrls.staticUrl}/sounds/music/${ZZ}.mp3`],
-         html5: !0,
-         volume: QZ
- ... (17 more removed lines; see GitHub link above)
+   43282: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Rh
+     });
+     var xh = Bh(7757);
+     const Vh = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
+ 
+     function kh(hh) {
+       return new Promise(((bh, Bh) => {
+         hh.onsuccess = () => {
+           bh(hh.result)
+         }, hh.onerror = () => {
+           Bh(hh.error)
+         }
+       }))
+     }
+ ... (704 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L38-L39` → after: `L725-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L725-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/334.js#L725-L729) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/334.js#L38-L39)

```diff
-         qZ = () => {
-           NZ.onPlay(KZ())
+         creatorGrants: []
+       }), nh = (0, xh.g)(JSON.stringify(Rh())), oh = [];
+       let Wh = {
+           request: Rh(),
+           items: []
```

#### 3. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L41-L42` → after: `L731-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L731-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/334.js#L731-L734) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/334.js#L41-L42)

```diff
-         zZ = () => {
-           uZ(!1)
+         Th = nh;
+       const Hh = (hh, bh) => {
+           var Bh;
+           return "domSegments" === bh ? null !== (Bh = hh.manifest.domSegments) && void 0 !== Bh ? Bh : [] : "creatorGrants" === bh ? hh.creatorGrants : hh.manifest[bh]
```

#### 4. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L44-L74` → after: `L736-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L736-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/334.js#L736-L821) · [Before (L44-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/334.js#L44-L74)

```diff
-         hZ = (fZ, QZ) => {
-           console.error(`Could not play docs sound ${ZZ}`, QZ), uZ(!0)
-         },
-         oZ = (QZ, aZ) => {
-           fZ || yZ.get(ZZ) !== gZ || (yZ.delete(ZZ), gZ.unload()), hZ(QZ, aZ)
-         };
-       return gZ.on("play", qZ, CZ), gZ.once("end", zZ, CZ), gZ.once("loaderror", oZ), gZ.once("playerror", hZ, CZ), {
-         pause: () => {
-           gZ.pause(CZ)
-         },
-         resume: () => {
-           gZ.play(CZ)
-         },
-         seek: ZZ => {
-           const fZ = KZ(),
-             QZ = Math.max(ZZ, 0);
- ... (15 more removed lines; see GitHub link above)
+         th = (hh, bh, Bh) => Bh + (hh.length > 0 ? 1 : "domSegments" === bh.list ? Oh : 0);
+       for (const Vh of bh) {
+         const hh = (0, xh.g)(JSON.stringify(Vh.value));
+         let bh = Hh(Wh.request, Vh.list);
+         Wh.items.length > 0 && (Th + th(bh, Vh, hh) > Bh || bh.length >= kh) && (oh.push(Wh), Wh = {
+           request: Rh(),
+           items: []
+         }, Th = nh, bh = Hh(Wh.request, Vh.list)), Th += th(bh, Vh, hh), "domSegments" === Vh.list && (Wh.request.manifest.domSegments = bh), bh.push(Vh.value), Wh.items.push(Vh)
+       }
+       return oh.push(Wh), oh
+     }
+ 
+     function Zh(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vh;
+       return vh(hh, function(hh) {
+         var bh;
+ ... (70 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/335.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/335.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6)

#### 1. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L4)

```diff
-   44138: (ZZ, fZ, QZ) => {
+   44446: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6-L8` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L6-L7) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L6-L8)

```diff
-       b: () => yZ,
-       c: () => NZ,
-       f: () => rZ
+       e: () => xh,
+       i: () => Vh
```

#### 3. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10-L70` → after: `L9-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L9-L67) · [Before (L10-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L10-L70)

```diff
-     var aZ = QZ(43913),
-       sZ = QZ(43838),
-       GZ = QZ(44086),
-       pZ = QZ(43952);
-     class yZ {
-       get efZ() {
-         return this._isDisposed
-       }
-       constructor(ZZ, fZ, QZ) {
-         let sZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           GZ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           yZ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           rZ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           NZ = arguments.length > 7 ? arguments[7] : void 0,
-           gZ = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, pZ.e)(), ZZ && ZZ.WfZ ? this._engine = ZZ.WfZ().qJ() : this._engine = ZZ, this._updatable = QZ, this._instanced = yZ, this._divisor = NZ || 1, this._label = gZ, fZ instanceof aZ.d ? (this._data = null, this._buffer = f … [truncated]
- ... (45 more removed lines; see GitHub link above)
+     const xh = "The world isn't loaded, so no blocks can be seen.",
+       Vh = "The world isn't loaded, so nothing in it can be seen."
+   },
+   44587: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       C: () => zh,
+       E: () => qh,
+       G: () => Zb,
+       J: () => gh,
+       K: () => Dh,
+       N: () => ch,
+       O: () => Nh,
+       Q: () => uh,
+       R: () => xb,
+       S: () => Bb,
+       T: () => sh,
+ ... (43 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L72-L172` → after: `L69-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L69-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L69-L87) · [Before (L72-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L72-L172)

```diff
-     class rZ {
-       get efZ() {
-         return this._isDisposed
-       }
-       get instanceDivisor() {
-         return this._instanceDivisor
-       }
-       set instanceDivisor(ZZ) {
-         const fZ = 0 != ZZ;
-         this._instanceDivisor = ZZ, fZ !== this._instanced && (this._instanced = fZ, this._computeHashCode())
-       }
-       get _maxVerticesCount() {
-         const ZZ = this.getData();
-         return ZZ ? Array.isArray(ZZ) ? ZZ.length / (this.byteStride / 4) - this.byteOffset / 4 : (ZZ.byteLength - this.byteOffset) / this.byteStride : 0
-       }
-       constructor(ZZ, fZ, QZ, aZ, sZ, pZ, IZ, CZ, KZ, vZ) {
- ... (85 more removed lines; see GitHub link above)
+ 
+     function Sh() {
+       return Ch
+     }
+ 
+     function ah() {
+       return ph
+     }
+ 
+     function Nh() {
+       return (0, Oh.E)() && !ph
+     }
+ 
+     function gh(hh) {
+       let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       if (hh !== ph) {
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L174-L177` → after: `L89-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L89-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L89-L93) · [Before (L174-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L174-L177)

```diff
-       forEach(ZZ, fZ) {
-         (0, GZ.h)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, ZZ, this.normalized, ((ZZ, QZ) => {
-           for (let aZ = 0; aZ < this._size; aZ++) fZ(ZZ[aZ], QZ + aZ)
-         }))
+     }
+ 
+     function Fh(hh) {
+       return Ih.add(hh), () => {
+         Ih.delete(hh)
```

#### 6. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L179` → after: `L95-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L95-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L95-L102) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L179)

```diff
-       _alignBuffer() {}
+     }
+ 
+     function sh() {
+       (0, Zh.e)(vh.z.Menu, (0, Oh.E)() ? 0 : vh.z.Menu)
+     }
+ 
+     function qh() {
+       Ch = !1, ih = 0, sh(), Bb()
```

#### 7. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L183-L203` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L106-L107) · [Before (L183-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L183-L203)

```diff
-       switch (ZZ) {
-         case rZ.UVKind:
-         case rZ.UV2Kind:
-         case rZ.UV3Kind:
-         case rZ.UV4Kind:
-         case rZ.UV5Kind:
-         case rZ.UV6Kind:
-           return 2;
-         case rZ.NormalKind:
-         case rZ.PositionKind:
-           return 3;
-         case rZ.ColorKind:
-         case rZ.ColorInstanceKind:
-         case rZ.MatricesIndicesKind:
-         case rZ.MatricesIndicesExtraKind:
-         case rZ.MatricesWeightsKind:
- ... (5 more removed lines; see GitHub link above)
+       return dh.add(hh), () => {
+         dh.delete(hh)
```

#### 8. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L208` → after: `L112-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L112-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L112-L206) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L208)

```diff
-       return ZZ instanceof Int8Array ? rZ.BYTE : ZZ instanceof Uint8Array ? rZ.UNSIGNED_BYTE : ZZ instanceof Int16Array ? rZ.SHORT : ZZ instanceof Uint16Array ? rZ.UNSIGNED_SHORT : ZZ instanceof Int32Array ? rZ.INT : ZZ instanceof Uint32Array ? rZ.UNSIGNED_INT : rZ.FLOAT
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+       Hh = !1, hh !== Th && (Th = hh, Ah(), th = !Th && Qh, Th ? (Ph(), Ch = !1, ih = 0) : Nh() && !Qh && (Ch = !0), Qh = !1, Th && !Nh() && vb(), Rb(bh), th && Bb())
+     }
+ 
+     function Dh(hh) {
+       Lh = hh
+     }
+ 
+     function jh() {
+       return Lh
+     }
+ 
+     function eh() {
+       wh = !0
+     }
+ 
+ ... (79 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L212` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L209) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L212)

```diff
-   44086: (ZZ, fZ, QZ) => {
+   43273: (hh, bh, Bh) => {
```

#### 10. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L215-L219` → after: `L212-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L212-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L212-L219) · [Before (L215-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L215-L219)

```diff
-       h: () => rZ,
-       i: () => CZ,
-       j: () => NZ,
-       m: () => yZ,
-       o: () => gZ
+       g: () => fh,
+       k: () => Xh,
+       o: () => nh,
+       p: () => Hh,
+       s: () => Wh,
+       v: () => Rh,
+       w: () => Th,
+       y: () => oh
```

#### 11. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L221-L222` → after: `L221-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L221-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L221-L229) · [Before (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L221-L222)

```diff
-     var aZ = QZ(43838),
-       sZ = QZ(44092);
+     var xh = Bh(41996);
+     const Vh = {
+       memoryBytes: () => 0,
+       busy: () => !1
+     };
+     let kh = null,
+       Oh = null,
+       vh = null,
+       Zh = Vh;
```

#### 12. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L224-L252` → after: `L231-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L231-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L231-L232) · [Before (L224-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L224-L252)

```diff
-     function GZ(ZZ, fZ, QZ, aZ) {
-       switch (fZ) {
-         case 5120: {
-           let fZ = ZZ.getInt8(QZ);
-           return aZ && (fZ = Math.max(fZ / 127, -1)), fZ
-         }
-         case 5121: {
-           let fZ = ZZ.getUint8(QZ);
-           return aZ && (fZ /= 255), fZ
-         }
-         case 5122: {
-           let fZ = ZZ.getInt16(QZ, !0);
-           return aZ && (fZ = Math.max(fZ / 32767, -1)), fZ
-         }
-         case 5123: {
-           let fZ = ZZ.getUint16(QZ, !0);
- ... (13 more removed lines; see GitHub link above)
+     function Rh(hh) {
+       kh = hh
```

#### 13. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L255-L283` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L235-L236) · [Before (L255-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L255-L283)

```diff
-     function pZ(ZZ, fZ, QZ, aZ, GZ) {
-       switch (fZ) {
-         case 5120:
-           aZ && (GZ = Math.round(127 * GZ)), ZZ.setInt8(QZ, GZ);
-           break;
-         case 5121:
-           aZ && (GZ = Math.round(255 * GZ)), ZZ.setUint8(QZ, GZ);
-           break;
-         case 5122:
-           aZ && (GZ = Math.round(32767 * GZ)), ZZ.setInt16(QZ, GZ, !0);
-           break;
-         case 5123:
-           aZ && (GZ = Math.round(65535 * GZ)), ZZ.setUint16(QZ, GZ, !0);
-           break;
-         case 5131:
-           ZZ.setUint16(QZ, (0, sZ.f)(GZ), !0);
- ... (13 more removed lines; see GitHub link above)
+     function nh() {
+       return kh
```

#### 14. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L287-L301` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L240) · [Before (L287-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L287-L301)

```diff
-       switch (ZZ) {
-         case 5120:
-         case 5121:
-           return 1;
-         case 5122:
-         case 5123:
-         case 5131:
-           return 2;
-         case 5124:
-         case 5125:
-         case 5126:
-           return 4;
-         default:
-           throw new Error(`Invalid type '${ZZ}'`)
-       }
+       Oh = hh, Zh = null === hh ? Vh : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vh
```

#### 15. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L304-L325` → after: `L243-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L243-L244) · [Before (L304-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L304-L325)

```diff
-     function rZ(ZZ, fZ, QZ, aZ, sZ, rZ, NZ, gZ) {
-       const IZ = new Array(aZ),
-         CZ = new Array(aZ);
-       if (ZZ instanceof Array) {
-         let sZ = fZ / 4;
-         const GZ = QZ / 4;
-         for (let fZ = 0; fZ < rZ; fZ += aZ) {
-           for (let fZ = 0; fZ < aZ; fZ++) IZ[fZ] = CZ[fZ] = ZZ[sZ + fZ];
-           gZ(CZ, fZ);
-           for (let fZ = 0; fZ < aZ; fZ++) IZ[fZ] !== CZ[fZ] && (ZZ[sZ + fZ] = CZ[fZ]);
-           sZ += GZ
-         }
-       } else {
-         const KZ = ArrayBuffer.isView(ZZ) ? new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength) : new DataView(ZZ),
-           vZ = yZ(sZ);
-         for (let ZZ = 0; ZZ < rZ; ZZ += aZ) {
- ... (6 more removed lines; see GitHub link above)
+     function Wh() {
+       return Oh
```

#### 16. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L328-L348` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L247-L248) · [Before (L328-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L328-L348)

```diff
-     function NZ(ZZ, fZ, QZ, sZ, GZ, pZ, NZ, gZ) {
-       const IZ = fZ * yZ(QZ),
-         CZ = NZ * fZ;
-       if (5126 !== QZ || GZ !== IZ) {
-         const aZ = new Float32Array(CZ);
-         return rZ(ZZ, sZ, GZ, fZ, QZ, CZ, pZ, ((ZZ, QZ) => {
-           for (let sZ = 0; sZ < fZ; sZ++) aZ[QZ + sZ] = ZZ[sZ]
-         })), aZ
-       }
-       if (!(ZZ instanceof Array || ZZ instanceof Float32Array) || 0 !== sZ || ZZ.length !== CZ) {
-         if (ZZ instanceof Array) {
-           const fZ = sZ / 4;
-           return ZZ.slice(fZ, fZ + CZ)
-         }
-         if (ArrayBuffer.isView(ZZ)) {
-           const fZ = ZZ.byteOffset + sZ;
- ... (5 more removed lines; see GitHub link above)
+     function Th(hh) {
+       vh = hh
```

#### 17. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L351-L402` → after: `L251-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L251-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L251-L252) · [Before (L351-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L351-L402)

```diff
-     function gZ(ZZ, fZ, QZ, sZ, GZ, pZ, NZ) {
-       const gZ = yZ(QZ),
-         IZ = function(ZZ) {
-           switch (ZZ) {
-             case 5120:
-               return Int8Array;
-             case 5121:
-               return Uint8Array;
-             case 5122:
-               return Int16Array;
-             case 5123:
-             case 5131:
-               return Uint16Array;
-             case 5124:
-               return Int32Array;
-             case 5125:
- ... (36 more removed lines; see GitHub link above)
+     function Hh() {
+       return vh
```

#### 18. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L405-L423` → after: `L255-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L255-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L255-L257) · [Before (L405-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L405-L423)

```diff
-     function IZ(ZZ, fZ, QZ, sZ, GZ, pZ, NZ, gZ) {
-       const IZ = fZ * yZ(QZ),
-         CZ = NZ * fZ;
-       if (gZ.length !== CZ) throw new Error("Output length is not valid");
-       if (5126 === QZ && GZ === IZ)
-         if (ZZ instanceof Array) {
-           const fZ = sZ / 4;
-           gZ.set(ZZ, fZ)
-         } else if (ArrayBuffer.isView(ZZ)) {
-         const fZ = ZZ.byteOffset + sZ;
-         if (0 !== (3 & fZ)) return aZ.b.Warn("Float array must be aligned to 4-bytes border"), void gZ.set(new Float32Array(ZZ.buffer.slice(fZ, fZ + CZ * Float32Array.BYTES_PER_ELEMENT)));
-         const QZ = new Float32Array(ZZ.buffer, fZ, CZ);
-         gZ.set(QZ)
-       } else {
-         const fZ = new Float32Array(ZZ, sZ, CZ);
-         gZ.set(fZ)
- ... (3 more removed lines; see GitHub link above)
+     function th() {
+       var hh, bh;
+       return !0 === (null === (hh = Oh) || void 0 === hh || null === (bh = hh.currentViewer) || void 0 === bh ? void 0 : bh.inPlayback)
```

#### 19. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L426-L430` → after: `L260-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L260-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L260-L270) · [Before (L426-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L426-L430)

```diff
-     function CZ(ZZ) {
-       const fZ = ZZ.buffer;
-       if (fZ instanceof ArrayBuffer) return ZZ;
-       const QZ = new ArrayBuffer(ZZ.byteLength);
-       return new Uint8Array(QZ).set(new Uint8Array(fZ, ZZ.byteOffset, ZZ.byteLength)), QZ
+     function fh(hh, bh, Bh) {
+       let Vh = "off";
+       return !0 === (null === hh || void 0 === hh ? void 0 : hh.recording) ? Vh = "rec" : bh ? Vh = "busy" : !0 === (null === hh || void 0 === hh ? void 0 : hh.clipping) && (Vh = "clip"), "off" === Vh && 0 === Bh ? null : {
+         recState: Vh,
+         recorderMiB: Math.round(Bh / xh.c)
+       }
+     }
+ 
+     function Xh() {
+       var hh, bh;
+       return fh(null !== (hh = null === (bh = Oh) || void 0 === bh ? void 0 : bh.recorder.current) && void 0 !== hh ? hh : null, Zh.busy(), Zh.memoryBytes())
```

#### 20. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L433` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L273) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L433)

```diff
-   43913: (ZZ, fZ, QZ) => {
+   44440: (hh, bh, Bh) => {
```

#### 21. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L435` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L275) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L435)

```diff
-       d: () => aZ
+       e: () => Zh
```

#### 22. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L437-L442` → after: `L277-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L277-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L277-L283) · [Before (L437-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L437-L442)

```diff
-     class aZ {
-       get underlyingResource() {
-         return null
-       }
-       constructor() {
-         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = aZ._Counter++
+     var xh = Bh(44446),
+       Vh = Bh(42923);
+ 
+     function kh(hh) {
+       return {
+         current: () => hh,
+         watch: () => () => {}
```

#### 23. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L445-L447` → after: `L286-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L286-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L286-L525) · [Before (L445-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L445-L447)

```diff
-     aZ._Counter = 0
-   },
-   44201: (ZZ, fZ, QZ) => {
+ 
+     function Oh() {}
+     const vh = Object.freeze([0, 0, 0]),
+       Zh = {
+         states: {
+           health: kh({
+             health: null,
+             maxHealth: null,
+             shield: null,
+             maxShield: null
+           }),
+           inventory: kh({
+             player: [],
+             chestOrCreative: [],
+             chest: null,
+             creative: !1,
+ ... (224 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L449` → after: `L527-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L527-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L527-L551) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L449)

```diff
-       c: () => uZ
+       B: () => Qh,
+       E: () => ih,
+       I: () => Ih,
+       J: () => wh,
+       N: () => lh,
+       Q: () => fh,
+       R: () => Lh,
+       T: () => Sh,
+       W: () => Hh,
+       _: () => sh,
+       c: () => Vh,
+       cb: () => Kh,
+       d: () => Nh,
+       g: () => ah,
+       gb: () => Xh,
+       j: () => Jh,
+ ... (9 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L451-L31760` → after: `L553-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L553-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L553-L587) · [Before (L451-L31760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L451-L31760)

```diff
-     var aZ = QZ(44015),
-       sZ = QZ(44024),
-       GZ = QZ(44115),
-       pZ = QZ(43819),
-       yZ = QZ(43968),
-       rZ = QZ(44209),
-       NZ = QZ(43838),
-       gZ = QZ(43862),
-       IZ = QZ(44215),
-       CZ = QZ(44180),
-       KZ = QZ(43946),
-       vZ = QZ(44045);
-     let uZ = (() => {
-       var ZZ;
-       let fZ, QZ, uZ, qZ, zZ, hZ, oZ, nZ, JZ, cZ, bZ, AZ, WZ, SZ, LZ, eZ, MZ, XZ, dZ = rZ.e,
-         EZ = [],
- ... (31294 more removed lines; see GitHub link above)
+     var xh = Bh(4579);
+     const Vh = {
+       Chat: 49,
+       UiRequestResponded: 91,
+       CodeCollab: 89,
+       SetCustomLobbyBlock: 60,
+       UpdateBook: 56,
+       UpdateBoard: 33,
+       UpdateMyCosmetic: 45,
+       PlayEmote: 90,
+       ReqDiscordReportKey: 9,
+       UserReport: 11,
+       LobbyReport: 12,
+       CustomGameReport: 13,
+       IgnoreUser: 34,
+       ShopMenuChanged: 26,
+ ... (19 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L31765-L31795` → after: `L590-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L590-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L590-L594) · [Before (L31765-L31795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L31765-L31795)

```diff
-     function NQ() {
-       rQ || (rQ = !0, (0, aQ.h)("BABYLON.Scene", yQ))
-     }(BZ = yQ.prototype).sortActiveAnimatables ?? (BZ.sortActiveAnimatables = (0, JZ.g)("Scene", "sortActiveAnimatables")), (Zf = yQ.prototype).beginWeightedAnimation ?? (Zf.beginWeightedAnimation = (0, JZ.g)("Scene", "beginWeightedAnimation")), (ff = yQ.prototype).beginAnimation … [truncated]
-   },
-   44161: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => aZ,
-       c: () => sZ
-     });
-     class aZ {}
-     aZ.NAME_EFFECTLAYER = "EffectLayer", aZ.NAME_LAYER = "Layer", aZ.NAME_LENSFLARESYSTEM = "LensFlareSystem", aZ.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", aZ.NAME_PARTICLESYSTEM = "ParticleSystem", aZ.NAME_GAMEPAD = "Gamepad", aZ.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
-     class sZ extends Array {
-       constructor(ZZ) {
-         super(...ZZ)
-       }
-       static Create() {
- ... (15 more removed lines; see GitHub link above)
+     function Oh(hh) {
+       if ("string" !== typeof hh) return hh;
+       for (let bh = 0; bh < hh.length; bh++) {
+         const Bh = hh.charCodeAt(bh);
+         if (Bh >= 55296 && Bh <= 57343) return Zh.decode(vh.encode(hh))
```

#### 27. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L31798-L31805` → after: `L598-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L598-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L598-L599) · [Before (L31798-L31805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L31798-L31805)

```diff
-   },
-   44015: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => GZ,
-       f: () => pZ,
-       h: () => aZ,
-       i: () => sZ
-     });
+     const vh = new TextEncoder,
+       Zh = new TextDecoder;
```

#### 28. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L31807-L31830` → after: `L601-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L601-L602) · [Before (L31807-L31830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L31807-L31830)

```diff
-     function aZ(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       function pZ(ZZ) {
-         if (void 0 !== ZZ && "function" !== typeof ZZ) throw new TypeError("Function expected");
-         return ZZ
-       }
-       for (var yZ, rZ = aZ.kind, NZ = "getter" === rZ ? "get" : "setter" === rZ ? "set" : "value", gZ = !fZ && ZZ ? aZ.static ? ZZ : ZZ.prototype : null, IZ = fZ || (gZ ? Object.getOwnPropertyDescriptor(gZ, aZ.name) : {}), CZ = !1, KZ = QZ.length - 1; KZ >= 0; KZ--) {
-         var vZ = {};
-         for (var uZ in aZ) vZ[uZ] = "access" === uZ ? {} : aZ[uZ];
-         for (var uZ in aZ.access) vZ.access[uZ] = aZ.access[uZ];
-         vZ.addInitializer = function(ZZ) {
-           if (CZ) throw new TypeError("Cannot add initializers after decoration has completed");
-           GZ.push(pZ(ZZ || null))
-         };
-         var qZ = (0, QZ[KZ])("accessor" === rZ ? {
-           get: IZ.get,
-           set: IZ.set
- ... (8 more removed lines; see GitHub link above)
+     function Rh(hh) {
+       return hh
```

#### 29. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L31833-L31835` → after: `L606-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L606-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L606-L621) · [Before (L31833-L31835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L31833-L31835)

```diff
-     function sZ(ZZ, fZ, QZ) {
-       for (var aZ = arguments.length > 2, sZ = 0; sZ < fZ.length; sZ++) QZ = aZ ? fZ[sZ].call(ZZ, QZ) : fZ[sZ].call(ZZ);
-       return aZ ? QZ : void 0
+     function oh(hh) {
+       return null === hh || "object" !== typeof hh ? hh : [Oh(hh.policy), Oh(hh.lZ)]
+     }
+ 
+     function Wh(hh) {
+       return null === hh || "object" !== typeof hh ? hh : [kh(hh.yk, Rh), kh(hh.fZ, Rh)]
+     }
+ 
+     function Th(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.kv), Oh(bh.Ov)];
+       var bh
+     }
+ 
+     function Hh(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [bh.id, bh.accepted];
+       var bh
```

#### 30. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L31840-L31843` → after: `L624-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L624-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L624-L715) · [Before (L31840-L31843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L31840-L31843)

```diff
-     function GZ(ZZ, fZ, QZ, aZ) {
-       if ("a" === QZ && !aZ) throw new TypeError("Private accessor was defined without a getter");
-       if ("function" === typeof fZ ? ZZ !== fZ || !aZ : !fZ.has(ZZ)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
-       return "m" === QZ ? aZ : "a" === QZ ? aZ.call(ZZ) : aZ ? aZ.value : fZ.get(ZZ)
+     function th(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [bh.Zx, Oh(bh.Rx), bh.nx, Oh(bh.Tx), bh.mx, bh.wx, bh.iR, Oh(bh.YR), Oh(bh.QR)];
+       var bh
+     }
+ 
+     function fh(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [kh(bh.CZ, Rh), bh.iZ];
+       var bh
+     }
+ 
+     function Xh(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [kh(bh.Zv, (hh => Oh(hh))), Oh(bh.Rv), bh.nv];
+       var bh
+     }
+ 
+     function Kh(hh) {
+ ... (76 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L31846-L31850` → after: `L718-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L718-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/335.js#L718-L725) · [Before (L31846-L31850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/335.js#L31846-L31850)

```diff
-     function pZ(ZZ, fZ, QZ, aZ, sZ) {
-       if ("m" === aZ) throw new TypeError("Private method is not writable");
-       if ("a" === aZ && !sZ) throw new TypeError("Private accessor was defined without a setter");
-       if ("function" === typeof fZ ? ZZ !== fZ || !sZ : !fZ.has(ZZ)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
-       return "a" === aZ ? sZ.call(ZZ, QZ) : sZ ? sZ.value = QZ : fZ.set(ZZ, QZ), QZ
+     function Fh(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.Sv), bh.accepted, bh.av];
+       var bh
+     }
+ 
+     function sh(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [bh.Tv, bh.Hv, bh.tv];
+       var bh
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/336.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/336.js` (162 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028)

#### 1. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L4-L6)

```diff
-   44376: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       default: () => VQ
+   43304: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => fR,
+       h: () => rT
```

#### 2. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L8-L12` → after: `L9-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L9-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L9-L131) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L8-L12)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ);
-     const pZ = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       yZ = 3e3;
+     const xh = "0.9.4",
+       Vh = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: xh
+       };
+     var kh = Vh;
+     const Oh = "$early_access_features",
+       vh = "$active_feature_flags",
+       Zh = "$feature_flag_details",
+       Rh = "$feature_flag_errors",
+       nh = "$feature_flag_evaluated_at",
+       oh = "$feature_flag_request_id",
+       Wh = "$minimal_flag_called_events",
+       Th = "$enabled_feature_flags",
+ ... (107 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L14-L15` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L133-L134) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L14-L15)

```diff
-     function rZ(ZZ) {
-       return ZZ.down && ZZ.inPlay && !ZZ.bound
+     function WB(hh, bh) {
+       return -1 !== hh.indexOf(bh)
```

#### 4. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L18-L25` → after: `L143-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L143-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L143-L161) · [Before (L18-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L18-L25)

```diff
-     function NZ(ZZ, fZ) {
-       let QZ = 0,
-         aZ = ZZ.length;
-       for (; QZ < aZ;) {
-         const sZ = QZ + aZ >> 1;
-         ZZ[sZ].atMs <= fZ ? QZ = sZ + 1 : aZ = sZ
-       }
-       return QZ - 1
+     function tB(hh) {
+       var bh;
+       const Bh = [];
+       return null !== (bh = JSON.stringify(hh, (function(hh, bh) {
+         if ("bigint" == typeof bh) return bh.toString();
+         if ("function" != typeof bh && "symbol" != typeof bh) {
+           if (bh instanceof Error) return {
+             name: bh.name,
+             message: bh.message,
+             stack: bh.stack
+           };
+           if (bh && "object" == typeof bh) {
+             for (; Bh.length > 0 && Bh[Bh.length - 1] !== this;) Bh.pop();
+             if (Bh.includes(bh)) return "[Circular]";
+             Bh.push(bh)
+           }
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L29-L33` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L191) · [Before (L29-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L29-L33)

```diff
-       let {
-         code: fZ,
-         unbound: QZ
-       } = ZZ;
-       return `${fZ}:${QZ}`
+       return null === hh || "object" != typeof hh
```

#### 6. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L37` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L195) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L37)

```diff
-       return fZ[1] - ZZ[1] || (ZZ[0] < fZ[0] ? -1 : 1)
+       return {}.toString.call(hh) === `[object ${bh}]`
```

#### 7. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L75-L79` → after: `L199-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L199-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L199-L208) · [Before (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L75-L79)

```diff
-       var fZ;
-       const QZ = CZ[ZZ];
-       if (void 0 !== QZ) return QZ;
-       const aZ = null !== (fZ = /^(?:Key|Digit)(.)$/.exec(ZZ)) && void 0 !== fZ ? fZ : /^Numpad(.+)$/.exec(ZZ);
-       return null !== aZ ? ZZ.startsWith("Numpad") ? `Num ${aZ[1]}` : aZ[1] : ZZ
+       switch ({}.toString.call(hh)) {
+         case "[object Error]":
+         case "[object Exception]":
+         case "[object DOMException]":
+         case "[object DOMError]":
+         case "[object WebAssembly.Exception]":
+           return !0;
+         default:
+           return qB(hh, Error)
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L87-L91` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L212) · [Before (L87-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L87-L91)

```diff
-       const fZ = Math.max(0, Math.floor(ZZ / 1e3)),
-         QZ = Math.floor(fZ / 3600),
-         aZ = Math.floor(fZ % 3600 / 60),
-         sZ = String(fZ % 60).padStart(2, "0");
-       return QZ > 0 ? `${QZ}:${String(aZ).padStart(2,"0")}:${sZ}` : `${aZ}:${sZ}`
+       return "u" > typeof Event && qB(hh, Event)
```

#### 9. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L95` → after: `L216-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L216-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L216-L220) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L95)

```diff
-       return getComputedStyle(ZZ).getPropertyValue(fZ).trim()
+       try {
+         return hh instanceof bh
+       } catch (hh) {
+         return !1
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L98-L105` → after: `L226-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L226-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L226-L231) · [Before (L98-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L98-L105)

```diff
-     function nZ(ZZ, fZ) {
-       switch (ZZ.kind) {
-         case "note":
-           return ZZ.label;
-         case "hidden":
-           return fZ.tabHidden;
-         default:
-           return fZ[ZZ.kind]
+     function jB(hh, bh, Bh, xh, Vh, kh, Oh) {
+       try {
+         var vh = hh[kh](Oh),
+           Zh = vh.value
+       } catch (hh) {
+         return void Bh(hh)
```

#### 11. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L110-L128` → after: `L237-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L237-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L237-L241) · [Before (L110-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L110-L128)

```diff
-       let {
-         draw: fZ,
-         className: QZ
-       } = ZZ;
-       const sZ = (0, aZ.useRef)(null);
-       return (0, aZ.useEffect)((() => {
-         const ZZ = sZ.current,
-           QZ = ZZ.getContext("2d");
-         if (null === fZ || null === QZ) return;
-         const {
-           clientWidth: aZ,
-           clientHeight: GZ
-         } = ZZ, pZ = window.devicePixelRatio;
-         ZZ.width = Math.round(aZ * pZ), ZZ.height = Math.round(GZ * pZ), QZ.setTransform(pZ, 0, 0, pZ, 0, 0), fZ(QZ, aZ, GZ, ZZ)
-       }), [fZ]), (0, qZ.jsx)("canvas", {
-         ref: sZ,
- ... (3 more removed lines; see GitHub link above)
+       return function() {
+         var bh = this,
+           Bh = arguments;
+         return new Promise((function(xh, Vh) {
+           var kh = hh.apply(bh, Bh);
```

#### 12. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L130-L232` → after: `L243-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L243-L244) · [Before (L130-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L130-L232)

```diff
-     function cZ(ZZ) {
-       let {
-         controller: fZ,
-         frames: QZ,
-         input: sZ,
-         markers: GZ,
-         inactiveRanges: pZ,
-         videoGaps: NZ,
-         labels: gZ
-       } = ZZ;
-       const {
-         timeline: CZ
-       } = fZ, cZ = (0, aZ.useRef)(null), [bZ, AZ] = (0, aZ.useState)(0), [WZ, SZ] = (0, aZ.useState)(null), LZ = (0, aZ.useRef)(null), eZ = Math.max(1, CZ.durationMs);
-       ! function(ZZ, fZ, QZ) {
-         (0, aZ.useEffect)((() => {
-           let aZ = 0,
- ... (87 more removed lines; see GitHub link above)
+           function Oh(hh) {
+             jB(kh, xh, Vh, Oh, vh, "next", hh)
```

#### 13. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L234-L253` → after: `L246-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L246-L248) · [Before (L234-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L234-L253)

```diff
-           return fZ.map((ZZ => {
-             let {
-               startMs: fZ,
-               endMs: QZ,
-               counts: aZ
-             } = ZZ;
-             return {
-               startMs: fZ,
-               endMs: QZ,
-               keys: [...aZ].sort(IZ)
-             }
-           }))
-         }(sZ.keys.filter((ZZ => CZ.contains(ZZ.atMs))))), [sZ.keys, CZ]),
-         iZ = ZZ => CZ.toPosition(ZZ) / eZ * 100,
-         HZ = ZZ => iZ(ZZ) / 100 * bZ,
-         PZ = ZZ => {
- ... (4 more removed lines; see GitHub link above)
+ 
+           function vh(hh) {
+             jB(kh, xh, Vh, Oh, vh, "throw", hh)
```

#### 14. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L255-L350` → after: `L250-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L250-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L250-L252) · [Before (L255-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L255-L350)

```diff
-         },
-         UZ = null === WZ || 0 === bZ ? null : {
-           px: WZ,
-           positionMs: Math.max(0, Math.min(bZ, WZ)) / bZ * eZ
-         },
-         kZ = null === UZ || null === MZ ? null : function(ZZ, fZ) {
-           const QZ = Math.max(0, Math.min(ZZ.fps.length - 1, Math.floor(fZ / ZZ.bucketMs))),
-             aZ = ZZ.fps[QZ];
-           return null === aZ ? null : Math.round(aZ)
-         }(MZ, UZ.positionMs),
-         VZ = null !== UZ && NZ.some((ZZ => UZ.px >= HZ(ZZ.startMs) && UZ.px < HZ(ZZ.endMs))),
-         DZ = null === UZ ? void 0 : GZ.find((ZZ => {
-           var fZ;
-           return UZ.px >= HZ(ZZ.atMs) - zZ && UZ.px <= HZ(null !== (fZ = ZZ.endMs) && void 0 !== fZ ? fZ : ZZ.atMs) + zZ
-         })),
-         YZ = null === UZ ? void 0 : tZ.find((ZZ => UZ.px >= HZ(ZZ.startMs) - zZ && UZ.px <= HZ(ZZ.endMs) + zZ));
- ... (80 more removed lines; see GitHub link above)
+           Oh(void 0)
+         }))
+       }
```

#### 15. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L352-L362` → after: `L254-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L254-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L254-L272) · [Before (L352-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L352-L362)

```diff
-     var bZ = QZ(7708),
-       AZ = QZ(1509),
-       WZ = QZ(7489),
-       SZ = QZ(1923),
-       LZ = QZ(1909),
-       eZ = QZ(1829),
-       MZ = QZ(10152),
-       XZ = QZ(8655),
-       dZ = QZ(8646);
-     const EZ = [.5, 1, 2, 4, 8, 16];
-     var tZ = QZ(44380);
+     const GB = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       yB = new Map,
+       PB = function(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!hh) return !1;
+         const Bh = function(hh, bh) {
+             let Bh = "";
+             for (let xh = 0; bh.length > xh; xh++) {
+               const hh = bh[xh];
+               Bh += hh.length + ":" + hh
+             }
+             return hh.length + ":" + hh + "|" + bh.length + ":" + Bh
+           }(hh, bh),
+           xh = yB.get(Bh);
+         if (void 0 !== xh) return xh;
+         const Vh = hh.toLowerCase(),
+ ... (3 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L364-L373` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L274-L275) · [Before (L364-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L364-L373)

```diff
-     function iZ(ZZ) {
-       const fZ = ZZ.filter((ZZ => ZZ.endMs > ZZ.startMs)).sort(((ZZ, fZ) => ZZ.startMs - fZ.startMs)),
-         QZ = [];
-       for (const aZ of fZ) {
-         const ZZ = QZ.at(-1);
-         void 0 !== ZZ && aZ.startMs <= ZZ.endMs ? ZZ.endMs = Math.max(ZZ.endMs, aZ.endMs) : QZ.push({
-           ...aZ
-         })
-       }
-       return QZ
+     function rB(hh, bh, Bh, xh, Vh) {
+       return bh > Bh && (xh.warn("min cannot be greater than max."), bh = Bh), dB(hh) ? hh > Bh ? (xh.warn(" cannot be  greater than max: " + Bh + ". Using max value instead."), Bh) : bh > hh ? (xh.warn(" cannot be less than min: " + bh + ". Using min value instead."), bh) : hh : … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L375` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L277) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L375)

```diff
-     class HZ {
+     var UB = class {
```

#### 18. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L377-L388` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L279) · [Before (L377-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L377-L388)

```diff
-         this.PC = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.PC = iZ(ZZ), this.positionStarts = [];
-         let fZ = 0;
-         for (const QZ of this.PC) this.positionStarts.push(fZ), fZ += QZ.endMs - QZ.startMs;
-         this.durationMs = fZ
-       }
-       get startMs() {
-         var ZZ, fZ;
-         return null !== (ZZ = null === (fZ = this.PC[0]) || void 0 === fZ ? void 0 : fZ.startMs) && void 0 !== ZZ ? ZZ : 0
-       }
-       get endMs() {
-         var ZZ, fZ;
-         return null !== (ZZ = null === (fZ = this.PC.at(-1)) || void 0 === fZ ? void 0 : fZ.endMs) && void 0 !== ZZ ? ZZ : 0
+         this._buckets = {}, this._onBucketRateLimited = hh._onBucketRateLimited, this._bucketSize = rB(hh.bucketSize, 0, 100, hh._logger), this._refillRate = rB(hh.refillRate, 0, this._bucketSize, hh._logger), this._refillInterval = rB(hh.refillInterval, 0, 864e5, hh._logger)
```

#### 19. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L390-L395` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L281-L283) · [Before (L390-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L390-L395)

```diff
-       toPosition(ZZ) {
-         for (let fZ = 0; fZ < this.PC.length; fZ++) {
-           const QZ = this.PC[fZ];
-           if (ZZ < QZ.endMs) return this.positionStarts[fZ] + Math.max(0, ZZ - QZ.startMs)
-         }
-         return this.durationMs
+       _applyRefill(hh, bh) {
+         const Bh = Math.floor((bh - hh.lastAccess) / this._refillInterval);
+         Bh > 0 && (hh.tokens = Math.min(hh.tokens + Bh * this._refillRate, this._bucketSize), hh.lastAccess = hh.lastAccess + Bh * this._refillInterval)
```

#### 20. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L397-L401` → after: `L285-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L285-L293) · [Before (L397-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L397-L401)

```diff
-       toTime(ZZ) {
-         const fZ = Math.max(0, Math.min(this.durationMs, ZZ));
-         for (let QZ = this.PC.length - 1; QZ >= 0; QZ--)
-           if (fZ >= this.positionStarts[QZ]) return this.PC[QZ].startMs + (fZ - this.positionStarts[QZ]);
-         return this.startMs
+       consumeRateLimit(hh) {
+         var bh;
+         const Bh = Date.now(),
+           xh = String(hh);
+         let Vh = this._buckets[xh];
+         return Vh ? this._applyRefill(Vh, Bh) : (Vh = {
+           tokens: this._bucketSize,
+           lastAccess: Bh
+         }, this._buckets[xh] = Vh), 0 === Vh.tokens || (Vh.tokens--, 0 === Vh.tokens && (null === (bh = this._onBucketRateLimited) || void 0 === bh || bh.call(this, hh)), 0 === Vh.tokens)
```

#### 21. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L403-L404` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L295-L296) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L403-L404)

```diff
-       contains(ZZ) {
-         return this.PC.some((fZ => ZZ >= fZ.startMs && ZZ < fZ.endMs))
+       stop() {
+         this._buckets = {}
```

#### 22. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L406-L409` → after: `L298-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L298-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L298-L404) · [Before (L406-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L406-L409)

```diff
-       nextPlayableTime(ZZ) {
-         for (const fZ of this.PC) {
-           if (ZZ < fZ.startMs) return fZ.startMs;
-           if (ZZ < fZ.endMs) return ZZ
+     };
+     const AB = "Mobile",
+       MB = "Android",
+       EB = "Tablet",
+       uB = "Android Tablet",
+       hx = "iPad",
+       bx = "Apple Watch",
+       Bx = "Safari",
+       xx = "BlackBerry",
+       Vx = "Samsung Internet",
+       kx = "Chrome",
+       Ox = "Chrome iOS",
+       vx = "Internet Explorer",
+       Zx = "Internet Explorer Mobile",
+       Rx = "Opera",
+       nx = "Microsoft Edge",
+ ... (91 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L412-L413` → after: `L407-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L407-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L407-L474) · [Before (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L412-L413)

```diff
-       }
-     }
+       },
+       Ux = [
+         [new RegExp("Xbox; Xbox (.*?)[);]", "i"), hh => [tx, hh && hh[1] || ""]],
+         [new RegExp(Tx, "i"), [Tx, ""]],
+         [new RegExp(Hx, "i"), [Hx, ""]],
+         [ex, [xx, ""]],
+         [new RegExp(Kx, "i"), (hh, bh) => {
+           if (/Phone/.test(bh) || /WPDesktop/.test(bh)) return [mx, ""];
+           if (new RegExp(AB).test(bh) && !/IEMobile\b/.test(bh)) return ["Windows Mobile", ""];
+           const Bh = /Windows NT ([0-9.]+)/i.exec(bh);
+           if (Bh && Bh[1]) {
+             let hh = Gx[Bh[1]] || "";
+             return /arm/i.test(bh) && (hh = "RT"), [Kx, hh]
+           }
+           return [Kx, ""]
+         }],
+ ... (52 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L416` → after: `L477-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L477-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L477-L486) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L416)

```diff
-       return [...ZZ].sort(((ZZ, fZ) => ZZ.startMs - fZ.startMs))
+       let bh = "";
+       for (let Bh = 0; hh.length > Bh; Bh++) {
+         const xh = hh.charCodeAt(Bh);
+         if (55296 > xh || xh > 56319) bh += 56320 > xh || xh > 57343 ? hh[Bh] : "\ufffd";
+         else {
+           const xh = hh.charCodeAt(Bh + 1);
+           56320 > xh || xh > 57343 ? bh += "\ufffd" : (bh += hh[Bh] + hh[Bh + 1], Bh++)
+         }
+       }
+       return bh
```

#### 25. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L420-L465` → after: `L490-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L490-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L490-L495) · [Before (L420-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L420-L465)

```diff
-       let QZ = 1 / 0,
-         aZ = -1 / 0;
-       const sZ = ZZ => {
-         QZ = Math.min(QZ, ZZ), aZ = Math.max(aZ, ZZ)
-       };
-       for (const GZ of [...ZZ.videoSegments, ...ZZ.telemetryChunks]) sZ(GZ.startMs), sZ(GZ.endMs);
-       for (const GZ of ZZ.domEvents) sZ(fZ.toEpoch(GZ.timestamp));
-       return QZ < aZ ? {
-         startMs: QZ,
-         endMs: aZ
-       } : {
-         startMs: 0,
-         endMs: 0
-       }
-     }
-     class kZ {
- ... (30 more removed lines; see GitHub link above)
+       if (!bh) return hh;
+       let Bh = [];
+       try {
+         Bh = Object.keys(bh)
+       } catch (hh) {
+         Bh = []
```

#### 26. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L467-L478` → after: `L497-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L497-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L497-L502) · [Before (L467-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L467-L478)

```diff
-     }
-     const VZ = "bloxd-clock";
-     class DZ {
-       constructor(ZZ) {
-         this.samples = void 0, this.samples = [];
-         for (const QZ of ZZ) {
-           var fZ;
-           const ZZ = QZ.data;
-           QZ.type === tZ.b.Custom && (null === ZZ || void 0 === ZZ ? void 0 : ZZ.tag) === VZ && "number" === typeof(null === (fZ = ZZ.payload) || void 0 === fZ ? void 0 : fZ.epochMs) && this.samples.push({
-             domMs: QZ.timestamp,
-             offsetMs: ZZ.payload.epochMs - QZ.timestamp
-           })
+       for (const xh of Bh) {
+         let Bh;
+         try {
+           Bh = bh[xh]
+         } catch (hh) {
+           Bh = BV
```

#### 27. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L480-L483` → after: `L504-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L504-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L504-L509) · [Before (L480-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L480-L483)

```diff
-         this.samples.sort(((ZZ, fZ) => ZZ.domMs - fZ.domMs))
-       }
-       toEpoch(ZZ) {
-         return ZZ + this.offsetAtDom(ZZ)
+         Object.defineProperty(hh, xh, {
+           value: Bh,
+           enumerable: !0,
+           writable: !0,
+           configurable: !0
+         })
```

#### 28. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L485-L486` → after: `L511-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L511-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L511-L536) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L485-L486)

```diff
-       toDom(ZZ) {
-         return ZZ - this.offsetAtDom(ZZ)
+       return hh
+     }
+     Date, Date;
+     const kV = 3e5;
+     var OV = class {
+       record(hh) {
+         if ("too-large" === hh.kind) return;
+         if ("retry-later" !== hh.kind) return void this.reset();
+         if (!hh.retryAfterMs) return;
+         const bh = this.isOpen(),
+           Bh = Date.now(),
+           xh = Math.min(hh.retryAfterMs, kV);
+         if (!bh) return this._installedAt = Bh, void(this._until = Bh + xh);
+         this._until = Math.max(this._until, Math.min(Bh + xh, this._installedAt + kV))
+       }
+       remainingMs() {
+ ... (10 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L488-L496` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L538-L539) · [Before (L488-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L488-L496)

```diff
-       offsetAtDom(ZZ) {
-         var fZ, QZ;
-         let aZ = 0,
-           sZ = this.samples.length - 1;
-         for (; aZ < sZ;) {
-           const fZ = Math.ceil((aZ + sZ) / 2);
-           this.samples[fZ].domMs <= ZZ ? aZ = fZ : sZ = fZ - 1
-         }
-         return null !== (fZ = null === (QZ = this.samples[aZ]) || void 0 === QZ ? void 0 : QZ.offsetMs) && void 0 !== fZ ? fZ : 0
+       constructor() {
+         this._until = 0, this._installedAt = 0
```

#### 30. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L510-L535` → after: `L549-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L549-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L549-L559) · [Before (L510-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L510-L535)

```diff
-     function mZ(ZZ, fZ, QZ) {
-       return function(ZZ, fZ) {
-         const QZ = [];
-         for (const aZ of ZZ) {
-           let ZZ = aZ.startMs;
-           for (const sZ of fZ) sZ.endMs <= ZZ || sZ.startMs >= aZ.endMs || (sZ.startMs > ZZ && QZ.push({
-             startMs: ZZ,
-             endMs: sZ.startMs
-           }), ZZ = Math.max(ZZ, sZ.endMs));
-           ZZ < aZ.endMs && QZ.push({
-             startMs: ZZ,
-             endMs: aZ.endMs
-           })
-         }
-         return QZ
-       }(function(ZZ) {
- ... (10 more removed lines; see GitHub link above)
+     function RV(hh, bh) {
+       const Bh = new Error(bh);
+       try {
+         Object.defineProperty(Bh, "name", {
+           value: hh,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+         })
+       } catch (hh) {}
+       return Bh
```

#### 31. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L539-L540` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L563) · [Before (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L539-L540)

```diff
-       var fZ, QZ, aZ;
-       return ZZ.type === tZ.b.IncrementalSnapshot ? YZ.has(null !== (QZ = null === (aZ = ZZ.data) || void 0 === aZ ? void 0 : aZ.source) && void 0 !== QZ ? QZ : -1) : ZZ.type === tZ.b.Custom && (null === (fZ = ZZ.data) || void 0 === fZ ? void 0 : fZ.tag) === OZ
+       return hh ? hh.split("#")[0] : hh
```

#### 32. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L553-L560` → after: `L567-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L567-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L567-L570) · [Before (L553-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L553-L560)

```diff
-       var fZ, QZ;
-       const aZ = ZZ.data;
-       if (ZZ.type !== tZ.b.IncrementalSnapshot || (null === aZ || void 0 === aZ ? void 0 : aZ.source) !== tZ.e.MouseInteraction) return null;
-       const sZ = xZ[null !== (fZ = aZ.type) && void 0 !== fZ ? fZ : -1],
-         GZ = null !== sZ && void 0 !== sZ ? sZ : wZ[null !== (QZ = aZ.type) && void 0 !== QZ ? QZ : -1];
-       return void 0 === GZ ? null : {
-         kind: 1 === aZ.pointerType ? "touch" : GZ,
-         change: void 0 === sZ ? -1 : 1
+       try {
+         return hh()
+       } catch (hh) {
+         return
```

#### 33. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L565-L566` → after: `L603-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L603-L607) · [Before (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L565-L566)

```diff
-       var fZ;
-       return ZZ.type === tZ.b.IncrementalSnapshot && (null === (fZ = ZZ.data) || void 0 === fZ ? void 0 : fZ.source) === tZ.e.Scroll
+       return tV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(hh) {
+         return typeof hh
+       } : function(hh) {
+         return hh && "function" == typeof Symbol && hh.constructor === Symbol && hh !== Symbol.prototype ? "symbol" : typeof hh
+       }, tV(hh)
```

#### 34. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L570-L601` → after: `L611-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L611-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L611-L628) · [Before (L570-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L570-L601)

```diff
-       const aZ = [],
-         sZ = {},
-         GZ = (ZZ, fZ) => {
-           const QZ = sZ[ZZ];
-           void 0 !== QZ && (aZ.push({
-             startMs: QZ.sinceMs,
-             endMs: Math.min(fZ, QZ.sinceMs + 6e4)
-           }), delete sZ[ZZ])
-         };
-       let pZ = 0;
-       const yZ = ZZ => {
-         for (; pZ < QZ.length && QZ[pZ].startMs <= ZZ; pZ++) GZ("mouse", QZ[pZ].startMs), GZ("touch", QZ[pZ].startMs)
-       };
-       for (const rZ of ZZ) {
-         const ZZ = fZ.toEpoch(rZ.timestamp);
-         yZ(ZZ);
- ... (16 more removed lines; see GitHub link above)
+       return (bh = function(hh) {
+         var bh = function(hh) {
+           if ("object" != tV(hh) || !hh) return hh;
+           var bh = hh[Symbol.toPrimitive];
+           if (void 0 !== bh) {
+             var Bh = bh.call(hh, "string");
+             if ("object" != tV(Bh)) return Bh;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return String(hh)
+         }(hh);
+         return "symbol" == tV(bh) ? bh : bh + ""
+       }(bh)) in hh ? Object.defineProperty(hh, bh, {
+         value: Bh,
+         enumerable: !0,
+         configurable: !0,
+ ... (2 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L605-L621` → after: `L632-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L632-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L632-L637) · [Before (L605-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L605-L621)

```diff
-       const QZ = [];
-       for (const pZ of ZZ)
-         if (pZ.type === tZ.b.Custom) {
-           var aZ;
-           const ZZ = null === (aZ = pZ.data) || void 0 === aZ ? void 0 : aZ.tag,
-             sZ = void 0 === ZZ ? void 0 : RZ[ZZ];
-           void 0 !== sZ && QZ.push({
-             kind: sZ,
-             atMs: fZ.toEpoch(pZ.timestamp)
-           })
-         } else if (pZ.type === tZ.b.Plugin) {
-         var sZ, GZ;
-         const ZZ = pZ.data;
-         "rrweb/console@1" !== (null === ZZ || void 0 === ZZ ? void 0 : ZZ.plugin) || "error" !== (null === (sZ = ZZ.payload) || void 0 === sZ ? void 0 : sZ.level) && "assert" !== (null === (GZ = ZZ.payload) || void 0 === GZ ? void 0 : GZ.level) || QZ.push({
-           kind: "error",
-           atMs: fZ.toEpoch(pZ.timestamp)
- ... (1 more removed lines; see GitHub link above)
+       var Bh = Object.keys(hh);
+       if (Object.getOwnPropertySymbols) {
+         var xh = Object.getOwnPropertySymbols(hh);
+         bh && (xh = xh.filter((function(bh) {
+           return Object.getOwnPropertyDescriptor(hh, bh).enumerable
+         }))), Bh.push.apply(Bh, xh)
```

#### 36. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L625-L708` → after: `L641-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L641-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L641-L648) · [Before (L625-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L625-L708)

```diff
-     const Qf = 3e6;
-     class af {
-       constructor(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
-           aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qf;
-         this.fetchUrls = ZZ, this.onUrls = fZ, this.wallNowMs = QZ, this.refreshableAfterMs = aZ, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = QZ()
-       }
-       get refreshing() {
-         return this.inFlight
-       }
-       request() {
-         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
-         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
-         const ZZ = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
-         ZZ > 0 ? this.timer = setTimeout((() => {
-           this.timer = null, this.request()
- ... (68 more removed lines; see GitHub link above)
+ 
+     function KV(hh) {
+       for (var bh = 1; arguments.length > bh; bh++) {
+         var Bh = null != arguments[bh] ? arguments[bh] : {};
+         bh % 2 ? XV(Object(Bh), !0).forEach((function(bh) {
+           fV(hh, bh, Bh[bh])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(hh, Object.getOwnPropertyDescriptors(Bh)) : XV(Object(Bh)).forEach((function(bh) {
+           Object.defineProperty(hh, bh, Object.getOwnPropertyDescriptor(Bh, bh))
```

#### 37. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L712-L746` → after: `L653-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L653-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L653-L664) · [Before (L712-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L712-L746)

```diff
-     class Gf {
-       constructor(ZZ, fZ, QZ, aZ) {
-         let sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           GZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
-           pZ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Qf;
-         this.load = fZ, this.onLoaded = QZ, this.onFailed = aZ, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = pf([]), this.hidden = [], this.destroyed = !1, this.chunks = [...ZZ].sort(((ZZ, fZ) => ZZ.startMs - fZ.startMs)).map((ZZ => ({
-           chunk: ZZ,
-           status: "idle",
-           attempts: 0,
-           telemetry: null
-         }))), this.urls = new sf(sZ, "telemetry URLs", GZ, pZ), this.urls.reset(Nf(ZZ))
-       }
-       get telemetry() {
-         return this.merged
-       }
-       get hiddenRanges() {
- ... (19 more removed lines; see GitHub link above)
+     let mV, wV, lV, CV;
+ 
+     function iV(hh) {
+       var bh;
+       const Bh = globalThis._posthogChunkIds,
+         xh = globalThis._debugIds;
+       if (!Bh && !xh) return;
+       const Vh = Bh ? Object.keys(Bh) : [],
+         kh = xh ? Object.keys(xh) : [];
+       if (CV && YV(Bh, Vh, wV) && YV(xh, kh, lV)) return CV;
+       wV = Bh ? KV({}, Bh) : void 0, lV = xh ? KV({}, xh) : void 0, CV = {}, null !== (bh = mV) && void 0 !== bh || (mV = {});
+       const Oh = (bh, Bh) => {
```

#### 38. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L748-L750` → after: `L666-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L666-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L666-L681) · [Before (L748-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L748-L750)

```diff
-           if (this.loading >= 3) return;
-           const ZZ = rZ.chunk.startMs <= GZ ? this.getUrl(rZ.chunk) : null;
-           null !== ZZ && this.startLoad(rZ, ZZ, this.load)
+           const bh = Bh[Vh];
+           if (!bh) continue;
+           const kh = null == mV ? void 0 : mV[Vh];
+           if (kh) {
+             CV[kh] = bh;
+             continue
+           }
+           const Oh = hh(Vh);
+           for (let hh = Oh.length - 1; hh >= 0; hh--) {
+             var xh;
+             const Bh = null === (xh = Oh[hh]) || void 0 === xh ? void 0 : xh.filename;
+             if (Bh) {
+               CV[Bh] = bh, mV[Vh] = Bh;
+               break
+             }
+           }
```

#### 39. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L752-L757` → after: `L683-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L683-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L683-L706) · [Before (L752-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L752-L757)

```diff
-       }
-       replaceUrls(ZZ) {
-         this.urls.reset(Nf(ZZ));
-         for (const fZ of this.chunks) {
-           const QZ = ZZ.find((ZZ => ZZ.startMs === fZ.chunk.startMs && ZZ.endMs === fZ.chunk.endMs));
-           void 0 !== QZ && (fZ.chunk = QZ, "failed" === fZ.status && (fZ.status = "idle"))
+       };
+       return xh && Oh(kh, xh), Bh && Oh(Vh, Bh), CV
+     }
+ 
+     function YV(hh, bh, Bh) {
+       return hh && Bh ? bh.length === Object.keys(Bh).length && bh.every((bh => hh[bh] === Bh[bh])) : hh === Bh
+     }
+     var QV = class {
+       constructor(hh, bh) {
+         let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+         this.coercers = hh, this.stackParser = bh, this.modifiers = Bh
+       }
+       buildFromUnknown(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const Bh = bh && bh.mechanism || {
+             handled: !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L760-L761` → after: `L709-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L709-L714) · [Before (L760-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L760-L761)

```diff
-       destroy() {
-         this.destroyed = !0, this.urls.destroy()
+       modifyFrames(hh) {
+         var bh = this;
+         return eB((function*() {
+           for (const Bh of hh) Bh.stacktrace && Bh.stacktrace.frames && mB(Bh.stacktrace.frames) && (Bh.stacktrace.frames = yield bh.applyModifiers(Bh.stacktrace.frames));
+           return hh
+         }))()
```

#### 41. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L763` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L716) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L763)

```diff
-       getUrl(ZZ) {
+       coerceFallback(hh) {
```

#### 42. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L765-L767` → after: `L718-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L718-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L718-L723) · [Before (L765-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L765-L767)

```diff
-         if (void 0 === ZZ.sequence) return null !== (fZ = ZZ.url) && void 0 !== fZ ? fZ : null;
-         const QZ = this.urls.get(ZZ.sequence);
-         return "string" === typeof QZ ? null : QZ.url
+         return {
+           type: "Error",
+           value: "Unknown error",
+           stack: null === (bh = hh.syntheticException) || void 0 === bh ? void 0 : bh.stack,
+           synthetic: !0
+         }
```

#### 43. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L769-L776` → after: `L725-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L725-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L725-L735) · [Before (L769-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L769-L776)

```diff
-       startLoad(ZZ, fZ, QZ) {
-         ZZ.status = "loading", ZZ.attempts++, this.loading++, QZ(fZ).then((fZ => {
-           this.destroyed || (ZZ.status = "loaded", ZZ.telemetry = fZ, this.merge(), this.onLoaded())
-         })).catch((fZ => {
-           this.destroyed || (console.error(`Failed to load replay telemetry for ${ZZ.chunk.startMs}-${ZZ.chunk.endMs}.`, fZ), ZZ.status = ZZ.attempts < 2 ? "idle" : "failed", this.onFailed())
-         })).finally((() => {
-           this.loading--
-         }))
+       parseStacktrace(hh, bh) {
+         var Bh;
+         let xh, Vh;
+         if (null != hh.cause && (xh = this.parseStacktrace(hh.cause, bh)), "" != hh.stack && null != hh.stack) try {
+           Vh = this.applyChunkIds(this.stackParser(hh.stack, hh.synthetic ? bh.skipFirstLines : 0), bh.chunkIdMap)
+         } catch (hh) {}
+         return KV(KV({}, hh), {}, {
+           cause: xh,
+           stack: Vh,
+           errors: null === (Bh = hh.errors) || void 0 === Bh ? void 0 : Bh.map((hh => this.parseStacktrace(hh, bh)))
+         })
```

#### 44. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L778-L804` → after: `L737-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L737-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L737-L860) · [Before (L778-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L778-L804)

```diff
-       merge() {
-         const ZZ = function(ZZ) {
-           const fZ = [];
-           let QZ = !1;
-           for (const aZ of ZZ) {
-             const ZZ = fZ.at(-1);
-             if (null === aZ.telemetry) {
-               QZ = !1;
-               continue
-             }
-             const sZ = yf(aZ.telemetry, aZ.chunk);
-             void 0 !== ZZ && QZ && aZ.chunk.startMs <= ZZ.endMs + 1e3 ? (ZZ.telemetry.push(sZ), ZZ.endMs = aZ.chunk.endMs) : (fZ.push({
-               telemetry: [sZ],
-               endMs: aZ.chunk.endMs
-             }), QZ = !0)
-           }
- ... (11 more removed lines; see GitHub link above)
+       applyChunkIds(hh, bh) {
+         return hh.map((hh => (hh.filename && bh && (hh.chunk_id = bh[hh.filename]), hh)))
+       }
+       applyCoercers(hh, bh) {
+         for (const Bh of this.coercers)
+           if (Bh.match(hh)) return Bh.coerce(hh, bh);
+         return this.coerceFallback(bh)
+       }
+       applyModifiers(hh) {
+         var bh = this;
+         return eB((function*() {
+           let Bh = hh;
+           for (const hh of bh.modifiers) Bh = yield hh(Bh);
+           return Bh
+         }))()
+       }
+ ... (108 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L806-L814` → after: `L862-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L862-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L862-L885) · [Before (L806-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L806-L814)

```diff
-             of ZZ.events) "hidden" === GZ && null === aZ ? aZ = sZ : "visible" === GZ && null !== aZ && (QZ.push({
-             startMs: aZ,
-             endMs: sZ
-           }), aZ = null);
-           return null !== aZ && QZ.push({
-             startMs: aZ,
-             endMs: fZ
-           }), iZ(QZ)
-         }(ZZ.telemetry, ZZ.endMs)))
+             return KV(KV({}, th), {}, {
+               errors: Xh
+             })
+           },
+           oh = function(Bh) {
+             let xh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+             return KV(KV({}, bh), {}, {
+               syntheticException: 0 == Bh ? bh.syntheticException : void 0,
+               mechanism: 0 == Bh ? hh : {},
+               apply(hh) {
+                 const bh = nh(hh, Bh, xh + 1);
+                 if (!bh) throw Rh;
+                 return bh
+               },
+               next: hh => nh(hh, Bh + 1)
+             })
+ ... (8 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L819-L825` → after: `L951-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L951-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L951-L965) · [Before (L819-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L819-L825)

```diff
-       return {
-         inputRecorded: ZZ.some((ZZ => ZZ.keys.length > 0)),
-         frames: ZZ.flatMap((ZZ => ZZ.frames)),
-         states: ZZ.flatMap((ZZ => ZZ.states)),
-         events: ZZ.flatMap((ZZ => ZZ.events)),
-         actions: ZZ.flatMap((ZZ => ZZ.actions)),
-         keys: ZZ.flatMap((ZZ => ZZ.keys))
+       for (let bh = 1; 10 >= bh; bh++) {
+         const Bh = hh.length - 2 * bh;
+         if (0 > Bh) break;
+         let xh = !0;
+         for (let Vh = 0; bh > Vh; Vh++)
+           if (!cV(hh[Bh + Vh], hh[Bh + bh + Vh])) {
+             xh = !1;
+             break
+           } if (xh) {
+           for (let xh = 0; bh > xh; xh++) hh[Bh + xh] = hh[Bh + bh + xh];
+           return hh.length = Bh + bh, {
+             start: Bh,
+             length: bh
+           }
+         }
```

#### 47. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L830-L839` → after: `L970-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L970-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L970-L972) · [Before (L830-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L830-L839)

```diff
-       const {
-         actions: QZ
-       } = ZZ;
-       return !ZZ.inputRecorded || QZ.length > 0 && QZ[0].atMs <= fZ.startMs + 1 ? ZZ : {
-         ...ZZ,
-         actions: [{
-           atMs: fZ.startMs,
-           bits: 0
-         }, ...QZ]
-       }
+       const Bh = bh.start + bh.length,
+         xh = GV(hh, bh);
+       xh && hh.splice(Bh + xh === hh.length ? Bh : bh.start, xh)
```

#### 48. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L843-L850` → after: `L976-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L976-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L976-L978) · [Before (L843-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L843-L850)

```diff
-       const QZ = ZZ.actions.at(-1);
-       return void 0 === QZ || 0 === QZ.bits ? ZZ : {
-         ...ZZ,
-         actions: [...ZZ.actions, {
-           atMs: fZ,
-           bits: 0
-         }]
-       }
+       let Bh = bh.start;
+       for (; Bh > 0 && cV(hh[Bh - 1], hh[Bh - 1 + bh.length]);) Bh--;
+       return bh.start - Bh
```

#### 49. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L853-L863` → after: `L981-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L981-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L981-L985) · [Before (L853-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L853-L863)

```diff
-     function Nf(ZZ) {
-       return ZZ.flatMap((ZZ => {
-         let {
-           sequence: fZ,
-           url: QZ
-         } = ZZ;
-         return void 0 === fZ || void 0 === QZ ? [] : [{
-           sequence: fZ,
-           url: QZ
-         }]
-       }))
+     function GV(hh, bh) {
+       const Bh = bh.start + bh.length;
+       let xh = Bh;
+       for (; hh.length > xh && cV(hh[xh], hh[xh - bh.length]);) xh++;
+       return xh - Bh
```

#### 50. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L867` → after: `L989-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L989-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L989-L992) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L867)

```diff
-       return ZZ < fZ.startMs ? fZ.startMs - ZZ : ZZ > fZ.endMs ? 2 * (ZZ - fZ.endMs) : 0
+       const Bh = bh[0];
+       let xh = hh.length - (Bh ? eV(hh, Bh) : 0);
+       for (const Vh of bh) xh -= GV(hh, Vh);
+       return xh
```

#### 51. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L869-L900` → after: `L994-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L994-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L994-L999) · [Before (L869-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L869-L900)

```diff
-     class If {
-       constructor(ZZ, fZ, QZ, aZ) {
-         this.data = ZZ, this.domClock = fZ, this.timeline = QZ, this.options = aZ, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new Gf(ZZ.telemetryChunks, aZ.loadTelemetryChunk, (() => … [truncated]
-           this.rebuild()
-         }), aZ.onTelemetryFailed, aZ.telemetryUrls), this.rebuild()
-       }
-       get markers() {
-         return this.markerList
-       }
-       get inactiveRanges() {
-         return this.inactiveRangeList
-       }
-       get videoGaps() {
-         return this.videoGapRanges
-       }
-       get frames() {
- ... (16 more removed lines; see GitHub link above)
+ 
+     function PV(hh, bh, Bh) {
+       for (let xh = 0; hh.length > xh; xh++) {
+         const Vh = hh[(bh + xh) % hh.length],
+           kh = hh[(Bh + xh) % hh.length];
+         if (Vh !== kh) return kh > Vh
```

#### 52. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L902-L903` → after: `L1001-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1001-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1001-L1093) · [Before (L902-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L902-L903)

```diff
-       isHiddenAt(ZZ) {
-         return this.telemetry.hiddenRanges.some(Cf(ZZ))
+       return !1
+     }
+     var rV = class {
+         match(hh) {
+           return this.isDOMException(hh) || this.isDOMError(hh)
+         }
+         coerce(hh, bh) {
+           const Bh = YB(hh.stack);
+           return {
+             type: this.getType(hh),
+             value: this.getValue(hh),
+             stack: Bh ? hh.stack : void 0,
+             cause: hh.cause ? bh.next(hh.cause) : void 0,
+             synthetic: !1
+           }
+         }
+ ... (77 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L905-L906` → after: `L1095-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1095-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1095-L1103) · [Before (L905-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L905-L906)

```diff
-       isVideoGapAt(ZZ) {
-         return this.videoGapRanges.some(Cf(ZZ))
+       coerce(hh, bh) {
+         var Bh;
+         const [xh, Vh] = this.getInfos(hh);
+         return {
+           type: null != xh ? xh : "Error",
+           value: null != Vh ? Vh : hh,
+           stack: null === (Bh = bh.syntheticException) || void 0 === Bh ? void 0 : Bh.stack,
+           synthetic: !0
+         }
```

#### 54. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L908-L960` → after: `L1105-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1105-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1105-L1109) · [Before (L908-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L908-L960)

```diff
-       rebuild() {
-         const ZZ = this.telemetry.telemetry,
-           fZ = this.telemetry.hiddenRanges;
-         var QZ, aZ;
-         this.videoGapRanges = mZ(ZZ.frames, this.data.videoSegments, fZ), null !== this.activity && (QZ = this.activity.hidden, aZ = fZ, QZ.length === aZ.length && QZ.every(((ZZ, fZ) => ZZ.startMs === aZ[fZ].startMs && ZZ.endMs === aZ[fZ].endMs))) || (this.activity = {
-           hidden: fZ,
-           PC: Zf(this.data.domEvents, this.domClock, fZ)
-         }), this.inactiveRangeList = function(ZZ, fZ, QZ, aZ) {
-           const sZ = [...fZ];
-           if (ZZ.length > 0) {
-             let fZ = QZ.startMs;
-             for (const GZ of [...ZZ, {
-                 startMs: QZ.endMs,
-                 endMs: QZ.endMs
-               }]) {
-               const ZZ = GZ.startMs - 1e3;
- ... (37 more removed lines; see GitHub link above)
+       getInfos(hh) {
+         let bh = "Error",
+           Bh = hh;
+         const xh = hh.match(MV);
+         return xh && (bh = xh[1], Bh = xh[2]), [bh, Bh]
```

#### 55. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L962` → after: `L1111-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1111-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1111-L1112) · [Before (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L962)

```diff
-     }
+     };
+     const uV = ["fatal", "error", "warning", "log", "info", "debug"];
```

#### 56. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L965` → after: `L1115-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1115-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1115-L1122) · [Before (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L965)

```diff
-       return fZ => ZZ >= fZ.startMs && ZZ < fZ.endMs
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
+       const Bh = Object.keys(hh);
+       if (Bh.sort(), !Bh.length) return "[object has no keys]";
+       for (let xh = Bh.length; xh > 0; xh--) {
+         const hh = Bh.slice(0, xh).join(", ");
+         if (bh >= hh.length) return xh === Bh.length ? hh : hh.length > bh ? `${hh.slice(0,bh)}...` : hh
+       }
+       return ""
```

#### 57. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L967-L976` → after: `L1124-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1124-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1124-L1136) · [Before (L967-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L967-L976)

```diff
-     class Kf {
-       constructor() {
-         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
-           handler: (ZZ, fZ, QZ) => {
-             let {
-               replayer: aZ
-             } = QZ;
-             this.record(ZZ), fZ && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
-               this.settleQueued = !1, this.settle(aZ)
-             })))
+     var bk = class {
+         match(hh) {
+           return "object" == typeof hh && null !== hh
+         }
+         coerce(hh, bh) {
+           var Bh, xh;
+           const Vh = this.getErrorPropertyFromObject(hh);
+           return Vh ? bh.apply(Vh) : {
+             type: this.getType(hh),
+             value: this.getValue(hh),
+             stack: null !== (Bh = this.getStack(hh)) && void 0 !== Bh ? Bh : null === (xh = bh.syntheticException) || void 0 === xh ? void 0 : xh.stack,
+             level: this.isSeverityLevel(hh.level) ? hh.level : "error",
+             synthetic: !0
```

#### 58. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L979-L990` → after: `L1139-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1139-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1139-L1147) · [Before (L979-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L979-L990)

```diff
-       }
-       settle(ZZ) {
-         const fZ = ZZ.iframe.contentDocument;
-         if (null === fZ || void 0 === fZ || !fZ.documentElement.classList.contains("rrweb-paused")) return;
-         const QZ = ZZ.getMetaData().startTime + ZZ.getCurrentTime();
-         ! function(ZZ, fZ, QZ, aZ) {
-           for (const sZ of ZZ) {
-             const ZZ = sZ.effect,
-               GZ = QZ.get(fZ.getId(ZZ.target)),
-               pZ = void 0 === GZ ? 1 / 0 : aZ - GZ,
-               yZ = Math.min(Math.max(pZ, Number(sZ.currentTime)), Number(ZZ.getComputedTiming().endTime));
-             Number.isFinite(yZ) && (sZ.currentTime = yZ)
+         getType(hh) {
+           if (sB(hh)) return hh.constructor.name;
+           const bh = "name" in hh ? hh.name : void 0;
+           return YB(bh) && !QB(bh) ? bh : "Error"
+         }
+         getValue(hh) {
+           if ("name" in hh && "string" == typeof hh.name) {
+             let bh = `'${hh.name}' captured as exception`;
+             return "message" in hh && "string" == typeof hh.message && (bh += ` with message: '${hh.message}'`), bh
```

#### 59. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L992-L998` → after: `L1149-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1149-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1149-L1167) · [Before (L992-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L992-L998)

```diff
-         }(fZ.getAnimations(), ZZ.getMirror(), this.addedAt, QZ)
-       }
-       record(ZZ) {
-         if (ZZ.type === tZ.b.FullSnapshot) this.addedAt.clear();
-         else if (ZZ.type === tZ.b.IncrementalSnapshot && ZZ.data.source === tZ.e.Mutation) {
-           for (const {
-               id: fZ
+           if ("message" in hh && "string" == typeof hh.message) return hh.message;
+           const bh = this.getObjectClassName(hh);
+           return `${bh&&"Object"!==bh?`'${bh}'`:"Object"} captured as exception with keys: ${hk(hh)}`
+         }
+         isSeverityLevel(hh) {
+           return YB(hh) && !QB(hh) && uV.indexOf(hh) >= 0
+         }
+         getStack(hh) {
+           try {
+             return YB(hh.stacktrace) && hh.stacktrace.length > 0 ? hh.stacktrace : YB(hh.stack) && hh.stack.length > 0 ? hh.stack : void 0
+           } catch (hh) {
+             return
+           }
+         }
+         getErrorPropertyFromObject(hh) {
+           for (const bh in hh)
+ ... (3 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1000-L1002` → after: `L1169-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1169-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1169-L1279) · [Before (L1000-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1000-L1002)

```diff
-             of ZZ.data.removes) this.addedAt.delete(fZ);
-           for (const {
-               node: fZ
+         }
+         getObjectClassName(hh) {
+           try {
+             const bh = Object.getPrototypeOf(hh);
+             return bh ? bh.constructor.name : void 0
+           } catch (hh) {
+             return
+           }
+         }
+       },
+       Bk = class {
+         match(hh) {
+           return sB(hh)
+         }
+         coerce(hh, bh) {
+           var Bh;
+ ... (95 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1004` → after: `L1281-L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1281-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1281-L1310) · [Before (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1004)

```diff
-             of ZZ.data.adds) this.addedAt.set(fZ.id, ZZ.timestamp)
+           } catch (hh) {
+             return
+           }
+         }(hh);
+         if (!bh) return;
+         const Bh = function(hh) {
+           if ("u" > typeof TextEncoder) return (new TextEncoder).encode(hh).length;
+           const bh = encodeURIComponent(hh);
+           let Bh = 0;
+           for (let xh = 0; bh.length > xh; xh++) "%" === bh[xh] ? (Bh += 1, xh += 2) : Bh += 1;
+           return Bh
+         }(bh.json);
+         Bh > this._config.max_bytes || (this._entries.push({
+           step: bh.step,
+           bytes: Bh
+         }), this._totalBytes += Bh, this._trimToMaxBytes())
+ ... (14 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1007-L1018` → after: `L1313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1313) · [Before (L1007-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1007-L1018)

```diff
-     }
-     const vf = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
-       uf = new Set(["srcset", "imagesrcset"]),
-       qf = new Set(["to", "from", "by", "values"]),
-       zf = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
-       hf = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
-       of = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
-       nf = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
-       Jf = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
-       bf = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
-       Af = /^data:image\/(?!svg)/i,
-       Wf = "about:invalid";
+     };
```

#### 63. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1021-L1027` → after: `L1316-L1321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1316-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1316-L1321) · [Before (L1021-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1021-L1027)

```diff
-       let {
-         hosts: QZ
-       } = fZ, aZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const sZ = ZZ.trim();
-       if (/[\\\u0000-\u001f]/.test(sZ)) return !1;
-       if (!bf.test(sZ)) return !0;
-       let GZ;
+       if (!dB(hh) || 1 / 0 === hh || -1 / 0 === hh) return bh;
+       const Bh = Math.floor(hh);
+       return 0 > Bh ? bh : Bh
+     }
+     const Tk = hh => {
+       if ("string" != typeof hh) return hh;
```

#### 64. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1029-L1031` → after: `L1323-L1325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1323-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1323-L1325) · [Before (L1029-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1029-L1031)

```diff
-         GZ = new URL(sZ.startsWith("//") ? `https:${sZ}` : sZ)
-       } catch {
-         return !1
+         return JSON.parse(hh)
+       } catch (Vh) {
+         return hh
```

#### 65. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1033-L1034` → after: `L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1327) · [Before (L1033-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1033-L1034)

```diff
-       return "data:" === GZ.protocol ? aZ ? "text/css" !== sZ.slice(5).split(/[,;]/)[0].trim().toLowerCase() : Af.test(sZ) : "blob:" === GZ.protocol || ("http:" === GZ.protocol || "https:" === GZ.protocol) && QZ.some((ZZ => GZ.hostname === ZZ || GZ.hostname.endsWith(`.${ZZ}`)))
-     }
+     };
```

#### 66. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1036-L1042` → after: `L1329-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1329-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1329-L1330) · [Before (L1036-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1036-L1042)

```diff
-     function Lf(ZZ, fZ) {
-       return ZZ.replace(hf, (function(ZZ) {
-         for (var QZ = arguments.length, aZ = new Array(QZ > 1 ? QZ - 1 : 0), sZ = 1; sZ < QZ; sZ++) aZ[sZ - 1] = arguments[sZ];
-         if (Sf(aZ.slice(0, 7).find((ZZ => "string" === typeof ZZ)), fZ, !0)) return ZZ;
-         const GZ = ZZ.slice(0, 4).toLowerCase();
-         return "url(" === GZ ? `url("${Wf}")` : "@imp" === GZ ? `@import "${Wf}"` : `"${Wf}"`
-       }))
+     function Hk(hh) {
+       return "string" == typeof hh || hh
```

#### 67. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1046` → after: `L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1334) · [Before (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1046)

```diff
-       return Jf.test(ZZ.replace(hf, '""'))
+       return "string" == typeof hh ? hh : void 0
```

#### 68. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1049-L1060` → after: `L1372-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1372-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1372-L1412) · [Before (L1049-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1049-L1060)

```diff
-     function Mf(ZZ) {
-       let fZ = "between";
-       for (let QZ = 0; QZ < ZZ.length; QZ++) {
-         const aZ = ZZ[QZ];
-         if ("/" === aZ && "*" === ZZ[QZ + 1]) {
-           if (QZ = ZZ.indexOf("*/", QZ + 2), -1 === QZ) return "open";
-           QZ++, fZ = "between"
-         } else if ('"' === aZ || "'" === aZ) {
-           for (QZ++; QZ < ZZ.length && ZZ[QZ] !== aZ && !/[\n\r\f]/.test(ZZ[QZ]); QZ++) "\\" === ZZ[QZ] && QZ++;
-           if (QZ >= ZZ.length) return "open";
-           fZ = "token"
-         } else "\\" === aZ ? (QZ++, fZ = "token") : ";" === aZ || "{" === aZ || "}" === aZ ? fZ = "between" : /\s/.test(aZ) || (fZ = "token")
+     function Qk() {
+       return Qk = eB((function*(hh) {
+         let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           Bh = arguments.length > 2 ? arguments[2] : void 0;
+         try {
+           const bh = (new TextEncoder).encode(hh),
+             Bh = new globalThis.CompressionStream("gzip"),
+             Vh = Bh.writable.getWriter(),
+             kh = Vh.write(bh).then((() => Vh.close())).catch((xh = eB((function*(hh) {
+               try {
+                 yield Vh.abort(hh)
+               } catch (hh) {}
+               throw hh
+             })), function(hh) {
+               return xh.apply(this, arguments)
+             })),
+ ... (25 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1065-L1072` → after: `L1442-L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1442-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1442-L1445) · [Before (L1065-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1065-L1072)

```diff
-     function Xf(ZZ, fZ) {
-       const QZ = Lf(ZZ, fZ);
-       if (ef(QZ) || "open" === Mf(QZ)) return "";
-       if (!QZ.includes("\\")) return QZ;
-       const aZ = function(ZZ) {
-         return ZZ.replace(nf, ((ZZ, fZ, QZ) => void 0 !== fZ ? String.fromCodePoint(Math.min(parseInt(fZ, 16), 1114111)) : null !== QZ && void 0 !== QZ ? QZ : ""))
-       }(QZ);
-       return Lf(aZ, fZ) !== aZ || ef(aZ) ? "" : QZ
+     function hO(hh) {
+       return function(hh) {
+         return gk.test(hh)
+       }(hh) || jk.test(hh) || ek.test(hh)
```

#### 70. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1075-L1077` → after: `L1448-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1448-L1449) · [Before (L1075-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1075-L1077)

```diff
-     function df(ZZ, fZ) {
-       const QZ = of.test(ZZ) ? Xf(ZZ, fZ) : ZZ;
-       return QZ.split("/* rr_split */").every((ZZ => "between" === Mf(ZZ))) ? QZ : ""
+     function bO(hh) {
+       return hh.split("&", 129).length > 128
```

#### 71. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1081-L1093` → after: `L1453-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1453-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1453-L1470) · [Before (L1081-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1081-L1093)

```diff
-       if ("string" === typeof fZ) {
-         const aZ = ZZ.toLowerCase();
-         if (zf.has(aZ)) return null;
-         if (uf.has(aZ)) return function(ZZ, fZ) {
-           return ZZ.split(",").every((ZZ => {
-             const QZ = ZZ.trim().split(/\s+/)[0];
-             return void 0 === QZ || "" === QZ || Sf(QZ, fZ)
-           }))
-         }(fZ, QZ) ? fZ : null;
-         if (qf.has(aZ)) {
-           return fZ.split(";").every((ZZ => Sf(ZZ, QZ))) ? Ef("", fZ, QZ) : null
-         }
-         return vf.has(aZ) ? Sf(fZ, QZ) ? fZ : null : "_csstext" === aZ ? df(fZ, QZ) : of.test(fZ) ? Xf(fZ, QZ) : fZ
+       return hO(hh) || bh.includes(";") && function(hh) {
+         return hh.split(";").some((hh => hO(hh.split("=", 1)[0])))
+       }(bh) ? pk : qk.test(bh) ? Bh ? ZO(bh, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : pk : bh
+     }
+ 
+     function xO(hh, bh) {
+       const Bh = new URLSearchParams;
+       let xh = !1,
+         Vh = !1;
+       for (const [kh, Oh] of new URLSearchParams(hh)) {
+         const hh = RO(kh),
+           vh = RO(Oh);
+         xh || (xh = hh !== kh || vh !== Oh);
+ ... (2 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1095-L1108` → after: `L1472-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1472-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1472-L1475) · [Before (L1095-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1095-L1108)

```diff
-       if (Array.isArray(fZ)) return fZ.map((ZZ => Ef("", ZZ, QZ)));
-       if (null !== fZ && "object" === typeof fZ) {
-         const aZ = "style" === ZZ.toLowerCase(),
-           sZ = {};
-         for (const [ZZ, pZ] of Object.entries(fZ)) sZ[ZZ] = Ef(aZ ? "" : ZZ, pZ, QZ);
-         const {
-           id: GZ
-         } = sZ;
-         if ("number" === typeof GZ && QZ.styleTextIds.has(GZ))
-           for (const ZZ of ["textContent", "value"]) {
-             const fZ = sZ[ZZ];
-             "string" === typeof fZ && (sZ[ZZ] = df(fZ, QZ))
-           }
-         return sZ
+       return {
+         changed: xh,
+         lastFieldSensitive: Vh,
+         serialized: Bh.toString()
```

#### 73. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1114-L1118` → after: `L1480-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1480-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1480-L1482) · [Before (L1114-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1114-L1118)

```diff
-       const QZ = (ZZ, aZ) => {
-         if (null === ZZ || "object" !== typeof ZZ) return;
-         const sZ = ZZ;
-         if (fZ(sZ, aZ), Array.isArray(sZ.childNodes))
-           for (const fZ of sZ.childNodes) QZ(fZ, sZ.id)
+       if (!hh.includes("=")) return {
+         value: kO(hh, bh),
+         lastFieldSensitive: !1
```

#### 74. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1120-L1124` → after: `L1484-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1484-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1484-L1487) · [Before (L1120-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1120-L1124)

```diff
-       for (const aZ of ZZ) {
-         const ZZ = aZ.data;
-         if (aZ.type === tZ.b.FullSnapshot) QZ(null === ZZ || void 0 === ZZ ? void 0 : ZZ.node, null);
-         else if (aZ.type === tZ.b.IncrementalSnapshot && Array.isArray(null === ZZ || void 0 === ZZ ? void 0 : ZZ.adds))
-           for (const fZ of ZZ.adds) QZ(null === fZ || void 0 === fZ ? void 0 : fZ.node, null === fZ || void 0 === fZ ? void 0 : fZ.parentId)
+       const Bh = xO(hh, bh);
+       return {
+         value: Bh.changed ? Bh.serialized : hh,
+         lastFieldSensitive: Bh.lastFieldSensitive
```

#### 75. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1128-L1147` → after: `L1491-L1495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1491-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1491-L1495) · [Before (L1128-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1128-L1147)

```diff
-     function Hf(ZZ) {
-       const fZ = new Set,
-         QZ = [];
-       tf(ZZ, ((ZZ, aZ) => {
-         let {
-           id: sZ,
-           tagName: GZ
-         } = ZZ;
-         "number" === typeof sZ && ("string" === typeof GZ && "style" === GZ.toLowerCase() && fZ.add(sZ), QZ.push({
-           id: sZ,
-           parentId: aZ
-         }))
-       }));
-       const aZ = new Set;
-       for (const {
-           id: sZ,
- ... (4 more removed lines; see GitHub link above)
+     function kO(hh, bh) {
+       return bh ? ZO(hh, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : qk.test(hh) ? pk : hh
```

#### 76. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1176-L1180` → after: `L1498-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1498-L1499) · [Before (L1176-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1176-L1180)

```diff
-     function Tf(ZZ) {
-       const fZ = ZZ.attributes,
-         QZ = null === fZ || void 0 === fZ ? void 0 : fZ.rel,
-         aZ = null === fZ || void 0 === fZ ? void 0 : fZ.href;
-       return "link" === ZZ.tagName && "string" === typeof QZ && QZ.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof aZ ? aZ : null
+     function OO(hh, bh, Bh) {
+       return "#" === hh ? !bh.fragment && (bh.fragment = !0) : "?" === hh && (bh.fragment ? "=" !== Bh && !bh.fragmentQuery && (bh.fragmentQuery = !0) : !bh.query && (bh.query = !0))
```
