# Changed — Bundle Modifications Report (Part 010 / 079)

- **Updated at**: `2026-12-03T00:40 JST`
- **Part**: `10 / 79` (**337** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 009](part-009.md) · [Part 011 →](part-011.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/180.js` (31brog.767ccb17 → rnibpp.06cc369f · continued)

- **File**: `bundles/bloxd.io/chunks/js/180.js` (91 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19)

#### 23. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L537-L539` → after: `L340-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L340-L342) · [Before (L537-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L537-L539)

```diff
-       let {
-         ghost: Lr
-       } = rr;
+       const oU = nU(UU),
+         yU = UU.firstElementChild;
+       if (null === oU) return null;
```

#### 24. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L541-L548` → after: `L344-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L344-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L344-L371) · [Before (L541-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L541-L548)

```diff
-         t: tr
-       } = (0, pr.z)();
-       return (0, jr.jsx)("div", {
-         className: kr()("EffectInfosWrapper", {
-           HudPreviewGhost: Lr
-         }),
-         ...tL("effects"),
-         children: yL.map((rr => {
+         x: qU,
+         y: RU
+       } = (0, DU.c)(oU), VU = yU.offsetWidth / 2, kU = yU.offsetHeight / 2;
+       return {
+         left: qU - VU,
+         top: RU - kU,
+         right: qU + VU,
+         bottom: RU + kU
+       }
+     }
+     const PU = `.TouchInventoryKey, .TouchSprintKey, ${VU.e}`;
+ 
+     function pU(UU, oU) {
+       const yU = oU.map((oU => {
+         const yU = UU.ownerDocument.createElement("div");
+         return yU.className = `TouchSlotProbe TouchSlot${oU}`, {
+ ... (12 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L550-L553` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L373-L374) · [Before (L550-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L550-L553)

```diff
-             icon: Lr,
-             labelKey: pr,
-             level: sr,
-             leftMs: Kr
+             slot: oU,
+             probe: yU
```

#### 26. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L555-L582` → after: `L376-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L376-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L376-L412) · [Before (L555-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L555-L582)

```diff
-           return (0, jr.jsxs)("div", {
-             className: "EffectInfo",
-             children: [(0, jr.jsx)("span", {
-               className: "EffectInfoIcon HudPreviewEffectIcon",
-               children: (0, jr.jsx)(ir.d, {
-                 name: Lr
-               })
-             }), (0, jr.jsxs)("div", {
-               className: kr()("EffectInfoRightSide", {
-                 Untimed: null === Kr
-               }),
-               children: [(0, jr.jsxs)("div", {
-                 className: "EffectInfoNameWrapper",
-                 children: [(0, jr.jsx)("div", {
-                   className: "EffectInfoName SmallTextBold",
-                   children: tr(pr)
- ... (12 more removed lines; see GitHub link above)
+           return {
+             slot: oU,
+             face: nU(yU)
+           }
+         }));
+         if (qU.every((UU => {
+             let {
+               face: oU
+             } = UU;
+             return null === oU
+           }))) return null;
+         const RU = [...UU.querySelectorAll(":scope > .TouchKeyHit")].filter((UU => UU.classList.contains("BoostKey") || !oU.some((oU => UU.classList.contains(`TouchSlot${oU}`))))).map(hU),
+           VU = [...UU.ownerDocument.querySelectorAll(PU)].map(TU);
+         return function(UU, oU) {
+           const yU = [...oU],
+             qU = [],
+ ... (21 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L584-L595` → after: `L414-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L414-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L414-L435) · [Before (L584-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L584-L595)

```diff
-     const BL = {
-         J: "JumpKey",
-         C: "CrouchKey"
-       },
-       aL = {
-         P: {
-           icon: "crosshairs",
-           labelKey: "touchKeys:scope"
-         },
-         X: {
-           icon: "feather-pointed",
-           labelKey: "touchKeys:fly"
+ 
+     function mU(UU, oU) {
+       const [yU, DU] = (0, qU.useState)((() => (0, kU.j)(UU)));
+       return (0, qU.useLayoutEffect)((() => {
+         var yU;
+         const qU = oU.current;
+         if (!qU) return;
+         const MU = (0, kU.j)(UU),
+           nU = () => {
+             const UU = pU(qU, MU);
+             DU((oU => {
+               const yU = null !== UU && void 0 !== UU ? UU : oU.length === MU.length ? oU : MU;
+               return yU.join() === oU.join() ? oU : yU
+             }))
+           };
+         nU(), window.addEventListener("resize", nU);
+ ... (6 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L597-L605` → after: `L437-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L437-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L437-L462) · [Before (L597-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L597-L605)

```diff
-       },
-       eL = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
-       ZL = {
-         0: "swords",
-         1: "hammer",
-         2: "cube",
-         3: "cubes",
-         5: "cookie"
-       };
+       }), [UU, oU]), yU.length === (0, kU.j)(UU).length ? yU : (0, kU.j)(UU)
+     }
+   },
+   10658: (UU, oU, yU) => {
+     yU.d(oU, {
+       A: () => MU,
+       B: () => hU,
+       D: () => ZU,
+       H: () => pU,
+       K: () => DU,
+       c: () => RU,
+       g: () => kU,
+       j: () => qU,
+       k: () => mU,
+       l: () => PU,
+       p: () => nU,
+ ... (10 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L608-L954` → after: `L465-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L465-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L465-L468) · [Before (L608-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L608-L954)

```diff
-       let {
-         presence: Lr,
-         portraitPhone: tr,
-         hidden: sr,
-         actionButtons: Kr,
-         joystickFixed: Cr,
-         keysAbove: br,
-         auraBar: Sr,
-         trayState: Rr,
-         moved: yr
-       } = rr;
-       const {
-         t: qr
-       } = (0, pr.z)(), {
-         faces: Br,
-         items: ar
- ... (331 more removed lines; see GitHub link above)
+       return {
+         x: (UU.left + UU.right) / 2,
+         y: (UU.top + UU.bottom) / 2
+       }
```

#### 30. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L957-L961` → after: `L471-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L471-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L471-L477) · [Before (L957-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L957-L961)

```diff
-     function wL() {
-       const [rr, Lr] = (0, sr.useState)({}), tr = (0, sr.useCallback)((rr => {
-         Lr((Lr => [...new Set([...Object.keys(Lr), ...Object.keys(rr)])].every((tr => Lr[tr] === rr[tr])) ? Lr : rr))
-       }), []);
-       return [rr, tr]
+     function DU(UU) {
+       return 0 === UU.length ? null : UU.reduce(((UU, oU) => ({
+         left: Math.min(UU.left, oU.left),
+         top: Math.min(UU.top, oU.top),
+         right: Math.max(UU.right, oU.right),
+         bottom: Math.max(UU.bottom, oU.bottom)
+       })))
```

#### 31. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L965-L1051` → after: `L480-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L480-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L480-L488) · [Before (L965-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L965-L1051)

```diff
-     function jL(rr) {
-       var Lr;
-       let {
-         selected: tr,
-         layout: sr,
-         actionButtons: Kr,
-         keyNames: Cr,
-         overlaps: br,
-         scaleCaps: Rr,
-         joystickFixed: Nr,
-         onScale: yr,
-         onHidden: qr,
-         onReset: Br,
-         locked: ar,
-         lockable: er,
-         onLocked: Zr,
- ... (71 more removed lines; see GitHub link above)
+     function VU(UU, oU) {
+       const yU = Math.max(0, (oU - (UU.right - UU.left)) / 2),
+         qU = Math.max(0, (oU - (UU.bottom - UU.top)) / 2);
+       return {
+         left: UU.left - yU,
+         top: UU.top - qU,
+         right: UU.right + yU,
+         bottom: UU.bottom + qU
+       }
```

#### 32. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1067-L1121` → after: `L491-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L491-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L491-L516) · [Before (L1067-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L1067-L1121)

```diff
-     function FL(rr, Lr, tr, pr) {
-       const sr = new Map,
-         Kr = new Set,
-         Cr = new URL(rr.baseURI).origin,
-         br = Lr => {
-           var tr;
-           if ("LINK" !== Lr.nodeName) return !0;
-           const pr = null === (tr = Lr.getAttribute("href")) || void 0 === tr ? void 0 : tr.trim();
-           if (!pr) return !1;
-           try {
-             return new URL(pr, rr.baseURI).origin === Cr
-           } catch {
-             return !1
-           }
-         };
-       let kr = null;
- ... (39 more removed lines; see GitHub link above)
+     function kU(UU, oU) {
+       return oU.x >= UU.left && oU.x <= UU.right && oU.y >= UU.top && oU.y <= UU.bottom
+     }
+ 
+     function MU(UU, oU, yU) {
+       let qU = null,
+         DU = 1 / 0;
+       for (const {
+           id: RU,
+           box: VU
+         }
+         of oU) {
+         const oU = (VU.right - VU.left) * (VU.bottom - VU.top);
+         kU(VU, UU) && oU < DU && (DU = oU, qU = RU)
+       }
+       if (null !== qU) return qU;
+ ... (10 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1126-L1132` → after: `L522-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L522-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L522-L527) · [Before (L1126-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L1126-L1132)

```diff
-       let {
-         keysAbove: pr
-       } = tr;
-       const sr = [...rr.documentElement.classList].filter((rr => !uL.has(rr) && !EL.has(rr))),
-         Kr = [...Lr.documentElement.classList].filter((rr => EL.has(rr))),
-         Cr = [lL, fL.hotbar, fL.hasShop, fL.hasBag];
-       pr && Cr.push(fL.keysAbove), Lr.documentElement.className = [...sr, ...Cr, ...Kr].join(" ")
+       return {
+         left: yU.left,
+         top: yU.top,
+         right: UU - yU.right,
+         bottom: oU - yU.bottom
+       }
```

#### 34. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1136-L1151` → after: `L530-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L530-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L530-L535) · [Before (L1136-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L1136-L1151)

```diff
-     function DL(rr, Lr, tr, pr, sr) {
-       const Kr = (0, fr.I)(tr, pr, "joystick"),
-         Cr = (0, zr.F)((0, zr.T)(tr, pr, sr), pr),
-         br = Cr.classes.filter((rr => !HL.has(rr))),
-         kr = Lr.documentElement,
-         Sr = tr.hudLayouts[pr].hudSafe,
-         Rr = (0, zr.K)(Sr, window.innerWidth, window.innerHeight, TL(), Sr ? (0, zr.X)(Lr) : 0);
-       (0, zr._)({
-         ...Cr,
-         classes: br
-       }, {
-         vars: kr,
-         safe: kr,
-         classes: kr
-       }), kr.style.setProperty("--preview-joystick-shift-left", `${Rr[3]}px`), kr.style.setProperty("--preview-joystick-shift-bottom", `${Rr[2]}px`), kr.style.setProperty("--preview-joystick-scale", String(Kr[2])), (0, cL.e)(kr, Lr, tr, pr);
-       for (const Nr of nL) kr.style.setProperty(Nr, rr.documentElement.style.getPropertyValue(Nr) || "0px")
+     function nU(UU, oU, yU, qU) {
+       const RU = (UU, oU, yU) => Math.max(Math.min(oU, 0), Math.min(Math.max(yU, 0), UU));
+       return {
+         x: RU(oU, qU.left - UU.left, qU.right - UU.right),
+         y: RU(yU, qU.top - UU.top, qU.bottom - UU.bottom)
+       }
```

#### 35. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1154-L1155` → after: `L538-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L538-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L538-L545) · [Before (L1154-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L1154-L1155)

```diff
-     function TL() {
-       return (0, zr.Q)(Rr.d.get("notchSize"), window.innerWidth, window.innerHeight)
+     function TU(UU, oU, yU, qU, RU) {
+       const DU = UU.dx * qU + oU,
+         VU = UU.dy * RU + yU,
+         kU = UU => Math.max(-1, Math.min(1, UU));
+       return {
+         dx: kU(DU / qU),
+         dy: kU(VU / RU)
+       }
```

#### 36. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1158-L1159` → after: `L548-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L548-L549) · [Before (L1158-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L1158-L1159)

```diff
-     function JL(rr) {
-       return (0, zr.x)(TL(), (0, zr.X)(rr))
+     function hU(UU, oU, yU, qU) {
+       return oU <= 0 || yU <= 0 ? 1 : Math.max(.05, Math.min(1, UU / oU, qU / yU))
```

#### 37. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1163-L1172` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L553) · [Before (L1163-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L1163-L1172)

```diff
-       const pr = rr.documentElement.style,
-         sr = (0, zr.N)(Lr),
-         Kr = pr.getPropertyValue(sr);
-       try {
-         return tr((rr => {
-           pr.setProperty(sr, String(rr))
-         }))
-       } finally {
-         "" === Kr ? pr.removeProperty(sr) : pr.setProperty(sr, Kr)
-       }
+       return Math.min(UU.right, oU.right) - Math.max(UU.left, oU.left) > yU && Math.min(UU.bottom, oU.bottom) - Math.max(UU.top, oU.top) > yU
```

#### 38. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1176-L1526` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L557) · [Before (L1176-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L1176-L1526)

```diff
-       const [tr, pr] = WL(rr, "hotbar", (Lr => {
-         const tr = tr => {
-           var pr, sr;
-           return Lr(tr), null !== (pr = null === (sr = rr.querySelector(".HotBarGameItemsContainer")) || void 0 === sr ? void 0 : sr.getBoundingClientRect().width) && void 0 !== pr ? pr : 0
-         };
-         return [tr(1), tr(fr.k)]
-       }));
-       return tr <= 0 ? fr.k : Math.min(fr.k, Math.max(1, Math.floor(pr / tr / Lr + 1e-6) * Lr))
-     }
-     const oL = 3,
-       OL = .5,
-       AL = rr => rr.right - rr.left;
-     const dL = (rr, Lr) => Math.abs((0, Gr.c)(rr).x - (0, Gr.c)(Lr).x) + Math.abs((0, Gr.c)(rr).y - (0, Gr.c)(Lr).y) + Math.abs(AL(rr) - AL(Lr));
- 
-     function IL(rr, Lr, tr, pr, sr) {
-       let {
- ... (335 more removed lines; see GitHub link above)
+       const yU = (UU, oU, yU, qU) => oU - UU > qU - yU ? yU - UU > oU - qU ? qU - oU : yU - UU : UU < yU ? yU - UU : oU > qU ? qU - oU : 0;
```

#### 39. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1528-L1530` → after: `L559-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L559-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L559-L560) · [Before (L1528-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L1528-L1530)

```diff
-         boxes: sr,
-         pieces: Lr,
-         pairHome: Cr
+         x: yU(UU.left, UU.right, oU.left, oU.right),
+         y: yU(UU.top, UU.bottom, oU.top, oU.bottom)
```

#### 40. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1535-L1571` → after: `L565-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L565-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L565-L570) · [Before (L1535-L1571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L1535-L1571)

```diff
-       const pr = Lr.right - Lr.left,
-         sr = Lr.bottom - Lr.top;
-       return WL(rr, "cluster", (Lr => {
-         const Kr = tr => {
-             Lr(tr);
-             const pr = [...rr.querySelectorAll(`[${nr.e}]:not(.HudPreviewGhost)`)].filter((rr => nr.d.has(rr.getAttribute(nr.e)))).map((rr => (0, Gr.h)(rr.getBoundingClientRect()))),
-               sr = (0, Gr.K)(pr);
-             return sr ? {
-               w: sr.right - sr.left,
-               h: sr.bottom - sr.top
-             } : null
-           },
-           Cr = rr => !rr || rr.w <= pr && rr.h <= sr,
-           br = Kr(1),
-           kr = Kr(fr.k);
-         if (!br || Cr(kr)) return fr.k;
- ... (21 more removed lines; see GitHub link above)
+       return PU(UU, {
+         left: 0,
+         top: 0,
+         right: oU,
+         bottom: yU
+       }, 0)
```

#### 41. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1576-L1642` → after: `L575-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L575-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L575-L583) · [Before (L1576-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L1576-L1642)

```diff
-         layout: tr,
-         orientation: pr,
-         viewport: Kr,
-         replicaKey: Cr,
-         joystickFixed: br,
-         busy: kr
-       } = Lr;
-       const [Sr, Rr] = (0, sr.useState)(null), [Nr, yr] = (0, sr.useState)({
-         boxes: {},
-         pieces: []
-       }), [qr, Br] = (0, sr.useState)({
-         top: 0,
-         right: 0,
-         bottom: 0,
-         left: 0
-       }), [ar, er] = (0, sr.useState)(!1), [Zr, vr] = (0, sr.useState)(!1), [wr, xr] = (0, sr.useState)(!1), jr = (0, sr.useCallback)((rr => {
- ... (51 more removed lines; see GitHub link above)
+         avoid: yU = null,
+         bounds: qU = null
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, RU = 0, DU = 1 / 0;
+       return UU.forEach(((UU, VU) => {
+         const kU = oU.filter((oU => PU(UU, oU, 0))).length,
+           MU = null !== qU && (UU.left < qU.left || UU.top < qU.top || UU.right > qU.right || UU.bottom > qU.bottom),
+           ZU = kU + (yU && PU(UU, yU, 0) ? 1e3 : 0) + (MU ? 1e6 : 0);
+         ZU < DU && (RU = VU, DU = ZU)
+       })), RU
```

#### 42. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1644-L1673` → after: `L585-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L585-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L585-L643) · [Before (L1644-L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L1644-L1673)

```diff
-     const Ct = ["Above", "Below", "Left", "Right"];
- 
-     function bt(rr, Lr, tr, pr, sr) {
-       const Kr = tr[rr],
-         Cr = (Kr.left + Kr.right) / 2,
-         br = (Kr.top + Kr.bottom) / 2,
-         kr = (7.5 * Lr.length + 14) / pr,
-         Sr = 18 / pr,
-         Rr = {
-           Above: {
-             left: Cr - kr / 2,
-             top: Kr.top - Sr,
-             right: Cr + kr / 2,
-             bottom: Kr.top
-           },
-           Below: {
- ... (14 more removed lines; see GitHub link above)
+   },
+   10649: (UU, oU, yU) => {
+     yU.d(oU, {
+       A: () => ZU,
+       D: () => PU,
+       G: () => hU,
+       H: () => TU,
+       c: () => kU,
+       g: () => eU,
+       i: () => FU,
+       l: () => KU,
+       o: () => MU,
+       r: () => pU,
+       s: () => nU,
+       v: () => sU,
+       x: () => lU
+ ... (43 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1675` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L645) · [Before (L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L1675)

```diff
-             bottom: br + Sr / 2
+             bottom: DU.bottom + kU
```

#### 44. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1685-L1831` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L648) · [Before (L1685-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L1685-L1831)

```diff
-       return Ct[(0, Gr.y)(Ct.map((rr => Rr[rr])), Nr, {
-         bounds: yr
-       })]
-     }
- 
-     function kt() {
-       const [rr, Lr] = (0, hr.d)();
-       return (0, sr.useMemo)((() => ({
-         width: rr,
-         height: Lr
-       })), [rr, Lr])
-     }
- 
-     function St(rr) {
-       var Lr;
-       const {
- ... (131 more removed lines; see GitHub link above)
+         return UU.flatMap((UU => {
```

#### 45. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1833-L2160` → after: `L650-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L650-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L650-L669) · [Before (L1833-L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L1833-L2160)

```diff
-           if (!pr || kL.busy() || !(0, Gr.l)(pr, xr.width, xr.height)) continue;
-           const sr = (0, Gr.I)(pr, rr);
-           if (0 !== sr.x || 0 !== sr.y) {
-             var Lr;
-             const [rr, pr] = null !== (Lr = cr.hudElements[tr]) && void 0 !== Lr ? Lr : [0, 0];
-             Sr(tr, rr + sr.x / xr.width, pr + sr.y / xr.height)
-           }
-         }
-       }), [Or, Mr]), (0, sr.useImperativeHandle)(vr, (() => ({
-         setScale: (rr, Lr) => {
-           bL((0, fr.qb)(tr, Kr, rr, {
-             scale: Lr
-           }))
-         },
-         setKeyStyle: rr => {
-           Ur({
- ... (312 more removed lines; see GitHub link above)
+           if ("inventory" !== UU || !VU || VU.right - VU.left <= yU.right - yU.left && VU.bottom - VU.top <= yU.bottom - yU.top) return [UU];
+           const [kU, MU] = [DU("shop"), DU("bag")];
+           return kU && MU && !(0, qU.l)(kU, MU, 0) ? ["shop", "bag"].filter(RU) : [UU]
+         }))
+       },
+       pU = new Map([
+         ["cluster", kU],
+         ["inventory", MU]
+       ]),
+       mU = ["cluster"],
+       CU = [...mU, ...RU.v.filter((UU => !mU.includes(UU) && !DU[UU]))],
+       wU = UU => [UU, ...VU(UU).flatMap(wU)],
+       KU = CU.flatMap(wU).map((UU => ({
+         id: UU,
+         label: `hudLayout:${UU}`,
+         ...RU.t[UU],
+ ... (4 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2162-L2191` → after: `L671-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L671-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L671-L679) · [Before (L2162-L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L2162-L2191)

```diff
-     function et(rr) {
-       let {
-         colour: Lr,
-         previewApi: tr
-       } = rr;
-       const {
-         t: Kr
-       } = (0, pr.z)(), [Cr, br] = (0, sr.useState)(null), kr = (0, sr.useRef)(null), Sr = (0, sr.useRef)(), Rr = (0, sr.useRef)(!1), Nr = (0, sr.useCallback)((() => {
-         clearTimeout(Sr.current), null !== kr.current && ((0, fr.bb)(kr.current), kr.current = null)
-       }), []);
-       return (0, sr.useEffect)((() => Nr), [Nr]), (0, jr.jsx)(qt.c, {
-         label: Kr("hudLayout:keyColour"),
-         value: null !== Cr && void 0 !== Cr ? Cr : Lr,
-         swatches: Bt.map((rr => ({
-           colour: rr.colour,
-           label: Kr(`hudLayout:keyColour_${rr.name}`)
- ... (14 more removed lines; see GitHub link above)
+     function lU(UU, oU, yU, qU) {
+       const RU = yU(function(UU, oU) {
+           return "attack" !== UU || oU ? FU[UU].label : "hudLayout:attackContext"
+         }(UU, oU)),
+         DU = qU[UU];
+       return DU ? yU("hudLayout:slotWithKey", {
+         slot: RU,
+         key: DU
+       }) : RU
```

#### 47. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2195-L2220` → after: `L682-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L682-L683) · [Before (L2195-L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L2195-L2220)

```diff
-     function vt(rr) {
-       let {
-         info: Lr,
-         tuple: tr,
-         props: sr
-       } = rr;
-       const {
-         t: Kr
-       } = (0, pr.z)();
-       return (0, jr.jsx)(qr.g, {
-         name: Kr("hudLayout:size"),
-         min: fr.n,
-         max: fr.k,
-         step: xL,
-         initValue: tr[2],
-         disabled: sr.locked.has(Lr.id),
- ... (10 more removed lines; see GitHub link above)
+     function sU(UU, oU, yU, qU) {
+       return UU.map((UU => lU(UU, oU, yU, qU))).join(", ")
```

#### 48. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2224-L2362` → after: `L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L713) · [Before (L2224-L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L2224-L2362)

```diff
-       const {
-         t: Lr
-       } = (0, pr.z)(), {
-         present: tr,
-         elements: Kr,
-         selected: Cr,
-         onSelect: br,
-         onHidden: Sr,
-         onReset: Rr,
-         note: Nr,
-         actionButtons: yr,
-         keyNames: qr,
-         sizeBesidePreview: Br,
-         locked: ar,
-         lockable: er,
-         onLocked: Zr
- ... (123 more removed lines; see GitHub link above)
+       return UU ? ["X"] : ["P", "X"]
```

#### 49. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2364-L2427` → after: `L715-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L715-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L715-L725) · [Before (L2364-L2427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L2364-L2427)

```diff
- 
-     function xt(rr) {
-       let {
-         preview: Lr,
-         quick: tr,
-         onFullScreen: Kr,
-         resting: Cr,
-         onSidePanel: br
-       } = rr;
-       const {
-         t: kr
-       } = (0, pr.z)(), Rr = kt(), Nr = (0, sr.useRef)(null), {
-         width: yr
-       } = (0, mr.c)(Nr), qr = Math.floor(Rr.width * Math.min(1, Lr.maxHeight / Rr.height)), Br = yr - qr - 12, ar = Br >= 130, er = yr > 0;
-       (0, sr.useEffect)((() => {
-         er && br(ar)
- ... (48 more removed lines; see GitHub link above)
+     const kU = Object.freeze({
+       faces: null,
+       names: Object.freeze({}),
+       shop: !0,
+       bag: !0,
+       sprint: !0,
+       items: null,
+       rowIcons: qU.C,
+       pinnedIcons: Object.freeze({
+         rightOfCamera: null,
+         leftEnd: null
```

#### 50. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2429-L2436` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L727) · [Before (L2429-L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L2429-L2436)

```diff
-     }
-     var jt = tr(5522),
-       gt = tr(3679),
-       ct = tr(3629);
-     const lt = rr => {
-       const Lr = zr.t * ("sides" === rr ? window.innerWidth : window.innerHeight);
-       return Math.min(64, 2 * Math.floor(Lr / 2))
-     };
+     });
```

#### 51. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2439-L2646` → after: `L730-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L730-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L730-L740) · [Before (L2439-L2646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L2439-L2646)

```diff
-       const [pr, sr, Kr, Cr] = rr;
-       return "sides" === Lr ? [pr, tr, Kr, tr] : [tr, sr, tr, Cr]
-     }
-     const ut = [null, null, null, null],
-       Ht = rr => `${rr}px`;
- 
-     function Et(rr) {
-       let {
-         safe: Lr,
-         onPreview: tr,
-         onCommit: Kr
-       } = rr;
-       const {
-         t: Cr
-       } = (0, pr.z)(), br = (0, zr.B)(null !== Lr && void 0 !== Lr ? Lr : ut, window.innerWidth, window.innerHeight, JL(document).map(Math.round)), kr = (0, sr.useRef)(null !== Lr && void 0 !== Lr ? Lr : ut);
-       kr.current = null !== Lr && void 0 !== Lr ? Lr : ut;
- ... (192 more removed lines; see GitHub link above)
+       const qU = UU.querySelector(".InGameUi .TouchComponentsButtons");
+       if (!qU) return kU;
+       const DU = {},
+         VU = {};
+       for (const kU of RU) {
+         const UU = qU.querySelector(`.TouchSlot${kU} > .TouchKey`);
+         if (UU) {
+           var MU, ZU;
+           DU[kU] = UU.cloneNode(!0);
+           const oU = (null !== (MU = null === (ZU = UU.querySelector(".TouchKeyLabel")) || void 0 === ZU ? void 0 : ZU.textContent) && void 0 !== MU ? MU : "").split(/\s+/).filter((UU => !/[\d\xd7]/.test(UU))).join(" ");
+           oU && (VU[kU] = oU)
```

#### 52. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2648-L2909` → after: `L742-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L742-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L742-L745) · [Before (L2648-L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L2648-L2909)

```diff
-       };
-       return (0, jr.jsxs)("div", {
-         ref: Dr,
-         className: "HudLayoutSettings",
-         children: [(0, jr.jsxs)("div", {
-           ref: hr,
-           className: "HudLayoutBody",
-           children: [(0, jr.jsx)("div", {
-             className: "HudLayoutOrientation",
-             children: rr("landscape" === Kr ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
-           }), (0, jr.jsx)(xt, {
-             preview: {
-               layout: Lr,
-               orientation: Kr,
-               selected: br,
-               onSelect: Br,
- ... (246 more removed lines; see GitHub link above)
+       }
+       const nU = oU => {
+           const yU = UU.querySelector(`.InGameUi ${oU}`);
+           return null !== yU && !yU.classList.contains("Hidden")
```

#### 53. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2911-L2918` → after: `L747-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L747-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L747-L757) · [Before (L2911-L2918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L2911-L2918)

```diff
-         circleInfoText: rr("settingsMenu:vibrationInfo")
-       }) : null
-     }];
- 
-     function Dt() {
-       return (0, jr.jsx)(jr.Fragment, {
-         children: nt.map(((rr, Lr) => (0, jr.jsx)(rr, {}, Lr)))
-       })
+         TU = [...UU.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((UU => UU.cloneNode(!0)));
+       return {
+         faces: Object.keys(DU).length > 0 ? DU : null,
+         names: VU,
+         shop: nU(".TouchInventoryKey.ShopKey"),
+         bag: nU(".TouchInventoryKey.BagKey"),
+         sprint: nU(".TouchSprintHit"),
+         items: TU.length > 0 ? TU : null,
+         rowIcons: oU,
+         pinnedIcons: yU
+       }
```

#### 54. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2924` → after: `L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L760) · [Before (L2924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L2924)

```diff
-     function Pt() {
+     function ZU(UU, oU) {
```

#### 55. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2926-L2950` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L762) · [Before (L2926-L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L2926-L2950)

```diff
-         t: rr
-       } = (0, pr.z)(), Lr = (0, Tt.l)(), tr = Jt.f.filter((rr => void 0 !== Lr[rr])).length;
-       return (0, jr.jsx)("div", {
-         className: "ControlsContainer QuickChatPhrasesSection",
-         children: (0, jr.jsxs)(dt, {
-           title: rr("quickChat:settingsTitle"),
-           defaultOpen: !1,
-           children: [Jt.f.map(((rr, tr) => (0, jr.jsx)(ot, {
-             phraseKey: rr,
-             number: tr + 1,
-             custom: Lr[rr]
-           }, rr))), tr > 1 && (0, jr.jsx)(Sr.F, {
-             className: "QuickChatPhrasesResetAll",
-             onClick: Tt.c,
-             children: rr("quickChat:resetAll")
-           })]
- ... (9 more removed lines; see GitHub link above)
+         faces: yU
```

#### 56. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2952-L2993` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L764) · [Before (L2952-L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L2952-L2993)

```diff
-       const {
-         t: Cr
-       } = (0, pr.z)(), br = Cr(Lr), kr = null !== Kr && void 0 !== Kr ? Kr : br, Rr = (0, sr.useRef)(null);
-       return (0, sr.useEffect)((() => {
-         const rr = Rr.current;
-         return () => {
-           var tr;
-           rr && (null !== (tr = (0, Tt.b)()[Lr]) && void 0 !== tr ? tr : br) === kr && (0, Tt.j)(Lr, rr.value, br)
-         }
-       }), [Lr, br, kr]), (0, jr.jsxs)("div", {
-         className: "ControlRow QuickChatPhraseRow",
-         children: [(0, jr.jsx)(Wt.b, {
-           domRef: Rr,
-           className: "QuickChatPhraseInput",
-           defaultValue: kr,
-           maxLength: rL.yd,
- ... (26 more removed lines; see GitHub link above)
+       return null === yU || RU.some((UU => DU[UU] === oU && void 0 !== yU[UU]))
```

#### 57. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2997-L3107` → after: `L767-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L767-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L767-L773) · [Before (L2997-L3107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L2997-L3107)

```diff
-     function At() {
-       const {
-         t: rr
-       } = (0, pr.z)(), {
-         isTouchScreen: Lr,
-         clientEscMenuOptions: tr,
-         gameState: Cr
-       } = (0, Rr.q)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), br = (0, Br.g)("ezBridging"), kr = (0, Br.g)("ezTowering"), er = "inGame" !== Cr || !0 === br, Zr = (0, ar.i)(), wr = null !== Zr && ("inGame" !== Cr || !0 === kr), [, xr] = (0, sr.useReducer)((rr => rr  … [truncated]
-       return (0, jr.jsxs)("div", {
-         className: "SettingsMenuRightInner",
-         children: [gr && (0, jr.jsxs)("div", {
-           className: "SettingBox SettingBoxWithButton",
-           children: [(0, jr.jsx)("div", {
-             children: rr("controller:settingsControlsNote")
-           }), (0, jr.jsx)(Sr.I, {
-             onClick: () => {
- ... (95 more removed lines; see GitHub link above)
+     function nU(UU, oU) {
+       const yU = {};
+       for (const qU of [...VU(oU), "G"]) {
+         const oU = UU.names[qU];
+         oU && (yU[DU[qU]] = oU)
+       }
+       return yU
```

#### 58. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3110-L3114` → after: `L776-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L776-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L776-L778) · [Before (L3110-L3114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3110-L3114)

```diff
-     function dt(rr) {
-       let {
-         title: Lr,
-         defaultOpen: tr,
-         children: pr
+     function TU(UU, oU) {
+       const {
+         faces: yU
```

#### 59. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3116-L3138` → after: `L780-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L780-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L780-L782) · [Before (L3116-L3138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3116-L3138)

```diff
-       const [Kr, Cr] = (0, sr.useState)(tr);
-       return (0, jr.jsxs)("div", {
-         className: kr()("ControlsSection", {
-           Collapsed: !Kr
-         }),
-         children: [(0, jr.jsxs)("div", {
-           className: "ControlsSectionHeader",
-           "data-pad-focusable": !0,
-           onClick: () => {
-             Cr(!Kr)
-           },
-           children: [(0, jr.jsx)("div", {
-             className: "ControlsSectionTitle",
-             children: Lr
-           }), (0, jr.jsx)("div", {
-             className: "ControlsSectionChevron",
- ... (7 more removed lines; see GitHub link above)
+       if (null === yU) return [];
+       const qU = new Set(Object.keys(yU).map((UU => DU[UU])));
+       return VU(oU).filter((UU => !qU.has(DU[UU])))
```

#### 60. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3141-L3264` → after: `L785-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L785-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L785-L786) · [Before (L3141-L3264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3141-L3264)

```diff
-     function It(rr) {
-       let {
-         noaAction: Lr,
-         forceUpdate: tr,
-         clashesWith: br,
-         showPadGlyph: Rr
-       } = rr;
-       const {
-         t: Nr
-       } = (0, pr.z)(), yr = (0, Zr.c)(Lr), [qr, Br] = (0, sr.useState)(!1), [ar, vr] = (0, sr.useState)("controls:clickToEnterNewBinding"), [wr, xr] = (0, sr.useState)(null), [gr, cr] = (0, sr.useState)(null), lr = (0, sr.useRef)(null);
-       (0, sr.useEffect)((() => {
-         qr && lr.current && lr.current.focus()
-       }), [qr]);
-       const fr = Kr.u[Lr].filter((rr => Cr.i[rr]));
-       let ur = null;
-       const Hr = [],
- ... (108 more removed lines; see GitHub link above)
+     function hU(UU, oU) {
+       UU.replaceChildren(...[...oU.childNodes].map((UU => UU.cloneNode(!0))))
```

#### 61. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3267` → after: `L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L789) · [Before (L3267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3267)

```diff
-   10305: (rr, Lr, tr) => {
+   10660: (UU, oU, yU) => {
```

#### 62. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3269` → after: `L791-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L791-L792) · [Before (L3269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3269)

```diff
-       c: () => Cr
+       b: () => kU,
+       f: () => nU
```

#### 63. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3271-L3305` → after: `L794-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L794-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L794-L833) · [Before (L3271-L3305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3271-L3305)

```diff
-     var pr = tr(72),
-       sr = tr(1554),
-       Kr = tr(1423);
-     const Cr = (0, pr.forwardRef)((function(rr, Lr) {
-       let {
-         icon: tr,
-         title: pr,
-         sub: Cr,
-         expanded: br,
-         onClick: kr
-       } = rr;
-       return (0, Kr.jsxs)("button", {
-         ref: Lr,
-         type: "button",
-         className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
-         "aria-expanded": br,
- ... (19 more removed lines; see GitHub link above)
+     var qU = yU(10658),
+       RU = yU(10649),
+       DU = yU(3810),
+       VU = yU(3867);
+     const kU = 2,
+       MU = new Set(["effects"]),
+       ZU = (UU, oU, yU) => {
+         const qU = (0, RU.s)(oU).includes(UU) ? UU : (0, RU.s)(UU).includes(oU) ? oU : null;
+         if (null === qU || "joystick" === qU || "chat" === qU) return !1;
+         const kU = qU === UU ? oU : UU;
+         if ("menu" === qU) return (0, VU.B)(kU, yU.hudElements[kU]);
+         if ("hotbar" !== qU || !(0, RU.A)(kU)) return !0;
+         if ((0, DU.I)(yU.hudElements[kU]) || (0, DU.I)(yU.hudElements.inventory)) return !1;
+         return !(yU.hudLocked.includes(kU) || yU.hudLocked.includes("inventory")) || (0, DU.H)(yU.hudElements.hotbar)
+       };
+ 
+ ... (24 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3307` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L835) · [Before (L3307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3307)

```diff
-   10337: (rr, Lr, tr) => {
+   10438: (UU, oU, yU) => {
```

#### 65. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3309` → after: `L837-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L837-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L837-L838) · [Before (L3309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3309)

```diff
-       c: () => Cr
+       d: () => RU,
+       f: () => qU
```

#### 66. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3311-L3368` → after: `L840-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L840-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L840-L841) · [Before (L3311-L3368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3311-L3368)

```diff
-     var pr = tr(1218),
-       sr = tr.n(pr),
-       Kr = tr(1423);
- 
-     function Cr(rr) {
-       let {
-         label: Lr,
-         value: tr,
-         swatches: pr,
-         customLabel: Cr,
-         onChange: br
-       } = rr;
-       const kr = !pr.some((rr => rr.colour === tr));
-       return (0, Kr.jsxs)("div", {
-         className: "SettingBox SettingsColourRow",
-         children: [(0, Kr.jsx)("div", {
- ... (42 more removed lines; see GitHub link above)
+     const qU = "controllerOpenKeyboard",
+       RU = "controllerKeyboardVisible"
```

#### 67. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3370` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L843) · [Before (L3370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3370)

```diff
-   10112: (rr, Lr, tr) => {
+   10542: (UU, oU, yU) => {
```

#### 68. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3372` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L845) · [Before (L3372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3372)

```diff
-       e: () => Zr,
+       d: () => wU,
```

#### 69. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3374` → after: `L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L847) · [Before (L3374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3374)

```diff
-       i: () => Rr,
+       k: () => eU,
```

#### 70. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3376-L3377` → after: `L849-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L849-L850) · [Before (L3376-L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3376-L3377)

```diff
-       p: () => wr,
-       t: () => yr
+       o: () => sU,
+       s: () => rU
```

#### 71. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3379-L3391` → after: `L852-L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L852-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L852-L869) · [Before (L3379-L3391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3379-L3391)

```diff
-     var pr = tr(1914),
-       sr = tr(2003);
-     const Kr = rr => rr >= 56320 && rr <= 57343,
-       Cr = rr => rr >= 55296 && rr <= 56319,
-       br = (rr, Lr) => Lr >= 2 && Kr(rr.charCodeAt(Lr - 1)) && Cr(rr.charCodeAt(Lr - 2)) ? Lr - 2 : Math.max(0, Lr - 1),
-       kr = (rr, Lr) => {
-         let tr;
-         var pr, sr;
-         return tr = rr.start !== rr.end ? Lr < 0 ? rr.start : rr.end : Lr < 0 ? br(rr.value, rr.start) : (pr = rr.value, (sr = rr.start) + 1 < pr.length && Cr(pr.charCodeAt(sr)) && Kr(pr.charCodeAt(sr + 1)) ? sr + 2 : Math.min(pr.length, sr + 1)), {
-           value: rr.value,
-           start: tr,
-           end: tr
-         }
+     var qU = yU(411),
+       RU = yU(68),
+       DU = yU(1793),
+       VU = yU(1440),
+       kU = yU(28),
+       MU = yU(38),
+       ZU = yU(10536);
+     const nU = "quickChatPhrases",
+       TU = "quickChatCustomPhrasesChanged",
+       hU = {
+         "quickChat:gg": "gg",
+         "quickChat:hi": "hi",
+         "quickChat:thanks": "thanks",
+         "quickChat:gl": "gl",
+         "quickChat:brb": "brb",
+         "quickChat:yes": "yes",
+ ... (2 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3397-L3404` → after: `L872-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L872-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L872-L883) · [Before (L3397-L3404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3397-L3404)

```diff
-         var Lr, tr;
-         const {
-           value: pr
-         } = rr;
-         return {
-           value: pr,
-           start: null !== (Lr = rr.selectionStart) && void 0 !== Lr ? Lr : pr.length,
-           end: null !== (tr = rr.selectionEnd) && void 0 !== tr ? tr : pr.length
+         if ("string" !== typeof UU) return null;
+         const oU = UU.trim().slice(0, qU.Fd).trim();
+         return "" === oU || oU.startsWith("/") ? null : oU
+       },
+       pU = UU => {
+         const oU = {};
+         if (!Array.isArray(UU)) return oU;
+         for (const yU of UU) {
+           if (!Array.isArray(yU)) continue;
+           const UU = ZU.f.find((UU => hU[UU] === yU[0])),
+             qU = PU(yU[1]);
+           void 0 !== UU && null !== qU && (oU[UU] = qU)
```

#### 73. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3408-L3431` → after: `L906-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L906-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L906-L910) · [Before (L3408-L3431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3408-L3431)

```diff
-         if (rr.readOnly) return;
-         const sr = rr instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
-         Object.getOwnPropertyDescriptor(sr, "value").set.call(rr, Lr.value), Nr(rr) && rr.setSelectionRange(Lr.start, Lr.end), (0, pr.h)(rr, new InputEvent("input", {
-           bubbles: !0,
-           inputType: tr
-         }))
-       };
-     let Br = !1;
-     const ar = (rr, Lr) => !!document.execCommand(rr, !1, Lr) || (Br || (Br = !0, console.warn(`execCommand("${rr}") failed; the on-screen keyboard is setting the value directly`)), !1),
-       er = (rr, Lr) => {
-         ar("insertText", Lr) || qr(rr, function(rr, Lr) {
-           let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
-           const pr = rr.value.slice(0, rr.start),
-             sr = rr.value.slice(rr.end);
-           let Kr = tr < 0 ? Lr.length : Math.max(0, tr - pr.length - sr.length);
-           Kr > 0 && Kr < Lr.length && Cr(Lr.charCodeAt(Kr - 1)) && Kr--;
- ... (8 more removed lines; see GitHub link above)
+         const qU = PU(oU),
+           RU = {
+             ...mU
+           };
+         null === qU || qU === yU ? delete RU[UU] : RU[UU] = qU, RU[UU] !== mU[UU] && KU(RU)
```

#### 74. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3434-L3441` → after: `L913-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L913-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L913-L918) · [Before (L3434-L3441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3434-L3441)

```diff
-         ar("delete") || qr(rr, (rr => {
-           const Lr = rr.start === rr.end ? br(rr.value, rr.start) : rr.start;
-           return {
-             value: rr.value.slice(0, Lr) + rr.value.slice(rr.end),
-             start: Lr,
-             end: Lr
-           }
-         })(yr(rr)), "deleteContentBackward")
+         if (void 0 !== mU[UU]) {
+           const oU = {
+             ...mU
+           };
+           delete oU[UU], KU(oU)
+         }
```

#### 75. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3443-L3446` → after: `L920-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L920-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L920-L921) · [Before (L3443-L3446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3443-L3446)

```diff
-       vr = (rr, Lr) => {
-         if (!Nr(rr)) return;
-         const tr = kr(yr(rr), Lr);
-         rr.setSelectionRange(tr.start, tr.end)
+       lU = () => {
+         Object.keys(mU).length > 0 && KU({})
```

#### 76. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3448-L3468` → after: `L923-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L923-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L923-L931) · [Before (L3448-L3468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3448-L3468)

```diff
-       wr = rr => {
-         Nr(rr) && 0 === rr.selectionStart && 0 === rr.selectionEnd && rr.setSelectionRange(rr.value.length, rr.value.length)
-       }
-   },
-   10259: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => kr
-     });
-     var pr = tr(26),
-       sr = tr(2512),
-       Kr = tr(1583),
-       Cr = tr(1622),
-       br = tr(5322);
-     const kr = async () => {
-       if ((0, Cr.j)()) {
-         if (!0 !== await Kr.NotificationProvider.showPromptPopup({
- ... (5 more removed lines; see GitHub link above)
+       sU = () => (0, DU.l)(TU, mU),
+       rU = () => {
+         const {
+           t: UU
+         } = (0, VU.J)(), oU = sU();
+         return (0, RU.useMemo)((() => ZU.f.map((yU => {
+           var qU;
+           return null !== (qU = oU[yU]) && void 0 !== qU ? qU : UU(yU)
+         }))), [UU, oU])
```

#### 77. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3474` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L934) · [Before (L3474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3474)

```diff
-   10266: (rr, Lr, tr) => {
+   10536: (UU, oU, yU) => {
```

#### 78. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3499-L3515` → after: `L940-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L940-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L940-L950) · [Before (L3499-L3515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3499-L3515)

```diff
-     var pr = tr(72),
-       sr = tr(1669),
-       Kr = tr(2339),
-       Cr = tr(1638),
-       br = tr(1657),
-       kr = tr(1423);
-     const Sr = () => {
-         const rr = (0, Cr.l)();
-         if ((0, pr.useEffect)((() => {
-             (0, Cr.i)()
-           }), []), !rr) return null;
-         const {
-           ControllerCategory: Lr
-         } = rr;
-         return (0, kr.jsx)(br.e, {
-           children: (0, kr.jsx)(Lr, {})
- ... (1 more removed lines; see GitHub link above)
+     const qU = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
+     const RU = new class {
+         constructor() {
+           this.lastSendMs = -1 / 0
+         }
+         claim(UU) {
+           return !(UU - this.lastSendMs < 2e3) && (this.lastSendMs = UU, !0)
+         }
+         nextClaimMs() {
+           return this.lastSendMs + 2e3
+         }
```

#### 79. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3517-L3521` → after: `L952-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L952-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L952-L959) · [Before (L3517-L3521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3517-L3521)

```diff
-       Rr = () => {
-         var rr;
-         const Lr = (0, Cr.l)(),
-           [, tr] = (0, pr.useReducer)((rr => rr + 1), 0);
-         return (0, sr.d)(Kr.c, tr), null !== (rr = null === Lr || void 0 === Lr ? void 0 : Lr.hasActivePad()) && void 0 !== rr && rr
+       DU = (UU, oU, yU) => {
+         if (!UU.startsWith("/")) return [];
+         const qU = [];
+         for (let RU = oU.length - 1; RU >= 0 && qU.length < yU; RU--) {
+           const yU = oU[RU].trim();
+           yU.startsWith(UU) && yU !== UU && !qU.includes(yU) && qU.push(yU)
+         }
+         return qU
```

#### 80. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3524` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L962) · [Before (L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3524)

```diff
-   10101: (rr, Lr, tr) => {
+   10639: (UU, oU, yU) => {
```

#### 81. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3526-L3541` → after: `L964-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L964-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L964-L965) · [Before (L3526-L3541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3526-L3541)

```diff
-       A: () => Sr,
-       E: () => ur,
-       F: () => gr,
-       G: () => cr,
-       J: () => er,
-       N: () => kr,
-       R: () => Rr,
-       d: () => Zr,
-       g: () => fr,
-       j: () => jr,
-       m: () => xr,
-       q: () => Br,
-       t: () => ar,
-       u: () => yr,
-       w: () => qr,
-       x: () => lr
+       b: () => kU,
+       c: () => MU
```

#### 82. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3543-L3585` → after: `L967-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L967-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L967-L974) · [Before (L3543-L3585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3543-L3585)

```diff
-     var pr = tr(33),
-       sr = tr(1914),
-       Kr = tr(10109),
-       Cr = tr(10112),
-       br = tr(3561);
-     const kr = rr => (0, Cr.i)(rr),
-       Sr = rr => {
-         const Lr = rr.getBoundingClientRect();
-         return {
-           x: Lr.left + Lr.width / 2,
-           y: Lr.top + Lr.height / 2
-         }
-       },
-       Rr = (rr, Lr, tr) => ({
-         bubbles: !0,
-         cancelable: !0,
- ... (27 more removed lines; see GitHub link above)
+     var qU = yU(21),
+       RU = yU(1667),
+       DU = yU(99);
+     const VU = {
+       blockMined: {
+         pattern: [18],
+         priority: 1,
+         minGapMs: 120
```

#### 83. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3587-L3626` → after: `L976-L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L976-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L976-L979) · [Before (L3587-L3626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3587-L3626)

```diff
-       ar = function(rr, Lr, tr) {
-         let {
-           leaveBelow: pr = null,
-           enterBelow: sr = null
-         } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-         if (rr !== Lr) {
-           if (null !== rr && void 0 !== rr && rr.isConnected) {
-             const sr = {
-               ...Rr(tr, 0, 0),
-               relatedTarget: Lr
-             };
-             Nr(rr, new PointerEvent("pointerout", sr)), Nr(rr, new MouseEvent("mouseout", sr));
-             const Kr = rr => !!Lr && rr.contains(Lr) || !!pr && rr.contains(pr);
-             for (let Lr = rr; Lr && !Kr(Lr); Lr = Lr.parentElement) Nr(Lr, new PointerEvent("pointerleave", {
-               ...sr,
-               bubbles: !1
- ... (24 more removed lines; see GitHub link above)
+       hitLanded: {
+         pattern: [20],
+         priority: 2,
+         minGapMs: 80
```

#### 84. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3628-L3629` → after: `L981-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L981-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L981-L984) · [Before (L3628-L3629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3628-L3629)

```diff
-       er = rr => {
-         pr.l.qN(Kr.e, rr)
+       damageTaken: {
+         pattern: [45],
+         priority: 3,
+         minGapMs: 250
```

#### 85. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3631-L3635` → after: `L986-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L986-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L986-L989) · [Before (L3631-L3635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3631-L3635)

```diff
-       Zr = rr => {
-         if (kr(rr)) return void er(rr);
-         const Lr = rr.hasAttribute("data-pad-focusable") ? rr.querySelector("a[href]") : null,
-           tr = null !== Lr && void 0 !== Lr ? Lr : rr;
-         Br(tr, Sr(tr))
+       fishBite: {
+         pattern: null,
+         priority: 3,
+         minGapMs: 0
```

#### 86. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3637-L3640` → after: `L991-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L991-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L991-L994) · [Before (L3637-L3640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3637-L3640)

```diff
-       vr = ".Dropdown-root.is-open",
-       wr = rr => {
-         const Lr = rr.querySelector(".Dropdown-control");
-         return Zr(Lr), Lr
+       death: {
+         pattern: [60, 70, 120],
+         priority: 4,
+         minGapMs: 0
```

#### 87. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3642-L3645` → after: `L996-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L996-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L996-L999) · [Before (L3642-L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3642-L3645)

```diff
-       xr = rr => {
-         var Lr;
-         const tr = null !== (Lr = rr.closest(vr)) && void 0 !== Lr ? Lr : rr.querySelector(vr);
-         return tr ? wr(tr) : null
+       lockReady: {
+         pattern: [8],
+         priority: 2,
+         minGapMs: 0
```

#### 88. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3647-L3648` → after: `L1001-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1001-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L1001-L1004) · [Before (L3647-L3648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3647-L3648)

```diff
-       jr = rr => {
-         for (const Lr of document.querySelectorAll(vr)) Lr.contains(rr) || wr(Lr)
+       lockLocked: {
+         pattern: [15, 50, 15],
+         priority: 2,
+         minGapMs: 0
```

#### 89. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3650-L3655` → after: `L1006-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1006-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L1006-L1020) · [Before (L3650-L3655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3650-L3655)

```diff
-       gr = rr => null !== rr.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
-       cr = rr => {
-         const Lr = rr ? document.elementFromPoint(rr.x, rr.y) : null;
-         return !(null === Lr || void 0 === Lr || !Lr.closest("[data-pad-repeat]"))
-       },
-       lr = rr => {
+       autorunLedgeStop: {
+         pattern: [40],
+         priority: 3,
+         minGapMs: 0
+       }
+     };
+ 
+     function kU() {
+       return (0, DU.isMobile)() && "function" === typeof navigator.vibrate
+     }
+     const MU = new class {
+       constructor(UU) {
+         this.deps = UU, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
+       }
+       play(UU, oU) {
```

#### 90. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3657-L3661` → after: `L1022-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1022-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L1022-L1031) · [Before (L3657-L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3657-L3661)

```diff
-         return null !== (Lr = [...rr.querySelectorAll("[data-pad-back]")].find(br.p)) && void 0 !== Lr ? Lr : null
-       },
-       fr = rr => {
-         const Lr = lr(rr);
-         return !!Lr && (Zr(Lr), !0)
+         if (!this.deps.enabled()) return;
+         const qU = VU[UU],
+           RU = null !== oU && void 0 !== oU ? oU : qU.pattern;
+         if (null === RU) return void console.warn("No vibration pattern for", UU);
+         const DU = this.deps.now();
+         DU - this.lastAnyAt < 40 && qU.priority < this.playingPriority || DU - (null !== (yU = this.lastAt.get(UU)) && void 0 !== yU ? yU : -1 / 0) < qU.minGapMs || DU < this.playingUntil && qU.priority < this.playingPriority || (this.lastAt.set(UU, DU), this.lastAnyAt = DU, this … [truncated]
+       }
+     }({
+       vibrate: UU => {
+         navigator.vibrate([...UU])
```

#### 91. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L3663-L3665` → after: `L1033-L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1033-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/180.js#L1033-L1074) · [Before (L3663-L3665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/180.js#L3663-L3665)

```diff
-       ur = rr => {
-         var Lr, tr, pr, sr;
-         return null !== (Lr = null !== (tr = null !== (pr = rr.getAttribute("data-pad-key")) && void 0 !== pr ? pr : rr.getAttribute("href")) && void 0 !== tr ? tr : null === (sr = rr.querySelector("a[href]")) || void 0 === sr ? void 0 : sr.getAttribute("href")) && void 0 !== Lr  … [truncated]
+       now: () => performance.now(),
+       enabled: () => kU() && qU.e.get("isTouchScreen") && qU.e.get("clientEscMenuOptions").vibration && !(0, RU.f)()
+     })
+   },
+   10633: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => RU,
+       g: () => VU,
+       i: () => kU,
+       m: () => MU
+     });
+     var qU = yU(28);
+     const RU = "touchSprintChanged";
+     let DU = !0;
+ 
+     function VU() {
+ ... (26 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/181.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/181.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8)

#### 1. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L4)

```diff
-   10323: (rr, Lr, tr) => {
+   39550: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L6-L7` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L6-L9) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L6-L7)

```diff
-       e: () => Dr,
-       h: () => Wr
+       c: () => CU,
+       d: () => wU,
+       h: () => hU,
+       i: () => TU
```

#### 3. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L9-L16` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L11-L18) · [Before (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L9-L16)

```diff
-     var pr = tr(72),
-       sr = tr(33),
-       Kr = tr(3754),
-       Cr = tr(4970),
-       br = tr(10330);
-     const kr = 6,
-       Sr = 4,
-       Rr = ["HudMove-inventory", "HudLocked-inventory"];
+     var qU = yU(36417),
+       RU = yU(3796),
+       DU = yU(3799),
+       VU = yU(10471),
+       kU = yU(1793),
+       MU = yU(68),
+       ZU = yU(76),
+       nU = yU(1548);
```

#### 4. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L18-L48` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L20) · [Before (L18-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L18-L48)

```diff
-     function Nr(rr) {
-       let {
-         left: Lr,
-         right: tr,
-         height: pr,
-         rowTop: sr,
-         besideBottom: Kr,
-         obstacles: Cr
-       } = rr;
-       const br = Cr.filter((rr => rr.left < tr + kr && rr.right > Lr - kr));
-       let Rr = Kr;
-       for (let kr = 0; kr <= br.length; kr++) {
-         const rr = br.filter((rr => rr.top < Rr + Sr && rr.bottom > Rr - pr - Sr));
-         if (0 === rr.length) break;
-         Rr = Math.min(...rr.map((rr => rr.top))) - Sr
-       }
- ... (15 more removed lines; see GitHub link above)
+     function TU() {
```

#### 5. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L50-L59` → after: `L22-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L22-L24) · [Before (L50-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L50-L59)

```diff
-       const tr = rr.querySelector(".JoystickZone"),
-         pr = null === tr || void 0 === tr ? void 0 : tr.getBoundingClientRect();
-       if (!tr || !pr || 0 === pr.width) return null;
-       const sr = null === (Lr = tr.parentElement) || void 0 === Lr ? void 0 : Lr.getBoundingClientRect();
-       return sr && sr.width > 0 ? Math.min(pr.right, sr.left + sr.width * Br) : pr.right
-     }
-     const Br = .35;
- 
-     function ar(rr) {
-       return Array.from(rr.children).filter((rr => !rr.classList.contains("HotBarRow")))
+       return (0, kU.l)(RU.f, (0, RU.D)()), (0, nU.jsx)(nU.Fragment, {
+         children: null === (UU = (0, RU.D)()) || void 0 === UU ? void 0 : UU.content
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L124-L126` → after: `L29-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L29-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L29-L41) · [Before (L124-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L124-L126)

```diff
-       return (null === Lr || void 0 === Lr ? void 0 : Lr.shift) !== tr.shift && rr.style.setProperty(pr.shift, `${tr.shift}px`), (null === Lr || void 0 === Lr ? void 0 : Lr.rise) !== tr.rise && function(rr, Lr, tr, pr) {
-         rr.classList.toggle(Lr, null !== pr), null === pr ? rr.style.removeProperty(tr) : rr.style.setProperty(tr, `${pr}px`)
-       }(rr, pr.riseClass, pr.rise, tr.rise), (null !== (sr = null === Lr || void 0 === Lr ? void 0 : Lr.shift) && void 0 !== sr ? sr : 0) !== tr.shift
+       let {
+         show: yU
+       } = UU;
+       (0, kU.l)(RU.f, (0, RU.D)());
+       const ZU = null === (oU = (0, RU.D)()) || void 0 === oU ? void 0 : oU.menu;
+       return (0, MU.useEffect)((() => {
+         var UU;
+         yU || (null === ZU || void 0 === ZU || null === (UU = ZU.onClose) || void 0 === UU || UU.call(ZU), (0, DU.s)())
+       }), [yU, ZU]), (0, MU.useEffect)((() => yU ? (0, VU.f)(DU.C, DU.f) : void 0), [yU]), (0, nU.jsx)(qU.b, {
+         showing: yU,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === ZU || void 0 === ZU ? void 0 : ZU.content
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L128-L132` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L43-L44) · [Before (L128-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L128-L132)

```diff
-     const lr = new WeakMap,
-       fr = new WeakMap,
-       ur = new WeakMap,
-       Hr = new WeakMap,
-       Er = "(orientation: portrait) and (max-width: 600px)";
+     const PU = new Map,
+       pU = new Set;
```

#### 8. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L135-L143` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L47-L48) · [Before (L135-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L135-L143)

```diff
-       const tr = rr.getBoundingClientRect();
-       if (0 === tr.width) return null;
-       const pr = [tr, ...Array.from(rr.children).filter((rr => !(rr => Lr.contains(rr.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(rr))).map((rr => rr.getBoundingClientRect())).filter((rr => rr.width > 0))];
-       return {
-         left: Math.min(...pr.map((rr => rr.left))),
-         top: Math.min(...pr.map((rr => rr.top))),
-         right: Math.max(...pr.map((rr => rr.right))),
-         bottom: Math.max(...pr.map((rr => rr.bottom)))
-       }
+       oU ? PU.set(UU, oU) : PU.delete(UU);
+       for (const yU of pU) yU()
```

#### 9. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L147-L190` → after: `L52-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L52-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L52-L65) · [Before (L147-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L147-L190)

```diff
-       var Lr, tr, pr;
-       const sr = rr.documentElement.classList;
-       if (!sr.contains("TouchHotbar") || !sr.contains("TouchHotbarKeysAbove") || Rr.some((rr => sr.contains(rr))) || !1 !== (null === (Lr = rr.defaultView) || void 0 === Lr || null === (tr = Lr.matchMedia) || void 0 === tr ? void 0 : tr.call(Lr, Er).matches)) return !1;
-       const Kr = rr.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
-         Cr = null === Kr || void 0 === Kr ? void 0 : Kr.closest(".BottomMiddleElements"),
-         br = null === Kr || void 0 === Kr ? void 0 : Kr.parentElement,
-         kr = null === br || void 0 === br ? void 0 : br.querySelector(".HotBarGameItemsContainer");
-       if (!Kr || !Cr || !br || !kr || Cr.classList.contains("TouchInventoryOpen") || Kr.querySelector("[data-pressing]")) return !1;
-       const Sr = Yr(Kr, sr),
-         Nr = ur.get(Cr),
-         Br = {
-           shift: 0,
-           rise: null
-         };
-       let ar = 0;
-       if (Sr) {
- ... (28 more removed lines; see GitHub link above)
+       let {
+         placement: oU = "bottom"
+       } = UU;
+       const yU = (0, MU.useRef)(null);
+       return (0, MU.useLayoutEffect)((() => {
+         const UU = yU.current;
+         return mU(oU, UU), () => {
+           PU.get(oU) === UU && mU(oU, null)
+         }
+       }), [oU]), (0, nU.jsx)("div", {
+         ref: yU,
+         id: `clientGameHud-${oU}`,
+         style: {
+           display: "contents"
```

#### 10. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L203-L267` → after: `L71-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L71-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L71-L75) · [Before (L203-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L203-L267)

```diff
-       Tr(rr) && Tr(rr),
-         function(rr) {
-           Fr(rr) && Fr(rr)
-         }(rr),
-         function(rr) {
-           const Lr = rr.querySelector(".BottomMiddleElements"),
-             tr = Lr ? Array.from(Lr.querySelectorAll(Zr)) : [];
-           if (0 === tr.length || rr.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
-           const pr = Array.from(rr.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(br.d).filter((rr => null !== rr));
-           for (const sr of tr) {
-             const rr = sr.getBoundingClientRect(),
-               Lr = parseFloat(sr.style.getPropertyValue("--over-keys-lift")) || 0,
-               tr = rr.width > 0 ? wr({
-                 left: rr.left,
-                 top: rr.top + Lr,
-                 right: rr.right,
- ... (49 more removed lines; see GitHub link above)
+       let {
+         children: oU,
+         placement: yU = "bottom"
+       } = UU;
+       const [qU, RU] = (0, MU.useState)((() => {
```

#### 11. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L269-L296` → after: `L77-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L77-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L77-L79) · [Before (L269-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L269-L296)

```diff
-         const pr = null === (Lr = rr.current) || void 0 === Lr ? void 0 : Lr.closest(".BottomMiddleElements");
-         if (!pr || tr) return;
-         const br = new ResizeObserver((() => {
-             Nr(!1)
-           })),
-           kr = () => {
-             br.disconnect();
-             const rr = document.querySelector(".JoystickZone");
-             for (const Lr of [rr, pr, pr.querySelector(".HotBarGameItemsContainer"), ...er(pr), ...pr.querySelectorAll(Zr)]) Lr && br.observe(Lr)
-           };
-         let Sr = null,
-           Rr = !1;
-         const Nr = rr => {
-             Rr ||= rr, Sr ??= requestAnimationFrame((() => {
-               Sr = null, Rr && (Rr = !1, kr()), Dr(document)
-             }))
- ... (12 more removed lines; see GitHub link above)
+         return null !== (UU = PU.get(yU)) && void 0 !== UU ? UU : null
+       }));
+       return (0, MU.useEffect)((() => {
```

#### 12. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L298-L310` → after: `L81-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L81-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L81-L85) · [Before (L298-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L298-L310)

```diff
-             Nr(!0)
-           },
-           Br = [(0, sr.o)(Kr.g, qr), (0, sr.o)(Cr.e, qr)],
-           vr = new MutationObserver((() => {
-             Nr(!1)
-           }));
-         return rr.current && vr.observe(rr.current, {
-           attributes: !0,
-           attributeFilter: ["data-pressing"],
-           subtree: !0
-         }), () => {
-           vr.disconnect(), null !== Sr && cancelAnimationFrame(Sr), br.disconnect(), yr.disconnect();
-           for (const rr of Br) rr()
+           var UU;
+           RU(null !== (UU = PU.get(yU)) && void 0 !== UU ? UU : null)
+         };
+         return pU.add(UU), UU(), () => {
+           pU.delete(UU)
```

#### 13. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L312` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L87) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L312)

```diff
-       }), [rr, Lr, tr])
+       }), [yU]), qU ? (0, ZU.createPortal)(oU, qU) : null
```

#### 14. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L315` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L90) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L315)

```diff
-   10330: (rr, Lr, tr) => {
+   10471: (UU, oU, yU) => {
```

#### 15. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L317` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L92) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L317)

```diff
-       d: () => Nr,
+       c: () => DU,
```

#### 16. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L320-L361` → after: `L95-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L95-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L95-L102) · [Before (L320-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L320-L361)

```diff
-     var pr = tr(72),
-       sr = tr(33),
-       Kr = tr(10316),
-       Cr = tr(3754),
-       br = tr(10321),
-       kr = tr(10318),
-       Sr = tr(4970);
- 
-     function Rr(rr) {
-       const Lr = rr.getBoundingClientRect();
-       return Lr.width > 0 && Lr.height > 0 ? (0, Kr.h)(Lr) : null
-     }
- 
-     function Nr(rr) {
-       const Lr = rr.ownerDocument.documentElement.classList,
-         tr = rr.classList.contains("ShopKey") ? "HudHide-shop" : rr.classList.contains("BagKey") ? "HudHide-bag" : null;
- ... (26 more removed lines; see GitHub link above)
+     let qU = null;
+     const RU = function(UU) {
+         const oU = {
+           cycle: UU,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return qU = oU, () => {
+           qU === oU && (qU = null)
```

#### 17. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L363-L417` → after: `L104-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L104-L105) · [Before (L363-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L363-L417)

```diff
-       }));
-       rr.append(...tr.map((rr => {
-         let {
-           probe: Lr
-         } = rr;
-         return Lr
-       })));
-       try {
-         const pr = tr.map((rr => {
-           let {
-             slot: Lr,
-             probe: tr
-           } = rr;
-           return {
-             slot: Lr,
-             face: Rr(tr)
- ... (39 more removed lines; see GitHub link above)
+       },
+       DU = () => {
```

#### 18. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L419-L438` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L107-L108) · [Before (L419-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L419-L438)

```diff
-         const pr = Lr.current;
-         if (!pr) return;
-         const kr = (0, br.k)(rr),
-           Rr = () => {
-             const rr = Br(pr, kr);
-             Kr((Lr => {
-               const tr = null !== rr && void 0 !== rr ? rr : Lr.length === kr.length ? Lr : kr;
-               return tr.join() === Lr.join() ? Lr : tr
-             }))
-           };
-         Rr(), window.addEventListener("resize", Rr);
-         const Nr = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Rr);
-         null === Nr || void 0 === Nr || Nr.observe(null !== (tr = pr.closest(".BottomRightElements")) && void 0 !== tr ? tr : pr);
-         const yr = [(0, sr.o)(Cr.g, Rr), (0, sr.o)(Sr.e, Rr), (0, sr.o)(Cr.u, Rr)];
-         return () => {
-           window.removeEventListener("resize", Rr), null === Nr || void 0 === Nr || Nr.disconnect();
- ... (4 more removed lines; see GitHub link above)
+         return null !== (UU = qU) && void 0 !== UU && UU.canCycle() ? qU.cycle : null
+       }
```

#### 19. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L440` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L110) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L440)

```diff
-   10316: (rr, Lr, tr) => {
+   41629: (UU, oU, yU) => {
```

#### 20. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L442-L461` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L112) · [Before (L442-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L442-L461)

```diff
-       A: () => Nr,
-       B: () => kr,
-       D: () => yr,
-       E: () => Sr,
-       I: () => Br,
-       K: () => Kr,
-       c: () => sr,
-       d: () => br,
-       h: () => pr,
-       l: () => ar,
-       o: () => qr,
-       r: () => Rr,
-       u: () => Cr,
-       y: () => er
-     });
-     const pr = rr => ({
- ... (4 more removed lines; see GitHub link above)
+       e: () => VU
```

#### 21. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L465-L477` → after: `L119-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L119-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L119-L143) · [Before (L465-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L465-L477)

```diff
-       return {
-         x: (rr.left + rr.right) / 2,
-         y: (rr.top + rr.bottom) / 2
-       }
-     }
- 
-     function Kr(rr) {
-       return 0 === rr.length ? null : rr.reduce(((rr, Lr) => ({
-         left: Math.min(rr.left, Lr.left),
-         top: Math.min(rr.top, Lr.top),
-         right: Math.max(rr.right, Lr.right),
-         bottom: Math.max(rr.bottom, Lr.bottom)
-       })))
+       let {
+         zoom: oU,
+         zoomInLabel: yU,
+         zoomOutLabel: VU
+       } = UU;
+       return (0, RU.jsxs)("div", {
+         className: "ClientGameMapZoomControls",
+         children: [(0, RU.jsx)("button", {
+           type: "button",
+           "aria-label": yU,
+           disabled: oU.view.zoom >= qU.e,
+           onClick: () => {
+             oU.zoomBy(DU)
+           },
+           children: "+"
+         }), (0, RU.jsx)("button", {
+ ... (9 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L479-L487` → after: `L145-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L145-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L145-L163) · [Before (L479-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L479-L487)

```diff
- 
-     function Cr(rr, Lr) {
-       const tr = Math.max(0, (Lr - (rr.right - rr.left)) / 2),
-         pr = Math.max(0, (Lr - (rr.bottom - rr.top)) / 2);
-       return {
-         left: rr.left - tr,
-         top: rr.top - pr,
-         right: rr.right + tr,
-         bottom: rr.bottom + pr
+   },
+   41480: (UU, oU, yU) => {
+     function qU(UU, oU, yU) {
+       var qU;
+       const {
+         width: RU,
+         height: DU
+       } = yU, VU = null !== (qU = UU.text) && void 0 !== qU ? qU : UU, kU = (VU.x / 100 - .5) * RU, MU = (VU.y / 100 - .5) * DU, ZU = RU / 2 - oU.x;
+       if (null !== UU.text && Math.abs(kU) <= ZU && MU >= oU.top - DU / 2 && MU <= DU / 2 - oU.bottom) return {
+         x: VU.x,
+         y: VU.y
+       };
+       const nU = Math.min(0 === kU ? 1 / 0 : ZU / Math.abs(kU), MU > 0 ? (DU / 2 - oU.bottom) / MU : MU < 0 ? (oU.top - DU / 2) / MU : 1 / 0);
+       return !Number.isFinite(nU) || nU < 0 ? {
+         x: 50,
+         y: 50
+ ... (3 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L490-L493` → after: `L166-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L166-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L166-L191) · [Before (L490-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L490-L493)

```diff
- 
-     function br(rr, Lr) {
-       return Lr.x >= rr.left && Lr.x <= rr.right && Lr.y >= rr.top && Lr.y <= rr.bottom
-     }
+     yU.d(oU, {
+       e: () => qU
+     })
+   },
+   41624: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => RU,
+       i: () => qU,
+       k: () => MU,
+       n: () => nU,
+       o: () => hU,
+       q: () => TU
+     });
+     const qU = {
+         zoom: 1,
+         x: 0,
+ ... (10 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L496-L518` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L194) · [Before (L496-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L496-L518)

```diff
-       let pr = null,
-         Kr = 1 / 0;
-       for (const {
-           id: sr,
-           box: Cr
-         }
-         of Lr) {
-         const Lr = (Cr.right - Cr.left) * (Cr.bottom - Cr.top);
-         br(Cr, rr) && Lr < Kr && (Kr = Lr, pr = sr)
-       }
-       if (null !== pr) return pr;
-       let kr = 1 / 0;
-       for (const {
-           id: Sr,
-           box: Rr
-         }
- ... (7 more removed lines; see GitHub link above)
+       return Math.min(yU, Math.max(oU, UU))
```

#### 25. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L523-L526` → after: `L201-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L201-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L201-L204) · [Before (L523-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L523-L526)

```diff
-         left: tr.left,
-         top: tr.top,
-         right: rr - tr.right,
-         bottom: Lr - tr.bottom
+         x0: (1 - qU) / 2,
+         y0: (1 - RU) / 2,
+         x1: (1 + qU) / 2,
+         y1: (1 + RU) / 2
```

#### 26. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L531-L535` → after: `L209-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L209-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L209-L212) · [Before (L531-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L531-L535)

```diff
-       const sr = (rr, Lr, tr) => Math.max(Math.min(Lr, 0), Math.min(Math.max(tr, 0), rr));
-       return {
-         x: sr(Lr, pr.left - rr.left, pr.right - rr.right),
-         y: sr(tr, pr.top - rr.top, pr.bottom - rr.bottom)
-       }
+       const RU = oU * (qU - yU);
+       if (RU <= 1) return .5 - oU * (yU + qU) / 2;
+       const DU = VU * Math.min(1, RU - 1);
+       return kU(UU, 1 - oU * qU - DU, DU - oU * yU)
```

#### 27. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L538-L541` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L215-L216) · [Before (L538-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L538-L541)

```diff
-     function Nr(rr, Lr, tr, pr, sr) {
-       const Kr = rr.dx * pr + Lr,
-         Cr = rr.dy * sr + tr,
-         br = rr => Math.max(-1, Math.min(1, rr));
+     function nU(UU, oU) {
+       const yU = kU(UU.zoom, 1, RU);
```

#### 28. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L543-L544` → after: `L218-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L218-L220) · [Before (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L543-L544)

```diff
-         dx: br(Kr / pr),
-         dy: br(Cr / sr)
+         zoom: yU,
+         x: ZU(UU.x, yU, oU.x0, oU.x1),
+         y: ZU(UU.y, yU, oU.y0, oU.y1)
```

#### 29. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L549-L561` → after: `L225-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L225-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L225-L232) · [Before (L549-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L549-L561)

```diff
-       return Lr <= 0 || tr <= 0 ? 1 : Math.max(.05, Math.min(1, rr / Lr, pr / tr))
-     }
- 
-     function qr(rr, Lr, tr) {
-       return Math.min(rr.right, Lr.right) - Math.max(rr.left, Lr.left) > tr && Math.min(rr.bottom, Lr.bottom) - Math.max(rr.top, Lr.top) > tr
-     }
- 
-     function Br(rr, Lr) {
-       const tr = (rr, Lr, tr, pr) => Lr - rr > pr - tr ? tr - rr > Lr - pr ? pr - Lr : tr - rr : rr < tr ? tr - rr : Lr > pr ? pr - Lr : 0;
-       return {
-         x: tr(rr.left, rr.right, Lr.left, Lr.right),
-         y: tr(rr.top, rr.bottom, Lr.top, Lr.bottom)
-       }
+       let VU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : DU;
+       const MU = kU(UU.zoom * oU, 1, RU),
+         ZU = MU / UU.zoom;
+       return nU({
+         zoom: MU,
+         x: yU - (yU - UU.x) * ZU,
+         y: qU - (qU - UU.y) * ZU
+       }, VU)
```

#### 30. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L565-L570` → after: `L236-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L236-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L236-L241) · [Before (L565-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L565-L570)

```diff
-       return qr(rr, {
-         left: 0,
-         top: 0,
-         right: Lr,
-         bottom: tr
-       }, 0)
+       let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DU;
+       return nU({
+         zoom: UU.zoom,
+         x: UU.x + oU,
+         y: UU.y + yU
+       }, qU)
```

#### 31. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L573` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L252) · [Before (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L573)

```diff
-     function er(rr, Lr) {
+     function VU(UU) {
```

#### 32. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L575-L583` → after: `L254-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L254-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L254-L262) · [Before (L575-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L575-L583)

```diff
-         avoid: tr = null,
-         bounds: pr = null
-       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, sr = 0, Kr = 1 / 0;
-       return rr.forEach(((rr, Cr) => {
-         const br = Lr.filter((Lr => qr(rr, Lr, 0))).length,
-           kr = null !== pr && (rr.left < pr.left || rr.top < pr.top || rr.right > pr.right || rr.bottom > pr.bottom),
-           Sr = br + (tr && qr(rr, tr, 0) ? 1e3 : 0) + (kr ? 1e6 : 0);
-         Sr < Kr && (sr = Cr, Kr = Sr)
-       })), sr
+         icon: oU
+       } = UU;
+       const yU = (0, qU.useCallback)((UU => {
+         null === UU || void 0 === UU || UU.replaceChildren((0, RU.e)(oU))
+       }), [oU]);
+       return (0, DU.jsx)("span", {
+         className: "SkyblockMapIconSlot",
+         ref: yU
+       })
```

#### 33. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L586` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L265) · [Before (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L586)

```diff
-   10314: (rr, Lr, tr) => {
+   41483: (UU, oU, yU) => {
```

#### 34. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L594-L600` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L268) · [Before (L594-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L594-L600)

```diff
-       f: () => wr,
-       h: () => vr,
-       k: () => kr,
-       o: () => Br,
-       q: () => Rr,
-       t: () => gr,
-       w: () => jr
+       g: () => sU
```

#### 35. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L602-L603` → after: `L270-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L270-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L270-L287) · [Before (L602-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L602-L603)

```diff
-     var pr = tr(10316),
-       sr = tr(3688);
+     const qU = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoAD8h2L8Cqz6T4IxLsVwyZwTb+CYAZ9imCI5Gx+cisEK73/7jYLRFcKtxqcIwzPE+BymgXwAABikVOyJwpyoAAAAAElFTkSuQmCC",
+       RU = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAUUlEQVR4nGNgIAP8x4FRwH8w+OqOim+LYyiGSLzQR8G/DipgKgy2Vvqfc+INmEZm4zQRphCniTA3wRXeFseuECQIwlfbmMEYxsfqc2KChyAAANDbei83hMJpAAAAAElFTkSuQmCC",
+       DU = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAVElEQVR4nGNgIAP8x4FRwH8QePfuFQq+dO44hmKwxOMHN1Hw4b3bMRW6unv/zznxBkwjs3GaCFOI00SYm2AKQWysCkGCILxm6TwwhvGx+pyY4CEIAG45h2BiJfmeAAAAAElFTkSuQmCC";
+     var VU = yU(41491);
+     const kU = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIAP8J0bs//M750GCKPg5Qgyh8OT2Vf870vxR8MntqzAVysnL/wcBmCIQAIlhVQjCMIUwPobCjAC7/+XZSSgYJIZVoZGWKlwRiI1NISwosGHSAAAPvV+9cOwRMQAAAABJRU5ErkJggg==";
+     var MU = yU(41497);
+     var ZU = yU(41506);
+     var nU = yU(41511);
+     const TU = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAf0lEQVR4nO3VsQkEIRCG0ek/MbwWbMXk4u1kOBi4bWANhA0U3oM/9zOZCAAAAAAm8lf/Nza+1+NiNym4BKfgEjxOCR6Th7ZPX9rsI2I3Q/AluAnugvOU4Fw8M6vnKnaTgkvwEFyC8/TgtniWZovdpOAS3AR3we2UYAAAAI … [truncated]
+     yU(68);
+     const hU = yU.p + "static/media/quest_search.b4f00072d5f134fdf189ecb8a48edc99.svg";
+     const PU = yU.p + "static/media/quest_talk.7d2326c7bdb6bc060cc0cde294f4fa89.svg",
+       pU = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAANklEQVR4nGNgIBP8R8NYwX8QuH7nGRwzYFEMVwQzDcSetXgHdsXEKIIrJkYRusn4FVHdRJwAALfWRnO5uwepAAAAAElFTkSuQmCC";
+     var mU = yU(20527),
+       CU = yU(22618),
+       wU = yU(24917),
+ ... (2 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L605-L669` → after: `L289-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L289-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L289-L374) · [Before (L605-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L605-L669)

```diff
-         sprint: "joystick",
-         quickChat: "chat",
-         jump: "cluster",
-         crouch: "cluster",
-         attack: "cluster",
-         use: "cluster",
-         extra: "cluster",
-         game: "cluster",
-         zoom: "cluster",
-         drop: "cluster",
-         arrows: "hotbar",
-         inventory: "hotbar",
-         shop: "inventory",
-         bag: "inventory",
-         ...Object.fromEntries(sr.N.map((rr => [rr, "menu"])))
-       },
- ... (49 more removed lines; see GitHub link above)
+       ashen_fort: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAUElEQVR4nGNgIAP8R6PR2RCBzRu2/kemQbirvQ/GRlUIwyAFIJyUkIFbobyUHhjjVAiSgCmM1p9HWCFI0YKYD/gVgjDMapAibAphQYENkwYAeH1pEdiBhHAAAAAASUVORK5CYII=",
+       auction: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAR0lEQVR4nGNgoAD8h2K84P+kApf/vw4qEFT8H6SoJsr8/5quIMKKg62VwIrxmfx/apEbWBKkCOQMbArhimB8YhThBUQpIggAQqYxE90Y9BMAAAAASUVORK5CYII=",
+       bank: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAR0lEQVR4nGNgIBP8R8NYwX8w+OoOwbfFcSr+/+ugAhi/X8zz/0gVD1aFCNNui6Ow0RWDBWGmIbPJVwhzFwgjs7G6EwcmDQAAuONyKxIgH/AAAAAASUVORK5CYII=",
+       carrot: mU,
+       castle: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAVUlEQVR4nGNgoAD8R8I4wf+pRW7/n2nrgzEDDsX/YQrxmfr/yIHdYAkQDWNP6uvDUAxXAMIgBSCcm5mJqRAkAVIUbK0ExgQV1kSZgzEuhXDPYMGkAQC0sV3YpEV43gAAAABJRU5ErkJggg==",
+       cinderfall: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATUlEQVR4nGNgoAD8h2K84P//N/5gjE/x/78dLHCFIDYuxWDJxqys/362tjgVwhXBFOJS/P+yCROKImNNbbAYhkJ000AKQRir9TgwaQAA9pxTDDdv+r4AAAAASUVORK5CYII=",
+       combat_1: CU,
+       cow: kU,
+       craft: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPklEQVR4nGNgIAH8JxIz/L+2JA2Mp6VZYGUzwBSCBPFhBphCYq0GKy7w0kARwCGGIgjHhBTiNxHdLTjECAMAZEReU1MzQpcAAAAASUVORK5CYII=",
+       dungeons: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQUlEQVR4nGNgIBP8R8NYwf++KbPhOKewHKtiuAJ5KT0wBinEphis6L+1AVwhiA0Sw6oQpgiGKVdIjBvBinFg0gAAOOVdfOFyr7kAAAAASUVORK5CYII=",
+       emberwatch: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgoAD8h2L8Cv6/8f//t4PlPy4N/48c2A2WACm6bMIEZk/q68NQDFYIwyAFIJybmYnbVJCJ+BTBFRIyjSSFcJ8TE0Q4AQDqiVfWwMcDkgAAAABJRU5ErkJggg==",
+       enemy: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAU0lEQVR4nGNgIBP8R8NYwf///W3/n3r4wjEDFsUYikB4s4o2hmKwhDY3L1wRiI1ToQgLK1whiI1TIQjnCYqBMUgRNoVgxSAJmCIQjdfnxAQPXgAAraZYPXKBMfkAAAAASUVORK5CYII=",
+       farm: yU(28301),
+       farming_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAR0lEQVR4nGNgoAD8h2K84P+nbP//87SU8Cr+D1J0w1H///9LXjgV/4cpQsbYFIMlPjw+hILxKqyJMv8fbK1EuUKwYhyYNAAAbaVgzAUMTa8AAAAASUVORK5CYII=",
+       fishing: qU,
+       fishing_1: qU,
+ ... (70 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L671-L679` → after: `L376-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L376-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L376-L378) · [Before (L671-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L671-L679)

```diff
-     function jr(rr, Lr, tr, pr) {
-       const sr = tr(function(rr, Lr) {
-           return "attack" !== rr || Lr ? wr[rr].label : "hudLayout:attackContext"
-         }(rr, Lr)),
-         Kr = pr[rr];
-       return Kr ? tr("hudLayout:slotWithKey", {
-         slot: sr,
-         key: Kr
-       }) : sr
+     function lU(UU, oU) {
+       const yU = document.createElement("img");
+       return yU.className = oU, yU.src = UU, yU.alt = "", yU.draggable = !1, yU
```

#### 38. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L682-L683` → after: `L381-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L381-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L381-L382) · [Before (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L682-L683)

```diff
-     function gr(rr, Lr, tr, pr) {
-       return rr.map((rr => jr(rr, Lr, tr, pr))).join(", ")
+     function sU(UU) {
+       return Object.hasOwn(eU, UU) || UU.startsWith("npc_")
```

#### 39. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L713` → after: `L386-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L386-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L386-L392) · [Before (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L713)

```diff
-       return rr ? ["X"] : ["P", "X"]
+       var oU;
+       const yU = null !== (oU = eU[UU]) && void 0 !== oU ? oU : UU.startsWith("npc_") ? VU : pU;
+       if ("portal" !== UU) return lU(yU, "SkyblockMapIcon");
+       const qU = document.createElement("span");
+       qU.className = "SkyblockMapIcon Portal";
+       const RU = document.createElement("span");
+       return RU.className = "SkyblockMapIconTint", RU.style.maskImage = RU.style.webkitMaskImage = `url("${TU}")`, qU.append(lU(yU, "SkyblockMapIconLayer"), RU, lU(TU, "SkyblockMapIconLayer SkyblockMapIconShade")), qU
```

#### 40. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L715-L726` → after: `L394-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L394-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L394-L397) · [Before (L715-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L715-L726)

```diff
-     const br = Object.freeze({
-       faces: null,
-       names: Object.freeze({}),
-       shop: !0,
-       bag: !0,
-       sprint: !0,
-       items: null,
-       rowIcons: pr.N,
-       pinnedIcons: Object.freeze({
-         rightOfCamera: null,
-         leftEnd: null
-       })
+   },
+   41641: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => DU
```

#### 41. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L762-L786` → after: `L404-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L404-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L404-L413) · [Before (L762-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L762-L786)

```diff
-         faces: tr
-       } = rr;
-       return null === tr || sr.some((rr => Kr[rr] === Lr && void 0 !== tr[rr]))
-     }
- 
-     function Rr(rr, Lr) {
-       const tr = {};
-       for (const pr of [...Cr(Lr), "G"]) {
-         const Lr = rr.names[pr];
-         Lr && (tr[Kr[pr]] = Lr)
-       }
-       return tr
-     }
- 
-     function Nr(rr, Lr) {
-       const {
- ... (9 more removed lines; see GitHub link above)
+         t: DU
+       } = (0, RU.J)();
+       (0, qU.d)(15e3, yU);
+       const VU = Math.ceil((oU - Date.now()) / 6e4);
+       return VU <= 0 ? DU(UU.rotatesSoon) : VU < 60 ? DU(UU.rotatesMinutes, {
+         minutes: String(VU)
+       }) : DU(UU.rotatesHours, {
+         hours: String(Math.floor(VU / 60)),
+         minutes: String(VU % 60)
+       })
```

#### 42. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L789` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L416) · [Before (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L789)

```diff
-   10318: (rr, Lr, tr) => {
+   41648: (UU, oU, yU) => {
```

#### 43. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L791-L792` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L418) · [Before (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L791-L792)

```diff
-       c: () => br,
-       f: () => Rr
+       e: () => RU
```

#### 44. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L794-L808` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L420) · [Before (L794-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L794-L808)

```diff
-     var pr = tr(10316),
-       sr = tr(10314),
-       Kr = tr(3688),
-       Cr = tr(3736);
-     const br = 2,
-       kr = new Set(["effects"]),
-       Sr = (rr, Lr, tr) => {
-         const pr = (0, sr.q)(Lr).includes(rr) ? rr : (0, sr.q)(rr).includes(Lr) ? Lr : null;
-         if (null === pr || "joystick" === pr || "chat" === pr) return !1;
-         const br = pr === rr ? Lr : rr;
-         if ("menu" === pr) return (0, Cr.v)(br, tr.hudElements[br]);
-         if ("hotbar" !== pr || !(0, sr.A)(br)) return !0;
-         if ((0, Kr.T)(tr.hudElements[br]) || (0, Kr.T)(tr.hudElements.inventory)) return !1;
-         return !(tr.hudLocked.includes(br) || tr.hudLocked.includes("inventory")) || (0, Kr.R)(tr.hudElements.hotbar)
-       };
+     var qU = yU(39243);
```

#### 45. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L810-L832` → after: `L422-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L422-L423) · [Before (L810-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L810-L832)

```diff
-     function Rr(rr, Lr, tr, Rr) {
-       const Nr = rr => (0, sr.J)(rr).some((rr => (0, Kr.z)(tr.hudElements, rr) || (0, Cr.r)(rr, tr, Rr)));
-       if (Nr(rr) || kr.has(rr)) return [];
-       const yr = rr => {
-           var Lr, pr;
-           return "bag" === rr && 1 !== (null !== (Lr = null === (pr = tr.hudElements.shop) || void 0 === pr ? void 0 : pr[2]) && void 0 !== Lr ? Lr : 1) || (0, sr.J)(rr).some((rr => void 0 !== tr.hudElements[rr]))
-         },
-         qr = sr.o.get(rr),
-         Br = Lr.filter((Lr => {
-           let {
-             id: tr
-           } = Lr;
-           return qr ? qr.has(tr) && !Nr(tr) : tr === rr
-         })),
-         ar = new Set;
-       for (const sr of Lr) sr.id === rr || null !== qr && void 0 !== qr && qr.has(sr.id) || ar.has(sr.id) || Nr(sr.id) || kr.has(sr.id) || Br.some((rr => {
- ... (7 more removed lines; see GitHub link above)
+     function RU(UU, oU) {
+       UU.playSound(oU, (0, qU.e)("rpgHandleSmallLeather"), 1, 1), UU.playSound(oU, "chestOpen", .6, 1)
```

#### 46. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L835-L843` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L426) · [Before (L835-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L835-L843)

```diff
-   10109: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => sr,
-       e: () => pr
-     });
-     const pr = "controllerOpenKeyboard",
-       sr = "controllerKeyboardVisible"
-   },
-   10210: (rr, Lr, tr) => {
+   41620: (UU, oU, yU) => {
```

#### 47. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L845-L850` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L428) · [Before (L845-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L845-L850)

```diff
-       b: () => Zr,
-       c: () => jr,
-       f: () => xr,
-       j: () => wr,
-       l: () => gr,
-       o: () => cr
+       b: () => kU
```

#### 48. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L852-L883` → after: `L430-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L430-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L430-L494) · [Before (L852-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L852-L883)

```diff
-     var pr = tr(388),
-       sr = tr(72),
-       Kr = tr(1669),
-       Cr = tr(1317),
-       br = tr(33),
-       kr = tr(50),
-       Sr = tr(10205);
-     const Rr = "quickChatPhrases",
-       Nr = "quickChatCustomPhrasesChanged",
-       yr = {
-         "quickChat:gg": "gg",
-         "quickChat:hi": "hi",
-         "quickChat:thanks": "thanks",
-         "quickChat:gl": "gl",
-         "quickChat:brb": "brb",
-         "quickChat:yes": "yes",
- ... (16 more removed lines; see GitHub link above)
+     var qU = yU(68),
+       RU = yU(41624);
+     const DU = 4,
+       VU = .0015;
+ 
+     function kU(UU, oU, yU, kU) {
+       const [MU, ZU] = (0, qU.useState)(RU.i);
+       (0, qU.useEffect)((() => {
+         ZU(RU.i)
+       }), [yU]), (0, qU.useEffect)((() => {
+         const yU = UU.current;
+         if (!oU || !yU) return;
+         const qU = () => (0, RU.k)(yU.clientWidth, yU.clientHeight, kU),
+           MU = UU => {
+             const oU = yU.getBoundingClientRect();
+             return {
+ ... (49 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L885-L917` → after: `L496-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L496-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L496-L501) · [Before (L885-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L885-L917)

```diff
-         return Lr
-       };
-     let ar = Br(kr.h.getItem(Rr));
-     const er = () => {
-       ar = Br(kr.h.getItem(Rr))
-     };
-     "undefined" !== typeof window && window.addEventListener("storage", (rr => {
-       rr.key !== kr.h.userKeyToStorageKey(Rr) && null !== rr.key || (er(), br.l.qN(Nr, ar))
-     }));
-     const Zr = () => ar,
-       vr = rr => {
-         ar = rr;
-         const Lr = (rr => Sr.f.flatMap((Lr => {
-           const tr = rr[Lr];
-           return void 0 === tr ? [] : [
-             [yr[Lr], tr]
- ... (17 more removed lines; see GitHub link above)
+       }), [UU, oU, yU, kU]);
+       return {
+         view: MU,
+         zoomBy: oU => {
+           const yU = UU.current;
+           yU && ZU((UU => (0, RU.q)(UU, oU, .5, .5, (0, RU.k)(yU.clientWidth, yU.clientHeight, kU))))
```

#### 50. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L934` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L506) · [Before (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L934)

```diff
-   10205: (rr, Lr, tr) => {
+   36495: (UU, oU, yU) => {
```

#### 51. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L937-L938` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L509) · [Before (L937-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L937-L938)

```diff
-       f: () => pr,
-       h: () => sr
+       g: () => VU
```

#### 52. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L940-L957` → after: `L511-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L511-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L511-L700) · [Before (L940-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L940-L957)

```diff
-     const pr = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
-     const sr = new class {
-         constructor() {
-           this.lastSendMs = -1 / 0
-         }
-         claim(rr) {
-           return !(rr - this.lastSendMs < 2e3) && (this.lastSendMs = rr, !0)
-         }
-         nextClaimMs() {
-           return this.lastSendMs + 2e3
-         }
-       },
-       Kr = (rr, Lr, tr) => {
-         if (!rr.startsWith("/")) return [];
-         const pr = [];
-         for (let sr = Lr.length - 1; sr >= 0 && pr.length < tr; sr--) {
- ... (2 more removed lines; see GitHub link above)
+     const qU = [{
+       threshold: 10n ** 180n,
+       suffix: "NoQig"
+     }, {
+       threshold: 10n ** 177n,
+       suffix: "OcQig"
+     }, {
+       threshold: 10n ** 174n,
+       suffix: "SpQig"
+     }, {
+       threshold: 10n ** 171n,
+       suffix: "SQig"
+     }, {
+       threshold: 10n ** 168n,
+       suffix: "QiQig"
+     }, {
+ ... (174 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L959` → after: `L702-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L702-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L702-L713) · [Before (L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L959)

```diff
-         return pr
+         oU = BigInt(Math.floor(UU))
+       } else oU = UU;
+       const RU = oU < 0n ? -oU : oU,
+         DU = oU < 0n ? "-" : "",
+         VU = RU.toString();
+       if (VU.length <= yU) return `${DU}${VU}`;
+       const kU = 3 * Math.floor((VU.length - 1) / 3);
+       if (kU < 3) return `${DU}${VU}`;
+       if (kU > 3 * qU.length) {
+         const UU = VU[0],
+           oU = VU.slice(1, 3).replace(/0+$/, "");
+         return `${DU}${oU?`${UU}.${oU}`:UU}e${VU.length-1}`
```

#### 54. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L961-L1014` → after: `L715-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L715-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L715-L720) · [Before (L961-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L961-L1014)

```diff
-   },
-   10297: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => br,
-       f: () => kr
-     });
-     var pr = tr(26),
-       sr = tr(1516),
-       Kr = tr(107);
-     const Cr = {
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
-       },
-       hitLanded: {
- ... (38 more removed lines; see GitHub link above)
+       const {
+         threshold: MU,
+         suffix: ZU
+       } = qU[qU.length - kU / 3], nU = RU / MU, TU = Number(1000n * (RU % MU) / MU), hU = Number(nU) + TU / 1e3;
+       let PU;
+       return PU = hU >= 100 ? Math.floor(hU).toString() : hU >= 10 ? hU.toFixed(1).replace(/\.0$/, "") : hU.toFixed(2).replace(/\.?0+$/, ""), `${DU}${PU}${ZU}`
```

#### 55. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L1016-L1027` → after: `L722-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L722-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L722-L729) · [Before (L1016-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L1016-L1027)

```diff
-     const kr = new class {
-       constructor(rr) {
-         this.deps = rr, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
-       }
-       play(rr, Lr) {
-         var tr;
-         if (!this.deps.enabled()) return;
-         const pr = Cr[rr],
-           sr = null !== Lr && void 0 !== Lr ? Lr : pr.pattern;
-         if (null === sr) return void console.warn("No vibration pattern for", rr);
-         const Kr = this.deps.now();
-         Kr - this.lastAnyAt < 40 && pr.priority < this.playingPriority || Kr - (null !== (tr = this.lastAt.get(rr)) && void 0 !== tr ? tr : -1 / 0) < pr.minGapMs || Kr < this.playingUntil && pr.priority < this.playingPriority || (this.lastAt.set(rr, Kr), this.lastAnyAt = Kr, this … [truncated]
+     const DU = qU.map((UU => {
+       let {
+         threshold: oU,
+         suffix: yU
+       } = UU;
+       return {
+         threshold: Number(oU),
+         suffix: yU
```

#### 56. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L1029-L1050` → after: `L731-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L731-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L731-L736) · [Before (L1029-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L1029-L1050)

```diff
-     }({
-       vibrate: rr => {
-         navigator.vibrate([...rr])
-       },
-       now: () => performance.now(),
-       enabled: () => br() && pr.d.get("isTouchScreen") && pr.d.get("clientEscMenuOptions").vibration && !(0, sr.d)()
-     })
-   },
-   10293: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => sr,
-       f: () => Cr,
-       h: () => br,
-       j: () => kr
-     });
-     var pr = tr(33);
- ... (6 more removed lines; see GitHub link above)
+     })).filter((UU => {
+       let {
+         threshold: oU
+       } = UU;
+       return Number.isFinite(oU)
+     }));
```

#### 57. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L1053-L1057` → after: `L739-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L739-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L739-L751) · [Before (L1053-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L1053-L1057)

```diff
-       rr !== Kr && (Kr = rr, pr.l.qN(sr, rr))
-     }
- 
-     function kr(rr, Lr) {
-       return null !== rr && null !== Lr && rr > Lr
+       const oU = Math.abs(UU),
+         yU = UU < 0 ? "-" : "";
+       for (const {
+           threshold: qU,
+           suffix: RU
+         }
+         of DU)
+         if (oU >= qU) {
+           const UU = oU / qU;
+           if (UU >= 1e3) return `${yU}${oU.toExponential(2).replace("e+","e")}`;
+           let DU;
+           return DU = UU >= 100 ? Math.floor(UU).toString() : UU >= 10 ? UU.toFixed(1).replace(/\.0$/, "") : UU.toFixed(2).replace(/\.?0+$/, ""), `${yU}${DU}${RU}`
+         } return `${yU}${oU}`
```

#### 58. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L1060-L1089` → after: `L754-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L754-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/181.js#L754-L782) · [Before (L1060-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/181.js#L1060-L1089)

```diff
-   10199: (rr, Lr, tr) => {
-     function pr(rr, Lr) {
-       return !rr.hidden && (Lr || !rr.isRewardedAd)
-     }
- 
-     function sr(rr) {
-       return "object" === typeof rr ? rr.option : rr
-     }
- 
-     function Kr(rr, Lr) {
-       var tr;
-       if ("dropdown" === (null === (tr = rr.userInput) || void 0 === tr ? void 0 : tr.type) && "object" === typeof rr.userInput.dropdownOptions[0]) {
-         for (const tr of rr.userInput.dropdownOptions)
-           if (sr(tr) === Lr) return "object" === typeof tr ? tr.cost : rr.cost;
-         console.error("Didn't find matching option for dropdown item. Item:", rr, "input:", Lr)
-       }
- ... (14 more removed lines; see GitHub link above)
+   20527: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
+   },
+   22618: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kc8rRFEUxz9miMYIsbCweGlYDflREymLmRgKizHKYPPmmTejZsbrvZFkq2wVJTZ+LfgL2CprpYiUbFkTG/ScZ6Zmkjm3c8/nfu89p3vPBVc0rWWsym7IZHNmJBxUZmKzSvUzNbTSyCAeVbOMiamRKGXt444K … [truncated]
+   },
+   24917: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGtJREFUGJVjYKAC+A/FDAwMDAxMuBR9fr6D4esduAasCv9/fr6D4cX7yyiC6Ar/f36+g4GBgYFBQlAXp0K4InTTGBgYGBjRrYOZxPTVg4FbBUUNROHXO6iYgYHhv3eYEHafImMXfz6siggCADC+M1RlDaxOAAAAAElFTkSuQmCC"
+   },
+   26603: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAE9JREFUGJVjYCASMKLx/+OSR1b4/z9PMqqqL3OxGcbwHxl3MXj9/8+T/B+LLQgNNVHm/6E24FT4f2qRG9xUXAqRFTHgUoiuCNnNWD1COQAAFWcvZJ927BwAAAAASUVORK5CYII="
+   },
+   28283: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH1JREFUGJVjYKAC+A/FDAwMDAxMuBSdyDdkWLzBGKYBq8L/J+wNGR4se4IiiK7w/wl7QwYGBgYGBS0ZnArhih5cQzUNWeH/E/mGcAUKWjIMtwuZGGIDzjIwMDAwwgkGBob/UIfDQWzAWQbvMCHGraveYXoCGbv482HxJxEAAJssJtLE … [truncated]
+   },
+   28301: UU => {
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/182.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/182.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa)

#### 1. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/182.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/182.js#L4)

```diff
-   38839: (rr, Lr, tr) => {
+   39550: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L7-L18` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/182.js#L8-L18) · [Before (L7-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/182.js#L7-L18)

```diff
-       g: () => Zr,
-       j: () => yr,
-       l: () => Nr
-     });
-     var pr = tr(35935),
-       sr = tr(3672),
-       Kr = tr(3677),
-       Cr = tr(10141),
-       br = tr(1669),
-       kr = tr(72),
-       Sr = tr(88),
-       Rr = tr(1423);
+       h: () => hU,
+       i: () => TU
+     });
+     var qU = yU(36417),
+       RU = yU(3796),
+       DU = yU(3799),
+       VU = yU(10471),
+       kU = yU(1793),
+       MU = yU(68),
+       ZU = yU(76),
+       nU = yU(1548);
```

#### 3. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L22-L23` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/182.js#L22-L23) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/182.js#L22-L23)

```diff
-       return (0, br.g)(sr.g, (0, sr.A)()), (0, Rr.jsx)(Rr.Fragment, {
-         children: null === (rr = (0, sr.A)()) || void 0 === rr ? void 0 : rr.content
+       return (0, kU.l)(RU.f, (0, RU.D)()), (0, nU.jsx)(nU.Fragment, {
+         children: null === (UU = (0, RU.D)()) || void 0 === UU ? void 0 : UU.content
```

#### 4. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L32-L33` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/182.js#L32-L33) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/182.js#L32-L33)

```diff
-       (0, br.g)(sr.g, (0, sr.A)());
-       const Sr = null === (Lr = (0, sr.A)()) || void 0 === Lr ? void 0 : Lr.menu;
+       (0, kU.l)(RU.f, (0, RU.D)());
+       const ZU = null === (oU = (0, RU.D)()) || void 0 === oU ? void 0 : oU.menu;
```

#### 5. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/182.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/182.js#L36-L37)

```diff
-         tr || (null === Sr || void 0 === Sr || null === (rr = Sr.onClose) || void 0 === rr || rr.call(Sr), (0, Kr.u)())
-       }), [tr, Sr]), (0, kr.useEffect)((() => tr ? (0, Cr.d)(Kr.x, Kr.h) : void 0), [tr]), (0, Rr.jsx)(pr.c, {
+         yU || (null === ZU || void 0 === ZU || null === (UU = ZU.onClose) || void 0 === UU || UU.call(ZU), (0, DU.s)())
+       }), [yU, ZU]), (0, MU.useEffect)((() => yU ? (0, VU.f)(DU.C, DU.f) : void 0), [yU]), (0, nU.jsx)(qU.b, {
```

#### 6. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/182.js#L63) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/182.js#L63)

```diff
-         id: `clientGameHud-${Lr}`,
+         id: `clientGameHud-${oU}`,
```

#### 7. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/182.js#L77) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/182.js#L77)

```diff
-         return null !== (rr = qr.get(tr)) && void 0 !== rr ? rr : null
+         return null !== (UU = PU.get(yU)) && void 0 !== UU ? UU : null
```

#### 8. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/182.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/182.js#L82)

```diff
-           sr(null !== (rr = qr.get(tr)) && void 0 !== rr ? rr : null)
+           RU(null !== (UU = PU.get(yU)) && void 0 !== UU ? UU : null)
```

#### 9. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/182.js#L90) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/182.js#L90)

```diff
-   10141: (rr, Lr, tr) => {
+   36417: (UU, oU, yU) => {
```

#### 10. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L92-L93` → after: `L92-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L92-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/182.js#L92-L112) · [Before (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/182.js#L92-L93)

```diff
-       b: () => Kr,
-       d: () => sr
+       b: () => DU
+     });
+     var qU = yU(5905),
+       RU = yU(5910);
+ 
+     function DU(UU) {
+       let {
+         children: oU,
+         showing: yU,
+         globallyUniqueKey: DU,
+         alwaysMountChildren: VU = !1,
+         doGameplayStartStopOnShow: kU = !0,
+         keepsMovement: MU = !1
+       } = UU;
+       return (0, RU.e)(!0, yU, DU, MU), (0, qU.e)(kU, yU), yU || VU ? oU : null
+     }
+ ... (5 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L110-L123` → after: `L129-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L129-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/182.js#L129-L211) · [Before (L110-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/182.js#L110-L123)

```diff
-   40983: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Cr
-     });
-     var pr = tr(40978),
-       sr = tr(1423);
-     const Kr = 1.5;
- 
-     function Cr(rr) {
-       let {
-         zoom: Lr,
-         zoomInLabel: tr,
-         zoomOutLabel: Cr
-       } = rr;
+   56197: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       Smp2OnboardingUi: () => mU
+     });
+     var qU = yU(68),
+       RU = yU(1350),
+       DU = yU.n(RU),
+       VU = yU(42370),
+       kU = yU(28),
+       MU = yU(39550),
+       ZU = yU(3513),
+       nU = yU(2325),
+       TU = yU(4084),
+       hU = yU(21),
+       PU = yU(42364),
+       pU = yU(1548);
+ ... (67 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L125-L853` → after: `L213-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L213-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/182.js#L213-L243) · [Before (L125-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/182.js#L125-L853)

```diff
-         className: "ClientGameMapZoomControls",
-         children: [(0, sr.jsx)("button", {
-           type: "button",
-           "aria-label": tr,
-           disabled: Lr.view.zoom >= pr.b,
-           onClick: () => {
-             Lr.zoomBy(Kr)
-           },
-           children: "+"
-         }), (0, sr.jsx)("button", {
-           type: "button",
-           "aria-label": Cr,
-           disabled: Lr.view.zoom <= 1,
-           onClick: () => {
-             Lr.zoomBy(1 / Kr)
-           },
- ... (713 more removed lines; see GitHub link above)
+         className: "Smp2PathCard",
+         children: [(0, pU.jsx)("span", {
+           className: "Smp2PathTitle",
+           children: oU.title
+         }), (0, pU.jsx)("div", {
+           className: "Smp2PathSegments",
+           "aria-hidden": "true",
+           children: oU.steps.map(((UU, yU) => (0, pU.jsx)("span", {
+             className: DU()("Smp2PathSegment", {
+               Filled: yU < oU.step,
+               Current: yU === oU.step
+             })
+           }, UU.key)))
+         }), (0, pU.jsxs)("div", {
+           className: "Smp2PathStep",
+           children: [(0, pU.jsx)("div", {
+ ... (15 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/183.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/183.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad)

#### 1. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/183.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/183.js#L4)

```diff
-   38839: (rr, Lr, tr) => {
+   10523: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/183.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/183.js#L6-L9)

```diff
-       d: () => er,
-       g: () => Zr,
-       j: () => yr,
-       l: () => Nr
+       e: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L11-L18` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/183.js#L8-L10) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/183.js#L11-L18)

```diff
-     var pr = tr(35935),
-       sr = tr(3672),
-       Kr = tr(3677),
-       Cr = tr(10141),
-       br = tr(1669),
-       kr = tr(72),
-       Sr = tr(88),
-       Rr = tr(1423);
+     var qU = yU(10528),
+       RU = yU(734),
+       DU = yU(142);
```

#### 4. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L20-L24` → after: `L12-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L12-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/183.js#L12-L36) · [Before (L20-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/183.js#L20-L24)

```diff
-     function Nr() {
-       var rr;
-       return (0, br.g)(sr.g, (0, sr.A)()), (0, Rr.jsx)(Rr.Fragment, {
-         children: null === (rr = (0, sr.A)()) || void 0 === rr ? void 0 : rr.content
-       })
+     function VU(UU) {
+       var oU, yU;
+       if ((0, RU.P)(UU)) return !0;
+       const VU = null !== (oU = null === (yU = DU.siteUsedData[DU.siteUsed]) || void 0 === yU ? void 0 : yU.adConfig.showRewardedAds) && void 0 !== oU && oU;
+       for (const RU in UU) {
+         const oU = UU[RU];
+         if (null !== oU && void 0 !== oU && oU.items)
+           for (const UU in oU.items)
+             if ((0, qU.n)(oU.items[UU], VU)) return !1
+       }
+       return !0
+     }
+   },
+   66744: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       getClientGameLeaderboardKey: () => qU.u,
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L28-L41` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/183.js#L40) · [Before (L28-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/183.js#L28-L41)

```diff
-       var Lr;
-       let {
-         show: tr
-       } = rr;
-       (0, br.g)(sr.g, (0, sr.A)());
-       const Sr = null === (Lr = (0, sr.A)()) || void 0 === Lr ? void 0 : Lr.menu;
-       return (0, kr.useEffect)((() => {
-         var rr;
-         tr || (null === Sr || void 0 === Sr || null === (rr = Sr.onClose) || void 0 === rr || rr.call(Sr), (0, Kr.u)())
-       }), [tr, Sr]), (0, kr.useEffect)((() => tr ? (0, Cr.d)(Kr.x, Kr.h) : void 0), [tr]), (0, Rr.jsx)(pr.c, {
-         showing: tr,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === Sr || void 0 === Sr ? void 0 : Sr.content
-       })
+       return "object" === typeof UU ? UU.option : UU
```

#### 6. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L47-L48` → after: `L44-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L44-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/183.js#L44-L50) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/183.js#L47-L48)

```diff
-       Lr ? qr.set(rr, Lr) : qr.delete(rr);
-       for (const tr of Br) tr()
+       var yU;
+       if ("dropdown" === (null === (yU = UU.userInput) || void 0 === yU ? void 0 : yU.type) && "object" === typeof UU.userInput.dropdownOptions[0]) {
+         for (const yU of UU.userInput.dropdownOptions)
+           if (RU(yU) === oU) return "object" === typeof yU ? yU.cost : UU.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", UU, "input:", oU)
+       }
+       return UU.cost
```

#### 7. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L51-L67` → after: `L53-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/183.js#L53-L56) · [Before (L51-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/183.js#L51-L67)

```diff
-     function er(rr) {
-       let {
-         placement: Lr = "bottom"
-       } = rr;
-       const tr = (0, kr.useRef)(null);
-       return (0, kr.useLayoutEffect)((() => {
-         const rr = tr.current;
-         return ar(Lr, rr), () => {
-           qr.get(Lr) === rr && ar(Lr, null)
-         }
-       }), [Lr]), (0, Rr.jsx)("div", {
-         ref: tr,
-         id: `clientGameHud-${Lr}`,
-         style: {
-           display: "contents"
-         }
- ... (1 more removed lines; see GitHub link above)
+     function VU(UU, oU, yU) {
+       var qU;
+       const RU = null !== (qU = yU.excludedPlayers) && void 0 !== qU ? qU : [oU];
+       return UU.filter((UU => !RU.includes(UU)))
```

#### 8. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L92-L243` → after: `L59-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L59-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/183.js#L59-L63) · [Before (L92-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/183.js#L92-L243)

```diff
-       c: () => Kr
-     });
-     var pr = tr(5678),
-       sr = tr(5684);
- 
-     function Kr(rr) {
-       let {
-         children: Lr,
-         showing: tr,
-         globallyUniqueKey: Kr,
-         alwaysMountChildren: Cr = !1,
-         doGameplayStartStopOnShow: br = !0,
-         keepsMovement: kr = !1
-       } = rr;
-       return (0, sr.d)(!0, tr, Kr, kr), (0, pr.c)(br, tr), tr || Cr ? Lr : null
-     }
- ... (136 more removed lines; see GitHub link above)
+       e: () => DU,
+       g: () => RU,
+       j: () => VU,
+       n: () => qU
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/184.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/184.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e)

#### 1. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/184.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/184.js#L4)

```diff
-   10196: (rr, Lr, tr) => {
+   10575: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L6` → after: `L6-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L6-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/184.js#L6-L45) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/184.js#L6)

```diff
-       d: () => Cr
+       d: () => kU,
+       f: () => ZU,
+       i: () => TU,
+       k: () => nU,
+       n: () => MU,
+       o: () => PU
+     });
+     var qU = yU(28),
+       RU = yU(2431),
+       DU = yU(1760),
+       VU = yU(1744);
+     const kU = UU => {
+         var oU, yU;
+         return (0, VU.n)() && null !== (oU = null === (yU = (0, DU.g)()) || void 0 === yU ? void 0 : yU.getGlyphForNoaAction(UU)) && void 0 !== oU ? oU : null
+       },
+       MU = "controllerGlyph:",
+ ... (24 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L8-L10` → after: `L47-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L47-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/184.js#L47-L58) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/184.js#L8-L10)

```diff
-     var pr = tr(10199),
-       sr = tr(674),
-       Kr = tr(144);
+     var qU = yU(1477),
+       RU = yU(3444),
+       DU = yU(40062),
+       VU = yU(40425);
+     class kU {
+       constructor(UU, oU) {
+         this.pose = UU, this.nodes = void 0, this.nodes = UU.boneNames.map((UU => oU.get(UU)))
+       }
+       write(UU) {
+         this.pose.pose(UU), (0, VU.q)(this.pose, this.nodes)
+       }
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L13-L20` → after: `L61-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L61-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/184.js#L61-L159) · [Before (L13-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/184.js#L13-L20)

```diff
-       var Lr, tr;
-       if ((0, sr.R)(rr)) return !0;
-       const Cr = null !== (Lr = null === (tr = Kr.siteUsedData[Kr.siteUsed]) || void 0 === tr ? void 0 : tr.adConfig.showRewardedAds) && void 0 !== Lr && Lr;
-       for (const sr in rr) {
-         const Lr = rr[sr];
-         if (null !== Lr && void 0 !== Lr && Lr.items)
-           for (const rr in Lr.items)
-             if ((0, pr.j)(Lr.items[rr], Cr)) return !1
+       UU.unfreezeWorldMatrix();
+       for (const oU of UU.getChildren()) MU(oU)
+     }
+     async function ZU(UU, oU, yU, qU) {
+       let {
+         keepTransforms: RU,
+         backFaceCulling: VU
+       } = qU;
+       const kU = await (0, DU.l)(oU, UU),
+         ZU = (0, DU.g)(null !== yU && void 0 !== yU ? yU : oU, UU, void 0, VU);
+       (0, DU.p)(kU, ZU, {
+         keepTransforms: RU,
+         backFaceCulling: VU,
+         onProcessedMesh: oU => {
+           UU.vVU(oU, !1), oU.isVisible = !1
+         }
+ ... (83 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L25` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/184.js#L163) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/184.js#L25)

```diff
-   65467: (rr, Lr, tr) => {
+   44542: (UU, oU, yU) => {
```

#### 6. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L27-L29` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/184.js#L165) · [Before (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/184.js#L27-L29)

```diff
-       getClientGameLeaderboardKey: () => pr.t,
-       getClientGameMapKey: () => pr.v,
-       shopIsEmpty: () => sr.d
+       openCharacterPreview: () => Jo
```

#### 7. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L31-L34` → after: `L167-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L167-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/184.js#L167-L463) · [Before (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/184.js#L31-L34)

```diff
-     var pr = tr(3672),
-       sr = tr(10196)
-   },
-   10199: (rr, Lr, tr) => {
+     var qU = yU(41039),
+       RU = yU(2794),
+       DU = yU(718),
+       VU = yU(40044),
+       kU = yU(3453),
+       MU = yU(40036),
+       ZU = yU(43215),
+       nU = yU(43468),
+       TU = yU(44446),
+       hU = yU(39972),
+       PU = yU(43623),
+       pU = yU(40080),
+       mU = yU(43636),
+       CU = yU(44497),
+       wU = yU(39965),
+       KU = yU(44475),
+ ... (281 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L36` → after: `L465-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L465-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/184.js#L465-L568) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/184.js#L36)

```diff
-       return !rr.hidden && (Lr || !rr.isRewardedAd)
+       if (!Vo) return;
+       const VU = (0, RU.g)();
+       if (VU.dL(!1), qU.e.Player.meshApi.updatePlayerCosmetic(VU.zW, Zo, UU, oU, !0), po.wear(UU, oU), "cape" === UU)
+         if (oU === DU.c) ko.KJ(!1);
+         else {
+           ko.KJ(!0);
+           ko.material.diffuseTexture = new CU.c(yU(41808)(`./cape_${oU}.png`), ko.iW(), {
+             invertY: !1,
+             samplingMode: CU.c.NEAREST_NEAREST_MIPLINEAR
+           })
+         }
+       "pet" === UU ? Fo.pet = ho.setPet(oU) : "aura" === UU ? Fo.aura = ho.setAura(oU) : Fo[UU] = To.update(UU, oU)
+     }
+ 
+     function so(UU, oU) {
+       const [yU, qU] = (0, oo.e)(UU, oU, window.devicePixelRatio);
+ ... (88 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L40` → after: `L572-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L572-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/184.js#L572-L580) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/184.js#L40)

```diff
-       return "object" === typeof rr ? rr.option : rr
+       let {
+         yaw: oU,
+         pitch: yU,
+         radius: qU,
+         target: RU
+       } = UU;
+       po.orbit((() => {
+         Ro.alpha = oU, Ro.beta = yU, qU && (Ro.radius = qU), RU && Ro.target.set(RU[0], RU[1], RU[2])
+       }))
```

#### 10. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L44-L48` → after: `L584-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L584-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/184.js#L584-L633) · [Before (L44-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/184.js#L44-L48)

```diff
-       var tr;
-       if ("dropdown" === (null === (tr = rr.userInput) || void 0 === tr ? void 0 : tr.type) && "object" === typeof rr.userInput.dropdownOptions[0]) {
-         for (const tr of rr.userInput.dropdownOptions)
-           if (sr(tr) === Lr) return "object" === typeof tr ? tr.cost : rr.cost;
-         console.error("Didn't find matching option for dropdown item. Item:", rr, "input:", Lr)
+       return UU.appendChild(wo), qo || function() {
+         qo = new ZU.b(wo, !0, {
+           preserveDrawingBuffer: !0
+         });
+         const UU = (0, RU.g)();
+         qo.tVU = UU.bT.engine.tVU, Do = new nU.b(qo), Do.clearColor = new pU.c(0, 0, 0, 0), Do.ambientColor = new pU.Color3(1, 1, 1), Ro = new TU.e("mw", 0, 0, 1, hU.cp.Zero(), Do), Ro.attachControl(wo, !0), Ro.panningSensibility = 0, po = new iU(Ro, Co, Uo.c.player.pitch), mo =  … [truncated]
+           Vo = oU.meshApi, ko = oU.capeMesh, Mo = UU.bT.K8, Zo = (0, qU.n)("Player", Co, !0, !0), Mo.setPosition(Zo, 0, -Co, 0);
+           const yU = Mo.getNamedNode(Zo, "BodyMesh");
+           Mo.attachTransformNode(ko, Zo, yU), Mo.set(Zo, "aOpacity", 1), Mo.h_(Zo, "aOpacity", 1), To = new KU.b(Do, Mo, Zo), ho = new HU(Do, Co), Po = new XU(Do, Co), no = new wU.AnimatorState, no.Lh = UU, no.thinInstMgr = Mo, no.W8 = Zo, no.fDU = Mo.PVU(Zo, 0), no.modelLifeform … [truncated]
+           const RU = ko.n_().boundingBox;
+           ko.position.y = ((24 - RU.maximum.y + RU.minimum.y) / 2 - 1 / 32) / Co, ko.position.z = -1 / Co, ko.rotationQuaternion = null;
+           const DU = Math.PI / 18,
+             VU = RU.maximum.y / Co;
+           ko.rotation.x = DU;
+           const kU = Math.cos(DU),
+             MU = Math.sin(DU);
+ ... (34 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L50` → after: `L635-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L635-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/184.js#L635-L702) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/184.js#L50)

```diff
-       return rr.cost
+     }(0, qU.k)(hU.i, PU), (0, hU.l)({
+       disableUnusedSpecularTerm: qU.e,
+       isLightingDisabled: UU => UU instanceof TU.StandardMaterial && UU.disableLighting
+     });
+     var pU = yU(41689);
+     class mU extends((0, qU.i)(pU.h)) {}(0, qU.k)(pU.h, mU);
+     var CU = yU(41806),
+       wU = yU(40093),
+       KU = yU(41080),
+       FU = yU(40225);
+     class eU extends((0, qU.i)(CU.c)) {}(0, qU.k)(CU.c, eU);
+     class lU extends((0, qU.i)(wU.d)) {}(0, qU.k)(wU.d, lU);
+     class sU extends((0, qU.i)(KU.l)) {}(0, qU.k)(KU.l, sU);
+     class rU extends((0, qU.i)(FU.c)) {}(0, qU.k)(FU.c, rU)
+   },
+   36362: (UU, oU, yU) => {
+ ... (52 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L54-L56` → after: `L715-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L715-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/184.js#L715-L730) · [Before (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/184.js#L54-L56)

```diff
-       var pr;
-       const sr = null !== (pr = tr.excludedPlayers) && void 0 !== pr ? pr : [Lr];
-       return rr.filter((rr => !sr.includes(rr)))
+       return new Promise((qU => {
+         const RU = setTimeout((() => {
+             DU(), qU(null)
+           }), yU),
+           DU = oU((() => {
+             clearTimeout(RU);
+             const oU = UU();
+             qU(null === oU ? null : function(UU) {
+               if (0 === UU.width || 0 === UU.height) return null;
+               const oU = document.createElement("canvas");
+               oU.width = UU.width, oU.height = UU.height;
+               const yU = oU.getContext("2d");
+               return yU ? (yU.drawImage(UU, 0, 0), oU) : null
+             }(oU))
+           }))
+       }))
```

#### 13. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L59` → after: `L733-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L733-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/184.js#L733-L786) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/184.js#L59)

```diff
-       b: () => Kr,
+       b: () => qU
+     })
+   },
+   38664: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => qU,
+       e: () => DU
+     });
+     const qU = 4e5,
+       RU = 2;
+ 
+     function DU(UU, oU, yU) {
+       let [DU, VU] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [UU, oU], kU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : qU, MU = Math.min(Number.isFinite(yU) && yU > 0 ? yU : 1, RU);
+       const ZU = Math.max(0, DU, UU) * Math.max(0, VU, oU) * MU * MU;
+       return ZU > kU && (MU *= Math.sqrt(kU / ZU)), [Math.max(1, Math.floor(Math.max(0, UU) * MU)), Math.max(1, Math.floor(Math.max(0, oU) * MU))]
+     }
+ ... (38 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L61-L62` → after: `L788-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L788-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/184.js#L788-L1095) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/184.js#L61-L62)

```diff
-       h: () => Cr,
-       j: () => pr
+       h: () => RU
+     })
+   },
+   44490: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => BU,
+       i: () => FU,
+       k: () => WU
+     });
+     var qU = yU(43636),
+       RU = yU(44494),
+       DU = yU(44540),
+       VU = yU(44497),
+       kU = yU(40736),
+       MU = yU(40745),
+       ZU = yU(40748),
+ ... (292 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/185.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/185.js` (130 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072)

#### 1. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L4)

```diff
-   10244: (rr, Lr, tr) => {
+   44475: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L6-L7)

```diff
-       c: () => br,
-       f: () => Sr,
+       b: () => PU,
+       e: () => ZU,
```

#### 3. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L10-L45` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L10) · [Before (L10-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L10-L45)

```diff
-       q: () => kr,
-       r: () => qr
-     });
-     var pr = tr(33),
-       sr = tr(2339),
-       Kr = tr(1638),
-       Cr = tr(1622);
-     const br = rr => {
-         var Lr, tr;
-         return (0, Cr.j)() && null !== (Lr = null === (tr = (0, Kr.f)()) || void 0 === tr ? void 0 : tr.getGlyphForNoaAction(rr)) && void 0 !== Lr ? Lr : null
-       },
-       kr = "controllerGlyph:",
-       Sr = rr => {
-         var Lr, tr;
-         return null !== (Lr = null === (tr = (0, Kr.f)()) || void 0 === tr ? void 0 : tr.getPadGlyphIconName(rr)) && void 0 !== Lr ? Lr : `${kr}xbox/${rr}`
-       },
- ... (20 more removed lines; see GitHub link above)
+       n: () => hU
```

#### 4. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L47-L50` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L12-L15) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L47-L50)

```diff
-     var pr = tr(1362),
-       sr = tr(3299),
-       Kr = tr(39367),
-       Cr = tr(39759);
+     var qU = yU(1477),
+       RU = yU(3444),
+       DU = yU(40062),
+       VU = yU(40425);
```

#### 5. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L69-L71` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L34-L36) · [Before (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L69-L71)

```diff
-       const br = await (0, Kr.n)(Lr, rr),
-         Sr = (0, Kr.g)(null !== tr && void 0 !== tr ? tr : Lr, rr, void 0, Cr);
-       (0, Kr.r)(br, Sr, {
+       const kU = await (0, DU.l)(oU, UU),
+         ZU = (0, DU.g)(null !== yU && void 0 !== yU ? yU : oU, UU, void 0, VU);
+       (0, DU.p)(kU, ZU, {
```

#### 6. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L75` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L40) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L75)

```diff
-           rr.mKr(Lr, !1), Lr.isVisible = !1
+           UU.vVU(oU, !1), oU.isVisible = !1
```

#### 7. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L93` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L58) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L93)

```diff
-       Rr(rr, !0), (0, Kr.w)(rr, Lr.overlayColour), tr.attachTransformNode(rr, pr, tr.getNamedNode(pr, Lr.destNode))
+       nU(UU, !0), (0, DU.u)(UU, oU.overlayColour), yU.attachTransformNode(UU, qU, yU.getNamedNode(qU, oU.destNode))
```

#### 8. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L97` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L62) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L97)

```diff
-         this.Se = rr, this.thinInstMgr = Lr, this.XM = tr, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
+         this.kC = UU, this.thinInstMgr = oU, this.W8 = yU, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
```

#### 9. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L103` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L68) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L103)

```diff
-             const pr = Nr(await Sr(this.Se, rr, Lr, {
+             const qU = TU(await ZU(this.kC, UU, oU, {
```

#### 10. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L107` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L72) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L107)

```diff
-               sr = void 0 === tr ? null : (0, Cr.m)(tr, (rr => {
+               RU = void 0 === yU ? null : (0, VU.o)(yU, (UU => {
```

#### 11. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L109` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L74) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L109)

```diff
-                 return Lr ? (0, Cr.j)(Lr) : null
+                 return oU ? (0, VU.m)(oU) : null
```

#### 12. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L116` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L81) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L116)

```diff
-             throw delete this.modelCache[pr], console.error(`Failed to load preview attachment ${pr}:`, sr), sr
+             throw delete this.modelCache[qU], console.error(`Failed to load preview attachment ${qU}:`, RU), RU
```

#### 13. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L124` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L89) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L124)

```diff
-           XM: Cr
+           W8: VU
```

#### 14. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L135` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L100) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L135)

```diff
-             null !== Nr && (0, pr.hb)(this.shownBones, Nr), Rr(sr, !1);
+             null !== TU && (0, qU.$)(this.shownBones, TU), nU(RU, !1);
```

#### 15. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L140` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L105) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L140)

```diff
-         const kr = (0, sr.j)(rr, Lr);
+         const MU = (0, RU.o)(UU, oU);
```

#### 16. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L155` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L120) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L155)

```diff
-             }), null !== tr.bones && this.shownBones.push(tr.bones)) : console.error(`Preview attachment node ${pr.modelNode} not found in ${pr.modelGlb}`)
+             }), null !== yU.bones && this.shownBones.push(yU.bones)) : console.error(`Preview attachment node ${qU.modelNode} not found in ${qU.modelGlb}`)
```

#### 17. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L163` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L128) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L163)

```diff
-   43782: (rr, Lr, tr) => {
+   44437: (UU, oU, yU) => {
```

#### 18. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L165` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L130-L132) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L165)

```diff
-       openCharacterPreview: () => fL
+       openMobLineupPreview: () => uU,
+       openMobPreview: () => dU,
+       openPetPreview: () => XU
```

#### 19. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L167-L216` → after: `L134-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L134-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L134-L152) · [Before (L167-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L167-L216)

```diff
-     var pr = tr(40324),
-       sr = tr(2600),
-       Kr = tr(655),
-       Cr = tr(39351),
-       br = tr(3304),
-       kr = tr(39341),
-       Sr = tr(42601),
-       Rr = tr(42860),
-       Nr = tr(43684),
-       yr = tr(39277),
-       qr = tr(43027),
-       Br = tr(39402),
-       ar = tr(43050),
-       er = tr(43740),
-       Zr = tr(39270),
-       vr = tr(43716),
- ... (34 more removed lines; see GitHub link above)
+     var qU = yU(43215),
+       RU = yU(43468),
+       DU = yU(44446),
+       VU = yU(40080),
+       kU = yU(39972),
+       MU = yU(43623),
+       ZU = yU(44469),
+       nU = yU(41396),
+       TU = yU(40055),
+       hU = yU(40036),
+       PU = yU(39965),
+       pU = yU(41309),
+       mU = yU(41300),
+       CU = yU(41039),
+       wU = yU(40062),
+       KU = yU(2794),
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L218-L274` → after: `L154-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L154-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L154-L160) · [Before (L218-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L218-L274)

```diff
-     function Fr(rr) {
-       let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-       return new yr.ra(rr[0] * Lr, rr[1] * Lr, rr[2] * Lr)
-     }
-     class ir {
-       constructor(rr, Lr) {
-         this.Se = rr, this.scale = Lr, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promi … [truncated]
-       }
-       async setPet(rr) {
-         var Lr;
-         this.petName = rr, null === (Lr = this.shownPet) || void 0 === Lr || Lr.node.UH(!1), this.shownPet = null;
-         const tr = (0, gr.h)(rr);
-         if (!tr) return;
-         let pr;
-         try {
-           pr = await this.petNode(tr.model)
- ... (41 more removed lines; see GitHub link above)
+     function sU(UU, oU) {
+       const yU = function(UU) {
+         return UU.flatMap((UU => {
+           var oU;
+           let [yU, qU] = UU;
+           const RU = void 0 === qU || null === (oU = (0, eU.o)(yU, qU)) || void 0 === oU ? void 0 : oU.attachments;
+           return null !== RU && void 0 !== RU ? RU : []
```

#### 21. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L276-L296` → after: `L162-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L162-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L162-L166) · [Before (L276-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L276-L296)

```diff
-       }
-       writePose(rr) {
-         var Lr;
-         if (!this.shownPet) return;
-         const tr = (0, gr.h)(this.petName),
-           {
-             scale: pr
-           } = this;
-         if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, tr);
-         const [sr, Kr, Cr] = tr.followOffset, {
-           node: br
-         } = this.shownPet;
-         br.position.set(sr * pr, (Kr + (0, cr.k)(tr, rr) - 1) * pr, Cr * pr), br.rotation.y = tr.yawOffset, br.JN.ILr(tr.scale * pr), null !== (Lr = tr.clips) && void 0 !== Lr && Lr.fly && this.shownPet.play(tr.clips.fly, rr)
-       }
-       isolatePet() {
-         this.petIsolated = !0
- ... (5 more removed lines; see GitHub link above)
+       }(oU).map((oU => function(UU, oU) {
+         let {
+           modelGlb: yU,
+           texture: qU,
+           animation: RU
```

#### 22. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L298-L324` → after: `L168-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L168-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L168-L214) · [Before (L298-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L298-L324)

```diff
-         Kr.position.ILr(0), Kr.rotation.y = Lr.yawOffset, Kr.JN.ILr(1);
-         const Cr = null !== (tr = null === (pr = Lr.clips) || void 0 === pr ? void 0 : pr.perch) && void 0 !== tr ? tr : null === (sr = Lr.clips) || void 0 === sr ? void 0 : sr.fly;
-         Cr && rr.play(Cr, 0);
-         const {
-           min: br,
-           max: kr
-         } = Kr.getHierarchyBoundingVectors(!0), Sr = 2 * this.scale / (kr.y - br.y);
-         Kr.JN.ILr(Sr), Kr.position.set(-(br.x + kr.x) / 2 * Sr, -(br.y + kr.y) / 2 * Sr, -(br.z + kr.z) / 2 * Sr)
-       }
-       petNode(rr) {
-         let Lr = this.petNodes.get(rr);
-         return Lr || (Lr = (0, vr.g)(this.Se, rr, void 0, {
-           keepTransforms: !0,
-           backFaceCulling: !0
-         }).then((Lr => {
-           const tr = new wr.e(`pet|${rr}`, this.Se);
- ... (11 more removed lines; see GitHub link above)
+         const DU = void 0 !== RU,
+           VU = `${(0,wU.k)(yU,qU)}|${DU}`;
+         let kU = lU.get(VU);
+         return kU || (kU = (0, FU.e)(UU, yU, qU, {
+           keepTransforms: DU,
+           backFaceCulling: !1
+         }).then(FU.i, (UU => {
+           throw lU.delete(VU), UU
+         })), lU.set(VU, kU)), kU
+       }(UU, oU).then((UU => ({
+         attachment: oU,
+         nodes: UU
+       })), (UU => (console.error(`Mob preview: could not load ${oU.modelGlb}`, UU), null)))));
+       return Promise.all(yU).then((UU => UU.filter((UU => null !== UU))))
+     }
+     var rU = yU(41100),
+ ... (31 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L331-L342` → after: `L218-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L218-L220) · [Before (L331-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L331-L342)

```diff
-       const Lr = [],
-         tr = [],
-         pr = [],
-         sr = [],
-         Kr = void 0 !== rr.width ? rr.width : void 0 !== rr.size ? rr.size : 1,
-         Cr = void 0 !== rr.height ? rr.height : void 0 !== rr.size ? rr.size : 1,
-         br = 0 === rr.sideOrientation ? 0 : rr.sideOrientation || Dr.b.DEFAULTSIDE,
-         kr = Kr / 2,
-         Sr = Cr / 2;
-       tr.push(-kr, -Sr, 0), pr.push(0, 0, -1), sr.push(0, Tr.b ? 1 : 0), tr.push(kr, -Sr, 0), pr.push(0, 0, -1), sr.push(1, Tr.b ? 1 : 0), tr.push(kr, Sr, 0), pr.push(0, 0, -1), sr.push(1, Tr.b ? 0 : 1), tr.push(-kr, Sr, 0), pr.push(0, 0, -1), sr.push(0, Tr.b ? 0 : 1), Lr.push(0) … [truncated]
-       const Rr = new Dr.b;
-       return Rr.indices = Lr, Rr.positions = tr, Rr.normals = pr, Rr.uvs = sr, Rr
+       return xU[UU] ??= (0, CU.A)(UU, zU().kC, !0).catch((oU => {
+         throw delete xU[UU], oU
+       })), xU[UU]
```

#### 24. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L346-L350` → after: `L224-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L224-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L224-L227) · [Before (L346-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L346-L350)

```diff
-       let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const pr = new nr.c(rr, tr);
-       Lr.sideOrientation = nr.c._GetDefaultSideOrientation(Lr.sideOrientation), pr._originalBuilderSideOrientation = Lr.sideOrientation;
-       return Jr(Lr).applyToMesh(pr, Lr.updatable), Lr.sourcePlane && (pr.translate(Lr.sourcePlane.normal, -Lr.sourcePlane.d), pr.setDirection(Lr.sourcePlane.normal.scale(-1))), pr
+       let oU = NU.get(UU);
+       return oU || (oU = OU.z[UU].loadModel(zU().kC, !1).then((UU => (UU.KJ(!1), UU)), (oU => {
+         throw NU.delete(UU), oU
+       })), NU.set(UU, oU)), oU
```

#### 25. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L352-L411` → after: `L229-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L229-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L229-L231) · [Before (L352-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L352-L411)

```diff
-     let Pr = !1;
-     Pr || (Pr = !0, Dr.b.CreatePlane = Jr, nr.c.CreatePlane = (rr, Lr, tr, pr, sr) => Wr(rr, {
-       size: Lr,
-       width: Lr,
-       height: Lr,
-       sideOrientation: sr,
-       updatable: pr
-     }, tr));
-     var or = tr(43779),
-       Or = tr(43767),
-       Ar = tr(38138),
-       dr = tr(38156),
-       Ir = tr(38232),
-       Xr = tr(41205),
-       Mr = tr(41218),
-       hr = tr(41209);
- ... (44 more removed lines; see GitHub link above)
+ 
+     function gU() {
+       return 2 * GU * Math.tan(zU().camera.fov / 2)
```

#### 26. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L413-L434` → after: `L233-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L233-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L233-L287) · [Before (L413-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L413-L434)

```diff
-     var Gr = tr(205),
-       Qr = tr(41520);
-     const Vr = Mr.e - .05;
-     class zr {
-       constructor(rr, Lr, tr) {
-         this.camera = rr, this.scale = Lr, this.pitch = tr, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
-       }
-       get rise() {
-         return this.nametagRise
-       }
-       wear(rr, Lr) {
-         this.worn.set(rr, Lr), this.raise()
-       }
-       setFits(rr) {
-         this.fits = rr, this.raise()
-       }
- ... (6 more removed lines; see GitHub link above)
+ 
+     function LU(UU) {
+       var oU, yU, qU;
+       let {
+         mobType: RU,
+         variation: DU,
+         animation: VU
+       } = UU, MU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const lU = null !== (oU = null === MU || void 0 === MU ? void 0 : MU.size) && void 0 !== oU ? oU : 1,
+         GU = null !== (yU = null === MU || void 0 === MU ? void 0 : MU.cosmetics) && void 0 !== yU ? yU : [],
+         AU = null !== (qU = null === MU || void 0 === MU ? void 0 : MU.sG) && void 0 !== qU ? qU : null;
+       let HU = !1,
+         bU = null,
+         xU = null;
+       const {
+         engine: NU,
+ ... (39 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L436-L444` → after: `L289-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L289-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L289-L304) · [Before (L436-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L436-L444)

```diff
-           rr = Math.max(rr, null !== (Lr = (0, Gr.c)(Qr.e[tr], pr)) && void 0 !== Lr ? Lr : 0)
-         }
-         this.nametagRise = this.fits ? Math.max(0, rr / 64 + .1 - Vr) : 0, this.raiseTo(this.nametagRise * this.scale)
-       }
-       raiseTo(rr) {
-         const {
-           fov: Lr
-         } = this.camera, tr = this.pitch, pr = rr => Math.cos(tr) + Math.sin(tr) * Math.tan(tr - Math.PI / 2 + rr), sr = (rr - this.applied) / (pr(Lr / 2) - pr(-Lr / 2));
-         this.camera.radius += sr, this.camera.target.y -= sr * pr(-Lr / 2), this.applied = rr
+           const DU = OU.z[UU],
+             VU = (0, pU.j)();
+           (0, pU.e)(DU, null === (RU = (0, rU.e)(yU).meshMetadata.heldItemPositionParams) || void 0 === RU ? void 0 : RU.itemOffset, VU);
+           const MU = JU.d * VU.AT.y,
+             nU = VU.usesQuaternion ? VU.quaternion : kU.Quaternion.FromEulerVector(VU.rotation),
+             TU = new ZU.d(`${oU.name}Hand`, zU().kC);
+           TU.position.Av((0, mU.e)(VU.position, nU, MU, DU.heldModelOffsetY())), TU.rotationQuaternion = nU, TU.AT.set(VU.AT.x, MU, VU.AT.z), oU.clone(`${oU.name}Held`, TU).KJ(!0);
+           const hU = (0, KU.g)().bT.K8;
+           hU.attachTransformNode(TU, qU, hU.getNamedNode(qU, "ArmRightMesh"))
+         }(AU, vU, RU, bU), LU.set(bU, "aOpacity", 1);
+         const jU = null !== (yU = (0, rU.e)(RU).meshMetadata.lifeformTypeForModelOverride) && void 0 !== yU ? yU : RU;
+         xU = new PU.AnimatorState, xU.thinInstMgr = LU, xU.W8 = bU, xU.fDU = LU.PVU(bU, 0), xU.modelLifeformType = jU, xU.nodeNameAliases = null !== (qU = null === (sU = (0, TU.e)(jU)) || void 0 === sU ? void 0 : sU.nodeNameAliases) && void 0 !== qU ? qU : null, xU.startAnimation … [truncated]
+       })).catch((UU => {
+         console.error(`Mob preview: could not load ${RU}`, UU)
+       })), () => {
+         HU = !0, LU.onBeforeRenderObservable.remove(IU), null !== bU && (0, KU.g)().bT.K8.delete(bU)
```

#### 28. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L465-L476` → after: `L309-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L309-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L309-L313) · [Before (L465-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L465-L476)

```diff
-       if (!CL) return;
-       const Cr = (0, sr.g)();
-       if (Cr.MJ(!1), pr.b.Player.meshApi.updatePlayerCosmetic(Cr.EX, SL, rr, Lr, !0), BL.wear(rr, Lr), "cape" === rr)
-         if (Lr === Kr.i) bL.UH(!1);
-         else {
-           bL.UH(!0);
-           bL.material.diffuseTexture = new er.b(tr(41146)(`./cape_${Lr}.png`), bL.rM(), {
-             invertY: !1,
-             samplingMode: er.b.NEAREST_NEAREST_MIPLINEAR
-           })
-         }
-       "pet" === rr ? wL.pet = yL.setPet(Lr) : "aura" === rr ? wL.aura = yL.setAura(Lr) : wL[rr] = NL.update(rr, Lr)
+       return LU({
+         mobType: "NPC",
+         variation: null,
+         animation: UU.animation
+       }, UU, oU)
```

#### 29. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L479-L481` → after: `L316-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L316-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L316-L343) · [Before (L479-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L479-L481)

```diff
-     function jL(rr, Lr) {
-       const [tr, pr] = (0, LL.g)(rr, Lr, window.devicePixelRatio);
-       pL.setSize(Math.max(tr, Math.floor(rr)), Math.max(pr, Math.floor(Lr)))
+     function BU(UU) {
+       let {
+         mobType: oU,
+         variation: yU,
+         metaInfo: qU,
+         tamed: RU
+       } = UU, DU = !1, VU = null, kU = 0;
+       const MU = (0, KU.g)(),
+         ZU = MU.bT.K8,
+         nU = UU => {
+           kU += HU * (UU / 1e3) % (2 * Math.PI), ZU.setRotationEulerY(VU, kU)
+         };
+       return vU(oU).then((UU => {
+         if (DU) return;
+         VU = (0, CU.n)(oU, AU, !0, !0), ZU.setPosition(VU, 0, -AU, 0), UU.meshApi.updateVariation(VU, oU, yU);
+         const kU = {
+ ... (12 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L486-L521` → after: `L347-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L347-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L347-L354) · [Before (L486-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L486-L521)

```diff
-         var tr;
-         this.framing = Lr, this.ready = aL, this.dev = {
-           canvas: () => ZL,
-           captureFrame: rr => (0, tL.d)((() => this.closed ? null : ZL), (rr => {
-             const Lr = KL.onAfterRenderObservable.addOnce(rr);
-             return () => {
-               KL.onAfterRenderObservable.remove(Lr)
-             }
-           }), rr),
-           isolateHead(rr) {
-             const Lr = kL.getNodeNames(SL);
-             for (let tr = 0; tr < Lr.length; tr++) "HeadMesh" !== Lr[tr] && "__root__" !== Lr[tr] && "TorsoNode" !== Lr[tr] && kL.setNodeEnabled(SL, tr, !1);
-             if (rr) {
-               const rr = kL.getNamedNode(SL, "HeadMesh");
-               kL.setNodeDisableColorWrite(SL, rr, !0, (rr => {
-                 const Lr = new ar.StandardMaterial(`${rr.name}_depthOnly`, rr.rM());
- ... (20 more removed lines; see GitHub link above)
+         this.place = oU, this.remove = null;
+         const {
+           engine: yU,
+           kC: qU,
+           canvas: RU
+         } = zU();
+         UU.appendChild(RU), yU.resize(), yU.runRenderLoop((() => {
+           qU.render()
```

#### 31. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L524-L530` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L357) · [Before (L524-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L524-L530)

```diff
-       isReady() {
-         return !!CL
-       }
-       setCosmetic(rr, Lr) {
-         xL(rr, Lr)
-       }
-       setNametag(rr) {
+       show(UU) {
```

#### 32. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L532-L560` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L359) · [Before (L532-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L532-L560)

```diff
-         null === (Lr = qL) || void 0 === Lr || Lr.set(rr)
-       }
-       playEmote(rr) {
-         if (!RL) return;
-         if (!rr) return void RL.stopAnimation(kr.f.Emote);
-         const Lr = (0, Cr.f)((0, br.i)(rr).animation);
-         RL.startAnimation(Lr, kr.f.Emote, 0, br.d)
-       }
-       async untilDrawn(rr) {
-         if (await vL(), "cape" === rr && bL) {
-           const rr = bL.material,
-             Lr = null === rr || void 0 === rr ? void 0 : rr.diffuseTexture;
-           Lr && !Lr.isReady() && (await new Promise((rr => {
-             Lr.onLoadObservable.addOnce((() => {
-               rr()
-             }))
- ... (13 more removed lines; see GitHub link above)
+         null === (oU = this.remove) || void 0 === oU || oU.call(this), this.remove = this.place(UU)
```

#### 33. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L563` → after: `L362-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L362-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L362-L366) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L563)

```diff
-         jL(rr, Lr)
+         const {
+           engine: yU,
+           canvas: qU
+         } = zU();
+         qU.width = UU, qU.height = oU, yU.resize()
```

#### 34. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L567` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L370) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L567)

```diff
-         this.closed || (this.closed = !0, gL--, 0 === gL && (pL.stopRenderLoop(), null === (rr = qL) || void 0 === rr || rr.set(null)))
+         zU().engine.stopRenderLoop(), null === (UU = this.remove) || void 0 === UU || UU.call(this), this.remove = null
```

#### 35. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L570-L699` → after: `L373-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L373-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L373-L378) · [Before (L570-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L570-L699)

```diff
- 
-     function lL(rr) {
-       let {
-         yaw: Lr,
-         pitch: tr,
-         radius: pr,
-         target: sr
-       } = rr;
-       BL.orbit((() => {
-         sL.alpha = Lr, sL.beta = tr, pr && (sL.radius = pr), sr && sL.target.set(sr[0], sr[1], sr[2])
-       }))
-     }
- 
-     function fL(rr, Lr) {
-       return rr.appendChild(ZL), pL || function() {
-         pL = new Sr.e(ZL, !0, {
- ... (114 more removed lines; see GitHub link above)
+     class SU {
+       constructor(UU) {
+         this.preview = void 0, this.view = {
+           figures: [],
+           shown: []
+         }, this.aspect = 1, this.placed = [], this.preview = new jU(UU, (() => () => {}))
```

#### 36. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L701-L702` → after: `L380-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L380-L381) · [Before (L701-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L701-L702)

```diff
-       isHeld() {
-         return this.holding && sr() !== this.heldOrientation && (this.holding = !1), this.holding
+       show(UU) {
+         UU.figures !== this.view.figures && this.preload(UU.figures), this.view = UU, this.place()
```

#### 37. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L704-L707` → after: `L383-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L383-L384) · [Before (L704-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L704-L707)

```diff
-       hold() {
-         this.heldOrientation = sr(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
-           this.holding && (0, pr.Xa)(new Error("Game view size held for 60 s"))
-         }), 6e4)
+       resize(UU, oU) {
+         this.preview.resize(UU, oU), this.aspect = UU / oU, this.place()
```

#### 38. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L709-L714` → after: `L386-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L386-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L386-L396) · [Before (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L709-L714)

```diff
-       release() {
-         clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
-           if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
-           else {
-             this.holding = !1;
-             for (const rr of this.resizers) rr()
+       close() {
+         this.preview.close();
+         for (const UU of this.placed) null === UU || void 0 === UU || UU.remove();
+         this.placed = []
+       }
+       preload(UU) {
+         const oU = () => {};
+         vU("NPC").catch(oU);
+         for (const {
+             sG: yU,
+             cosmetics: qU
```

#### 39. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L716` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L398) · [Before (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L716)

```diff
-         }), 1e3)
+           of UU) null !== yU && tU(yU).catch(oU), sU(zU().kC, qU).catch(oU)
```

#### 40. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L718-L882` → after: `L400-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L400-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L400-L417) · [Before (L718-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L718-L882)

```diff
-       heldSizer(rr) {
-         let Lr = !1;
-         return () => {
-           if (Lr && this.isHeld()) return null;
-           const tr = rr();
-           return Lr ||= null !== tr, tr
-         }
-       }
-       onRelease(rr) {
-         return this.resizers.add(rr), () => {
-           this.resizers.delete(rr)
-         }
-       }
-     }
-   },
-   38138: (rr, Lr, tr) => {
- ... (149 more removed lines; see GitHub link above)
+       place() {
+         const {
+           figures: UU,
+           shown: oU
+         } = this.view, yU = UU.map(((yU, qU) => {
+           var RU;
+           const DU = null !== (RU = this.placed[qU]) && void 0 !== RU ? RU : null;
+           if (!oU[qU]) return null === DU || void 0 === DU || DU.remove(), null;
+           const VU = (kU = (qU + .5) / UU.length, MU = this.aspect, (.5 - kU) * gU() * MU);
+           var kU, MU;
+           return null !== DU && DU.figure === yU && DU.x === VU ? DU : (null === DU || void 0 === DU || DU.remove(), {
+             figure: yU,
+             x: VU,
+             remove: IU(yU, VU)
+           })
+         }));
+ ... (2 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L890-L934` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L422) · [Before (L890-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L890-L934)

```diff
-       var Lr;
-       return null !== (Lr = Kr.get(rr)) && void 0 !== Lr ? Lr : null
-     }
-   },
-   10293: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => sr,
-       f: () => Cr,
-       h: () => br,
-       j: () => kr
-     });
-     var pr = tr(33);
-     const sr = "touchSprintChanged";
-     let Kr = !0;
- 
-     function Cr() {
- ... (29 more removed lines; see GitHub link above)
+       return new jU(UU, LU)
```

#### 42. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L938-L939` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L426) · [Before (L938-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L938-L939)

```diff
-       sr = rr, Kr++, (0, pr.e)();
-       for (const Lr of Cr) Lr()
+       return new SU(UU)
```

#### 43. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L943` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L430) · [Before (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L943)

```diff
-       Cr.add(rr)
+       return new jU(UU, BU)
```

#### 44. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L946` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L433) · [Before (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L946)

```diff
-   38242: (rr, Lr, tr) => {
+   41806: (UU, oU, yU) => {
```

#### 45. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L948-L949` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L435) · [Before (L948-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L948-L949)

```diff
-       b: () => Cr,
-       e: () => br
+       c: () => hU
```

#### 46. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L951-L994` → after: `L437-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L437-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L437-L441) · [Before (L951-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L951-L994)

```diff
-     var pr = tr(38248);
-     let sr = null,
-       Kr = null;
- 
-     function Cr() {
-       return sr ??= tr.e(78).then((() => tr(43802))).catch((rr => {
-         throw sr = null, rr
-       })), sr
-     }
- 
-     function br() {
-       return Kr ??= Promise.all([Cr(), (0, pr.g)()]).then((rr => {
-         let [Lr] = rr;
-         return Lr
-       }), (rr => {
-         throw Kr = null, rr
- ... (28 more removed lines; see GitHub link above)
+     var qU = yU(40098),
+       RU = yU(40218),
+       DU = yU(40202),
+       VU = yU(40111),
+       kU = yU(40100);
```

#### 47. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L997` → after: `L444-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L444-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L444-L454) · [Before (L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L997)

```diff
-       return "object" !== typeof rr || null === rr || Array.isArray(rr) ? void 0 : rr
+       return `\n\t\t\t\t${(0,kU.C)(UU,"mat2","rotate",[{name:"ang",type:"float"}],`\
+       n\ t\ t\ t\ t\ t$ {
+         (0, kU.F)(UU, "float", "s", "sin(ang)")
+       }\
+       n\ t\ t\ t\ t\ t$ {
+         (0, kU.F)(UU, "float", "c", "cos(ang)")
+       }\
+       n\ t\ t\ t\ t\ treturn $ {
+         (0, kU.p)(UU, "mat2", "c", "s", "-s", "c")
+       };\
+       n\ t\ t\ t\ t`)}\n\t\t\t`
```

#### 48. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1002` → after: `L458-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L458-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L458-L461) · [Before (L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1002)

```diff
-       return "string" === typeof rr ? (0, kr.r)(rr, Lr) : Lr
+       let yU = (0, kU.Hb)(UU, "skele" + (oU - 1));
+       for (let RU = oU - 2; RU >= 0; RU--) yU = (0, kU.vb)(UU, `boneIdx == ${RU}`, (0, kU.Hb)(UU, `skele${RU}`), yU);
+       const qU = "bone.yz + rotate(bone.x) * pivot - pivot";
+       return `\n\t\t\t\t${(0,kU.F)(UU,"int","boneIdx",(0,kU.Cb)(UU,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,kU.F)(UU,"vec3","bone",yU)}\n\t\t\t\t${(0,kU.F)(UU,"vec2","pivot",(0,kU.p)(UU,"vec2","0.0",`${(0,kU.Ob)(UU,"position")}.z`))}\n\t\t\t\t${(0,kU.bb)(UU)?`posit … [truncated]
```

#### 49. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1006-L1012` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L465) · [Before (L1006-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1006-L1012)

```diff
-       return Zr(rr.width, Rr)
-     }
- 
-     function wr(rr, Lr) {
-       var tr;
-       const pr = null !== (tr = rr.applyTo) && void 0 !== tr ? tr : "both";
-       return "both" === pr || pr === Lr
+       return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,kU.p)(UU,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
```

#### 50. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1014-L1117` → after: `L467-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L467-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L467-L485) · [Before (L1014-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1014-L1117)

```diff
- 
-     function xr(rr) {
-       const Lr = vr(rr);
-       return "glow" === rr.style ? Lr * Nr : Math.ceil(Lr / 2) + 1
-     }
- 
-     function jr(rr, Lr, tr) {
-       var pr, Rr;
-       const jr = null !== (pr = ar(rr.info)) && void 0 !== pr ? pr : {},
-         gr = "string" === typeof rr.name ? rr.name : "",
-         cr = jr.subtitle;
-       if (Array.isArray(jr.content) && 0 === jr.content.length && !(Array.isArray(cr) && cr.length > 0)) return null;
-       const lr = "number" === typeof rr.hideNameSeed ? rr.hideNameSeed : null,
-         fr = "" === gr || !0 === rr.mesh ? gr : (0, sr.c)(gr, !tr.canSeeRealPlayerNames, lr);
-       if (!fr && !jr.content) return null;
-       const ur = "string" === typeof rr.colour ? rr.colour : "default",
- ... (88 more removed lines; see GitHub link above)
+     const TU = {
+         x: 0,
+         y: 0,
+         z: 0,
+         nT(UU, oU) {
+           return this.x = UU[oU], this.y = UU[oU + 1], this.z = UU[oU + 2], this
+         }
+       },
+       hU = {
+         name: "Cape",
+         className: "CapeMaterialPlugin",
+         priority: 200,
+         defines: (UU, oU) => ({
+           ...(0, qU.d)("CAPE"),
+           BLOXD_CAPE_BONES: `${UU}`,
+           BLOXD_CAPE_MAX_Y: (0, RU.gb)(oU)
+ ... (3 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1119-L1159` → after: `L487-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L487-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L487-L504) · [Before (L1119-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1119-L1159)

```diff
-             wr(Pr, "nametag") && Lr.push({
-               x: tL,
-               y: pL,
-               width: LL,
-               height: Ar.height + (Dr ? dr.height : 0)
-             }), pr && wr(Pr, "healthbar") && Lr.push(pr), Lr.length > 0 && function(rr, Lr, tr) {
-               const pr = vr(Lr),
-                 sr = pr / 2,
-                 Kr = rr => rr.width > 0 && rr.height > 0,
-                 Cr = tr.map((rr => ({
-                   x: rr.x + sr,
-                   y: rr.y + sr,
-                   width: rr.width - pr,
-                   height: rr.height - pr
-                 }))).filter(Kr);
-               if (0 === Cr.length) return;
- ... (25 more removed lines; see GitHub link above)
+             for (let yU = 0; yU < UU; yU++) oU.push({
+               name: `skele${yU}`,
+               type: "highp vec3"
+             });
+             return oU
+           }(this.skeleLen), "vertex", UU)
+         },
+         bind(UU) {
+           for (let oU = 0; oU < this.skeleLen; oU++) UU.updateVector3(`skele${oU}`, TU.nT(this.skele, 3 * oU))
+         },
+         uniformsVersion() {
+           return this.bonesVersion
+         },
+         getCustomCode(UU, oU) {
+           return "vertex" !== UU ? null : {
+             CUSTOM_VERTEX_DEFINITIONS: MU(oU),
+ ... (2 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1162-L1163` → after: `L507-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L507-L508) · [Before (L1162-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1162-L1163)

```diff
-       }
-     }
+       };
+     (0, VU.m)(hU)
```

#### 53. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1165` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L510) · [Before (L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1165)

```diff
-   38150: (rr, Lr, tr) => {
+   41689: (UU, oU, yU) => {
```

#### 54. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1169-L1174` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L513) · [Before (L1169-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1169-L1174)

```diff
-       h: () => er,
-       i: () => lr,
-       k: () => cr,
-       o: () => gr,
-       r: () => yr,
-       u: () => Br
+       h: () => TU
```

#### 55. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1176-L1187` → after: `L515-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L515-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L515-L527) · [Before (L1176-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1176-L1187)

```diff
-     var pr = tr(655),
-       sr = tr(375),
-       Kr = tr(2377),
-       Cr = tr(38154);
-     const br = {
-         DEFAULT_FONT_SIZE: 47,
-         DEFAULT_SUBTITLE_FONT_SIZE: 30,
-         HORIZONTAL_PADDING: 30,
-         VERTICAL_PADDING: 22,
-         TEXT_SHADOW_WIDTH: 2,
-         LINE_SPACING: 8,
-         EFFECT_ICON_SIZE: 70
+     var qU = yU(40098),
+       RU = yU(40202),
+       DU = yU(40100),
+       VU = yU(40111);
+     const kU = "bloxdTextLodBias",
+       MU = [{
+         name: kU,
+         type: "float"
+       }],
+       ZU = "bloxdTextSample",
+       nU = {
+         planes: -.5,
+         boards: -.5
```

#### 56. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1189-L1266` → after: `L529-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L529-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L529-L547) · [Before (L1189-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1189-L1266)

```diff
-       kr = 41,
-       Sr = br.DEFAULT_FONT_SIZE + br.VERTICAL_PADDING / 2;
- 
-     function Rr(rr) {
-       return `bolder ${rr}px 'Jetbrains Mono'`
-     }
- 
-     function Nr(rr) {
-       return "object" === typeof rr && null !== rr
-     }
- 
-     function yr(rr, Lr) {
-       const tr = "number" === typeof rr ? rr : "string" === typeof rr ? Number(rr.replace("px", "")) : NaN;
-       return Number.isFinite(tr) && tr > 0 ? tr : Lr
-     }
- 
- ... (62 more removed lines; see GitHub link above)
+       TU = {
+         name: "TextSampler",
+         className: "TextSamplerMaterialPlugin",
+         priority: 60,
+         defines: () => (0, qU.d)("TEXT_SAMPLER"),
+         getUniforms: UU => (0, RU.d)(MU, "fragment", UU),
+         bind(UU) {
+           UU.updateFloat(kU, this.lodBias)
+         },
+         uniformsVersion: () => 0,
+         getCustomCode(UU, oU) {
+           if ("fragment" !== UU) return null;
+           const yU = (0, DU.K)(oU, `vec4 ${ZU}(sampler2D s, vec2 uv, float bias)`, `fn ${ZU}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
+             qU = (0, DU.K)(oU, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
+             RU = `${(0,DU.V)(oU,"vDiffuseUV")} + uvOffset`,
+             VU = (0, DU.K)(oU, `${ZU}(diffuseSampler, ${RU}, ${(0,DU.Hb)(oU,kU)})`, `${ZU}(diffuseSampler, diffuseSamplerSampler, ${RU}, ${(0,DU.Hb)(oU,kU)})`);
+ ... (3 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1306-L1347` → after: `L551-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L551-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L551-L572) · [Before (L1306-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1306-L1347)

```diff
-       let pr = 0;
-       for (const Cr of rr) pr = Math.max(pr, wr(Cr));
-       const sr = [];
-       let Kr = vr(void 0, rr[0]);
-       for (let Cr = 0; Cr < rr.length; Cr++) {
-         const pr = Kr;
-         Kr += xr(rr[Cr], Lr, tr), Kr += vr(rr[Cr], rr[Cr + 1]), sr.push({
-           x: pr,
-           width: Kr - pr
-         })
-       }
-       return {
-         width: Kr,
-         height: pr + br.VERTICAL_PADDING,
-         sizes: sr
-       }
- ... (26 more removed lines; see GitHub link above)
+     (0, VU.m)(TU)
+   },
+   44484: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       CapeMaterialPlugin: () => eU,
+       HueTintMaterialPlugin: () => lU,
+       LifeformMaterialPlugin: () => sU,
+       OverlayMaterialPlugin: () => rU
+     });
+     var qU = yU(44490),
+       RU = yU(40955);
+     class DU extends((0, qU.i)(RU.e)) {}(0, qU.k)(RU.e, DU);
+     var VU = yU(40214);
+     class kU extends((0, qU.i)(VU.h)) {}(0, qU.k)(VU.h, kU);
+     var MU = yU(40764);
+     class ZU extends((0, qU.i)(MU.e)) {}(0, qU.k)(MU.e, ZU);
+ ... (6 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1349-L1364` → after: `L574-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L574-L575) · [Before (L1349-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1349-L1364)

```diff
-       if ("rank" === rr.kind) {
-         const Cr = null !== Br && void 0 !== Br ? Br : xr(rr, Nr, yr);
-         return function(rr, Lr, tr, sr, Cr, br, Rr) {
-           var Nr, yr;
-           const {
-             rank: qr
-           } = rr;
-           if (qr.icon === pr.t) return void(0, Kr.g)(br, Lr, tr + (Cr - Sr) / 2, Sr);
-           br.fillStyle = qr.mainRGB, br.fillRect(Lr, tr, sr, Cr);
-           const Br = Rr.rankIcon(qr.icon);
-           if (!Br) return;
-           const ar = kr / Br.height,
-             er = Lr + (sr - Br.width * ar) / 2,
-             Zr = tr + (Cr - kr) / 2;
-           fr(br, new Path2D(Br.path), er, Zr, ar, (null === (Nr = qr.nameTag) || void 0 === Nr ? void 0 : Nr.iconRGB) || "white", (null === (yr = qr.nameTag) || void 0 === yr ? void 0 : yr.iconShadowRGB) || "black")
-         }(rr, Lr, tr, Cr, sr, Nr, yr), Cr
+       dispose(UU) {
+         (0, nU.k)(this._material), super.dispose(UU)
```

#### 59. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1366-L1398` → after: `L577-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L577-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L577-L590) · [Before (L1366-L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1366-L1398)

```diff
-       if (0 === rr.text.length) return 0;
-       const Zr = Rr(rr.size);
-       Nr.font = Zr;
-       const vr = null !== Br && void 0 !== Br ? Br : Nr.measureText(rr.text).width;
-       return function(rr, Lr, tr, pr, sr, Kr) {
-         const Cr = br.TEXT_SHADOW_WIDTH;
-         Kr.font = pr, Kr.fillStyle = "black";
-         for (const br of [-1, 1])
-           for (const pr of [-1, 1]) Kr.fillText(rr, Lr + Cr * br, tr + Cr * pr);
-         Kr.fillStyle = sr, Kr.fillText(rr, Lr, tr)
-       }(rr.text, Lr, tr + sr - br.VERTICAL_PADDING + 5, Zr, null !== (ar = rr.colour) && void 0 !== ar ? ar : "white", Nr), vr
-     }
- 
-     function lr(rr, Lr) {
-       for (const {
-           image: tr,
- ... (17 more removed lines; see GitHub link above)
+     }(0, qU.k)(hU.i, PU), (0, hU.l)({
+       disableUnusedSpecularTerm: qU.e,
+       isLightingDisabled: UU => UU instanceof TU.StandardMaterial && UU.disableLighting
+     });
+     var pU = yU(41689);
+     class mU extends((0, qU.i)(pU.h)) {}(0, qU.k)(pU.h, mU);
+     var CU = yU(41806),
+       wU = yU(40093),
+       KU = yU(41080),
+       FU = yU(40225);
+     class eU extends((0, qU.i)(CU.c)) {}(0, qU.k)(CU.c, eU);
+     class lU extends((0, qU.i)(wU.d)) {}(0, qU.k)(wU.d, lU);
+     class sU extends((0, qU.i)(KU.l)) {}(0, qU.k)(KU.l, sU);
+     class rU extends((0, qU.i)(FU.c)) {}(0, qU.k)(FU.c, rU)
```

#### 60. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1400` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L592) · [Before (L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1400)

```diff
-   38232: (rr, Lr, tr) => {
+   10633: (UU, oU, yU) => {
```

#### 61. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1402` → after: `L594-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L594-L595) · [Before (L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1402)

```diff
-       e: () => Qr,
+       c: () => RU,
+       g: () => VU,
```

#### 62. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1404-L1410` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L597) · [Before (L1404-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1404-L1410)

```diff
-       j: () => Xr,
-       n: () => hr,
-       q: () => mr,
-       t: () => Gr,
-       v: () => KL,
-       y: () => Mr,
-       z: () => dr
+       m: () => MU
```

#### 63. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1412-L1481` → after: `L599-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L599-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L599-L601) · [Before (L1412-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1412-L1481)

```diff
-     var pr = tr(5598),
-       sr = tr(5618),
-       Kr = tr(35955),
-       Cr = tr(4846),
-       br = tr(4839),
-       kr = tr(1571),
-       Sr = tr(38138),
-       Rr = tr(107),
-       Nr = tr(1399),
-       yr = tr(38162),
-       qr = tr(38235),
-       Br = tr(38242),
-       ar = tr(9587),
-       er = tr(9021),
-       Zr = tr(9198),
-       vr = tr(9290),
- ... (54 more removed lines; see GitHub link above)
+     var qU = yU(28);
+     const RU = "touchSprintChanged";
+     let DU = !0;
```

#### 64. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1541` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L608) · [Before (L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1541)

```diff
-       Object.assign(Pr, rr), Pr.loadsFontRest && hr.loadRest(), Mr(!1)
+       UU !== DU && (DU = UU, qU.m.MT(RU, UU))
```

#### 65. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1544-L1670` → after: `L611-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L611-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L611-L612) · [Before (L1544-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1544-L1670)

```diff
-     function Gr(rr) {
-       rr !== or && (or = rr, Mr())
-     }
- 
-     function Qr(rr) {
-       if ("none" === Ar || null === rr) return;
-       rr(Jr, "all" === Ar ? 0 : Wr, new Uint8Array(0)) && (Ar = "none")
-     }
-     const Vr = new Map,
-       zr = new Map;
- 
-     function Ur(rr, Lr, tr) {
-       var pr;
-       const sr = tr ? `${rr}#${tr.join(",")}` : rr,
-         Kr = Vr.get(sr);
-       if (Kr) return Kr.image;
- ... (111 more removed lines; see GitHub link above)
+     function MU(UU, oU) {
+       return null !== UU && null !== oU && UU > oU
```

#### 66. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1678` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L615) · [Before (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1678)

```diff
-   43730: (rr, Lr, tr) => {
+   44490: (UU, oU, yU) => {
```

#### 67. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1684-L1698` → after: `L621-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L621-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L621-L635) · [Before (L1684-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1684-L1698)

```diff
-     var pr = tr(43050),
-       sr = tr(43736),
-       Kr = tr(43779),
-       Cr = tr(43740),
-       br = tr(40057),
-       kr = tr(40065),
-       Sr = tr(40070),
-       Rr = tr(40075),
-       Nr = tr(39519),
-       yr = tr(39474),
-       qr = tr(39483),
-       Br = tr(43747),
-       ar = tr(39439),
-       er = tr(39457),
-       Zr = tr(39423);
+     var qU = yU(43636),
+       RU = yU(44494),
+       DU = yU(44540),
+       VU = yU(44497),
+       kU = yU(40736),
+       MU = yU(40745),
+       ZU = yU(40748),
+       nU = yU(40755),
+       TU = yU(40192),
+       hU = yU(40145),
+       PU = yU(40151),
+       pU = yU(44503),
+       mU = yU(40111),
+       CU = yU(40134),
+       wU = yU(40100);
```

#### 68. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1704` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L641) · [Before (L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1704)

```diff
-         xN: rr
+         mT: UU
```

#### 69. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1709` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L646) · [Before (L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1709)

```diff
-       const Lr = class extends Br.d {
+       const oU = class extends pU.b {
```

#### 70. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1711-L1712` → after: `L648-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L648-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L648-L649) · [Before (L1711-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1711-L1712)

```diff
-             const pr = (0, er.db)(Lr),
-               sr = pr && (0, er.B)(pr, rr.name);
+             const qU = (0, CU.fb)(oU),
+               RU = qU && (0, CU.t)(qU, UU.name);
```

#### 71. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1714` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L651) · [Before (L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1714)

```diff
-             super(Lr, rr.name, rr.priority, sr ? sr.defines : rr.defines(...Cr), !1), this.featureState = void 0, this.featureState = tr, this._pluginManager._addPlugin(this), this._enable(!0), (0, er.E)(this._material, rr, this.featureState, this._pluginDefineNames)
+             super(oU, UU.name, UU.priority, RU ? RU.defines : UU.defines(...VU), !1), this.featureState = void 0, this.featureState = yU, this._pluginManager._addPlugin(this), this._enable(!0), (0, CU.v)(this._material, UU, this.featureState, this._pluginDefineNames)
```

#### 72. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1720` → after: `L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L657) · [Before (L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1720)

```diff
-             return rr === Zr.d.GLSL || rr === Zr.d.WGSL
+             return UU === wU.c.GLSL || UU === wU.c.WGSL
```

#### 73. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1723-L1724` → after: `L660-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L660-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L660-L661) · [Before (L1723-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1723-L1724)

```diff
-         tr = (0, ar.i)(rr);
-       for (const [pr, sr] of Object.entries(ar.d)) {
+         yU = (0, mU.g)(UU);
+       for (const [qU, RU] of Object.entries(mU.b)) {
```

#### 74. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1737-L1740` → after: `L674-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L674-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L674-L677) · [Before (L1737-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1737-L1740)

```diff
-     class xr extends(wr(br.c)) {}
-     var jr = tr(42601),
-       gr = tr(43750),
-       cr = tr(43759);
+     class eU extends(FU(kU.e)) {}
+     var lU = yU(43215),
+       sU = yU(44511),
+       rU = yU(44520);
```

#### 75. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1743` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L680) · [Before (L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1743)

```diff
-       return (0, cr.i)(tr, Lr.urls, (() => async function(rr, Lr, tr) {
+       return (0, rU.g)(yU, oU.urls, (() => async function(UU, oU, yU) {
```

#### 76. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1751` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L688) · [Before (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1751)

```diff
-             pixels: Cr && Cr.byteLength === pr * pr * Kr * 4 ? Cr : null !== (sr = fr.get(rr.getInternalTexture())) && void 0 !== sr ? sr : rr._readPixelsSync(),
+             pixels: VU && VU.byteLength === qU * qU * DU * 4 ? VU : null !== (RU = OU.get(UU.getInternalTexture())) && void 0 !== RU ? RU : UU._readPixelsSync(),
```

#### 77. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1754` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L691) · [Before (L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1754)

```diff
-         })), Kr = Math.min(tr.zB().getCaps().texture2DArrayMaxLayerCount, 256), br = (0, cr.e)(sr, pr, Kr).map((rr => {
+         })), DU = Math.min(yU.Ep().getCaps().texture2DArrayMaxLayerCount, 256), kU = (0, rU.c)(RU, qU, DU).map((UU => {
```

#### 78. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1760` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L697) · [Before (L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1760)

```diff
-             atlas: new gr.e(Lr, pr, pr, sr, jr.e.TEXTUREFORMAT_RGBA, tr, !0, !1, Cr.b.NEAREST_NEAREST_MIPLINEAR),
+             atlas: new sU.d(oU, qU, qU, RU, lU.b.TEXTUREFORMAT_RGBA, yU, !0, !1, VU.c.NEAREST_NEAREST_MIPLINEAR),
```

#### 79. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1767` → after: `L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L704) · [Before (L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1767)

```diff
-             const tr = Lr.createRawTexture(new Uint8Array(4), 1, 1, jr.e.TEXTUREFORMAT_RGBA, !1, !1, Cr.b.NEAREST_SAMPLINGMODE);
+             const yU = oU.createRawTexture(new Uint8Array(4), 1, 1, lU.b.TEXTUREFORMAT_RGBA, !1, !1, VU.c.NEAREST_SAMPLINGMODE);
```

#### 80. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1769` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L706) · [Before (L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1769)

```diff
-           }(pr, tr.zB()), fr.set(pr, sr[Lr].pixels))
+           }(qU, yU.Ep()), OU.set(qU, RU[oU].pixels))
```

#### 81. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1774` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L711) · [Before (L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1774)

```diff
-     var ur = tr(40080);
+     var JU = yU(40762);
```

#### 82. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1780` → after: `L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L717) · [Before (L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1780)

```diff
-               console.error(`Failed to build the texture arrays, at atlas ${Lr}`, rr)
+               console.error(`Failed to build the texture arrays, at atlas ${oU}`, UU)
```

#### 83. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1783` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L720) · [Before (L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1783)

```diff
-         })), (0, ur.h)(Lr, rr.shaderLanguage)
+         })), (0, JU.m)(oU, UU.shaderLanguage)
```

#### 84. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1792` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L729) · [Before (L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1792)

```diff
-         if (!tr.useWebGL2) return void(0, ur.e)(this._material, tr, Lr, pr, Math.round(sr / pr), Kr);
+         if (!yU.useWebGL2) return void(0, JU.f)(this._material, yU, oU, qU, Math.round(RU / qU), DU);
```

#### 85. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1794-L1807` → after: `L731-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L731-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L731-L744) · [Before (L1794-L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1794-L1807)

```diff
-         const Cr = await lr(this.mirrors, tr.sources, this._material.rM());
-         (0, ur.d)(this._material, tr, Cr, pr, Kr)
-       }
-     }
-     var Er = tr(43761),
-       Yr = tr(43092),
-       Fr = tr(39277),
-       ir = tr(43767),
-       nr = tr(43195),
-       Dr = tr(43079),
-       Tr = tr(43712),
-       Jr = tr(39726),
-       Wr = tr(43774);
-     class Pr extends Er.e {
+         const VU = await aU(this.mirrors, yU.sources, this._material.iW());
+         (0, JU.e)(this._material, yU, VU, qU, DU)
+       }
+     }
+     var YU = yU(44525),
+       QU = yU(43673),
+       AU = yU(39972),
+       HU = yU(44529),
+       bU = yU(43790),
+       xU = yU(43668),
+       NU = yU(44469),
+       zU = yU(40389),
+       vU = yU(44538);
+     class tU extends YU.b {
```

#### 86. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1817-L1820` → after: `L754-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L754-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L754-L757) · [Before (L1817-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1817-L1820)

```diff
-       Mesh: ir.c,
-       TransformNode: Tr.e,
-       BN: Er.e,
-       VertexBuffer: Er.f,
+       Mesh: HU.d,
+       TransformNode: NU.d,
+       ZT: YU.b,
+       VertexBuffer: YU.d,
```

#### 87. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1822` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L759) · [Before (L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1822)

```diff
-       ra: Fr.ra,
+       cp: AU.cp,
```

#### 88. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1824-L1825` → after: `L761-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L761-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L761-L762) · [Before (L1824-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1824-L1825)

```diff
-       SubMesh: Dr.e,
-       VertexData: nr.b,
+       SubMesh: xU.d,
+       VertexData: bU.e,
```

#### 89. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1827-L1828` → after: `L764-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L764-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L764-L765) · [Before (L1827-L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1827-L1828)

```diff
-       meshFromArrays: Wr.h,
-       plainMeshFromArrays: Wr.i
+       meshFromArrays: vU.e,
+       plainMeshFromArrays: vU.g
```

#### 90. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1830-L1832` → after: `L767-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L767-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L767-L769) · [Before (L1830-L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1830-L1832)

```diff
-     (0, Jr.i)(or);
-     var Or = tr(39559);
-     class Ar extends(wr(Rr.k)) {
+     (0, zU.g)(gU);
+     var LU = yU(40229);
+     class IU extends(FU(nU.h)) {
```

#### 91. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1838-L1839` → after: `L775-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L775-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L775-L776) · [Before (L1838-L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1838-L1839)

```diff
-           const pr = (0, er.db)(rr);
-           pr && (pr.disableLighting = !0, (0, er.bb)(pr))
+           const qU = (0, CU.fb)(UU);
+           qU && (qU.disableLighting = !0, (0, CU.eb)(qU))
```

#### 92. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1843` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L780) · [Before (L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1843)

```diff
-         (0, Or.l)(this._material), super.dispose(rr)
+         (0, LU.k)(this._material), super.dispose(UU)
```

#### 93. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1855` → after: `L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L792) · [Before (L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1855)

```diff
-     }(0, Rr.g)({
+     }(0, nU.e)({
```

#### 94. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1858-L1861` → after: `L795-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L795-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L795-L798) · [Before (L1858-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1858-L1861)

```diff
-     var Ir = tr(39492),
-       Xr = tr(39742);
-     const Mr = new RegExp(`^#define ${Sr.c}\\s*$`, "m");
-     class hr extends(wr(Sr.h)) {
+     var jU = yU(40157),
+       SU = yU(40400);
+     const dU = new RegExp(`^#define ${ZU.d}\\s*$`, "m");
+     class uU extends(FU(ZU.k)) {
```

#### 95. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1863` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L800) · [Before (L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1863)

```diff
-         super(rr, Lr), this.oB = !1, Lr.ditherOnlyWhileFading && (Xr.d.add(rr), this.prewarmDitherTwins(rr))
+         super(UU, oU), this.Np = !1, oU.ditherOnlyWhileFading && (SU.e.add(UU), this.prewarmDitherTwins(UU))
```

#### 96. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1875` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L812) · [Before (L1875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1875)

```diff
-           Kr && !Mr.test(pr.defines) && rr.rM().onAfterRenderObservable.addOnce((() => {
+           DU && !dU.test(qU.defines) && UU.iW().onAfterRenderObservable.addOnce((() => {
```

#### 97. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1881-L1882` → after: `L818-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L818-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L818-L819) · [Before (L1881-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1881-L1882)

```diff
-         if (this.oB || rr.fn()) return !1;
-         const Lr = new Dr.e(0, 0, 0, 0, 0, rr, void 0, !1, !1);
+         if (this.Np || UU.FQ()) return !1;
+         const oU = new xU.d(0, 0, 0, 0, 0, UU, void 0, !1, !1);
```

#### 98. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1892` → after: `L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L829) · [Before (L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1892)

```diff
-         this.oB = !0, super.dispose(rr)
+         this.Np = !0, super.dispose(UU)
```

#### 99. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1895` → after: `L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L832) · [Before (L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1895)

```diff
-     class mr extends(wr(Nr.b)) {}
+     class XU extends(FU(TU.c)) {}
```

#### 100. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1901` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L838) · [Before (L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1901)

```diff
-     Qr(br.c, xr), Qr(kr.i, Hr), Qr(Sr.h, hr), Qr(Rr.k, Ar), Qr(Nr.b, mr), (0, yr.e)({
+     WU(kU.e, eU), WU(MU.i, GU), WU(ZU.k, uU), WU(nU.h, IU), WU(TU.c, XU), (0, hU.e)({
```

#### 101. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1904` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L841) · [Before (L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1904)

```diff
-         return (0, Ir.l)(rr, tr), tr.detailMap._pluginDefineNames
+         return (0, jU.r)(UU, yU), yU.detailMap._pluginDefineNames
```

#### 102. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1907` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L844) · [Before (L1907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1907)

```diff
-         (0, Ir.P)(rr.mirror, Lr, tr)
+         (0, jU.X)(UU.mirror, oU, yU)
```

#### 103. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1911` → after: `L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L848) · [Before (L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1911)

```diff
-         if (!pr) throw new Error(`${Lr.feature.name} has no plugin class (registerPluginClass)`);
+         if (!qU) throw new Error(`${oU.feature.name} has no plugin class (registerPluginClass)`);
```

#### 104. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1924-L1925` → after: `L861-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L861-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L861-L862) · [Before (L1924-L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1924-L1925)

```diff
-           const tr = new Cr.b(pr, Lr, sr, Kr, br);
-           return Object.assign(tr, Sr), void(0, qr.G)(rr, tr)
+           const yU = new VU.c(qU, oU, RU, DU, kU);
+           return Object.assign(yU, ZU), void(0, PU.I)(UU, yU)
```

#### 105. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1930` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L867) · [Before (L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1930)

```diff
-               Lr(new Error(`${kr.context}: ${(null===tr||void 0===tr?void 0:tr.message)||rr||"Failed to load texture"}`))
+               oU(new Error(`${MU.context}: ${(null===yU||void 0===yU?void 0:yU.message)||UU||"Failed to load texture"}`))
```

#### 106. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1947-L1948` → after: `L884-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L884-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L884-L885) · [Before (L1947-L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1947-L1948)

```diff
-           Zr = new Cr.b(null, Lr, er);
-         Ir.p.set(Zr, Nr), Object.assign(Zr, Sr), Zr.updateURL(pr, Br);
+           wU = new VU.c(null, oU, CU);
+         jU.v.set(wU, TU), Object.assign(wU, ZU), wU.updateURL(qU, pU);
```

#### 107. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1950` → after: `L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L887) · [Before (L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1950)

```diff
-         vr && (vr.label = ar), rr.uvSet = Zr.coordinatesIndex, rr.matrix.set((0, Ir.G)(Zr)), (0, qr.G)(rr, Zr)
+         KU && (KU.label = mU), UU.uvSet = wU.coordinatesIndex, UU.matrix.set((0, jU.Q)(wU)), (0, PU.I)(UU, wU)
```

#### 108. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1961-L1964` → after: `L898-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L898-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L898-L901) · [Before (L1961-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1961-L1964)

```diff
-         } = rr.sampler, Rr = Sr === (0, qr.w)(br) ? null : () => {
-           (0, Ir.F)(Nr, Sr)
-         }, Nr = new sr.b(pr, Lr, null, br, Kr, Rr, null, (0, qr.s)(kr));
-         Nr.coordinatesMode = Cr.b.SKYBOX_MODE, (0, qr.G)(rr, Nr)
+         } = UU.sampler, nU = ZU === (0, PU.x)(kU) ? null : () => {
+           (0, jU.N)(TU, ZU)
+         }, TU = new RU.e(qU, oU, null, kU, DU, nU, null, (0, PU.v)(MU));
+         TU.coordinatesMode = VU.c.SKYBOX_MODE, (0, PU.I)(UU, TU)
```

#### 109. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1973` → after: `L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L910) · [Before (L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1973)

```diff
-           wrap: Rr = Cr.b.CLAMP_ADDRESSMODE
+           wrap: nU = VU.c.CLAMP_ADDRESSMODE
```

#### 110. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1975` → after: `L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L912) · [Before (L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1975)

```diff
-         const Nr = new Kr.b(Lr, {
+         const TU = new DU.d(oU, {
```

#### 111. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1980-L1981` → after: `L917-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L917-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L917-L918) · [Before (L1980-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1980-L1981)

```diff
-         const yr = (0, Ir.u)(Nr);
-         return (0, Ir.x)(yr, Nr), yr
+         const hU = (0, jU.D)(TU);
+         return (0, jU.F)(hU, TU), hU
```

#### 112. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1985` → after: `L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L922) · [Before (L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1985)

```diff
-   43774: (rr, Lr, tr) => {
+   44538: (UU, oU, yU) => {
```

#### 113. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1988-L1989` → after: `L925-L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L925-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L925-L926) · [Before (L1988-L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1988-L1989)

```diff
-       h: () => Nr,
-       i: () => yr
+       e: () => TU,
+       g: () => hU
```

#### 114. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1991-L1998` → after: `L928-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L928-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L928-L935) · [Before (L1991-L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L1991-L1998)

```diff
-     var pr = tr(43761),
-       sr = tr(42830),
-       Kr = tr(43092),
-       Cr = tr(43197),
-       br = tr(43767),
-       kr = tr(43195),
-       Sr = tr(39610);
-     class Rr extends Cr.b {
+     var qU = yU(44525),
+       RU = yU(43449),
+       DU = yU(43673),
+       VU = yU(43796),
+       kU = yU(44529),
+       MU = yU(43790),
+       ZU = yU(40270);
+     class nU extends VU.d {
```

#### 115. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2006` → after: `L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L943) · [Before (L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L2006)

```diff
-         (0, Sr.r)(rr), this.model = rr, null === (Lr = this.onLinked) || void 0 === Lr || Lr.call(this, rr)
+         (0, ZU.m)(UU), this.model = UU, null === (oU = this.onLinked) || void 0 === oU || oU.call(this, UU)
```

#### 116. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2033` → after: `L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L970) · [Before (L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L2033)

```diff
-         this.link(new Sr.i(rr, Lr, this.getTotalVertices(), new Float64Array(tr.VKr()), new Float64Array(pr.VKr())))
+         this.link(new ZU.d(UU, oU, this.getTotalVertices(), new Float64Array(yU.LVU()), new Float64Array(qU.LVU())))
```

#### 117. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2037-L2038` → after: `L974-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L974-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L974-L975) · [Before (L2037-L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L2037-L2038)

```diff
-         const Lr = new Rr(rr, this.rM()),
-           tr = this.zKr(void 0, !0);
+         const oU = new nU(UU, this.iW()),
+           yU = this.IVU(void 0, !0);
```

#### 118. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2053-L2054` → after: `L990-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L990-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L990-L991) · [Before (L2053-L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L2053-L2054)

```diff
-           const yr = rr.getIsInstanced() ? (tr instanceof Array ? 4 * tr.length : tr.byteLength) / Rr : this.getTotalVertices(),
-             qr = (0, sr.v)(tr, br, kr, Sr, Rr, yr, !0),
+           const hU = UU.getIsInstanced() ? (yU instanceof Array ? 4 * yU.length : yU.byteLength) / nU : this.getTotalVertices(),
+             PU = (0, RU.p)(yU, kU, MU, ZU, nU, hU, !0),
```

#### 119. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2063` → after: `L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L1000) · [Before (L2063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L2063)

```diff
-           Lr.setVerticesBuffer(new pr.f(this.zB(), qr, Kr, Br), yr)
+           oU.setVerticesBuffer(new qU.d(this.Ep(), PU, DU, pU), hU)
```

#### 120. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2068-L2070` → after: `L1005-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1005-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L1005-L1007) · [Before (L2068-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L2068-L2070)

```diff
-         const kr = rr[0].rM(),
-           Sr = new br.c(rr[0].name + "_merged", kr),
-           Nr = new Rr(Cr.b.RandomId(), kr, void 0, !1, Sr);
+         const MU = UU[0].iW(),
+           ZU = new kU.d(UU[0].name + "_merged", MU),
+           TU = new nU(VU.d.RandomId(), MU, void 0, !1, ZU);
```

#### 121. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2072` → after: `L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L1009) · [Before (L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L2072)

```diff
-           if (!br.c.MergeMeshes(rr, Lr, tr, Sr, sr, Kr)) return Sr.dispose(), null
+           if (!kU.d.MergeMeshes(UU, oU, yU, ZU, RU, DU)) return ZU.dispose(), null
```

#### 122. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2089` → after: `L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L1026) · [Before (L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L2089)

```diff
-         this.model && ((0, Sr.B)(this.model), this.model = null)
+         this.model && ((0, ZU.s)(this.model), this.model = null)
```

#### 123. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2094-L2095` → after: `L1031-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1031-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L1031-L1032) · [Before (L2094-L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L2094-L2095)

```diff
-       let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new br.c(rr, tr);
-       const sr = (0, Sr.n)(Lr),
+       let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new kU.d(UU, yU);
+       const RU = (0, ZU.j)(oU),
```

#### 124. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2103-L2105` → after: `L1040-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1040-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L1040-L1042) · [Before (L2103-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L2103-L2105)

```diff
-         ar = new kr.b;
-       ar.positions = Kr, ar.normals = null !== Nr && void 0 !== Nr ? Nr : null, ar.uvs = null !== yr && void 0 !== yr ? yr : null, ar.indices = qr;
-       const er = new Rr(Cr.b.RandomId(), tr, ar, !1, pr);
+         mU = new MU.e;
+       mU.positions = DU, mU.normals = null !== TU && void 0 !== TU ? TU : null, mU.uvs = null !== hU && void 0 !== hU ? hU : null, mU.indices = PU;
+       const CU = new nU(VU.d.RandomId(), yU, mU, !1, qU);
```

#### 125. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2116` → after: `L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L1053) · [Before (L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L2116)

```diff
-       const sr = new br.c(rr, tr),
+       const RU = new kU.d(UU, yU),
```

#### 126. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2123` → after: `L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L1060) · [Before (L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L2123)

```diff
-       return Object.assign(new kr.b, {
+       return Object.assign(new MU.e, {
```

#### 127. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2131` → after: `L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L1068) · [Before (L2131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L2131)

```diff
-   43759: (rr, Lr, tr) => {
+   44520: (UU, oU, yU) => {
```

#### 128. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2157-L2158` → after: `L1094-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1094-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L1094-L1095) · [Before (L2157-L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L2157-L2158)

```diff
-       e: () => pr,
-       i: () => Kr
+       c: () => qU,
+       g: () => DU
```

#### 129. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2164` → after: `L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L1101) · [Before (L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L2164)

```diff
-       const Cr = null !== (pr = sr.get(rr)) && void 0 !== pr ? pr : new Map;
+       const VU = null !== (qU = RU.get(UU)) && void 0 !== qU ? qU : new Map;
```

#### 130. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2166` → after: `L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/185.js#L1103) · [Before (L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/185.js#L2166)

```diff
-       const br = null !== (Kr = Cr.get(Lr[0])) && void 0 !== Kr ? Kr : [];
+       const kU = null !== (DU = VU.get(oU[0])) && void 0 !== DU ? DU : [];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/186.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/186.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f)

#### 1. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L4` → after: `L4-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L4-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L4-L20) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L4)

```diff
-   43716: (rr, Lr, tr) => {
+   42063: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => DU,
+       e: () => VU
+     });
+     var qU = yU(28);
+     let RU = !1;
+ 
+     function DU() {
+       return RU
+     }
+ 
+     function VU(UU) {
+       RU !== UU && (RU = UU, qU.m.MT("replayViewer|videoExportChanged"))
+     }
+   },
+ ... (1 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L8-L10` → after: `L24-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L24-L26) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L8-L10)

```diff
-       h: () => Nr,
-       j: () => Rr,
-       l: () => yr
+       k: () => ZU,
+       o: () => MU,
+       p: () => FU
```

#### 3. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L12-L15` → after: `L28-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L28-L30) · [Before (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L12-L15)

```diff
-     var pr = tr(1362),
-       sr = tr(3299),
-       Kr = tr(39367),
-       Cr = tr(39759);
+     var qU = yU(741),
+       RU = yU(2111),
+       DU = yU(6298);
```

#### 4. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L18` → after: `L33-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L33-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L33-L51) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L18)

```diff
-         this.pose = rr, this.nodes = void 0, this.nodes = rr.boneNames.map((rr => Lr.get(rr)))
+         this.width = UU, this.capacity = oU, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(UU * oU)
+       }
+       push(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const yU = this.data,
+           qU = this.next * this.width;
+         for (let RU = 0; RU < this.width; RU++) yU[qU + RU] = UU[oU + RU];
+         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
+       }
+       rows() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
+         const yU = [],
+           qU = (this.next - this.size + this.capacity) % this.capacity;
+         for (let RU = 0; RU < this.size; RU++) {
+           const DU = (qU + RU) % this.capacity * this.width;
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L20-L21` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L53-L54) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L20-L21)

```diff
-       write(rr) {
-         this.pose.pose(rr), (0, Cr.q)(this.pose, this.nodes)
+       lines() {
+         return this.rows().map((UU => UU.join(",")))
```

#### 6. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L26-L58` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L93) · [Before (L26-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L26-L58)

```diff
-       rr.unfreezeWorldMatrix();
-       for (const Lr of rr.getChildren()) kr(Lr)
-     }
-     async function Sr(rr, Lr, tr, pr) {
-       let {
-         keepTransforms: sr,
-         backFaceCulling: Cr
-       } = pr;
-       const br = await (0, Kr.n)(Lr, rr),
-         Sr = (0, Kr.g)(null !== tr && void 0 !== tr ? tr : Lr, rr, void 0, Cr);
-       (0, Kr.r)(br, Sr, {
-         keepTransforms: sr,
-         backFaceCulling: Cr,
-         onProcessedMesh: Lr => {
-           rr.mKr(Lr, !1), Lr.isVisible = !1
-         }
- ... (17 more removed lines; see GitHub link above)
+       return "js" === UU ? nU.jsClient : nU.wasmClient
```

#### 7. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L61-L62` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L96-L97) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L61-L62)

```diff
-       constructor(rr, Lr, tr) {
-         this.Se = rr, this.thinInstMgr = Lr, this.XM = tr, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
+       constructor() {
+         this.steps = new VU(kU, TU), this.events = new VU(PU.length, TU), this.frames = new VU(pU.length, TU), this.cameraSets = new VU(DU.f, 256), this.changes = new VU(CU.length, 256)
```

#### 8. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L64-L83` → after: `L99-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L99-L102) · [Before (L64-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L64-L83)

```diff
-       loadModel(rr, Lr, tr) {
-         const pr = (0, Kr.k)(rr, Lr);
-         return pr in this.modelCache || (this.modelCache[pr] = (async () => {
-           try {
-             const pr = Nr(await Sr(this.Se, rr, Lr, {
-                 keepTransforms: void 0 !== tr,
-                 backFaceCulling: !1
-               })),
-               sr = void 0 === tr ? null : (0, Cr.m)(tr, (rr => {
-                 const Lr = pr.get(rr);
-                 return Lr ? (0, Cr.j)(Lr) : null
-               }));
-             return {
-               nodesByName: pr,
-               bones: null === sr ? null : new br(sr, pr)
-             }
- ... (4 more removed lines; see GitHub link above)
+     }
+     const FU = new class {
+       constructor() {
+         this.rings = null, this.sample = new Float64Array(PU.length), this.startedClient = null, this.startedAtMs = 0
```

#### 9. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L85` → after: `L104-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L104-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L104-L116) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L85)

```diff
-       async update(rr, Lr) {
+       get client() {
+         return this.startedClient
+       }
+       start(UU, oU) {
+         this.startedClient = UU, this.startedAtMs = performance.now(), null !== this.rings ? this.change(wU(UU)) : oU && this.allocate()
+       }
+       lockGained() {
+         this.allocate(), this.change(nU.lockGained)
+       }
+       allocate() {
+         null === this.rings && (this.rings = new KU, null !== this.startedClient && this.changeAt(this.startedAtMs, wU(this.startedClient), 1))
+       }
+       step(UU, oU) {
```

#### 10. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L87-L112` → after: `L118-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L118-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L118-L162) · [Before (L87-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L87-L112)

```diff
-         const {
-           thinInstMgr: Kr,
-           XM: Cr
-         } = this;
-         this.cosmeticNames[rr] = Lr;
-         const br = this.attachmentsByType[rr];
-         if (br)
-           for (const {
-               mesh: sr,
-               destNode: Sr,
-               bones: Nr
-             }
-             of br) {
-             null !== Nr && (0, pr.hb)(this.shownBones, Nr), Rr(sr, !1);
-             const rr = Kr.getNamedNode(Cr, Sr);
-             Kr.detachTransformNodeIfFound(sr, Cr, rr)
- ... (10 more removed lines; see GitHub link above)
+         UU[oU + 6] !== MU.bC && (null === (yU = this.rings) || void 0 === yU || yU.steps.push(UU, oU))
+       }
+       cameraSet(UU, oU) {
+         var yU;
+         null === (yU = this.rings) || void 0 === yU || yU.cameraSets.push(UU, oU)
+       }
+       mouseMove(UU, oU) {
+         const yU = this.rings;
+         if (null === yU) return;
+         const qU = this.sample;
+         qU[0] = UU.timeStamp, qU[1] = performance.now(), qU[2] = UU.movementX, qU[3] = UU.movementY, qU[4] = oU ? 1 : 0, yU.events.push(qU)
+       }
+       frame(UU, oU, yU, qU) {
+         const RU = this.rings;
+         if (null === RU || qU === ZU.none) return;
+         const DU = this.sample;
+ ... (29 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L114-L121` → after: `L164-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L164-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L164-L189) · [Before (L114-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L114-L121)

```diff
-             if (this.cosmeticNames[rr] !== Lr) return;
-             const sr = tr.nodesByName.get(pr.modelNode);
-             sr ? (yr(sr, pr, Kr, Cr), this.attachmentsByType[rr].push({
-               mesh: sr,
-               destNode: pr.destNode,
-               bones: tr.bones
-             }), null !== tr.bones && this.shownBones.push(tr.bones)) : console.error(`Preview attachment node ${pr.modelNode} not found in ${pr.modelGlb}`)
-           }
+           };
+         return {
+           version: qU.d,
+           client: null !== (yU = this.startedClient) && void 0 !== yU ? yU : "not started",
+           savedAt: (new Date).toISOString(),
+           savedAtMs: UU,
+           keptMs: 6e4,
+           page: window.location.href,
+           userAgent: navigator.userAgent,
+           devicePixelRatio: window.devicePixelRatio,
+           screen: {
+             width: window.screen.width,
+             height: window.screen.height
+           },
+           Cw: null !== document.pointerLockElement,
+           visibility: document.visibilityState,
+ ... (10 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L123-L124` → after: `L191-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L191-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L191-L195) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L123-L124)

```diff
-       writePoses(rr) {
-         for (const Lr of this.shownBones) Lr.write(rr)
+       save(UU) {
+         const oU = JSON.stringify(this.toJson(performance.now(), UU));
+         (0, RU.d)(new Blob([oU], {
+           type: "application/json"
+         }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
```

#### 13. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L128` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L199) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L128)

```diff
-   43676: (rr, Lr, tr) => {
+   39198: (UU, oU, yU) => {
```

#### 14. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L130-L132` → after: `L201-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L201-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L201-L205) · [Before (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L130-L132)

```diff
-       openMobLineupPreview: () => hr,
-       openMobPreview: () => Mr,
-       openPetPreview: () => mr
+       LOOK_DEBUG_HEADER: () => nU,
+       endLookDebugTake: () => wU,
+       noteLookDroppedCopy: () => KU,
+       saveLookCapture: () => FU,
+       startLookDebug: () => CU
```

#### 15. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L134-L215` → after: `L207-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L207-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L207-L213) · [Before (L134-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L134-L215)

```diff
-     var pr = tr(42601),
-       sr = tr(42860),
-       Kr = tr(43684),
-       Cr = tr(39402),
-       br = tr(39277),
-       kr = tr(43027),
-       Sr = tr(43712),
-       Rr = tr(40730),
-       Nr = tr(39365),
-       yr = tr(39341),
-       qr = tr(39270),
-       Br = tr(40630),
-       ar = tr(40623),
-       er = tr(40324),
-       Zr = tr(39367),
-       vr = tr(2600),
- ... (66 more removed lines; see GitHub link above)
+     var qU = yU(6298),
+       RU = yU(4308),
+       DU = yU(2298);
+     const VU = new Map(Object.entries(qU.k).map((UU => {
+       let [oU, yU] = UU;
+       return [yU, oU]
+     })));
```

#### 16. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L218-L220` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L216) · [Before (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L218-L220)

```diff
-       return Dr[rr] ??= (0, er.t)(rr, Jr().Se, !0).catch((Lr => {
-         throw delete Dr[rr], Lr
-       })), Dr[rr]
+       return (0, DU.D)(UU).toFixed(1)
```

#### 17. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L223-L231` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L219-L220) · [Before (L223-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L223-L231)

```diff
-     function Pr(rr) {
-       let Lr = Tr.get(rr);
-       return Lr || (Lr = fr.x[rr].loadModel(Jr().Se, !1).then((rr => (rr.UH(!1), rr)), (Lr => {
-         throw Tr.delete(rr), Lr
-       })), Tr.set(rr, Lr)), Lr
-     }
- 
-     function or() {
-       return 2 * Hr * Math.tan(Jr().camera.fov / 2)
+     function MU(UU, oU) {
+       return `camera set by ${VU.get(UU[oU+1])}: heading ${`${kU(UU[oU+2])} -> ${kU(UU[oU+4])}`} deg, pitch ${`${kU(UU[oU+3])} -> ${kU(UU[oU+5])}`} deg, at ${UU[oU].toFixed(1)} ms`
```

#### 18. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L235-L313` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L226) · [Before (L235-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L235-L313)

```diff
-       var Lr, tr, pr;
-       let {
-         mobType: sr,
-         variation: Kr,
-         animation: Cr
-       } = rr, kr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, xr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const jr = null !== (Lr = null === kr || void 0 === kr ? void 0 : kr.size) && void 0 !== Lr ? Lr : 1,
-         Hr = null !== (tr = null === kr || void 0 === kr ? void 0 : kr.cosmetics) && void 0 !== tr ? tr : [],
-         Fr = null !== (pr = null === kr || void 0 === kr ? void 0 : kr.kY) && void 0 !== pr ? pr : null;
-       let ir = !1,
-         nr = null,
-         Dr = null;
-       const {
-         engine: Tr,
-         Se: Or
-       } = Jr(), Ar = Or.onBeforeRenderObservable.add((() => {
- ... (63 more removed lines; see GitHub link above)
+       return Number.isFinite(UU) ? String(Math.round(10 * UU) / 10) : String(UU)
```

#### 19. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L317-L343` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L230) · [Before (L317-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L317-L343)

```diff
-       let {
-         mobType: Lr,
-         variation: tr,
-         metaInfo: pr,
-         tamed: sr
-       } = rr, Kr = !1, Cr = null, br = 0;
-       const kr = (0, vr.g)(),
-         Sr = kr.PN.YM,
-         Rr = rr => {
-           br += ir * (rr / 1e3) % (2 * Math.PI), Sr.setRotationEulerY(Cr, br)
-         };
-       return Wr(Lr).then((rr => {
-         if (Kr) return;
-         Cr = (0, er.h)(Lr, Fr, !0, !0), Sr.setPosition(Cr, 0, -Fr, 0), rr.meshApi.updateVariation(Cr, Lr, tr);
-         const br = {
-           wool: "Sheared" !== pr,
- ... (11 more removed lines; see GitHub link above)
+       return Number.isFinite(UU) ? UU.toFixed(1) : String(UU)
```

#### 20. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L346-L355` → after: `L233-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L233-L234) · [Before (L346-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L346-L355)

```diff
-       constructor(rr, Lr) {
-         this.place = Lr, this.remove = null;
-         const {
-           engine: tr,
-           Se: pr,
-           canvas: sr
-         } = Jr();
-         rr.appendChild(sr), tr.resize(), tr.runRenderLoop((() => {
-           pr.render()
-         }))
+       constructor() {
+         this.frames = 0, this.looked = 0, this.idle = 0, this.UW = 0, this.pastLimit = 0, this.lockSkips = 0, this.bC = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L357-L359` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L236-L237) · [Before (L357-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L357-L359)

```diff
-       show(rr) {
-         var Lr;
-         null === (Lr = this.remove) || void 0 === Lr || Lr.call(this), this.remove = this.place(rr)
+       moved() {
+         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.UW > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 22. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L361-L366` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L239-L240) · [Before (L361-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L361-L366)

```diff
-       resize(rr, Lr) {
-         const {
-           engine: tr,
-           canvas: pr
-         } = Jr();
-         pr.width = rr, pr.height = Lr, tr.resize()
+       unlooked() {
+         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
```

#### 23. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L368-L370` → after: `L242-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L242-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L242-L246) · [Before (L368-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L368-L370)

```diff
-       close() {
-         var rr;
-         Jr().engine.stopRenderLoop(), null === (rr = this.remove) || void 0 === rr || rr.call(this), this.remove = null
+       inputWorthLogging() {
+         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
+       }
+       hasEvent() {
+         return this.UW > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 24. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L374-L378` → after: `L250-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L250-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L250-L317) · [Before (L374-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L374-L378)

```diff
-       constructor(rr) {
-         this.preview = void 0, this.view = {
-           figures: [],
-           shown: []
-         }, this.aspect = 1, this.placed = [], this.preview = new Ir(rr, (() => () => {}))
+       constructor() {
+         var UU = this;
+         this.topicOn = (0, RU.n)("look"), this.remote = (0, RU.q)(), this.tally = new PU, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(oU) {
+           let yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+           if (ZU.p.step(oU, yU), !UU.topicOn) return;
+           const qU = oU[yU],
+             RU = oU[yU + 1],
+             DU = oU[yU + 2],
+             VU = oU[yU + 3],
+             kU = oU[yU + 4],
+             MU = oU[yU + 5],
+             nU = oU[yU + 6],
+             PU = oU[yU + 7],
+             pU = oU[yU + 8],
+             mU = oU[yU + 9],
+             CU = UU.tally;
+ ... (52 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L380-L381` → after: `L319-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L319-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L319-L336) · [Before (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L380-L381)

```diff
-       show(rr) {
-         rr.figures !== this.view.figures && this.preload(rr.figures), this.view = rr, this.place()
+       start(UU, oU) {
+         if (ZU.p.start(UU, null !== document.pointerLockElement), this.takes = oU, this.topicOn) {
+           const {
+             screen: oU
+           } = window;
+           (0, RU.j)("look", `start: ${UU} client, dpr ${window.devicePixelRatio}, screen ${oU.width}x${oU.height}, pointer lock ${document.pointerLockElement?"AZ":"free"}`)
+         }
+         if (!this.started) {
+           if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
+               capture: !0,
+               passive: !0
+             }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilityc … [truncated]
+             for (const UU of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(UU, this.onPointer, {
+               capture: !0,
+               passive: !0
+             });
+ ... (2 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L383-L384` → after: `L338-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L338-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L338-L340) · [Before (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L383-L384)

```diff
-       resize(rr, Lr) {
-         this.preview.resize(rr, Lr), this.aspect = rr / Lr, this.place()
+       outlier(UU) {
+         const oU = this.tally;
+         oU.outliers >= 20 ? oU.suppressed++ : (oU.outliers++, (0, RU.j)("look", UU))
```

#### 27. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L386-L389` → after: `L342-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L342-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L342-L344) · [Before (L386-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L386-L389)

```diff
-       close() {
-         this.preview.close();
-         for (const rr of this.placed) null === rr || void 0 === rr || rr.remove();
-         this.placed = []
+       eventOutlier(UU) {
+         const oU = this.tally;
+         oU.eventLines >= 10 ? oU.suppressed++ : (oU.eventLines++, (0, RU.j)("look", UU))
```

#### 28. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L391-L398` → after: `L346-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L346-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L346-L357) · [Before (L391-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L391-L398)

```diff
-       preload(rr) {
-         const Lr = () => {};
-         Wr("NPC").catch(Lr);
-         for (const {
-             kY: tr,
-             cosmetics: pr
-           }
-           of rr) null !== tr && Pr(tr).catch(Lr), gr(Jr().Se, pr).catch(Lr)
+       takeRecords() {
+         if (null === this.takes) return;
+         const UU = this.takes.look();
+         if (UU.length >= nU) {
+           this.counted(ZU.c.stepsLost, UU[0]), this.counted(ZU.c.droppedCopies, UU[1]);
+           for (let oU = nU; oU + ZU.g <= UU.length; oU += ZU.g) this.record(UU, oU)
+         }
+         const oU = this.takes.cameraSets();
+         if (oU.length >= qU.e) {
+           this.counted(ZU.c.cameraSetsLost, oU[0]);
+           for (let UU = qU.e; UU + qU.f <= oU.length; UU += qU.f) ZU.p.cameraSet(oU, UU), this.topicOn && (this.tally.cameraSets++, this.outlier(MU(oU, UU)))
+         }
```

#### 29. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L400-L417` → after: `L359-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L359-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L359-L369) · [Before (L400-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L400-L417)

```diff
-       place() {
-         const {
-           figures: rr,
-           shown: Lr
-         } = this.view, tr = rr.map(((tr, pr) => {
-           var sr;
-           const Kr = null !== (sr = this.placed[pr]) && void 0 !== sr ? sr : null;
-           if (!Lr[pr]) return null === Kr || void 0 === Kr || Kr.remove(), null;
-           const Cr = (br = (pr + .5) / rr.length, kr = this.aspect, (.5 - br) * or() * kr);
-           var br, kr;
-           return null !== Kr && Kr.figure === tr && Kr.x === Cr ? Kr : (null === Kr || void 0 === Kr || Kr.remove(), {
-             figure: tr,
-             x: Cr,
-             remove: Ar(tr, Cr)
-           })
-         }));
- ... (2 more removed lines; see GitHub link above)
+       droppedCopy() {
+         this.counted(ZU.c.droppedCopies, 1)
+       }
+       counted(UU, oU) {
+         if (0 === oU) return;
+         if (ZU.p.change(UU, oU), !this.topicOn) return;
+         const yU = this.tally;
+         UU === ZU.c.droppedCopies ? yU.dropped += oU : UU === ZU.c.stepsLost ? yU.lost += oU : yU.cameraSetsLost += oU
+       }
+       endTake() {
+         this.takeRecords(), this.takes = null
```

#### 30. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L422` → after: `L375-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L375-L376) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L422)

```diff
-       return new Ir(rr, Or)
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       return mU ??= new pU, mU.start(UU, oU), mU.record
```

#### 31. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L425-L426` → after: `L379-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L379-L381) · [Before (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L425-L426)

```diff
-     function hr(rr) {
-       return new Xr(rr)
+     function wU() {
+       var UU;
+       null === (UU = mU) || void 0 === UU || UU.endTake()
```

#### 32. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L429-L430` → after: `L384-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L384-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L384-L398) · [Before (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L429-L430)

```diff
-     function mr(rr) {
-       return new Ir(rr, dr)
+     function KU() {
+       var UU;
+       null === (UU = mU) || void 0 === UU || UU.droppedCopy()
+     }
+     async function FU(UU) {
+       var oU;
+       null === (oU = mU) || void 0 === oU || oU.takeRecords();
+       const {
+         clientHintsRead: qU,
+         debugDeviceLines: RU
+       } = await yU.e(38).then((() => yU(36204)));
+       await qU, ZU.p.save({
+         ...UU,
+         device: RU()
+       })
```

#### 33. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L433` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L401) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L433)

```diff
-   41143: (rr, Lr, tr) => {
+   42031: (UU, oU, yU) => {
```

#### 34. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L437-L461` → after: `L405-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L405-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L405-L464) · [Before (L437-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L437-L461)

```diff
-     var pr = tr(39420),
-       sr = tr(39542),
-       Kr = tr(39532),
-       Cr = tr(39439),
-       br = tr(39423);
- 
-     function kr(rr) {
-       return `\n\t\t\t\t${(0,br.w)(rr,"mat2","rotate",[{name:"ang",type:"float"}],`\
-       n\ t\ t\ t\ t\ t$ {
-         (0, br.z)(rr, "float", "s", "sin(ang)")
-       }\
-       n\ t\ t\ t\ t\ t$ {
-         (0, br.z)(rr, "float", "c", "cos(ang)")
-       }\
-       n\ t\ t\ t\ t\ treturn $ {
-         (0, br.p)(rr, "mat2", "c", "s", "-s", "c")
- ... (9 more removed lines; see GitHub link above)
+     var qU = yU(28),
+       RU = yU(1560),
+       DU = yU(2880);
+     const VU = "Reconnecting";
+     class kU {
+       constructor(UU) {
+         this.hooks = UU, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
+           "visible" === document.visibilityState && this.controller.retryNow()
+         }, this.onPageHide = UU => {
+           UU.persisted || this.leave()
+         }, this.controller = new DU.h((oU => UU.reconnect(oU)), {
+           isSessionLive: () => !this.ended && UU.isLive(),
+           onPhaseChanged: UU => {
+             this.onPhaseChanged(UU)
+           },
+           onReconnected: oU => {
+ ... (44 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L463-L465` → after: `L466-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L466-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L466-L489) · [Before (L463-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L463-L465)

```diff
- 
-     function Rr(rr) {
-       return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,br.p)(rr,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
+   },
+   42035: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => RU
+     });
+     var qU = yU(40595);
+     class RU {
+       constructor(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
+         this.onSilent = UU, this.now = oU, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
+           var UU;
+           const oU = this.now(),
+             yU = oU - this.lastCheckAt <= 2e3;
+           this.lastCheckAt = oU;
+           const RU = "visible" === document.visibilityState;
+           !RU || yU && this.wasVisible || (this.resumedAt = oU), this.wasVisible = RU, RU && null !== (UU = qU.c.serverSilenceExcused) && void 0 !== UU && UU.call(qU.c) ? this.lastHeardAt = oU : RU && oU - this.lastHeardAt > 12e3 && oU - this.resumedAt > 2e3 && this.onSilent()
+ ... (8 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L510` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L492) · [Before (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L510)

```diff
-   41039: (rr, Lr, tr) => {
+   42049: (UU, oU, yU) => {
```

#### 37. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L515-L547` → after: `L497-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L497-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L497-L519) · [Before (L515-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L515-L547)

```diff
-     var pr = tr(39420),
-       sr = tr(39532),
-       Kr = tr(39423),
-       Cr = tr(39439);
-     const br = "bloxdTextLodBias",
-       kr = [{
-         name: br,
-         type: "float"
-       }],
-       Sr = "bloxdTextSample",
-       Rr = {
-         planes: -.5,
-         boards: -.5
-       },
-       Nr = {
-         name: "TextSampler",
- ... (17 more removed lines; see GitHub link above)
+     var qU = yU(2078),
+       RU = yU(224),
+       DU = yU(2046),
+       VU = yU(2198),
+       kU = yU(1449),
+       MU = yU(142),
+       ZU = yU(1377);
+     async function nU(UU, oU) {
+       const {
+         "3PSIDMCPP": yU
+       } = await (0, ZU.postJsonWithMetricsCookiesAndJsonResponse)(`${kU.clientSideServerUrls.indexUrl}/index/app-attestation`, oU, {
+         retries: 0
+       }, UU.getMetricsCookies());
+       UU.setAppAttestedAuthJwt(yU)
+     }
+     async function TU(UU) {
+ ... (7 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L549-L590` → after: `L521-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L521-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L521-L547) · [Before (L549-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L549-L590)

```diff
-         }
-       };
-     (0, Cr.m)(Nr)
-   },
-   43723: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       CapeMaterialPlugin: () => xr,
-       HueTintMaterialPlugin: () => jr,
-       LifeformMaterialPlugin: () => gr,
-       OverlayMaterialPlugin: () => cr
-     });
-     var pr = tr(43730),
-       sr = tr(40242);
-     class Kr extends((0, pr.i)(sr.c)) {}(0, pr.k)(sr.c, Kr);
-     var Cr = tr(39538);
-     class br extends((0, pr.i)(Cr.h)) {}(0, pr.k)(Cr.h, br);
- ... (26 more removed lines; see GitHub link above)
+         }(UU)) return !0;
+       try {
+         const {
+           token: oU
+         } = await (0, VU.b)();
+         return await nU(UU, {
+           appCheckToken: oU
+         }), !0
+       } catch (oU) {
+         return oU instanceof qU.b && "failed" === oU.code ? (console.warn("The app couldn't get an App Check token:", oU), UU.markAppAttestationTried()) : console.error("Failed to attest the app:", oU), !1
+       }
+     }
+     async function hU(UU, oU) {
+       return function(UU) {
+         return "object" === typeof UU && null !== UU && UU.code === RU.d.VpnIp.code
+       }(oU) && function(UU) {
+ ... (11 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L592` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L549) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L592)

```diff
-   10293: (rr, Lr, tr) => {
+   42042: (UU, oU, yU) => {
```

#### 40. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L594-L597` → after: `L551-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L551-L552) · [Before (L594-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L594-L597)

```diff
-       d: () => sr,
-       f: () => Cr,
-       h: () => br,
-       j: () => kr
+       c: () => hU,
+       f: () => nU
```

#### 41. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L599-L605` → after: `L554-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L554-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L554-L559) · [Before (L599-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L599-L605)

```diff
-     var pr = tr(33);
-     const sr = "touchSprintChanged";
-     let Kr = !0;
- 
-     function Cr() {
-       return Kr
-     }
+     var qU = yU(224),
+       RU = yU(2222),
+       DU = yU(1460),
+       VU = yU(10710);
+     const kU = [250, 500, 1e3, 2e3, 1250],
+       MU = 406;
```

#### 42. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L608` → after: `L562-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L562-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L562-L580) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L608)

```diff
-       rr !== Kr && (Kr = rr, pr.l.qN(sr, rr))
+       if ("object" !== typeof UU || null === UU) return !1;
+       const {
+         code: oU,
+         message: yU
+       } = UU, RU = qU.d.duplicateLobbyNameError;
+       return (oU === RU.code || oU === MU) && (yU === RU.text || yU === RU.text + qU.k)
+     }
+     async function nU(UU, oU) {
+       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : RU.b;
+       for (let RU = 0;; RU++) {
+         let VU;
+         (0, DU.x)(oU);
+         try {
+           return await UU()
+         } catch (qU) {
+           if (VU = kU[RU], void 0 === VU || !ZU(qU)) throw qU
+ ... (3 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L611-L612` → after: `L584-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L584-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L584-L587) · [Before (L611-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L611-L612)

```diff
-     function kr(rr, Lr) {
-       return null !== rr && null !== Lr && rr > Lr
+     function hU(UU) {
+       if (ZU(UU)) return !0;
+       const oU = (0, VU.e)(UU);
+       return "number" === typeof oU && TU.has(oU)
```

#### 44. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L615` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L590) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L615)

```diff
-   43730: (rr, Lr, tr) => {
+   10700: (UU, oU, yU) => {
```

#### 45. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L618-L619` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L593) · [Before (L618-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L618-L619)

```diff
-       i: () => wr,
-       k: () => Qr
+       h: () => MU
```

#### 46. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L621-L635` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L595) · [Before (L621-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L621-L635)

```diff
-     var pr = tr(43050),
-       sr = tr(43736),
-       Kr = tr(43779),
-       Cr = tr(43740),
-       br = tr(40057),
-       kr = tr(40065),
-       Sr = tr(40070),
-       Rr = tr(40075),
-       Nr = tr(39519),
-       yr = tr(39474),
-       qr = tr(39483),
-       Br = tr(43747),
-       ar = tr(39439),
-       er = tr(39457),
-       Zr = tr(39423);
+     var qU = yU(411);
```
