# Changed — Bundle Modifications Report (Part 007 / 080)

- **Updated at**: `2026-12-17T01:00 JST`
- **Part**: `7 / 80` (**283** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 006](part-006.md) · [Part 008 →](part-008.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/152.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/bloxd.io/chunks/js/152.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f)

#### 34. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L375-L376` → after: `L1316-L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1316-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/152.js#L1316-L1320) · [Before (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/152.js#L375-L376)

```diff
-           children: eD("customLobby:mapType")
-         }), (0, pD.jsx)(kD.e, {
+           children: [PI("thumbnail:gameThumbnail"), jI && (0, ZI.jsx)("span", {
+             className: eI()("ThumbnailActionMsg", `ThumbnailActionMsg--${jI.type}`),
+             children: jI.text
+           })]
+         }), (0, ZI.jsxs)(hI.d, {
```

#### 35. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L379-L382` → after: `L1323-L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1323-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/152.js#L1323-L1504) · [Before (L379-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/152.js#L379-L382)

```diff
-           children: JD.map((DD => zD || (0, xD.A)(DD) ? (0, pD.jsx)("button", {
-             type: "button",
-             className: UD()("MapType", {
-               Selected: FD === DD
+           children: [KI.length > 0 && (0, ZI.jsx)(EJ, {
+             rejectedThumbnails: KI,
+             isAcknowledging: CI,
+             onAcknowledge: async function() {
+               FI(!0);
+               const II = await Promise.allSettled(KI.map((II => {
+                 let {
+                   thumbnail: JI
+                 } = II;
+                 return NI.e.deleteSchematicThumbnail(DI, uJ(JI))
+               })));
+               if (!XI.current) return;
+               FI(!1);
+               const JI = II.filter((II => "rejected" === II.status));
+               JI.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", JI), aI({
+                 text: PI("thumbnail:failedToHideRejections"),
+ ... (166 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L386` → after: `L1507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/152.js#L1507) · [Before (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/152.js#L386)

```diff
-               sD(DD)
+               LI && (MI(null), iI(null), xI(null))
```

#### 37. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L388-L389` → after: `L1509-L1804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1509-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/152.js#L1509-L1804) · [Before (L388-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/152.js#L388-L389)

```diff
-             style: {
-               "--background-image": `url(${dD.l[DD]})`
+             children: (0, ZI.jsx)("div", {
+               className: "TexturePackName",
+               children: "No Override"
+             })
+           }), Object.values(kJ.o).map((II => (0, ZI.jsx)(PJ.h, {
+             id: II,
+             isSelected: II === wI,
+             setSelected: HI,
+             disabled: !LI
+           }, II)))]
+         }), wI === kJ.o.CUSTOM && (0, ZI.jsx)(DJ.c, {
+           folderName: uI,
+           onTexturePackUpdated: HI,
+           disabled: !LI,
+           maxFileSizeMb: 25,
+           packOwner: "customGame"
+ ... (280 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L391-L393` → after: `L1806-L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1806-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/152.js#L1806-L1852) · [Before (L391-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/152.js#L391-L393)

```diff
-             children: dD.i[DD]
-           }, DD) : null))
-         }), tD]
+             disabled: ZI || null !== mI || null !== hI,
+             children: [(0, DI.jsx)(wI.d, {
+               name: "rocket-launch"
+             }), " ", LI("worldBuilder:publishAsGame"), " ", (0, DI.jsx)(wI.d, {
+               name: "info-circle"
+             })]
+           })
+         }), !0 === XI.gamePublished && (0, DI.jsxs)(DI.Fragment, {
+           children: [(0, DI.jsx)(uI.g, {
+             tooltipInner: (0, DI.jsx)("div", {
+               className: "PublishButtonTooltip",
+               children: LI("worldBuilder:unpublishAsGameDescription")
+             }),
+             children: (0, DI.jsxs)(MI.Q, {
+               onClick: JI.unpublishSchematic,
+               disabled: ZI,
+ ... (31 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L397-L398` → after: `L1856-L2115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1856-L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/152.js#L1856-L2115) · [Before (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/152.js#L397-L398)

```diff
-   7683: () => {},
-   37986: () => {}
+   8059: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => EI,
+       g: () => mI
+     });
+     var pI = iI(1574),
+       rI = iI(2066);
+     async function mI(II, JI) {
+       try {
+         return await rI.e.getGame(II, JI, !0)
+       } catch (iI) {
+         if ((0, rI.i)(iI)) throw iI;
+         return console.error("Failed to get game, asking again", iI), await rI.e.getGame(II, JI, !0)
+       }
+     }
+     async function EI(II) {
+ ... (244 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/153.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/153.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3)

#### 1. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L4-L19` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L4) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L4-L19)

```diff
-   7742: (DD, JD) => {
-     JD.c = function(DD, JD) {
-       if (DD && JD) {
-         var FD = Array.isArray(JD) ? JD : JD.split(","),
-           kD = DD.name || "",
-           sD = (DD.type || "").toLowerCase(),
-           UD = sD.replace(/\/.*$/, "");
-         return FD.some((function(DD) {
-           var JD = DD.trim().toLowerCase();
-           return "." === JD.charAt(0) ? kD.toLowerCase().endsWith(JD) : JD.endsWith("/*") ? UD === JD.replace(/\/.*$/, "") : sD === JD
-         }))
-       }
-       return !0
-     }
-   },
-   7723: (DD, JD, FD) => {
+   7995: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L21` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L6-L8) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L21)

```diff
-       d: () => eJ
+       c: () => kI,
+       g: () => xI,
+       i: () => eI
```

#### 3. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L23-L43` → after: `L10-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L10-L17) · [Before (L23-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L23-L43)

```diff
-     var kD = FD(66),
-       sD = FD(7727),
-       UD = FD.n(sD);
- 
-     function xD(DD, JD, FD, kD) {
-       return new(FD || (FD = Promise))((function(sD, UD) {
-         function xD(DD) {
-           try {
-             uD(kD.next(DD))
-           } catch (JD) {
-             UD(JD)
-           }
-         }
- 
-         function dD(DD) {
-           try {
- ... (5 more removed lines; see GitHub link above)
+     var pI = iI(1639),
+       rI = (iI(7998), iI(1566)),
+       mI = iI(1427),
+       EI = iI.n(mI),
+       gI = iI(1868),
+       wI = (iI(66), iI(6857)),
+       MI = iI(1908),
+       uI = iI(1453);
```

#### 4. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L45-L52` → after: `L19-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L19-L53) · [Before (L45-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L45-L52)

```diff
-         function uD(DD) {
-           var JD;
-           DD.done ? sD(DD.value) : (JD = DD.value, JD instanceof FD ? JD : new FD((function(DD) {
-             DD(JD)
-           }))).then(xD, dD)
-         }
-         uD((kD = kD.apply(DD, JD || [])).next())
-       }))
+     function xI(II) {
+       let {
+         children: JI,
+         label: iI,
+         className: mI,
+         circleInfoText: wI,
+         disabled: xI,
+         onLabelClick: kI
+       } = II;
+       const {
+         t: eI
+       } = (0, rI.D)(), PI = (0, uI.jsxs)(pI.d, {
+         level: 2,
+         surface: "panel",
+         className: EI()("Label", {
+           ClickableLabel: void 0 !== kI
+ ... (19 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L55-L60` → after: `L56-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L56-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L56-L70) · [Before (L55-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L55-L60)

```diff
-     function dD(DD, JD) {
-       var FD, kD, sD, UD, xD = {
-         label: 0,
-         sent: function() {
-           if (1 & sD[0]) throw sD[1];
-           return sD[1]
+     function kI(II) {
+       let {
+         checked: JI,
+         setChecked: iI,
+         disabled: rI = !1,
+         ariaLabel: mI
+       } = II;
+       return (0, uI.jsx)(pI.d, {
+         level: 2,
+         surface: "panel",
+         className: "OtherInput ClickableOtherInput",
+         "data-pad-focusable": !0,
+         "aria-disabled": rI || void 0,
+         onClick: II => {
+           rI || iI(!JI)
```

#### 6. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L62-L265` → after: `L72-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L72-L78) · [Before (L62-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L62-L265)

```diff
-         trys: [],
-         ops: []
-       };
-       return UD = {
-         next: dD(0),
-         throw: dD(1),
-         return: dD(2)
-       }, "function" === typeof Symbol && (UD[Symbol.iterator] = function() {
-         return this
-       }), UD;
- 
-       function dD(dD) {
-         return function(uD) {
-           return function(dD) {
-             if (FD) throw new TypeError("Generator is already executing.");
-             for (; UD && (UD = 0, dD[0] && (xD = 0)), xD;) try {
- ... (188 more removed lines; see GitHub link above)
+         children: (0, uI.jsx)(wI.b, {
+           checked: JI,
+           onChange: II => {
+             iI(II.target.checked)
+           },
+           disabled: rI,
+           ariaLabel: mI
```

#### 7. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L267-L268` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L80) · [Before (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L267-L268)

```diff
-       }
-       return FD
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L273` → after: `L84-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L84-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L84-L103) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L273)

```diff
-       return "object" === typeof DD && null !== DD
+       let {
+         checked: JI,
+         setChecked: iI,
+         disabled: pI
+       } = II;
+       return (0, uI.jsx)("div", {
+         className: EI()("SwitchContainer", {
+           SwitchContainerDisabled: pI
+         }),
+         onClick: () => {
+           pI || iI(!JI)
+         },
+         children: (0, uI.jsx)(wI.b, {
+           checked: JI,
+           onChange: II => {
+             iI(II.target.checked)
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L277-L279` → after: `L137-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L137-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L137-L174) · [Before (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L277-L279)

```diff
-       return BD(DD.target.files).map((function(DD) {
-         return jD(DD)
-       }))
+       let {
+         card: JI,
+         to: iI,
+         from: pI,
+         message: mI
+       } = II;
+       const {
+         t: EI
+       } = (0, rI.D)();
+       return (0, yI.jsxs)("div", {
+         className: "GiftCardPrintCard",
+         children: [(0, yI.jsx)("div", {
+           className: "GiftCardPrintCardBrand",
+           children: "bloxd.io"
+         }), "" !== iI && (0, yI.jsx)("div", {
+           children: EI("giftCard:printCardTo", {
+ ... (22 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L283-L296` → after: `L178-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L178-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L178-L240) · [Before (L283-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L283-L296)

```diff
-       return xD(this, void 0, void 0, (function() {
-         return dD(this, (function(JD) {
-           switch (JD.label) {
-             case 0:
-               return [4, Promise.all(DD.map((function(DD) {
-                 return DD.getFile()
-               })))];
-             case 1:
-               return [2, JD.sent().map((function(DD) {
-                 return jD(DD)
-               }))]
-           }
-         }))
-       }))
+       var JI;
+       let {
+         cards: iI
+       } = II;
+       const {
+         t: pI
+       } = (0, rI.D)(), [mI, EI] = (0, uI.useState)(iI[0].code), [gI, wI] = (0, uI.useState)(""), [MI, xI] = (0, uI.useState)(""), [kI, eI] = (0, uI.useState)(""), PI = null !== (JI = iI.find((II => II.code === mI))) && void 0 !== JI ? JI : iI[0];
+       (0, KI.c)(CI, !0);
+       const DI = II => `${pI("giftCard:codeGems",{gems:II.gems.toLocaleString()})} \xb7 ${(0,XI.h)(II.code)}`,
+         HI = {
+           card: PI,
+           to: gI,
+           from: MI,
+           message: kI
+         };
+       return (0, yI.jsxs)("div", {
+ ... (47 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L300-L329` → after: `L253-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L253-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L253-L257) · [Before (L300-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L300-L329)

```diff
-       return xD(this, void 0, void 0, (function() {
-         var FD;
-         return dD(this, (function(kD) {
-           switch (kD.label) {
-             case 0:
-               return DD.items ? (FD = BD(DD.items).filter((function(DD) {
-                 return "file" === DD.kind
-               })), "drop" !== JD ? [2, FD] : [4, Promise.all(FD.map(LD))]) : [3, 2];
-             case 1:
-               return [2, GD(SD(kD.sent()))];
-             case 2:
-               return [2, GD(BD(DD.files).map((function(DD) {
-                 return jD(DD)
-               })))]
-           }
-         }))
- ... (14 more removed lines; see GitHub link above)
+       const iI = JI.filter((JI => void 0 !== JI.intentId && II.includes(JI.intentId))),
+         pI = new Set(iI.map((II => II.intentId)));
+       return {
+         bought: iI,
+         unlisted: II.filter((II => !pI.has(II)))
```

#### 12. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L335-L358` → after: `L262-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L262-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L262-L286) · [Before (L335-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L335-L358)

```diff
-       if ("function" !== typeof DD.webkitGetAsEntry) return fD(DD);
-       var JD = DD.webkitGetAsEntry();
-       return JD && JD.isDirectory ? qD(JD) : fD(DD)
-     }
- 
-     function SD(DD) {
-       return DD.reduce((function(DD, JD) {
-         return pD(pD([], uD(DD), !1), uD(Array.isArray(JD) ? SD(JD) : [JD]), !1)
-       }), [])
-     }
- 
-     function fD(DD) {
-       var JD = DD.getAsFile();
-       if (!JD) return Promise.reject("".concat(DD, " is not a File"));
-       var FD = jD(JD);
-       return Promise.resolve(FD)
- ... (8 more removed lines; see GitHub link above)
+       let {
+         card: JI
+       } = II;
+       const {
+         t: iI
+       } = (0, rI.D)(), pI = JI.gems.toLocaleString();
+       return (0, yI.jsxs)("li", {
+         className: "GiftCardCode",
+         children: [(0, yI.jsx)("span", {
+           className: "SmallTextBold",
+           children: iI("giftCard:codeGems", {
+             gems: pI
+           })
+         }), "active" === JI.status ? (0, yI.jsx)(HI.d, {
+           text: (0, XI.h)(JI.code)
+         }) : (0, yI.jsx)("span", {
+ ... (9 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L362-L394` → after: `L290-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L290-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L290-L359) · [Before (L362-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L362-L394)

```diff
-       var JD = DD.createReader();
-       return new Promise((function(DD, FD) {
-         var kD = [];
-         ! function sD() {
-           var UD = this;
-           JD.readEntries((function(JD) {
-             return xD(UD, void 0, void 0, (function() {
-               var UD, xD, uD;
-               return dD(this, (function(dD) {
-                 switch (dD.label) {
-                   case 0:
-                     if (JD.length) return [3, 5];
-                     dD.label = 1;
-                   case 1:
-                     return dD.trys.push([1, 3, , 4]), [4, Promise.all(kD)];
-                   case 2:
- ... (17 more removed lines; see GitHub link above)
+       let {
+         intentIds: JI
+       } = II;
+       const {
+         t: iI
+       } = (0, rI.D)(), [pI, mI] = (0, uI.useState)(null), [EI, gI] = (0, uI.useState)(!1), [wI, MI] = (0, uI.useState)(!0), [xI, kI] = (0, uI.useState)(0), [eI, PI] = (0, uI.useState)(JI);
+       eI !== JI && (PI(JI), kI(0)), (0, uI.useEffect)((() => {
+         let II, iI = !1;
+         MI(!0);
+         const pI = JI => {
+           MI(!1);
+           const iI = jI[xI];
+           JI || void 0 === iI || (II = setTimeout((() => {
+             kI(xI + 1)
+           }), iI))
+         };
+ ... (54 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L397-L409` → after: `L384-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L384-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L384-L397) · [Before (L397-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L397-L409)

```diff
-     function ID(DD) {
-       return xD(this, void 0, void 0, (function() {
-         return dD(this, (function(JD) {
-           return [2, new Promise((function(JD, FD) {
-             DD.file((function(FD) {
-               var kD = jD(FD, DD.fullPath);
-               JD(kD)
-             }), (function(DD) {
-               FD(DD)
-             }))
-           }))]
-         }))
-       }))
+     function lI() {
+       return UI ??= async function() {
+         var II;
+         await WI.userContextManager.getCurrentUserContext().catch((() => {}));
+         const {
+           offering: JI
+         } = await (0, aI.getBillingClient)().getOfferings(SI.g);
+         return {
+           packages: new Map((null !== (II = null === JI || void 0 === JI ? void 0 : JI.packages) && void 0 !== II ? II : []).filter(dI.isPricedPackage).map((II => [II.productId, II]))),
+           waiverRequired: (0, VI.k)(null === JI || void 0 === JI ? void 0 : JI.hostDetails)
+         }
+       }().catch((II => {
+         throw UI = null, II
+       })), UI
```

#### 15. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L413-L420` → after: `L400-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L400-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L400-L408) · [Before (L413-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L413-L420)

```diff
-     function CD(DD) {
-       return function(DD) {
-         if (Array.isArray(DD)) return mD(DD)
-       }(DD) || function(DD) {
-         if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
-       }(DD) || iD(DD) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+     function vI(II, JI, iI) {
+       var pI;
+       return {
+         definition: II,
+         tier: null !== (pI = QI.get(II.sku)) && void 0 !== pI ? pI : 0,
+         bonusPercent: (0, TI.j)(II.usdPrice, II.gems),
+         package: JI,
+         price: iI
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L424-L431` → after: `L419-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L419-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L419-L420) · [Before (L424-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L424-L431)

```diff
-       var FD = Object.keys(DD);
-       if (Object.getOwnPropertySymbols) {
-         var kD = Object.getOwnPropertySymbols(DD);
-         JD && (kD = kD.filter((function(JD) {
-           return Object.getOwnPropertyDescriptor(DD, JD).enumerable
-         }))), FD.push.apply(FD, kD)
-       }
-       return FD
+       const iI = IJ[II];
+       return (Math.floor(JI / iI) + 1) * iI
```

#### 17. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L435-L441` → after: `L431-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L431-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L431-L436) · [Before (L435-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L435-L441)

```diff
-       for (var JD = 1; JD < arguments.length; JD++) {
-         var FD = null != arguments[JD] ? arguments[JD] : {};
-         JD % 2 ? ZD(Object(FD), !0).forEach((function(JD) {
-           bD(DD, JD, FD[JD])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : ZD(Object(FD)).forEach((function(JD) {
-           Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
-         }))
+       return {
+         kind: "info",
+         key: "giftCard:paymentUnconfirmed",
+         values: {
+           reference: II
+         }
```

#### 18. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L446-L453` → after: `L440-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L440-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L440-L447) · [Before (L446-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L446-L453)

```diff
-     function bD(DD, JD, FD) {
-       return JD in DD ? Object.defineProperty(DD, JD, {
-         value: FD,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : DD[JD] = FD, DD
-     }
+     function uJ() {
+       const II = (0, rJ.b)(),
+         [JI, iI] = (0, uI.useState)(null),
+         [pI, rI] = (0, uI.useState)([]),
+         [mI, EI] = (0, uI.useState)((() => wJ)),
+         [gI] = (0, uI.useState)((() => new iJ.e(aI.getBillingClient, aI.addPurchaseRecordOrTimerListener))),
+         wI = (0, uI.useRef)(new Set),
+         MI = (0, uI.useRef)(!1);
```

#### 19. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L455-L472` → after: `L449-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L449-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L449-L551) · [Before (L455-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L455-L472)

```diff
-     function TD(DD, JD) {
-       return function(DD) {
-         if (Array.isArray(DD)) return DD
-       }(DD) || function(DD, JD) {
-         var FD = null == DD ? null : "undefined" !== typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
-         if (null == FD) return;
-         var kD, sD, UD = [],
-           xD = !0,
-           dD = !1;
-         try {
-           for (FD = FD.call(DD); !(xD = (kD = FD.next()).done) && (UD.push(kD.value), !JD || UD.length !== JD); xD = !0);
-         } catch (uD) {
-           dD = !0, sD = uD
-         } finally {
-           try {
-             xD || null == FD.return || FD.return()
- ... (2 more removed lines; see GitHub link above)
+       function xI(II) {
+         rI((JI => JI.includes(II) ? JI : [...JI, II]))
+       }(0, uI.useEffect)((() => {
+         MI.current = !0;
+         const II = gI.listen(),
+           JI = wI.current;
+         return () => {
+           MI.current = !1, II();
+           for (const II of JI) clearTimeout(II);
+           JI.clear()
+         }
+       }), [gI]);
+       const kI = void 0 !== (null === JI || void 0 === JI ? void 0 : JI.pendingIntentId);
+       return {
+         buyHeld: II || kI,
+         notice: JI,
+ ... (87 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L475-L478` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L554) · [Before (L475-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L475-L478)

```diff
-         return UD
-       }(DD, JD) || iD(DD, JD) || function() {
-         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L481-L485` → after: `L557-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L557-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L557-L561) · [Before (L481-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L481-L485)

```diff
-     function iD(DD, JD) {
-       if (DD) {
-         if ("string" === typeof DD) return mD(DD, JD);
-         var FD = Object.prototype.toString.call(DD).slice(8, -1);
-         return "Object" === FD && DD.constructor && (FD = DD.constructor.name), "Map" === FD || "Set" === FD ? Array.from(DD) : "Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD) ? mD(DD, JD) : void 0
+     function xJ(II) {
+       const JI = Math.max(1, II);
+       return {
+         "--gift-card-columns": JI,
+         "--gift-card-phone-columns": 4 === JI ? 2 : JI
```

#### 22. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L489-L515` → after: `L565-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L565-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L565-L596) · [Before (L489-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L489-L515)

```diff
-     function mD(DD, JD) {
-       (null == JD || JD > DD.length) && (JD = DD.length);
-       for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
-       return kD
-     }
-     var KD = "file-invalid-type",
-       ED = "file-too-large",
-       YD = "file-too-small",
-       MD = "too-many-files",
-       ND = function(DD) {
-         DD = Array.isArray(DD) && 1 === DD.length ? DD[0] : DD;
-         var JD = Array.isArray(DD) ? "one of ".concat(DD.join(", ")) : DD;
-         return {
-           code: KD,
-           message: "File type must be ".concat(JD)
-         }
- ... (11 more removed lines; see GitHub link above)
+     function kJ() {
+       const {
+         t: II
+       } = (0, rI.D)(), {
+         onSale: JI,
+         cards: iI,
+         waiverRequired: pI
+       } = function() {
+         var II, JI;
+         const [iI, pI] = (0, uI.useState)(null), [rI, mI] = (0, uI.useState)(!0), [EI, gI] = (0, uI.useState)(0);
+         (0, uI.useEffect)((() => {
+           let II, JI = !1;
+           return lI().then((II => {
+             JI || (pI(II), mI(!1))
+           }), (iI => {
+             console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", iI), JI || (mI(!1), II = setTimeout((() => {
+ ... (16 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L517-L536` → after: `L598-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L598-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L598-L681) · [Before (L517-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L517-L536)

```diff
-       },
-       HD = {
-         code: MD,
-         message: "Too many files"
-       };
- 
-     function oD(DD, JD) {
-       var FD = "application/x-moz-file" === DD.type || (0, cD.c)(DD, JD);
-       return [FD, FD ? null : ND(JD)]
-     }
- 
-     function gD(DD, JD, FD) {
-       if (vD(DD.size))
-         if (vD(JD) && vD(FD)) {
-           if (DD.size > FD) return [!1, aD(FD)];
-           if (DD.size < JD) return [!1, RD(JD)]
- ... (4 more removed lines; see GitHub link above)
+       }(), {
+         buyHeld: mI,
+         notice: EI,
+         boughtIntentIds: gI,
+         waiverRefused: wI,
+         buy: MI
+       } = uJ(), xI = pI || wI, [XI, HI] = (0, uI.useState)(!1), qI = !xI || XI, [hI, ZI] = (0, uI.useState)(0), [KI, cI] = (0, uI.useState)(!1), nI = (0, uI.useRef)(null);
+       if (gI.length > 0) return (0, yI.jsx)(sI, {
+         intentIds: gI
+       });
+       const CI = () => {
+           var II, JI;
+           null === (II = nI.current) || void 0 === II || null === (JI = II.querySelector(".GiftCardConsent")) || void 0 === JI || JI.scrollIntoView({
+             block: "nearest",
+             behavior: "smooth"
+           }), ZI((II => II + 1)), cI(!0)
+ ... (68 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L539-L540` → after: `L688-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L688-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L688-L781) · [Before (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L539-L540)

```diff
-     function vD(DD) {
-       return void 0 !== DD && null !== DD
+     function XJ() {
+       const {
+         t: II
+       } = (0, rI.D)();
+       return (0, eJ.m)() ? (0, yI.jsxs)(mI.c, {
+         children: [(0, yI.jsxs)("main", {
+           className: "GiftCardPageBody",
+           children: [(0, yI.jsxs)("header", {
+             className: "GiftCardPageHeader",
+             children: [(0, yI.jsx)("h1", {
+               className: "FullyFancyText",
+               children: II("giftCard:heading")
+             }), (0, yI.jsx)("p", {
+               className: "SmallTextBold",
+               children: II("giftCard:subline")
+             })]
+ ... (78 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L544` → after: `L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L802) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L544)

```diff
-       return "function" === typeof DD.isPropagationStopped ? DD.isPropagationStopped() : "undefined" !== typeof DD.cancelBubble && DD.cancelBubble
+       return wI.get(II)
```

#### 26. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L548-L550` → after: `L815-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L815-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L815-L818) · [Before (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L548-L550)

```diff
-       return DD.dataTransfer ? Array.prototype.some.call(DD.dataTransfer.types, (function(DD) {
-         return "Files" === DD || "application/x-moz-file" === DD
-       })) : !!DD.target && !!DD.target.files
+       return new Date(II).toLocaleString(void 0, {
+         dateStyle: "medium",
+         timeStyle: "short"
+       })
```

#### 27. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L554` → after: `L822-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L822-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L822-L825) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L554)

```diff
-       DD.preventDefault()
+       const JI = new Date(II);
+       return JI.toDateString() === (new Date).toDateString() ? JI.toLocaleTimeString(void 0, {
+         timeStyle: "short"
+       }) : rI(II)
```

#### 28. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L557-L563` → after: `L828-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L828-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L828-L848) · [Before (L557-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L557-L563)

```diff
-     function QD() {
-       for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
-       return function(DD) {
-         for (var FD = arguments.length, kD = new Array(FD > 1 ? FD - 1 : 0), sD = 1; sD < FD; sD++) kD[sD - 1] = arguments[sD];
-         return JD.some((function(JD) {
-           return !PD(DD) && JD && JD.apply(void 0, [DD].concat(kD)), PD(DD)
-         }))
+     function EI(II, JI) {
+       switch (JI.reason) {
+         case "notYetRedeemable":
+           return II("giftCardRedeem:notYetRedeemable", {
+             time: rI(JI.redeemableAt)
+           });
+         case "verifyHuman":
+           return II("accountRecovery:verifyHuman");
+         case "tooFast":
+           return II(pI.i);
+         case "rateLimited":
+         case "dailyLimit":
+           return II(`giftCardRedeem:${JI.reason}`, {
+             time: mI(JI.retryAt)
+           });
+         case "invalid":
+ ... (5 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L568` → after: `L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L853) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L568)

```diff
-       return "audio/*" === DD || "video/*" === DD || "image/*" === DD || "text/*" === DD || /\w+\/[-+.\w]+/g.test(DD)
+       return "invalid" === II.reason || "notYetRedeemable" === II.reason
```

#### 30. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L572` → after: `L863-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L863-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L863-L872) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L572)

```diff
-       return /^.*\.[\w]+$/.test(DD)
+       let {
+         title: JI
+       } = II;
+       return (0, pI.jsx)("h2", {
+         className: "StoreSectionDivider",
+         children: (0, pI.jsx)("span", {
+           className: "StoreSectionDividerTitle",
+           children: JI
+         })
+       })
```

#### 31. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L574-L577` → after: `L874-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L874-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L874-L883) · [Before (L574-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L574-L577)

```diff
-     var WD = ["children"],
-       AD = ["open"],
-       DJ = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
-       JJ = ["refKey", "onChange", "onClick"];
+   },
+   38817: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => wI
+     });
+     var pI = iI(5483),
+       rI = iI(1566),
+       mI = iI(5520),
+       EI = iI(2008),
+       gI = iI(1453);
```

#### 32. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L580-L586` → after: `L886-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L886-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L886-L913) · [Before (L580-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L580-L586)

```diff
-       return function(DD) {
-         if (Array.isArray(DD)) return UJ(DD)
-       }(DD) || function(DD) {
-         if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
-       }(DD) || sJ(DD) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       let {
+         text: JI,
+         shareLabel: iI
+       } = II;
+       const {
+         t: wI
+       } = (0, rI.D)(), [MI, uI] = (0, mI.g)(), xI = void 0 !== iI && (0, mI.b)();
+       return (0, gI.jsxs)("div", {
+         className: "CopyTextRow",
+         children: [(0, gI.jsx)("div", {
+           className: "CopyTextRowText",
+           children: JI
+         }), (0, gI.jsx)(EI.g, {
+           className: "CopyTextRowButton",
+           onClick: () => {
+             xI ? (0, mI.f)(JI, {
+ ... (12 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L590-L607` → after: `L923-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L923-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L923-L927) · [Before (L590-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L590-L607)

```diff
-       return function(DD) {
-         if (Array.isArray(DD)) return DD
-       }(DD) || function(DD, JD) {
-         var FD = null == DD ? null : "undefined" !== typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
-         if (null == FD) return;
-         var kD, sD, UD = [],
-           xD = !0,
-           dD = !1;
-         try {
-           for (FD = FD.call(DD); !(xD = (kD = FD.next()).done) && (UD.push(kD.value), !JD || UD.length !== JD); xD = !0);
-         } catch (uD) {
-           dD = !0, sD = uD
-         } finally {
-           try {
-             xD || null == FD.return || FD.return()
-           } finally {
- ... (2 more removed lines; see GitHub link above)
+       (0, pI.useLayoutEffect)((() => {
+         if (!JI) return;
+         const iI = document.documentElement.classList;
+         return iI.add(II), () => {
+           iI.remove(II)
```

#### 34. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L609-L637` → after: `L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L929) · [Before (L609-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L609-L637)

```diff
-         return UD
-       }(DD, JD) || sJ(DD, JD) || function() {
-         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
- 
-     function sJ(DD, JD) {
-       if (DD) {
-         if ("string" === typeof DD) return UJ(DD, JD);
-         var FD = Object.prototype.toString.call(DD).slice(8, -1);
-         return "Object" === FD && DD.constructor && (FD = DD.constructor.name), "Map" === FD || "Set" === FD ? Array.from(DD) : "Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD) ? UJ(DD, JD) : void 0
-       }
-     }
- 
-     function UJ(DD, JD) {
-       (null == JD || JD > DD.length) && (JD = DD.length);
- ... (13 more removed lines; see GitHub link above)
+       }), [II, JI])
```

#### 35. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L641-L649` → after: `L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L945) · [Before (L641-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L641-L649)

```diff
-       for (var JD = 1; JD < arguments.length; JD++) {
-         var FD = null != arguments[JD] ? arguments[JD] : {};
-         JD % 2 ? xJ(Object(FD), !0).forEach((function(JD) {
-           uJ(DD, JD, FD[JD])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : xJ(Object(FD)).forEach((function(JD) {
-           Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
-         }))
-       }
-       return DD
+       return "notRequired" !== (null === II || void 0 === II ? void 0 : II.cancellationWaiver)
```

#### 36. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L651-L658` → after: `L947-L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L947-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L947-L948) · [Before (L651-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L651-L658)

```diff
- 
-     function uJ(DD, JD, FD) {
-       return JD in DD ? Object.defineProperty(DD, JD, {
-         value: FD,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : DD[JD] = FD, DD
+     const gI = {
+       cancellationWaiver: "1"
```

#### 37. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L661-L673` → after: `L961-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L961-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L961-L965) · [Before (L661-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L661-L673)

```diff
-     function pJ(DD, JD) {
-       if (null == DD) return {};
-       var FD, kD, sD = function(DD, JD) {
-         if (null == DD) return {};
-         var FD, kD, sD = {},
-           UD = Object.keys(DD);
-         for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || (sD[FD] = DD[FD]);
-         return sD
-       }(DD, JD);
-       if (Object.getOwnPropertySymbols) {
-         var UD = Object.getOwnPropertySymbols(DD);
-         for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
-       }
+     function EI(II) {
+       const JI = II.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (JI.length !== rI) return null;
+       for (const iI of JI)
+         if (!pI.includes(iI)) return null;
```

#### 38. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L753-L1112` → after: `L969-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L969-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L969-L972) · [Before (L753-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L753-L1112)

```diff
-     function eJ() {
-       var DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-         JD = dJ(dJ({}, jJ), DD),
-         FD = JD.accept,
-         sD = JD.disabled,
-         UD = JD.getFilesFromEvent,
-         xD = JD.maxSize,
-         dD = JD.minSize,
-         uD = JD.multiple,
-         pD = JD.maxFiles,
-         zD = JD.onDragEnter,
-         jD = JD.onDragLeave,
-         tD = JD.onDragOver,
-         eD = JD.onDrop,
-         yD = JD.onDropAccepted,
-         hD = JD.onDropRejected,
- ... (344 more removed lines; see GitHub link above)
+     function gI(II) {
+       const JI = [];
+       for (let iI = 0; iI < II.length; iI += mI) JI.push(II.slice(iI, iI + mI));
+       return JI.join("-")
```

#### 39. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1114-L1116` → after: `L974-L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L974-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/153.js#L974-L976) · [Before (L1114-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/153.js#L1114-L1116)

```diff
- 
-     function hJ() {}
-   }
+   },
+   7998: () => {},
+   42815: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/154.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/154.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df)

#### 1. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L5-L19468` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/154.js#L4) · [Before (L5-L19468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/154.js#L5-L19468)

```diff
-   8942: function(DD, JD, FD) {
-     var kD;
-     ! function() {
-       var sD, UD = 1e9,
-         xD = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         dD = !0,
-         uD = "[DecimalError] ",
-         pD = uD + "Invalid argument: ",
-         zD = uD + "Exponent out of range: ",
-         jD = Math.floor,
- ... (19448 more removed lines; see GitHub link above)
+   38303: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19472-L19511` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/154.js#L8-L12) · [Before (L19472-L19511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/154.js#L19472-L19511)

```diff
-     var kD = function(DD, JD) {
-       var FD = DD.alwaysShow,
-         kD = DD.ifOverflow;
-       return FD && (kD = "extendDomain"), kD === JD
-     }
-   },
-   8189: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => kD
-     });
-     var kD = function(DD, JD) {
-       for (var FD = arguments.length, kD = new Array(FD > 2 ? FD - 2 : 0), sD = 2; sD < FD; sD++) kD[sD - 2] = arguments[sD]
-     }
-   },
-   8964: (DD, JD, FD) => {
-     FD.d(JD, {
- ... (24 more removed lines; see GitHub link above)
+     var pI = iI(1427),
+       rI = iI.n(pI),
+       mI = iI(66),
+       EI = iI(7136),
+       gI = iI(1453);
```

#### 3. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19514-L19543` → after: `L15-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L15-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/154.js#L15-L29) · [Before (L19514-L19543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/154.js#L19514-L19543)

```diff
-       for (var JD = 1; JD < arguments.length; JD++) {
-         var FD = null != arguments[JD] ? arguments[JD] : {};
-         JD % 2 ? sD(Object(FD), !0).forEach((function(JD) {
-           xD(DD, JD, FD[JD])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : sD(Object(FD)).forEach((function(JD) {
-           Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
-         }))
-       }
-       return DD
-     }
- 
-     function xD(DD, JD, FD) {
-       return (JD = function(DD) {
-         var JD = function(DD, JD) {
-           if ("object" != kD(DD) || !DD) return DD;
-           var FD = DD[Symbol.toPrimitive];
- ... (14 more removed lines; see GitHub link above)
+       let {
+         locked: JI,
+         children: iI
+       } = II;
+       const pI = (0, mI.useRef)(null),
+         wI = (0, EI.e)(pI, "y");
+       return (0, gI.jsx)("div", {
+         ref: pI,
+         className: rI()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: wI.before,
+           CreateCustomLobbyBodyMoreBelow: wI.after
+         }),
+         "data-pad-ignore": JI || void 0,
+         children: iI
+       })
```

#### 4. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19633-L19644` → after: `L32-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/154.js#L32-L34) · [Before (L19633-L19644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/154.js#L19633-L19644)

```diff
-   8195: (DD, JD, FD) => {
-     FD.d(JD, {
-       C: () => bD,
-       e: () => KD,
-       h: () => ZD,
-       j: () => VD,
-       m: () => qD,
-       n: () => ND,
-       r: () => mD,
-       s: () => ED,
-       u: () => aD,
-       y: () => MD
+   42128: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       showFirstWorldSetupV2Popup: () => LI
```

#### 5. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19646-L19655` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/154.js#L36-L37) · [Before (L19646-L19655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/154.js#L19646-L19655)

```diff
-     var kD = FD(7959),
-       sD = FD.n(kD),
-       UD = FD(8183),
-       xD = FD.n(UD),
-       dD = FD(7935),
-       uD = FD.n(dD),
-       pD = FD(8038),
-       zD = FD.n(pD),
-       jD = FD(7847),
-       tD = FD.n(jD),
+     iI(7998), iI(38283);
+     var pI = iI(7172),
```

#### 6. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19657-L19715` → after: `L39-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L39-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/154.js#L39-L54) · [Before (L19657-L19715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/154.js#L19657-L19715)

```diff
-       yD = FD(8201),
-       hD = FD(7928),
-       rD = FD(8208),
-       GD = FD(8214),
-       BD = ["children"],
-       LD = ["children"];
- 
-     function SD(DD, JD) {
-       if (null == DD) return {};
-       var FD, kD, sD = function(DD, JD) {
-         if (null == DD) return {};
-         var FD = {};
-         for (var kD in DD)
-           if (Object.prototype.hasOwnProperty.call(DD, kD)) {
-             if (JD.indexOf(kD) >= 0) continue;
-             FD[kD] = DD[kD]
- ... (43 more removed lines; see GitHub link above)
+       mI = iI(3132),
+       EI = iI(1566),
+       gI = iI(1857),
+       wI = iI(38303),
+       MI = iI(8e3),
+       uI = iI(2008),
+       xI = iI(1674),
+       kI = iI(3028),
+       eI = iI(38295),
+       PI = iI(7170),
+       DI = iI(1453);
+ 
+     function LI(II) {
+       const JI = {
+         requested: !1,
+         closed: !1
```

#### 7. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19717-L19783` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L56-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/154.js#L56-L64) · [Before (L19717-L19783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/154.js#L19717-L19783)

```diff
- 
-     function ZD(DD, JD) {
-       var FD = [],
-         kD = [];
-       return kD = Array.isArray(JD) ? JD.map((function(DD) {
-         return qD(DD)
-       })) : [qD(JD)], CD(DD).forEach((function(DD) {
-         var JD = sD()(DD, "type.displayName") || sD()(DD, "type.name"); - 1 !== kD.indexOf(JD) && FD.push(DD)
-       })), FD
-     }
- 
-     function VD(DD, JD) {
-       var FD = ZD(DD, JD);
-       return FD && FD[0]
-     }
-     var bD = function(DD) {
- ... (51 more removed lines; see GitHub link above)
+       gI.NotificationProvider.showCustomPopup({
+         body: iI => (0, DI.jsx)(XI, {
+           flow: JI,
+           close: iI,
+           ...II
+         }),
+         middleScreenPopupClassName: "CreateCustomLobbyPopup",
+         onClose: () => {
+           JI.closed = !0, JI.requested || (0, PI.n)("none")
```

#### 8. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19785-L19848` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/154.js#L66) · [Before (L19785-L19848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/154.js#L19785-L19848)

```diff
-         return !1
-       },
-       MD = function(DD, JD) {
-         var FD = [],
-           kD = {};
-         return CD(DD).forEach((function(DD, sD) {
-           if (iD(DD)) FD.push(DD);
-           else if (DD) {
-             var UD = qD(DD.type),
-               xD = JD[UD] || {},
-               dD = xD.handler,
-               uD = xD.once;
-             if (dD && (!uD || !kD[UD])) {
-               var pD = dD(DD, UD, sD);
-               FD.push(pD), kD[UD] = !0
-             }
- ... (48 more removed lines; see GitHub link above)
+       })
```

#### 9. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19852-L19917` → after: `L70-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L70-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/154.js#L70-L96) · [Before (L19852-L19917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/154.js#L19852-L19917)

```diff
-       for (var JD = 1; JD < arguments.length; JD++) {
-         var FD = null != arguments[JD] ? arguments[JD] : {};
-         JD % 2 ? dD(Object(FD), !0).forEach((function(JD) {
-           pD(DD, JD, FD[JD])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : dD(Object(FD)).forEach((function(JD) {
-           Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
-         }))
-       }
-       return DD
-     }
- 
-     function pD(DD, JD, FD) {
-       return (JD = function(DD) {
-         var JD = function(DD, JD) {
-           if ("object" != xD(DD) || !DD) return DD;
-           var FD = DD[Symbol.toPrimitive];
- ... (50 more removed lines; see GitHub link above)
+       let {
+         flow: JI,
+         close: iI,
+         onCreating: gI,
+         onCreated: LI,
+         onFailedClosed: XI,
+         join: HI
+       } = II;
+       const {
+         t: qI
+       } = (0, EI.D)(), [hI, ZI] = (0, rI.useState)(pI.v), [KI, yI] = (0, rI.useState)(!1), [cI, nI] = (0, rI.useState)(""), CI = (0, kI.b)();
+       (0, rI.useEffect)((() => {
+         (0, PI.t)()
+       }), []);
+       const FI = II => ({
+         isEnabled: () => hI.plugins[II],
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19919-L19921` → after: `L98-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L98-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/154.js#L98-L163) · [Before (L19919-L19921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/154.js#L19919-L19921)

```diff
-       })), uD(uD(uD({}, tD), kD.b.getWithHeight(pD, xD)), {}, {
-         payload: zD,
-         item: pD
+       });
+       return (0, DI.jsxs)("div", {
+         className: "CreateCustomLobby",
+         children: [(0, DI.jsx)(xI.b, {
+           children: qI("homePage:myWorld")
+         }), (0, DI.jsx)(wI.e, {
+           locked: KI,
+           children: (0, DI.jsxs)("div", {
+             className: "CreateCustomLobbyFields",
+             children: [(0, DI.jsx)(eI.d, {
+               value: hI.defaultGamemode,
+               onChange: II => {
+                 (0, pI.x)(II) && II !== hI.defaultGamemode && ((0, PI.q)({
+                   defaultGamemode: II
+                 }), ZI({
+                   ...hI,
+ ... (50 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19925` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/154.js#L167) · [Before (L19925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/154.js#L19925)

```diff
-   8713: (DD, JD, FD) => {
+   8e3: (II, JI, iI) => {
```

#### 12. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19927` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/154.js#L169) · [Before (L19927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/154.js#L19927)

```diff
-       e: () => dD
+       b: () => uI
```

#### 13. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19929` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/154.js#L171) · [Before (L19929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/154.js#L19929)

```diff
-     var kD = FD(8717),
+     var pI = iI(1427),
```

#### 14. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19931-L19948` → after: `L173-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/154.js#L173-L177) · [Before (L19931-L19948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/154.js#L19931-L19948)

```diff
-       UD = FD(8038),
-       xD = FD.n(UD);
- 
-     function dD(DD, JD, FD) {
-       return !0 === JD ? sD()(DD, FD) : xD()(JD) ? sD()(DD, JD) : DD
-     }
-   },
-   8214: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => zD,
-       h: () => pD,
-       j: () => dD,
-       l: () => jD,
-       n: () => tD
-     });
-     var kD = FD(66),
- ... (2 more removed lines; see GitHub link above)
+       mI = iI(7172),
+       EI = iI(1566),
+       gI = iI(1639),
+       wI = iI(1453);
+     const MI = [...mI.g, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 15. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19951-L19955` → after: `L180-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L180-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/154.js#L180-L206) · [Before (L19951-L19955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/154.js#L19951-L19955)

```diff
-       return xD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
-         return typeof DD
-       } : function(DD) {
-         return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
-       }, xD(DD)
+       const {
+         disabled: JI,
+         hideWrapper: iI
+       } = II, {
+         t: pI
+       } = (0, EI.D)(), rI = (II.advancedMode ? MI.map((JI => [JI, II.callbacks[JI]])) : mI.g.map((JI => [JI, II.callbacks[JI]]))).map((II => {
+         let [iI, pI] = II;
+         return (0, wI.jsx)(xI, {
+           plugin: iI,
+           callbacks: pI,
+           disabled: JI
+         }, iI)
+       }));
+       return iI ? (0, wI.jsx)("div", {
+         className: "PluginsGrid",
+         children: rI
+ ... (11 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L20006-L20059` → after: `L210-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L210-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/154.js#L210-L251) · [Before (L20006-L20059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/154.js#L20006-L20059)

```diff
-       if ("object" === typeof DD && null !== DD) {
-         var JD = DD.$$typeof;
-         switch (JD) {
-           case kD:
-             switch (DD = DD.type) {
-               case UD:
-               case dD:
-               case xD:
-               case tD:
-               case eD:
-                 return DD;
-               default:
-                 switch (DD = DD && DD.$$typeof) {
-                   case zD:
-                   case pD:
-                   case jD:
- ... (38 more removed lines; see GitHub link above)
+       let {
+         plugin: JI,
+         callbacks: {
+           isEnabled: iI,
+           Iy: pI
+         },
+         disabled: mI
+       } = II;
+       const {
+         t: MI
+       } = (0, EI.D)(), uI = iI();
+       return (0, wI.jsxs)(gI.d, {
+         level: 2,
+         className: rI()("PluginCard", {
+           PluginCardEnabled: uI,
+           PluginCardDisabledForm: mI
+ ... (26 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L20061-L20094` → after: `L253-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L253-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/154.js#L253-L269) · [Before (L20061-L20094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/154.js#L20061-L20094)

```diff
-   },
-   8864: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => UD,
-       c: () => dD
-     });
-     var kD = FD(8873),
-       sD = FD(8882);
- 
-     function UD() {
-       var DD, JD, FD = (0, sD.b)().unknown(void 0),
-         xD = FD.domain,
-         dD = FD.range,
-         uD = 0,
-         pD = 1,
-         zD = !1,
- ... (18 more removed lines; see GitHub link above)
+     const kI = {
+         fallDamage: "classic:enableFallDamage",
+         tpRequests: "classic:enableTpRequests",
+         spawnProtection: "classic:enableSpawnProtection",
+         spawnReset: "classic:enableSpawnReset",
+         smpMarketplace: "classic:enableSmpMarketplace",
+         survivalGuns: "classic:enableSurvivalGuns",
+         dayNight: "classic:enableDayNight"
+       },
+       eI = {
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+ ... (1 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L20132-L20157` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/154.js#L272) · [Before (L20132-L20157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/154.js#L20132-L20157)

```diff
-   8873: (DD, JD, FD) => {
-     function kD(DD, JD) {
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           this.range(DD);
-           break;
-         default:
-           this.range(JD).domain(DD)
-       }
-       return this
-     }
- 
-     function sD(DD, JD) {
-       switch (arguments.length) {
- ... (10 more removed lines; see GitHub link above)
+   38295: (II, JI, iI) => {
```

#### 19. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L20168-L20203` → after: `L277-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L277-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/154.js#L277-L283) · [Before (L20168-L20203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/154.js#L20168-L20203)

```diff
-     class kD extends Map {
-       constructor(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dD;
-         if (super(), Object.defineProperties(this, {
-             _intern: {
-               value: new Map
-             },
-             _key: {
-               value: JD
-             }
-           }), null != DD)
-           for (const [FD, kD] of DD) this.set(FD, kD)
-       }
-       get(DD) {
-         return super.get(sD(this, DD))
-       }
- ... (20 more removed lines; see GitHub link above)
+     var pI = iI(1639),
+       rI = (iI(66), iI(1427)),
+       mI = iI.n(rI),
+       EI = iI(7172),
+       gI = iI(453),
+       wI = iI(1566),
+       MI = iI(1453);
```

#### 20. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L20205` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/154.js#L285) · [Before (L20205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/154.js#L20205)

```diff
-     function UD(DD, JD) {
+     function uI(II) {
```

#### 21. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L20207-L20208` → after: `L287-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L287-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/154.js#L287-L290) · [Before (L20207-L20208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/154.js#L20207-L20208)

```diff
-         _intern: FD,
-         _key: kD
+         value: JI,
+         onChange: iI,
+         showAll: rI,
+         disabled: uI = !1
```

#### 22. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L20210-L20211` → after: `L292-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L292-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/154.js#L292-L320) · [Before (L20210-L20211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/154.js#L20210-L20211)

```diff
-       const sD = kD(JD);
-       return FD.has(sD) ? FD.get(sD) : (FD.set(sD, JD), JD)
+       const {
+         t: xI
+       } = (0, wI.D)();
+       return (0, MI.jsxs)("div", {
+         className: mI()("BloxdForm GamemodeForm", {
+           BasicOptions: !rI
+         }),
+         children: [(0, MI.jsx)("div", {
+           className: "SectionTitle",
+           children: xI("classic:defaultGamemode")
+         }), (0, MI.jsx)(pI.d, {
+           level: 2,
+           className: "SectionBody",
+           children: EI.E.map((II => rI || (0, EI.x)(II) ? (0, MI.jsx)("button", {
+             type: "button",
+             className: mI()("WorldGamemode", {
+ ... (13 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L20214` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/154.js#L323) · [Before (L20214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/154.js#L20214)

```diff
-     function xD(DD, JD) {
+     function xI(II) {
```

#### 24. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L20216-L20217` → after: `L325-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L325-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/154.js#L325-L330) · [Before (L20216-L20217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/154.js#L20216-L20217)

```diff
-         _intern: FD,
-         _key: kD
+         mapTypes: JI,
+         value: iI,
+         onChange: rI,
+         showAll: uI,
+         disabled: xI = !1,
+         children: kI
```

#### 25. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L20219-L20372` → after: `L332-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L332-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/154.js#L332-L360) · [Before (L20219-L20372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/154.js#L20219-L20372)

```diff
-       const sD = kD(JD);
-       return FD.has(sD) && (JD = FD.get(sD), FD.delete(sD)), JD
-     }
- 
-     function dD(DD) {
-       return null !== DD && "object" === typeof DD ? DD.valueOf() : DD
-     }
-     var uD = FD(8873);
-     const pD = Symbol("implicit");
- 
-     function zD() {
-       var DD = new kD,
-         JD = [],
-         FD = [],
-         sD = pD;
- 
- ... (138 more removed lines; see GitHub link above)
+       const {
+         t: eI
+       } = (0, wI.D)();
+       return (0, MI.jsxs)("div", {
+         className: mI()("BloxdForm MapTypeForm", {
+           BasicOptions: !uI
+         }),
+         children: [(0, MI.jsx)("div", {
+           className: "SectionTitle",
+           children: eI("customLobby:mapType")
+         }), (0, MI.jsx)(pI.d, {
+           level: 2,
+           className: "SectionBody",
+           children: JI.map((II => uI || (0, EI.z)(II) ? (0, MI.jsx)("button", {
+             type: "button",
+             className: mI()("MapType", {
+ ... (13 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L20376-L20391` → after: `L363-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/154.js#L363-L364) · [Before (L20376-L20391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/154.js#L20376-L20391)

```diff
-   8685: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => UD
-     });
-     var kD = !0,
-       sD = "Invariant failed";
- 
-     function UD(DD, JD) {
-       if (!DD) {
-         if (kD) throw new Error(sD);
-         var FD = "function" === typeof JD ? JD() : JD,
-           UD = FD ? "".concat(sD, ": ").concat(FD) : sD;
-         throw new Error(UD)
-       }
-     }
-   }
+   7998: () => {},
+   38283: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/155.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/155.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe)

#### 1. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/155.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/155.js#L2)

```diff
- export const ids = [155, 724];
+ export const ids = [155];
```

#### 2. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L4-L14` → after: `L4-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L4-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/155.js#L4-L73) · [Before (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/155.js#L4-L14)

```diff
-   7736: (DD, JD, FD) => {
-     var kD = FD(7739);
- 
-     function sD() {}
- 
-     function UD() {}
-     UD.resetWarningCache = sD, DD.exports = function() {
-       function DD(DD, JD, FD, sD, UD, xD) {
-         if (xD !== kD) {
-           var dD = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw dD.name = "Invariant Violation", dD
+   38303: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => wI
+     });
+     var pI = iI(1427),
+       rI = iI.n(pI),
+       mI = iI(66),
+       EI = iI(7136),
+       gI = iI(1453);
+ 
+     function wI(II) {
+       let {
+         locked: JI,
+         children: iI
+       } = II;
+       const pI = (0, mI.useRef)(null),
+ ... (54 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L16-L66` → after: `L75-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L75-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/155.js#L75-L86) · [Before (L16-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/155.js#L16-L66)

```diff
-       }
- 
-       function JD() {
-         return DD
-       }
-       DD.isRequired = DD;
-       var FD = {
-         array: DD,
-         bigint: DD,
-         bool: DD,
-         func: DD,
-         number: DD,
-         object: DD,
-         string: DD,
-         symbol: DD,
-         any: DD,
- ... (35 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function HI(II) {
+       let {
+         flow: JI,
+         close: iI,
+         onCreating: gI,
+         onCreated: XI,
+         onFailedClosed: HI,
+         join: qI
+       } = II;
```

#### 4. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L69-L87` → after: `L89-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L89-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/155.js#L89-L105) · [Before (L69-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/155.js#L69-L87)

```diff
-       } = (0, UD.I)(), JD = (0, kD.useNavigatePreserveSearch)();
-       return (0, dD.b)(), (0, pD.jsxs)("div", {
-         className: "ShaderPackPublishPage AnimFadeIn",
-         children: [(0, pD.jsx)("div", {
-           className: "ShaderPackPublishBack",
-           children: (0, pD.jsx)(sD.d, {
-             onClick: () => {
-               JD(uD.$)
-             },
-             children: DD("shaderPackListing:backToPacks")
-           })
-         }), (0, pD.jsx)("h1", {
-           className: "ShaderPackPublishTitle",
-           children: DD("shaderPackListing:publishTitle")
-         }), (0, pD.jsx)(xD.ShaderPackPublishForm, {
-           existing: null,
- ... (3 more removed lines; see GitHub link above)
+       } = (0, EI.D)(), [ZI, KI] = (0, rI.useState)(pI.v), [yI, cI] = (0, rI.useState)(!1), [nI, CI] = (0, rI.useState)(!1), [FI, NI] = (0, rI.useState)(""), AI = (0, rI.useRef)(performance.now()), VI = (0, eI.b)();
+       (0, rI.useEffect)((() => {
+         (0, DI.t)()
+       }), []);
+       const bI = () => (performance.now() - AI.current) / 1e3,
+         WI = II => ({
+           isEnabled: () => ZI.plugins[II],
+           Iy: JI => {
+             (0, DI.q)({
+               plugin: II,
+               enabled: JI
+             }), KI({
+               ...ZI,
+               plugins: {
+                 ...ZI.plugins,
+                 [II]: JI
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L93` → after: `L200-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L200-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/155.js#L200-L398) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/155.js#L93)

```diff
-   }
+   },
+   8e3: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => uI
+     });
+     var pI = iI(1427),
+       rI = iI.n(pI),
+       mI = iI(7172),
+       EI = iI(1566),
+       gI = iI(1639),
+       wI = iI(1453);
+     const MI = [...mI.g, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+ 
+     function uI(II) {
+       const {
+         disabled: JI,
+ ... (183 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/156.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/156.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4)

#### 1. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L4-L48` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L4-L14) · [Before (L4-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L4-L48)

```diff
-   9557: (DD, JD, FD) => {
-     function kD(DD) {
-       return kD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
-         return typeof DD
-       } : function(DD) {
-         return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
-       }, kD(DD)
-     }
-     Object.defineProperty(JD, "__esModule", {
-       value: !0
-     }), JD.default = void 0;
-     var sD = jD(FD(1319)),
-       UD = function(DD, JD) {
-         if (!JD && DD && DD.__esModule) return DD;
-         if (null === DD || "object" !== kD(DD) && "function" !== typeof DD) return {
-           default: DD
- ... (29 more removed lines; see GitHub link above)
+   8053: (II, JI) => {
+     JI.c = function(II, JI) {
+       if (II && JI) {
+         var iI = Array.isArray(JI) ? JI : JI.split(","),
+           pI = II.name || "",
+           rI = (II.type || "").toLowerCase(),
+           mI = rI.replace(/\/.*$/, "");
+         return iI.some((function(II) {
+           var JI = II.trim().toLowerCase();
+           return "." === JI.charAt(0) ? pI.toLowerCase().endsWith(JI) : JI.endsWith("/*") ? mI === JI.replace(/\/.*$/, "") : rI === JI
+         }))
```

#### 2. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L52-L79` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L27-L33) · [Before (L52-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L52-L79)

```diff
-     function tD(DD, JD) {
-       var FD = "undefined" !== typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
-       if (!FD) {
-         if (Array.isArray(DD) || (FD = function(DD, JD) {
-             if (!DD) return;
-             if ("string" === typeof DD) return eD(DD, JD);
-             var FD = Object.prototype.toString.call(DD).slice(8, -1);
-             "Object" === FD && DD.constructor && (FD = DD.constructor.name);
-             if ("Map" === FD || "Set" === FD) return Array.from(DD);
-             if ("Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD)) return eD(DD, JD)
-           }(DD)) || JD && DD && "number" === typeof DD.length) {
-           FD && (DD = FD);
-           var kD = 0,
-             sD = function() {};
-           return {
-             s: sD,
- ... (12 more removed lines; see GitHub link above)
+     function EI(II, JI, iI, pI) {
+       return new(iI || (iI = Promise))((function(rI, mI) {
+         function EI(II) {
+           try {
+             wI(pI.next(II))
+           } catch (JI) {
+             mI(JI)
```

#### 3. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L82-L97` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L36-L37) · [Before (L82-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L82-L97)

```diff
-         throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }
-       var UD, xD = !0,
-         dD = !1;
-       return {
-         s: function() {
-           FD = FD.call(DD)
-         },
-         n: function() {
-           var DD = FD.next();
-           return xD = DD.done, DD
-         },
-         e: function(DD) {
-           dD = !0, UD = DD
-         },
-         f: function() {
+ 
+         function gI(II) {
```

#### 4. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L99-L101` → after: `L39-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L39-L41) · [Before (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L99-L101)

```diff
-             xD || null == FD.return || FD.return()
-           } finally {
-             if (dD) throw UD
+             wI(pI.throw(II))
+           } catch (JI) {
+             mI(JI)
```

#### 5. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L108-L109` → after: `L133-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L133-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L133-L150) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L108-L109)

```diff
-       (null == JD || JD > DD.length) && (JD = DD.length);
-       for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
+       var iI = "function" === typeof Symbol && II[Symbol.iterator];
+       if (!iI) return II;
+       var pI, rI, mI = iI.call(II),
+         EI = [];
+       try {
+         for (;
+           (void 0 === JI || JI-- > 0) && !(pI = mI.next()).done;) EI.push(pI.value)
+       } catch (gI) {
+         rI = {
+           error: gI
+         }
+       } finally {
+         try {
+           pI && !pI.done && (iI = mI.return) && iI.call(mI)
+         } finally {
+           if (rI) throw rI.error
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L114-L116` → after: `L245-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L245-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L245-L266) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L114-L116)

```diff
-       for (var FD = 0; FD < JD.length; FD++) {
-         var kD = JD[FD];
-         kD.enumerable = kD.enumerable || !1, kD.configurable = !0, "value" in kD && (kD.writable = !0), Object.defineProperty(DD, kD.key, kD)
+       var iI = function(II) {
+         var JI = II.name;
+         if (JI && -1 !== JI.lastIndexOf(".") && !II.type) {
+           var iI = JI.split(".").pop().toLowerCase(),
+             pI = uI.get(iI);
+           pI && Object.defineProperty(II, "type", {
+             value: pI,
+             writable: !1,
+             configurable: !1,
+             enumerable: !0
+           })
+         }
+         return II
+       }(II);
+       if ("string" !== typeof iI.path) {
+         var pI = II.webkitRelativePath;
+ ... (6 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L121-L123` → after: `L300-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L300-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L300-L316) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L121-L123)

```diff
-       return hD = Object.setPrototypeOf || function(DD, JD) {
-         return DD.__proto__ = JD, DD
-       }, hD(DD, JD)
+       return EI(this, void 0, void 0, (function() {
+         var iI;
+         return gI(this, (function(pI) {
+           switch (pI.label) {
+             case 0:
+               return II.items ? (iI = HI(II.items).filter((function(II) {
+                 return "file" === II.kind
+               })), "drop" !== JI ? [2, iI] : [4, Promise.all(iI.map(qI))]) : [3, 2];
+             case 1:
+               return [2, XI(hI(pI.sent()))];
+             case 2:
+               return [2, XI(HI(II.files).map((function(II) {
+                 return xI(II)
+               })))]
+           }
+         }))
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L127-L147` → after: `L320-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L320-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L320-L329) · [Before (L127-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L127-L147)

```diff
-       var JD = function() {
-         if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
-         if (Reflect.construct.sham) return !1;
-         if ("function" === typeof Proxy) return !0;
-         try {
-           return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
-         } catch (DD) {
-           return !1
-         }
-       }();
-       return function() {
-         var FD, sD = BD(DD);
-         if (JD) {
-           var UD = BD(this).constructor;
-           FD = Reflect.construct(sD, arguments, UD)
-         } else FD = sD.apply(this, arguments);
- ... (5 more removed lines; see GitHub link above)
+       return II.filter((function(II) {
+         return -1 === kI.indexOf(II.name)
+       }))
+     }
+ 
+     function HI(II) {
+       if (null === II) return [];
+       for (var JI = [], iI = 0; iI < II.length; iI++) {
+         var pI = II[iI];
+         JI.push(pI)
```

#### 9. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L152` → after: `L341-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L341-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L341-L430) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L152)

```diff
-       if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
+       return II.reduce((function(II, JI) {
+         return MI(MI([], wI(II), !1), wI(Array.isArray(JI) ? hI(JI) : [JI]), !1)
+       }), [])
+     }
+ 
+     function ZI(II) {
+       var JI = II.getAsFile();
+       if (!JI) return Promise.reject("".concat(II, " is not a File"));
+       var iI = xI(JI);
+       return Promise.resolve(iI)
+     }
+ 
+     function KI(II) {
+       return EI(this, void 0, void 0, (function() {
+         return gI(this, (function(JI) {
+           return [2, II.isDirectory ? yI(II) : cI(II)]
+ ... (74 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L157-L159` → after: `L435-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L435-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L435-L443) · [Before (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L157-L159)

```diff
-       return BD = Object.setPrototypeOf ? Object.getPrototypeOf : function(DD) {
-         return DD.__proto__ || Object.getPrototypeOf(DD)
-       }, BD(DD)
+       for (var JI = 1; JI < arguments.length; JI++) {
+         var iI = null != arguments[JI] ? arguments[JI] : {};
+         JI % 2 ? FI(Object(iI), !0).forEach((function(JI) {
+           AI(II, JI, iI[JI])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(iI)) : FI(Object(iI)).forEach((function(JI) {
+           Object.defineProperty(II, JI, Object.getOwnPropertyDescriptor(iI, JI))
+         }))
+       }
+       return II
```

#### 11. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L202-L417` → after: `L455-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L455-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L455-L472) · [Before (L202-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L202-L417)

```diff
-         function xD(DD, JD) {
-           var FD;
-           return function(DD, JD) {
-             if (!(DD instanceof JD)) throw new TypeError("Cannot call a class as a function")
-           }(this, xD), LD(GD(FD = UD.call(this, DD, JD)), "handleFormat", (function(DD) {
-             var JD = FD.props.format;
-             return JD ? JD(DD) : DD
-           })), LD(GD(FD), "handleUpdate", (function() {
-             if (FD.slider) {
-               var DD = FD.props.orientation,
-                 JD = (0, uD.capitalize)(SD.orientation[DD].dimension),
-                 kD = FD.slider["offset".concat(JD)],
-                 sD = FD.handle["offset".concat(JD)];
-               FD.setState({
-                 limit: kD - sD,
-                 grab: sD / 2
- ... (200 more removed lines; see GitHub link above)
+     function VI(II, JI) {
+       return function(II) {
+         if (Array.isArray(II)) return II
+       }(II) || function(II, JI) {
+         var iI = null == II ? null : "undefined" !== typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
+         if (null == iI) return;
+         var pI, rI, mI = [],
+           EI = !0,
+           gI = !1;
+         try {
+           for (iI = iI.call(II); !(EI = (pI = iI.next()).done) && (mI.push(pI.value), !JI || mI.length !== JI); EI = !0);
+         } catch (wI) {
+           gI = !0, rI = wI
+         } finally {
+           try {
+             EI || null == iI.return || iI.return()
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L484-L509` → after: `L476-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L476-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L476-L478) · [Before (L484-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L484-L509)

```diff
-       }
-       DD.isRequired = DD;
-       var FD = {
-         array: DD,
-         bigint: DD,
-         bool: DD,
-         func: DD,
-         number: DD,
-         object: DD,
-         string: DD,
-         symbol: DD,
-         any: DD,
-         arrayOf: JD,
-         element: DD,
-         elementType: DD,
-         instanceOf: JD,
- ... (10 more removed lines; see GitHub link above)
+       }(II, JI) || bI(II, JI) || function() {
+         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 13. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L585-L587` → after: `L481-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L481-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L481-L487) · [Before (L585-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L585-L587)

```diff
-             function dD() {
-               xD(UD)
-             }
+     function bI(II, JI) {
+       if (II) {
+         if ("string" === typeof II) return WI(II, JI);
+         var iI = Object.prototype.toString.call(II).slice(8, -1);
+         return "Object" === iI && II.constructor && (iI = II.constructor.name), "Map" === iI || "Set" === iI ? Array.from(II) : "Arguments" === iI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(iI) ? WI(II, JI) : void 0
+       }
+     }
```

#### 14. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L589-L598` → after: `L489-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L489-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L489-L503) · [Before (L589-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L589-L598)

```diff
-             function uD() {
-               var DD = Date.now();
-               if (FD) {
-                 if (DD - sD < 2) return;
-                 kD = !0
-               } else FD = !0, kD = !1, setTimeout(dD, JD);
-               sD = DD
-             }
-             return uD
-           }(this.refresh.bind(this), 20)
+     function WI(II, JI) {
+       (null == JI || JI > II.length) && (JI = II.length);
+       for (var iI = 0, pI = new Array(JI); iI < JI; iI++) pI[iI] = II[iI];
+       return pI
+     }
+     var GI = "file-invalid-type",
+       jI = "file-too-large",
+       oI = "file-too-small",
+       fI = "too-many-files",
+       sI = function(II) {
+         II = Array.isArray(II) && 1 === II.length ? II[0] : II;
+         var JI = Array.isArray(II) ? "one of ".concat(II.join(", ")) : II;
+         return {
+           code: GI,
+           message: "File type must be ".concat(JI)
```

#### 15. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L600-L642` → after: `L505-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L505-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L505-L509) · [Before (L600-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L600-L642)

```diff
-         return DD.prototype.addObserver = function(DD) {
-           ~this.observers_.indexOf(DD) || this.observers_.push(DD), this.connected_ || this.connect_()
-         }, DD.prototype.removeObserver = function(DD) {
-           var JD = this.observers_,
-             FD = JD.indexOf(DD);
-           ~FD && JD.splice(FD, 1), !JD.length && this.connected_ && this.disconnect_()
-         }, DD.prototype.refresh = function() {
-           this.updateObservers_() && this.refresh()
-         }, DD.prototype.updateObservers_ = function() {
-           var DD = this.observers_.filter((function(DD) {
-             return DD.gatherActive(), DD.hasActive()
-           }));
-           return DD.forEach((function(DD) {
-             return DD.broadcastActive()
-           })), DD.length > 0
-         }, DD.prototype.connect_ = function() {
- ... (27 more removed lines; see GitHub link above)
+       },
+       tI = function(II) {
+         return {
+           code: jI,
+           message: "File is larger than ".concat(II, " ").concat(1 === II ? "byte" : "bytes")
```

#### 16. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L647` → after: `L513-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L513-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L513-L516) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L647)

```diff
-         return DD && DD.ownerDocument && DD.ownerDocument.defaultView || UD
+         return {
+           code: oI,
+           message: "File is smaller than ".concat(II, " ").concat(1 === II ? "byte" : "bytes")
+         }
```

#### 17. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L649` → after: `L518-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L518-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L518-L537) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L649)

```diff
-       tD = BD(0, 0, 0, 0);
+       TI = {
+         code: fI,
+         message: "Too many files"
+       };
+ 
+     function dI(II, JI) {
+       var iI = "application/x-moz-file" === II.type || (0, nI.c)(II, JI);
+       return [iI, iI ? null : sI(JI)]
+     }
+ 
+     function aI(II, JI, iI) {
+       if (OI(II.size))
+         if (OI(JI) && OI(iI)) {
+           if (II.size > iI) return [!1, tI(iI)];
+           if (II.size < JI) return [!1, SI(JI)]
+         } else {
+ ... (4 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L652` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L540) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L652)

```diff
-       return parseFloat(DD) || 0
+       return void 0 !== II && null !== II
```

#### 19. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L656-L659` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L544) · [Before (L656-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L656-L659)

```diff
-       for (var JD = [], FD = 1; FD < arguments.length; FD++) JD[FD - 1] = arguments[FD];
-       return JD.reduce((function(JD, FD) {
-         return JD + eD(DD["border-" + FD + "-width"])
-       }), 0)
+       return "function" === typeof II.isPropagationStopped ? II.isPropagationStopped() : "undefined" !== typeof II.cancelBubble && II.cancelBubble
```

#### 20. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L663-L671` → after: `L548-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L548-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L548-L606) · [Before (L663-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L663-L671)

```diff
-       var JD = DD.clientWidth,
-         FD = DD.clientHeight;
-       if (!JD && !FD) return tD;
-       var kD = jD(DD).getComputedStyle(DD),
-         sD = function(DD) {
-           for (var JD = {}, FD = 0, kD = ["top", "right", "bottom", "left"]; FD < kD.length; FD++) {
-             var sD = kD[FD],
-               UD = DD["padding-" + sD];
-             JD[sD] = eD(UD)
+       return II.dataTransfer ? Array.prototype.some.call(II.dataTransfer.types, (function(II) {
+         return "Files" === II || "application/x-moz-file" === II
+       })) : !!II.target && !!II.target.files
+     }
+ 
+     function QI(II) {
+       II.preventDefault()
+     }
+ 
+     function UI() {
+       for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
+       return function(II) {
+         for (var iI = arguments.length, pI = new Array(iI > 1 ? iI - 1 : 0), rI = 1; rI < iI; rI++) pI[rI - 1] = arguments[rI];
+         return JI.some((function(JI) {
+           return !YI(II) && JI && JI.apply(void 0, [II].concat(pI)), YI(II)
+         }))
+ ... (43 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L673-L684` → after: `L608-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L608-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L608-L619) · [Before (L673-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L673-L684)

```diff
-           return JD
-         }(kD),
-         UD = sD.left + sD.right,
-         xD = sD.top + sD.bottom,
-         dD = eD(kD.width),
-         uD = eD(kD.height);
-       if ("border-box" === kD.boxSizing && (Math.round(dD + UD) !== JD && (dD -= yD(kD, "left", "right") + UD), Math.round(uD + xD) !== FD && (uD -= yD(kD, "top", "bottom") + xD)), ! function(DD) {
-           return DD === jD(DD).document.documentElement
-         }(DD)) {
-         var pD = Math.round(dD + UD) - JD,
-           zD = Math.round(uD + xD) - FD;
-         1 !== Math.abs(pD) && (dD -= pD), 1 !== Math.abs(zD) && (uD -= zD)
+         }
+         return mI
+       }(II, JI) || rJ(II, JI) || function() {
+         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ 
+     function rJ(II, JI) {
+       if (II) {
+         if ("string" === typeof II) return mJ(II, JI);
+         var iI = Object.prototype.toString.call(II).slice(8, -1);
+         return "Object" === iI && II.constructor && (iI = II.constructor.name), "Map" === iI || "Set" === iI ? Array.from(II) : "Arguments" === iI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(iI) ? mJ(II, JI) : void 0
```

#### 22. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L688-L692` → after: `L622-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L622-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L622-L638) · [Before (L688-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L688-L692)

```diff
-     var rD = "undefined" !== typeof SVGGraphicsElement ? function(DD) {
-       return DD instanceof jD(DD).SVGGraphicsElement
-     } : function(DD) {
-       return DD instanceof jD(DD).SVGElement && "function" === typeof DD.getBBox
-     };
+ 
+     function mJ(II, JI) {
+       (null == JI || JI > II.length) && (JI = II.length);
+       for (var iI = 0, pI = new Array(JI); iI < JI; iI++) pI[iI] = II[iI];
+       return pI
+     }
+ 
+     function EJ(II, JI) {
+       var iI = Object.keys(II);
+       if (Object.getOwnPropertySymbols) {
+         var pI = Object.getOwnPropertySymbols(II);
+         JI && (pI = pI.filter((function(JI) {
+           return Object.getOwnPropertyDescriptor(II, JI).enumerable
+         }))), iI.push.apply(iI, pI)
+       }
+       return iI
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L695-L698` → after: `L641-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L641-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L641-L649) · [Before (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L695-L698)

```diff
-       return sD ? rD(DD) ? function(DD) {
-         var JD = DD.getBBox();
-         return BD(0, 0, JD.width, JD.height)
-       }(DD) : hD(DD) : tD
+       for (var JI = 1; JI < arguments.length; JI++) {
+         var iI = null != arguments[JI] ? arguments[JI] : {};
+         JI % 2 ? EJ(Object(iI), !0).forEach((function(JI) {
+           wJ(II, JI, iI[JI])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(iI)) : EJ(Object(iI)).forEach((function(JI) {
+           Object.defineProperty(II, JI, Object.getOwnPropertyDescriptor(iI, JI))
+         }))
+       }
+       return II
```

#### 24. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L701-L706` → after: `L652-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L652-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L652-L672) · [Before (L701-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L701-L706)

```diff
-     function BD(DD, JD, FD, kD) {
-       return {
-         x: DD,
-         y: JD,
-         width: FD,
-         height: kD
+     function wJ(II, JI, iI) {
+       return JI in II ? Object.defineProperty(II, JI, {
+         value: iI,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : II[JI] = iI, II
+     }
+ 
+     function MJ(II, JI) {
+       if (null == II) return {};
+       var iI, pI, rI = function(II, JI) {
+         if (null == II) return {};
+         var iI, pI, rI = {},
+           mI = Object.keys(II);
+         for (pI = 0; pI < mI.length; pI++) iI = mI[pI], JI.indexOf(iI) >= 0 || (rI[iI] = II[iI]);
+ ... (5 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L709-L711` → after: `L676-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L676-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L676-L683) · [Before (L709-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L709-L711)

```diff
-     var LD = function() {
-         function DD(DD) {
-           this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = BD(0, 0, 0, 0), this.target = DD
+     var uJ = (0, pI.forwardRef)((function(II, JI) {
+       var iI = II.children,
+         rI = eJ(MJ(II, zI)),
+         mI = rI.open,
+         EI = MJ(rI, BI);
+       return (0, pI.useImperativeHandle)(JI, (function() {
+         return {
+           open: mI
```

#### 26. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L713-L743` → after: `L685-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L685-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L685-L701) · [Before (L713-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L713-L743)

```diff
-         return DD.prototype.isActive = function() {
-           var DD = GD(this.target);
-           return this.contentRect_ = DD, DD.width !== this.broadcastWidth || DD.height !== this.broadcastHeight
-         }, DD.prototype.broadcastRect = function() {
-           var DD = this.contentRect_;
-           return this.broadcastWidth = DD.width, this.broadcastHeight = DD.height, DD
-         }, DD
-       }(),
-       SD = function(DD, JD) {
-         var FD = function(DD) {
-           var JD = DD.x,
-             FD = DD.y,
-             kD = DD.width,
-             sD = DD.height,
-             UD = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
-             xD = Object.create(UD.prototype);
- ... (15 more removed lines; see GitHub link above)
+       }), [mI]), pI.createElement(pI.Fragment, null, iI(gJ(gJ({}, EI), {}, {
+         open: mI
+       })))
+     }));
+     uJ.displayName = "Dropzone";
+     var xJ = {
+       disabled: !1,
+       getFilesFromEvent: function(II) {
+         return EI(this, void 0, void 0, (function() {
+           return gI(this, (function(JI) {
+             return eI(II) && eI(II.dataTransfer) ? [2, LI(II.dataTransfer, II.type)] : function(II) {
+               return eI(II) && eI(II.target)
+             }(II) ? [2, PI(II)] : Array.isArray(II) && II.every((function(II) {
+               return "getFile" in II && "function" === typeof II.getFile
+             })) ? [2, DI(II)] : [2, []]
+           }))
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L745-L755` → after: `L703-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L703-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L703-L835) · [Before (L745-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L745-L755)

```diff
-       fD = function() {
-         function DD(DD, JD, FD) {
-           if (this.activeObservations_ = [], this.observations_ = new kD, "function" !== typeof DD) throw new TypeError("The callback provided as parameter 1 is not a function.");
-           this.callback_ = DD, this.controller_ = JD, this.callbackCtx_ = FD
-         }
-         return DD.prototype.observe = function(DD) {
-           if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
-           if ("undefined" !== typeof Element && Element instanceof Object) {
-             if (!(DD instanceof jD(DD).Element)) throw new TypeError('parameter 1 is not of type "Element".');
-             var JD = this.observations_;
-             JD.has(DD) || (JD.set(DD, new LD(DD)), this.controller_.addObserver(this), this.controller_.refresh())
+       maxSize: 1 / 0,
+       minSize: 0,
+       multiple: !0,
+       maxFiles: 0,
+       preventDropOnDocument: !0,
+       noClick: !1,
+       noKeyboard: !1,
+       noDrag: !1,
+       noDragEventsBubbling: !1,
+       validator: null,
+       useFsAccessApi: !0,
+       autoFocus: !1
+     };
+     uJ.defaultProps = xJ, uJ.propTypes = {
+       children: mI().func,
+       accept: mI().objectOf(mI().arrayOf(mI().string)),
+ ... (117 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L757-L762` → after: `L837-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L837-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L837-L845) · [Before (L757-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L757-L762)

```diff
-         }, DD.prototype.unobserve = function(DD) {
-           if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
-           if ("undefined" !== typeof Element && Element instanceof Object) {
-             if (!(DD instanceof jD(DD).Element)) throw new TypeError('parameter 1 is not of type "Element".');
-             var JD = this.observations_;
-             JD.has(DD) && (JD.delete(DD), JD.size || this.controller_.removeObserver(this))
+       }), [fI, BI, jI, rJ]);
+       var EJ = (0, pI.useRef)([]),
+         uJ = function(II) {
+           oI.current && oI.current.contains(II.target) || (II.preventDefault(), EJ.current = [])
+         };
+       (0, pI.useEffect)((function() {
+         return hI && (document.addEventListener("dragover", QI, !1), document.addEventListener("drop", uJ, !1)),
+           function() {
+             hI && (document.removeEventListener("dragover", QI), document.removeEventListener("drop", uJ))
```

#### 29. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L764-L769` → after: `L847-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L847-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L847-L889) · [Before (L764-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L764-L769)

```diff
-         }, DD.prototype.disconnect = function() {
-           this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
-         }, DD.prototype.gatherActive = function() {
-           var DD = this;
-           this.clearActive(), this.observations_.forEach((function(JD) {
-             JD.isActive() && DD.activeObservations_.push(JD)
+       }), [oI, hI]), (0, pI.useEffect)((function() {
+         return !rI && qI && oI.current && oI.current.focus(),
+           function() {}
+       }), [oI, qI, rI]);
+       var eJ = (0, pI.useCallback)((function(II) {
+           nI ? nI(II) : console.error(II)
+         }), [nI]),
+         LJ = (0, pI.useCallback)((function(II) {
+           II.preventDefault(), II.persist(), AJ(II), EJ.current = [].concat(iJ(EJ.current), [II.target]), RI(II) && Promise.resolve(mI(II)).then((function(JI) {
+             if (!YI(II) || cI) {
+               var iI = JI.length,
+                 pI = iI > 0 && function(II) {
+                   var JI = II.files,
+                     iI = II.accept,
+                     pI = II.minSize,
+                     rI = II.maxSize,
+ ... (27 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L771-L777` → after: `L891-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L891-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L891-L1042) · [Before (L771-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L771-L777)

```diff
-         }, DD.prototype.broadcastActive = function() {
-           if (this.hasActive()) {
-             var DD = this.callbackCtx_,
-               JD = this.activeObservations_.map((function(DD) {
-                 return new SD(DD.target, DD.broadcastRect())
-               }));
-             this.callback_.call(DD, JD, DD), this.clearActive()
+         }), [mI, uI, eJ, cI, bI, gI, EI, wI, MI, FI]),
+         XJ = (0, pI.useCallback)((function(II) {
+           II.preventDefault(), II.persist(), AJ(II);
+           var JI = RI(II);
+           if (JI && II.dataTransfer) try {
+             II.dataTransfer.dropEffect = "copy"
+           } catch (iI) {}
+           return JI && kI && kI(II), !1
+         }), [kI, cI]),
+         HJ = (0, pI.useCallback)((function(II) {
+           II.preventDefault(), II.persist(), AJ(II);
+           var JI = EJ.current.filter((function(II) {
+               return oI.current && oI.current.contains(II)
+             })),
+             iI = JI.indexOf(II.target); - 1 !== iI && JI.splice(iI, 1), EJ.current = JI, JI.length > 0 || (SI({
+             type: "setDraggedFiles",
+ ... (136 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L779-L796` → after: `L1044-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L1044-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L1044-L1111) · [Before (L779-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L779-L796)

```diff
-         }, DD.prototype.clearActive = function() {
-           this.activeObservations_.splice(0)
-         }, DD.prototype.hasActive = function() {
-           return this.activeObservations_.length > 0
-         }, DD
-       }(),
-       nD = "undefined" !== typeof WeakMap ? new WeakMap : new kD,
-       qD = function DD(JD) {
-         if (!(this instanceof DD)) throw new TypeError("Cannot call a class as a function.");
-         if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
-         var FD = pD.getInstance(),
-           kD = new fD(JD, FD, this);
-         nD.set(this, kD)
-       };
-     ["observe", "unobserve", "disconnect"].forEach((function(DD) {
-       qD.prototype[DD] = function() {
- ... (2 more removed lines; see GitHub link above)
+         }), [oI, KJ, yJ, cJ, nJ, LJ, XJ, HJ, hJ, KI, yI, rI]),
+         bJ = (0, pI.useCallback)((function(II) {
+           II.stopPropagation()
+         }), []),
+         WJ = (0, pI.useMemo)((function() {
+           return function() {
+             var II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+               JI = II.refKey,
+               iI = void 0 === JI ? "ref" : JI,
+               pI = II.onChange,
+               rI = II.onClick,
+               mI = MJ(II, JJ);
+             return gJ(gJ({}, wJ({
+               accept: bI,
+               multiple: wI,
+               type: "file",
+ ... (52 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L798-L799` → after: `L1113-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L1113-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/156.js#L1113-L1115) · [Before (L798-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/156.js#L798-L799)

```diff
-     }));
-     const ID = "undefined" !== typeof UD.ResizeObserver ? UD.ResizeObserver : qD
+     }
+ 
+     function DJ() {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/157.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/157.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076)

#### 1. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/157.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/157.js#L1)

```diff
- /*! For license information please see f5x29.157.e354c895.chunk.js.LICENSE.txt */
+ /*! For license information please see kqlyxh.157.06909931.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L5-L210` → after: `L5-L16555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L5-L16555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/157.js#L5-L16555) · [Before (L5-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/157.js#L5-L210)

```diff
-   41276: (DD, JD) => {
-     var FD = "anchor",
-       kD = [9875],
-       sD = "f13d",
-       UD = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     JD.e = {
-       prefix: "fas",
-       iconName: FD,
-       icon: [576, 512, kD, sD, UD]
-     }, JD.h = JD.e
-   },
-   9838: (DD, JD) => {
-     Object.defineProperty(JD, "__esModule", {
-       value: !0
-     });
-     var FD = "bolt",
- ... (190 more removed lines; see GitHub link above)
+   9327: function(II, JI, iI) {
+     var pI;
+     ! function() {
+       var rI, mI = 1e9,
+         EI = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         gI = !0,
+         wI = "[DecimalError] ",
+         MI = wI + "Invalid argument: ",
+         uI = wI + "Exponent out of range: ",
+         xI = Math.floor,
+ ... (16535 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L212-L214` → after: `L16557-L19417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16557-L19417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/157.js#L16557-L19417) · [Before (L212-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/157.js#L212-L214)

```diff
-           if (UD = kD[JD.toLowerCase()]) return UD === FD;
-           if (UD = sD[JD.toLowerCase()]) return UD === FD
-         } else if ("number" === typeof JD) return JD === FD;
+           return II > JI && (iI = II, II = JI, JI = iI),
+             function(iI) {
+               return Math.max(II, Math.min(JI, iI))
+             }
+         }(EI[0], EI[II - 1])), pI = II > 2 ? cJ : yJ, rI = mI = null, xI
+       }
+ 
+       function xI(JI) {
+         return null == JI || isNaN(JI = +JI) ? iI : (rI || (rI = pI(EI.map(II), gI, wI)))(II(MI(JI)))
+       }
+       return xI.invert = function(iI) {
+           return MI(JI((mI || (mI = pI(gI, EI.map(II), xJ)))(iI)))
+         }, xI.domain = function(II) {
+           return arguments.length ? (EI = Array.from(II, qJ), uI()) : EI.slice()
+         }, xI.range = function(II) {
+           return arguments.length ? (gI = Array.from(II), uI()) : gI.slice()
+ ... (2845 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L217-L283` → after: `L19447-L19715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19447-L19715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/157.js#L19447-L19715) · [Before (L217-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/157.js#L217-L283)

```diff
-     };
-     var kD = (JD = DD.exports = FD).code = JD.codes = {
-         backspace: 8,
-         tab: 9,
-         enter: 13,
-         shift: 16,
-         ctrl: 17,
-         alt: 18,
-         "pause/break": 19,
-         "caps lock": 20,
-         esc: 27,
-         space: 32,
-         "page up": 33,
-         "page down": 34,
-         end: 35,
-         home: 36,
- ... (51 more removed lines; see GitHub link above)
+   },
+   9083: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => pI
+     });
+     var pI = {
+       isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
+       get: function(II) {
+         return pI[II]
+       },
+       set: function(II, JI) {
+         if ("string" === typeof II) pI[II] = JI;
+         else {
+           var iI = Object.keys(II);
+           iI && iI.length && iI.forEach((function(JI) {
+             pI[JI] = II[JI]
+ ... (253 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L285-L291` → after: `L19717-L19822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19717-L19822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/157.js#L19717-L19822) · [Before (L285-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/157.js#L285-L291)

```diff
-     for (UD = 97; UD < 123; UD++) kD[String.fromCharCode(UD)] = UD - 32;
-     for (var UD = 48; UD < 58; UD++) kD[UD - 48] = UD;
-     for (UD = 1; UD < 13; UD++) kD["f" + UD] = UD + 111;
-     for (UD = 0; UD < 10; UD++) kD["numpad " + UD] = UD + 96;
-     var xD = JD.names = JD.title = {};
-     for (UD in kD) xD[kD[UD]] = UD;
-     for (var dD in sD) kD[dD] = sD[dD]
+ 
+     function FI(II, JI) {
+       var iI = [],
+         pI = [];
+       return pI = Array.isArray(JI) ? JI.map((function(II) {
+         return yI(II)
+       })) : [yI(JI)], CI(II).forEach((function(II) {
+         var JI = rI()(II, "type.displayName") || rI()(II, "type.name"); - 1 !== pI.indexOf(JI) && iI.push(II)
+       })), iI
+     }
+ 
+     function NI(II, JI) {
+       var iI = FI(II, JI);
+       return iI && iI[0]
+     }
+     var AI = function(II) {
+ ... (90 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L293-L294` → after: `L19824-L19830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19824-L19830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/157.js#L19824-L19830) · [Before (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/157.js#L293-L294)

```diff
-   7736: (DD, JD, FD) => {
-     var kD = FD(7739);
+   9342: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => uI
+     });
+     var pI = iI(9144),
+       rI = iI(9253),
+       mI = iI(8505);
```

#### 7. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L296` → after: `L19832-L19838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19832-L19838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/157.js#L19832-L19838) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/157.js#L296)

```diff
-     function sD() {}
+     function EI(II) {
+       return EI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
+         return typeof II
+       } : function(II) {
+         return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
+       }, EI(II)
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L298-L303` → after: `L19840-L20031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19840-L20031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/157.js#L19840-L20031) · [Before (L298-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/157.js#L298-L303)

```diff
-     function UD() {}
-     UD.resetWarningCache = sD, DD.exports = function() {
-       function DD(DD, JD, FD, sD, UD, xD) {
-         if (xD !== kD) {
-           var dD = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw dD.name = "Invariant Violation", dD
+     function gI(II, JI) {
+       var iI = Object.keys(II);
+       if (Object.getOwnPropertySymbols) {
+         var pI = Object.getOwnPropertySymbols(II);
+         JI && (pI = pI.filter((function(JI) {
+           return Object.getOwnPropertyDescriptor(II, JI).enumerable
+         }))), iI.push.apply(iI, pI)
+       }
+       return iI
+     }
+ 
+     function wI(II) {
+       for (var JI = 1; JI < arguments.length; JI++) {
+         var iI = null != arguments[JI] ? arguments[JI] : {};
+         JI % 2 ? gI(Object(iI), !0).forEach((function(JI) {
+           MI(II, JI, iI[JI])
+ ... (176 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L308` → after: `L20082-L20094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20082-L20094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/157.js#L20082-L20094) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/157.js#L308)

```diff
-         return DD
+         var iI = EI().length,
+           pI = MI < wI,
+           rI = pI ? MI : wI,
+           mI = pI ? wI : MI;
+         II = (mI - rI) / Math.max(1, iI - xI + 2 * kI), uI && (II = Math.floor(II)), rI += (mI - rI - II * (iI - xI)) * eI, JI = II * (1 - xI), uI && (rI = Math.round(rI), JI = Math.round(JI));
+         var PI = function(II, JI, iI) {
+           II = +II, JI = +JI, iI = (rI = arguments.length) < 2 ? (JI = II, II = 0, 1) : rI < 3 ? 1 : +iI;
+           for (var pI = -1, rI = 0 | Math.max(0, Math.ceil((JI - II) / iI)), mI = new Array(rI); ++pI < rI;) mI[pI] = II + pI * iI;
+           return mI
+         }(iI).map((function(JI) {
+           return rI + II * JI
+         }));
+         return gI(pI ? PI.reverse() : PI)
```

#### 10. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L310-L334` → after: `L20096-L20129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20096-L20129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/157.js#L20096-L20129) · [Before (L310-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/157.js#L310-L334)

```diff
-       DD.isRequired = DD;
-       var FD = {
-         array: DD,
-         bigint: DD,
-         bool: DD,
-         func: DD,
-         number: DD,
-         object: DD,
-         string: DD,
-         symbol: DD,
-         any: DD,
-         arrayOf: JD,
-         element: DD,
-         elementType: DD,
-         instanceOf: JD,
-         node: DD,
- ... (9 more removed lines; see GitHub link above)
+       return delete iI.unknown, iI.domain = function(II) {
+         return arguments.length ? (EI(II), PI()) : EI()
+       }, iI.range = function(II) {
+         return arguments.length ? ([wI, MI] = II, wI = +wI, MI = +MI, PI()) : [wI, MI]
+       }, iI.rangeRound = function(II) {
+         return [wI, MI] = II, wI = +wI, MI = +MI, uI = !0, PI()
+       }, iI.bandwidth = function() {
+         return JI
+       }, iI.step = function() {
+         return II
+       }, iI.round = function(II) {
+         return arguments.length ? (uI = !!II, PI()) : uI
+       }, iI.padding = function(II) {
+         return arguments.length ? (xI = Math.min(1, kI = +II), PI()) : xI
+       }, iI.paddingInner = function(II) {
+         return arguments.length ? (xI = Math.min(1, II), PI()) : xI
+ ... (18 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L337-L338` → after: `L20132-L20161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20132-L20161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/157.js#L20132-L20161) · [Before (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/157.js#L337-L338)

```diff
-   7727: (DD, JD, FD) => {
-     DD.exports = FD(7736)()
+   9260: (II, JI, iI) => {
+     function pI(II, JI) {
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           this.range(II);
+           break;
+         default:
+           this.range(JI).domain(II)
+       }
+       return this
+     }
+ 
+     function rI(II, JI) {
+       switch (arguments.length) {
+ ... (14 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L340-L341` → after: `L20163-L20255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20163-L20255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/157.js#L20163-L20255) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/157.js#L340-L341)

```diff
-   7739: DD => {
-     DD.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
+   9269: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => uI,
+       g: () => MI
+     });
+     class pI extends Map {
+       constructor(II) {
+         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gI;
+         if (super(), Object.defineProperties(this, {
+             _intern: {
+               value: new Map
+             },
+             _key: {
+               value: JI
+             }
+           }), null != II)
+ ... (77 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L343` → after: `L20257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/157.js#L20257) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/157.js#L343)

```diff
-   42176: (DD, JD, FD) => {
+   9347: (II, JI, iI) => {
```

#### 14. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L347-L482` → after: `L20261-L20390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20261-L20390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/157.js#L20261-L20390) · [Before (L347-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/157.js#L347-L482)

```diff
-     var kD = FD(66);
-     const sD = kD.useLayoutEffect;
-     const UD = function(DD) {
-       var JD = (0, kD.useRef)(DD);
-       return sD((function() {
-         JD.current = DD
-       })), JD
-     };
-     var xD = function(DD) {
-       var JD = UD(DD);
-       (0, kD.useEffect)((function() {
-         var DD = function(DD) {
-           var FD;
-           if (null != JD.current && (FD = JD.current(DD)), DD.defaultPrevented && (DD.returnValue = ""), "string" === typeof FD) return DD.returnValue = FD, FD
-         };
-         return window.addEventListener("beforeunload", DD),
- ... (120 more removed lines; see GitHub link above)
+     Array.prototype.slice;
+ 
+     function pI(II) {
+       return "object" === typeof II && "length" in II ? II : Array.from(II)
+     }
+   },
+   9206: (II, JI, iI) => {
+     function pI(II) {
+       return function() {
+         return II
+       }
+     }
+     iI.d(JI, {
+       d: () => pI
+     })
+   },
+ ... (114 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/158.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/158.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056)

#### 1. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/158.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/158.js#L2)

```diff
- export const ids = [158, 159];
+ export const ids = [158, 730];
```

#### 2. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L4-L16` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/158.js#L4-L15) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/158.js#L4-L16)

```diff
-   7748: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => xD,
-       d: () => UD
-     });
-     var kD = FD(1455),
-       sD = FD(1927);
-     async function UD(DD, JD) {
-       try {
-         return await sD.b.getGame(DD, JD, !0)
-       } catch (FD) {
-         if ((0, sD.e)(FD)) throw FD;
-         return console.error("Failed to get game, asking again", FD), await sD.b.getGame(DD, JD, !0)
+   8038: (II, JI, iI) => {
+     var pI = iI(8047);
+ 
+     function rI() {}
+ 
+     function mI() {}
+     mI.resetWarningCache = rI, II.exports = function() {
+       function II(II, JI, iI, rI, mI, EI) {
+         if (EI !== pI) {
+           var gI = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw gI.name = "Invariant Violation", gI
+         }
```

#### 3. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L18-L27` → after: `L17-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L17-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/158.js#L17-L45) · [Before (L18-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/158.js#L18-L27)

```diff
-     }
-     async function xD(DD) {
-       const JD = await fetch(`${kD.clientSideServerUrls.s3Url}/${DD}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
-       if (404 === JD.status || 403 === JD.status) return null;
-       if (!JD.ok) throw new Error(`Failed to download the texture pack (${JD.status})`);
-       return await JD.json()
+ 
+       function JI() {
+         return II
+       }
+       II.isRequired = II;
+       var iI = {
+         array: II,
+         bigint: II,
+         bool: II,
+         func: II,
+         number: II,
+         object: II,
+         string: II,
+         symbol: II,
+         any: II,
+         arrayOf: JI,
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L30-L36` → after: `L48-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L48-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/158.js#L48-L56) · [Before (L30-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/158.js#L30-L36)

```diff
-   12317: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => tD,
-       e: () => uD,
-       g: () => pD,
-       k: () => jD,
-       m: () => eD
+   8036: (II, JI, iI) => {
+     II.exports = iI(8038)()
+   },
+   8047: II => {
+     II.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
+   },
+   9834: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       default: () => uI
```

#### 5. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L38-L161` → after: `L58-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L58-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/158.js#L58-L64) · [Before (L38-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/158.js#L38-L161)

```diff
-     var kD = FD(708),
-       sD = FD(1490),
-       UD = FD(2514);
-     const xD = 5e3;
- 
-     function dD(DD) {
-       return DD.code !== kD.g.REQUEST_TO_MATCHMAKING || !0 === DD.debugResult.yD ? null : void 0 !== DD.debugResult.error ? (0, UD.f)(DD.debugResult.error) ? "unreachable" : null : DD.message === kD.i || DD.message === kD.f ? "noServer" : null
-     }
- 
-     function uD(DD, JD) {
-       return sD.d.errorWithCode(DD, kD.g.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== JD && Number.isFinite(JD) ? {
-           retryAfterMs: JD
-         } : {}
-       })
- ... (108 more removed lines; see GitHub link above)
+     var pI = iI(2083),
+       rI = iI(6638),
+       mI = iI(1566),
+       EI = iI(9841),
+       gI = iI(9824),
+       wI = iI(7938),
+       MI = iI(1453);
```

#### 6. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L164-L217` → after: `L67-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L67-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/158.js#L67-L88) · [Before (L164-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/158.js#L164-L217)

```diff
-       if (xD.featureFlags.useTurnstile) throw new zD.TurnstilePageError
-     }
- 
-     function yD() {
-       return (0, pD.fetchAnonymousUserContext)(!0, {
-         canPrompt: !1
-       }).catch((DD => (console.warn("the guest context didn't load", DD), null)))
-     }
-     async function hD(DD, JD, FD, kD) {
-       try {
-         const sD = await FD;
-         if (null === sD) return void console.warn(`the texture pack step for ${DD} has no guest context: the pack in play stays`);
-         await JD.packForGame(DD, (0, jD.gamePackSource)(sD), kD)
-       } catch (sD) {
-         console.warn(`the texture pack step for ${DD} failed: the pack in play stays`, sD)
-       }
- ... (38 more removed lines; see GitHub link above)
+       const {
+         t: II
+       } = (0, mI.D)(), JI = (0, pI.useNavigatePreserveSearch)();
+       return (0, gI.e)(), (0, MI.jsxs)("div", {
+         className: "ShaderPackPublishPage AnimFadeIn",
+         children: [(0, MI.jsx)("div", {
+           className: "ShaderPackPublishBack",
+           children: (0, MI.jsx)(rI.d, {
+             onClick: () => {
+               JI(wI.Y)
+             },
+             children: II("shaderPackListing:backToPacks")
+           })
+         }), (0, MI.jsx)("h1", {
+           className: "ShaderPackPublishTitle",
+           children: II("shaderPackListing:publishTitle")
+ ... (6 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L219-L247` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/158.js#L90-L91) · [Before (L219-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/158.js#L219-L247)

```diff
-           return {
-             result: pD,
-             at: performance.now(),
-             askedAt: xD
-           }
-         }, xD = new uD.c((new AbortController).signal, (() => {})), pD = await (0, uD.m)(await sD(!1), sD, xD);
-         if (!pD.result.isError()) return pD.result.getValue();
-         const zD = pD.result.asError(),
-           {
-             error: jD
-           } = zD.debugResult;
-         if (jD instanceof Error) throw jD;
-         if (void 0 !== jD) throw new Error(zD.message);
-         throw new Error(`matchmaking refused: ${zD.message}`)
-       }(zD, JD, DD), yD = performance.now(), hD = sD.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(jD.gameServerHost);
-       if (hD.isError()) throw new Error(`no socket URL for ${jD.gameServerHost}: ${hD.asError().message}`);
- ... (13 more removed lines; see GitHub link above)
+         })]
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/159.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/159.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb)

#### 1. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L4-L7` → after: `L4-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/159.js#L4-L446) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/159.js#L4-L7)

```diff
-   7748: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => xD,
-       d: () => UD
+   9938: (II, JI, iI) => {
+     function pI(II) {
+       return pI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
+         return typeof II
+       } : function(II) {
+         return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
+       }, pI(II)
+     }
+     Object.defineProperty(JI, "__esModule", {
+       value: !0
+     }), JI.default = void 0;
+     var rI = xI(iI(1427)),
+       mI = function(II, JI) {
+         if (!JI && II && II.__esModule) return II;
+         if (null === II || "object" !== pI(II) && "function" !== typeof II) return {
+           default: II
+ ... (427 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L9-L28` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/159.js#L448-L449) · [Before (L9-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/159.js#L9-L28)

```diff
-     var kD = FD(1455),
-       sD = FD(1927);
-     async function UD(DD, JD) {
-       try {
-         return await sD.b.getGame(DD, JD, !0)
-       } catch (FD) {
-         if ((0, sD.e)(FD)) throw FD;
-         return console.error("Failed to get game, asking again", FD), await sD.b.getGame(DD, JD, !0)
-       }
-     }
-     async function xD(DD) {
-       const JD = await fetch(`${kD.clientSideServerUrls.s3Url}/${DD}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
- ... (4 more removed lines; see GitHub link above)
+     var KI = ZI;
+     JI.default = KI
```

#### 3. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L30` → after: `L451-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L451-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/159.js#L451-L518) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/159.js#L30)

```diff
-   44226: (DD, JD, FD) => {
+   9934: (II, JI, iI) => {
+     var pI;
+     JI.e = void 0;
+     var rI = ((pI = iI(9938)) && pI.__esModule ? pI : {
+       default: pI
+     }).default;
+     JI.e = rI
+   },
+   9949: (II, JI) => {
+     Object.defineProperty(JI, "__esModule", {
+       value: !0
+     }), JI.capitalize = function(II) {
+       return II.charAt(0).toUpperCase() + II.substr(1)
+     }, JI.clamp = function(II, JI, iI) {
+       return Math.min(Math.max(II, JI), iI)
+     }
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L32` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/159.js#L520) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/159.js#L32)

```diff
-       gamePackSource: () => sD
+       default: () => cI
```

#### 5. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L34-L36` → after: `L522-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L522-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/159.js#L522-L701) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/159.js#L34-L36)

```diff
-     var kD = FD(7748);
- 
-     function sD(DD) {
+     var pI = function() {
+         if ("undefined" !== typeof Map) return Map;
+ 
+         function II(II, JI) {
+           var iI = -1;
+           return II.some((function(II, pI) {
+             return II[0] === JI && (iI = pI, !0)
+           })), iI
+         }
+         return function() {
+           function JI() {
+             this.__entries__ = []
+           }
+           return Object.defineProperty(JI.prototype, "size", {
+             get: function() {
+               return this.__entries__.length
+ ... (164 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L38-L41` → after: `L703-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L703-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/159.js#L703-L799) · [Before (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/159.js#L38-L41)

```diff
-         packKey: async JD => (await (0, kD.d)(DD, JD)).customTexturePackKey,
-         fetchPack: kD.b
-       }
-     }
+         x: II,
+         y: JI,
+         width: iI,
+         height: pI
+       }
+     }
+     var qI = function() {
+         function II(II) {
+           this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = HI(0, 0, 0, 0), this.target = II
+         }
+         return II.prototype.isActive = function() {
+           var II = XI(this.target);
+           return this.contentRect_ = II, II.width !== this.broadcastWidth || II.height !== this.broadcastHeight
+         }, II.prototype.broadcastRect = function() {
+           var II = this.contentRect_;
+           return this.broadcastWidth = II.width, this.broadcastHeight = II.height, II
+ ... (81 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/160.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/160.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786)

#### 1. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4-L7` → after: `L5-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/160.js#L5-L18) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/160.js#L4-L7)

```diff
-   7781: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => zD,
-       f: () => pD
+   41673: (II, JI) => {
+     var iI = "anchor",
+       pI = [9875],
+       rI = "f13d",
+       mI = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     JI.d = {
+       prefix: "fas",
+       iconName: iI,
+       icon: [576, 512, pI, rI, mI]
+     }, JI.f = JI.d
+   },
+   10254: (II, JI) => {
+     Object.defineProperty(JI, "__esModule", {
+       value: !0
```

#### 2. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L9-L14` → after: `L20-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L20-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/160.js#L20-L294) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/160.js#L9-L14)

```diff
-     var kD = FD(66),
-       sD = FD(1862),
-       UD = FD(1447),
-       xD = FD(105),
-       dD = FD(5864),
-       uD = FD(1349);
+     var iI = "bolt",
+       pI = [9889, "zap"],
+       rI = "f0e7",
+       mI = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     JI.definition = {
+       prefix: "fas",
+       iconName: iI,
+       icon: [448, 512, pI, rI, mI]
+     }, JI.faBolt = JI.definition, JI.prefix = "fas", JI.iconName = iI, JI.width = 448, JI.height = 512, JI.ligatures = pI, JI.unicode = rI, JI.svgPathData = mI, JI.aliases = pI
+   },
+   10335: (II, JI) => {
+     var iI = "circle",
+       pI = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       rI = "f111",
+       mI = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     JI.d = {
+ ... (259 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L16-L18` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/160.js#L296) · [Before (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/160.js#L16-L18)

```diff
-     function pD() {
-       return !(0, xD.isMobile)()
-     }
+     function rI() {}
```

#### 4. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L20-L221` → after: `L298-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L298-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/160.js#L298-L303) · [Before (L20-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/160.js#L20-L221)

```diff
-     function zD(DD) {
-       let {
-         disabled: JD,
-         openFolderPicker: FD,
-         onFiles: xD
-       } = DD;
-       const {
-         t: zD
-       } = (0, UD.I)(), jD = (0, kD.useRef)(null);
-       return (0, uD.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, uD.jsx)("input", {
-           ref: jD,
-           type: "file",
-           accept: ".zip,application/zip",
- ... (186 more removed lines; see GitHub link above)
+     function mI() {}
+     mI.resetWarningCache = rI, II.exports = function() {
+       function II(II, JI, iI, rI, mI, EI) {
+         if (EI !== pI) {
+           var gI = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw gI.name = "Invariant Violation", gI
```

#### 5. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L226` → after: `L337-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L337-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/160.js#L337-L343) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/160.js#L226)

```diff
-   7772: (DD, JD, FD) => {
+   8036: (II, JI, iI) => {
+     II.exports = iI(8038)()
+   },
+   8047: II => {
+     II.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
+   },
+   42520: (II, JI, iI) => {
```

#### 6. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L228-L230` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/160.js#L345) · [Before (L228-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/160.js#L228-L230)

```diff
-       c: () => dD,
-       d: () => xD,
-       f: () => UD
+       c: () => EI
```

#### 7. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L232-L239` → after: `L347-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L347-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/160.js#L347-L366) · [Before (L232-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/160.js#L232-L239)

```diff
-     var kD = FD(5579);
-     const sD = [DD => DD.strict ? "strict" : "nonStrict", DD => DD.program];
- 
-     function UD(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const kD = {};
-       for (const sD in FD) kD[sD] = `\0${sD}\0`;
-       return DD(JD, kD).replace(/\0(\w+)\0/g, ((DD, JD) => FD[JD]))
+     var pI = iI(66);
+     const rI = pI.useLayoutEffect;
+     const mI = function(II) {
+       var JI = (0, pI.useRef)(II);
+       return rI((function() {
+         JI.current = II
+       })), JI
+     };
+     var EI = function(II) {
+       var JI = mI(II);
+       (0, pI.useEffect)((function() {
+         var II = function(II) {
+           var iI;
+           if (null != JI.current && (iI = JI.current(II)), II.defaultPrevented && (II.returnValue = ""), "string" === typeof iI) return II.returnValue = iI, iI
+         };
+         return window.addEventListener("beforeunload", II),
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L241-L661` → after: `L368-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L368-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/160.js#L368-L482) · [Before (L241-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/160.js#L241-L661)

```diff
- 
-     function xD(DD) {
-       return null === DD.file ? null : DD.line > 0 ? `${DD.file}:${DD.line}` : DD.file
-     }
- 
-     function dD(DD) {
-       const JD = new Map(DD.map((DD => [uD(DD).join("."), DD])));
-       if (0 === JD.size) return [];
-       const FD = zD([...JD.values()]);
-       return 0 === FD[0].length ? [] : FD
-     }
- 
-     function uD(DD) {
-       return sD.map((JD => JD(DD)))
-     }
-     const pD = sD.map((DD => new Set(kD.e.map(DD)).size));
- ... (405 more removed lines; see GitHub link above)
+   },
+   42429: II => {
+     var JI, iI = "undefined" !== typeof window ? window.navigator.userAgent : "",
+       pI = /OS X/.test(iI),
+       rI = /Opera/.test(iI),
+       mI = !/like Gecko/.test(iI) && !rI,
+       EI = II.exports = {
+         0: pI ? "<menu>" : "<UNK>",
+         1: "<mouse 1>",
+         2: "<mouse 2>",
+         3: "<break>",
+         4: "<mouse 3>",
+         5: "<mouse 4>",
+         6: "<mouse 5>",
+         8: "<backspace>",
+         9: "<tab>",
+ ... (99 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/161.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/161.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907)

#### 1. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/161.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/161.js#L3)

```diff
- export const ids = [161];
+ export const ids = [161, 162];
```

#### 2. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L5-L13` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/161.js#L4-L7) · [Before (L5-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/161.js#L5-L13)

```diff
-   9203: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       Graph: () => RD,
-       debug: () => bF,
-       default: () => iF,
-       graphlib: () => UD,
-       layout: () => eF,
-       util: () => TF,
-       version: () => UJ
+   8059: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => EI,
+       g: () => mI
```

#### 3. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L15-L30` → after: `L9-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L9-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/161.js#L9-L36) · [Before (L15-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/161.js#L15-L30)

```diff
-     var kD = Object.defineProperty,
-       sD = (DD, JD, FD) => ((DD, JD, FD) => JD in DD ? kD(DD, JD, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: FD
-       }) : DD[JD] = FD)(DD, "symbol" != typeof JD ? JD + "" : JD, FD),
-       UD = {};
-     ((DD, JD) => {
-       for (var FD in JD) kD(DD, FD, {
-         get: JD[FD],
-         enumerable: !0
-       })
-     })(UD, {
-       Graph: () => RD,
-       alg: () => GD
+     var pI = iI(1574),
+       rI = iI(2066);
+     async function mI(II, JI) {
+       try {
+         return await rI.e.getGame(II, JI, !0)
+       } catch (iI) {
+         if ((0, rI.i)(iI)) throw iI;
+         return console.error("Failed to get game, asking again", iI), await rI.e.getGame(II, JI, !0)
+       }
+     }
+     async function EI(II) {
+       const JI = await fetch(`${pI.clientSideServerUrls.s3Url}/${II}`, {
+         headers: {
+           Accept: "application/json"
+         }
+       });
+ ... (12 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L32-L264` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/161.js#L38-L41) · [Before (L32-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/161.js#L32-L264)

```diff
-     var xD = Object.defineProperty,
-       dD = (DD, JD) => {
-         for (var FD in JD) xD(DD, FD, {
-           get: JD[FD],
-           enumerable: !0
-         })
-       },
-       uD = class {
-         constructor(DD) {
-           this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () … [truncated]
-         }
-         isDirected() {
-           return this._isDirected
-         }
-         isMultigraph() {
-           return this._isMultigraph
- ... (217 more removed lines; see GitHub link above)
+     var pI = iI(765),
+       rI = iI(1604),
+       mI = iI(2460);
+     const EI = 5e3;
```

#### 5. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L267-L277` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/161.js#L44) · [Before (L267-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/161.js#L267-L277)

```diff
-       let JD = {
-           options: {
-             directed: DD.isDirected(),
-             multigraph: DD.isMultigraph(),
-             compound: DD.isCompound()
-           },
-           nodes: yD(DD),
-           edges: hD(DD)
-         },
-         FD = DD.graph();
-       return void 0 !== FD && (JD.value = structuredClone(FD)), JD
+       return II.code !== pI.n.REQUEST_TO_MATCHMAKING || !0 === II.debugResult.lJ ? null : void 0 !== II.debugResult.error ? (0, mI.f)(II.debugResult.error) ? "unreachable" : null : II.message === pI.p || II.message === pI.j ? "noServer" : null
```

#### 6. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L280-L377` → after: `L47-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/161.js#L47-L52) · [Before (L280-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/161.js#L280-L377)

```diff
-     function yD(DD) {
-       return DD.nodes().map((JD => {
-         let FD = DD.node(JD),
-           kD = DD.parent(JD),
-           sD = {
-             v: JD
-           };
-         return void 0 !== FD && (sD.value = FD), void 0 !== kD && (sD.parent = kD), sD
-       }))
-     }
- 
-     function hD(DD) {
-       return DD.edges().map((JD => {
-         let FD = DD.edge(JD),
-           kD = {
-             v: JD.v,
- ... (82 more removed lines; see GitHub link above)
+     function wI(II, JI) {
+       return rI.c.errorWithCode(II, pI.n.REQUEST_TO_MATCHMAKING, {
+         severity: "low",
+         ...void 0 !== JI && Number.isFinite(JI) ? {
+           retryAfterMs: JI
+         } : {}
```

#### 7. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L382-L490` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/161.js#L57-L59) · [Before (L382-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/161.js#L382-L490)

```diff
-       let JD, FD = {},
-         kD = [];
- 
-       function sD(kD) {
-         var UD, xD;
-         kD in FD || (FD[kD] = !0, JD.push(kD), null == (UD = DD.successors(kD)) || UD.forEach(sD), null == (xD = DD.predecessors(kD)) || xD.forEach(sD))
-       }
-       return DD.nodes().forEach((function(DD) {
-         JD = [], sD(DD), JD.length && kD.push(JD)
-       })), kD
-     }
-     var fD = class {
-         constructor() {
-           this._arr = [], this._keyIndices = {}
-         }
-         size() {
- ... (93 more removed lines; see GitHub link above)
+       return rI.c.errorWithCode(String(II), pI.n.REQUEST_TO_MATCHMAKING, {
+         error: II,
+         severity: "medium"
```

#### 8. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L493-L579` → after: `L62-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L62-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/161.js#L62-L93) · [Before (L493-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/161.js#L493-L579)

```diff
- 
-     function ID(DD, JD, FD) {
-       return DD.nodes().reduce((function(kD, sD) {
-         return kD[sD] = qD(DD, sD, JD, FD), kD
-       }), {})
-     }
- 
-     function cD(DD) {
-       let JD = 0,
-         FD = [],
-         kD = {},
-         sD = [];
- 
-       function UD(xD) {
-         var dD;
-         let uD = kD[xD] = {
- ... (71 more removed lines; see GitHub link above)
+     const uI = new WeakSet;
+ 
+     function xI(II) {
+       uI.add(II)
+     }
+     class kI {
+       constructor(II, JI) {
+         this.joinSignal = II, this.onWaiting = JI, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, uI.has(II) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
+       }
+       async waitToAskAgain(II) {
+         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         if (this.joinSignal.aborted) return "left";
+         const iI = function(II, JI) {
+             let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+             const pI = Math.min(Math.max(II * 2 ** JI, 2e3), 15e3);
+             return Math.round(pI * (.75 + .5 * iI()))
+ ... (16 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L581-L736` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/161.js#L95) · [Before (L581-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/161.js#L581-L736)

```diff
-           }))
-         })), kD
-       }(DD, JD || ZD, FD || function(JD) {
-         var FD;
-         return null != (FD = DD.outEdges(JD)) ? FD : []
-       })
-     }
-     var bD = class extends Error {
-       constructor(DD) {
-         super(DD), this.name = "CycleException"
-       }
-     };
- 
-     function TD(DD) {
-       let JD = {},
-         FD = {},
- ... (140 more removed lines; see GitHub link above)
+           }(iI, this.joinSignal) ? "again" : "left")
```

#### 10. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L738-L769` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/161.js#L97-L98) · [Before (L738-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/161.js#L738-L769)

```diff
-     }
- 
-     function vD(DD) {
-       let JD = DJ(QD(DD) + 1).map((() => []));
-       return DD.nodes().forEach((FD => {
-         let kD = DD.node(FD),
-           sD = kD.rank;
-         void 0 !== sD && (JD[sD] || (JD[sD] = []), JD[sD][kD.order] = FD)
-       })), JD
-     }
- 
-     function PD(DD, JD, FD, kD) {
-       let sD = {
-         width: 0,
-         height: 0
-       };
- ... (16 more removed lines; see GitHub link above)
+       placed() {
+         this.shownWaiting && this.onWaiting(!1)
```

#### 11. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L949-L1129` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/161.js#L101) · [Before (L949-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/161.js#L949-L1129)

```diff
- 
-     function tJ(DD, JD, FD) {
-       var kD, sD, UD;
-       FD.out ? FD.in ? null == (UD = DD[FD.out - FD.in + JD]) || UD.enqueue(FD) : null == (sD = DD[DD.length - 1]) || sD.enqueue(FD) : null == (kD = DD[0]) || kD.enqueue(FD)
-     }
- 
-     function eJ(DD, JD) {
-       var FD;
-       ("greedy" === DD.graph().acyclicer ? zJ(DD, (FD = DD, DD => FD.edge(DD).weight)) : function(DD, JD) {
-         let FD = [],
-           kD = {},
-           sD = {};
- 
-         function UD(JD) {
-           Object.hasOwn(sD, JD) || (sD[JD] = !0, kD[JD] = !0, DD.outEdges(JD).forEach((DD => {
-             Object.hasOwn(kD, DD.w) ? FD.push(DD) : UD(DD.w)
- ... (165 more removed lines; see GitHub link above)
+     async function eI(II, JI, iI) {
```

#### 12. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L1151-L1288` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/161.js#L104) · [Before (L1151-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/161.js#L1151-L1288)

```diff
-       return UD.lim > xD.lim && (dD = xD, uD = !0), JD.edges().filter((JD => uD === mJ(DD, DD.node(JD.v), dD) && uD !== mJ(DD, DD.node(JD.w), dD))).reduce(((DD, FD) => rJ(JD, FD) < rJ(JD, DD) ? FD : DD))
-     }
- 
-     function iJ(DD, JD, FD, kD) {
-       let sD = FD.v,
-         UD = FD.w;
-       DD.removeEdge(sD, UD), DD.setEdge(kD.v, kD.w, {}), ZJ(DD), cJ(DD, JD),
-         function(DD, JD) {
-           let FD = DD.nodes().find((JD => !DD.node(JD).parent));
-           if (!FD) return;
-           let kD = fJ(DD, [FD]);
-           kD = kD.slice(1), kD.forEach((FD => {
-             let kD = DD.node(FD).parent,
-               sD = JD.edge(FD, kD),
-               UD = !1;
-             sD || (sD = JD.edge(kD, FD), UD = !0), JD.node(FD).rank = JD.node(kD).rank + (UD ? sD.minlen : -sD.minlen)
- ... (122 more removed lines; see GitHub link above)
+       for (;;) {
```

#### 13. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L1290-L1534` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/161.js#L106-L107) · [Before (L1290-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/161.js#L1290-L1534)

```diff
-         aJ(DD, JD, FD, kD, sD, UD, dD);
-         let jD = DD.node(dD),
-           tD = jD.borderTop ? jD.borderTop : dD,
-           eD = jD.borderBottom ? jD.borderBottom : dD,
-           yD = jD.borderTop ? kD : 2 * kD,
-           hD = tD !== eD ? 1 : sD - (null != (uD = UD[xD]) ? uD : 0) + 1;
-         DD.setEdge(pD, tD, {
-           weight: yD,
-           minlen: hD,
-           nestingEdge: !0
-         }), DD.setEdge(eD, zD, {
-           weight: yD,
-           minlen: hD,
-           nestingEdge: !0
-         })
-       })), DD.parent(xD) || DD.setEdge(JD, pD, {
- ... (229 more removed lines; see GitHub link above)
+         if (!pI.result.isError()) return iI.placed(), pI;
+         const II = pI.result.asError(),
```

#### 14. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L1536-L2003` → after: `L109-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L109-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/161.js#L109-L135) · [Before (L1536-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/161.js#L1536-L2003)

```diff
-             let kD = FD.reduce(((JD, FD) => {
-               let kD = DD.edge(FD),
-                 sD = DD.node(FD.v);
-               return {
-                 sum: JD.sum + kD.weight * sD.order,
-                 weight: JD.weight + kD.weight
-               }
-             }), {
-               sum: 0,
-               weight: 0
-             });
-             return {
-               v: JD,
-               barycenter: kD.sum / kD.weight,
-               weight: kD.weight
-             }
- ... (452 more removed lines; see GitHub link above)
+             retryAfterMs: MI,
+             ...uI
+           } = II.debugResult,
+           xI = void 0 === MI ? gI(II) : null;
+         if (void 0 === MI && null === xI) return pI;
+         const kI = await iI.waitToAskAgain(null !== MI && void 0 !== MI ? MI : EI, null === xI ? null : null !== (wI = pI.askedAt) && void 0 !== wI ? wI : pI.at);
+         if ("left" === kI) return null;
+         if ("over" === kI) {
+           if (null !== xI && !mI) return pI;
+           return {
+             result: rI.c.errorWithCode(II.message, II.code, {
+               ...uI,
+               serverWaitEnded: !0
+             }),
+             at: pI.at,
+             askedAt: pI.askedAt
+ ... (11 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L2006-L2014` → after: `L138-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/161.js#L138-L140) · [Before (L2006-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/161.js#L2006-L2014)

```diff
-       return hF(DD, wD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), DD
-     }
- 
-     function yF(DD, JD, FD) {
-       let kD = JD;
-       for (; void 0 !== kD;) {
-         let JD = DD.parent(kD);
-         if (JD === FD) return kD;
-         kD = JD
+       return {
+         packKey: async JI => (await (0, pI.g)(II, JI)).customTexturePackKey,
+         fetchPack: pI.d
```

#### 16. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L2017-L2018` → after: `L143-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L143-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/161.js#L143-L198) · [Before (L2017-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/161.js#L2017-L2018)

```diff
- 
-     function hF(DD, JD, FD) {
+   },
+   57142: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       fetchGuestContext: () => PI,
+       guestJoinTarget: () => ZI,
+       guestJoinWithPack: () => LI,
+       guestPackForGame: () => DI,
+       invalidateGuestTrafficCode: () => hI
+     });
+     var pI = iI(1604),
+       rI = iI(1574),
+       mI = iI(2066),
+       EI = iI(114),
+       gI = iI(42192),
+       wI = iI(12673),
+       MI = iI(1488),
+ ... (40 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L2020-L2216` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/161.js#L200) · [Before (L2020-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/161.js#L2020-L2216)

```diff
-       let sD = DD.nodes().filter((JD => DD.children(JD).length)),
-         UD = {};
-       sD.forEach((kD => {
-         let sD = DD.node(kD);
-         if (sD && sD.rankdir) {
-           let xD = new RD({
-             multigraph: !0,
-             compound: !0
-           });
-           xD.setGraph({
-             rankdir: sD.rankdir
-           });
-           let dD = DD.children(kD);
-           dD.forEach((JD => {
-             let FD = {
-               ...DD.node(JD)
- ... (181 more removed lines; see GitHub link above)
+       await (null === (II = XI) || void 0 === II ? void 0 : II.invalidateTrafficCode())
```

#### 18. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L2218-L2219` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/161.js#L202) · [Before (L2218-L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/161.js#L2218-L2219)

```diff
- 
-     function rF(DD, JD, FD) {
+     async function ZI(II, JI, iI) {
```

#### 19. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L2221-L2438` → after: `L204-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L204-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/161.js#L204-L217) · [Before (L2221-L2438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/161.js#L2221-L2438)

```diff
-       var sD, UD;
-       let xD = !1 !== (null == FD ? void 0 : FD.useDynamic),
-         dD = xD && null != (sD = null == kD ? void 0 : kD.graph) ? sD : null,
-         uD = xD && null != (UD = null == kD ? void 0 : kD.rawNodes) ? UD : null;
-       JD("    makeSpaceForEdgeLabels", (() => function(DD) {
-         let JD = DD.graph();
-         JD.ranksep /= 2, DD.edges().forEach((FD => {
-           var kD;
-           let sD = DD.edge(FD);
-           sD.minlen *= 2, "c" !== (null != (kD = sD.labelpos) ? kD : "r").toLowerCase() && ("TB" === JD.rankdir || "BT" === JD.rankdir ? sD.width += sD.labeloffset : sD.height += sD.labeloffset)
-         }))
-       }(DD))), JD("    removeSelfEdges", (() => function(DD) {
-         DD.edges().forEach((JD => {
-           if (JD.v === JD.w) {
-             let FD = DD.node(JD.v);
-             FD.selfEdges || (FD.selfEdges = []), FD.selfEdges.push({
- ... (202 more removed lines; see GitHub link above)
+       eI();
+       const uI = null !== EI && void 0 !== EI ? EI : await (0, MI.fetchAnonymousUserContext)(!0, {
+         canPrompt: !1
+       });
+       if (XI = uI, uI.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
+       const xI = await async function(II, JI, iI) {
+         const rI = async rI => {
+           const EI = performance.now();
+           let MI;
+           try {
+             const EI = await mI.e.matchmakePlayer(II, JI, iI, (0, gI.b)(), rI);
+             MI = "gameServerHost" in EI ? pI.c.value(EI) : (0, wI.f)(EI.failReason)
+           } catch (xI) {
+             MI = (0, wI.i)(xI)
```

#### 20. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L2440-L2488` → after: `L219-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L219-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/161.js#L219-L222) · [Before (L2440-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/161.js#L2440-L2488)

```diff
-         }))
-       }(DD))), JD("    undoCoordinateSystem", (() => oJ(DD))), JD("    translateGraph", (() => function(DD) {
-         let JD = Number.POSITIVE_INFINITY,
-           FD = 0,
-           kD = Number.POSITIVE_INFINITY,
-           sD = 0,
-           UD = DD.graph(),
-           xD = UD.marginx || 0,
-           dD = UD.marginy || 0;
- 
-         function uD(DD) {
-           let UD = DD.x,
-             xD = DD.y,
-             dD = DD.width,
-             uD = DD.height;
-           JD = Math.min(JD, UD - dD / 2), FD = Math.max(FD, UD + dD / 2), kD = Math.min(kD, xD - uD / 2), sD = Math.max(sD, xD + uD / 2)
- ... (33 more removed lines; see GitHub link above)
+           return {
+             result: MI,
+             at: performance.now(),
+             askedAt: EI
```

#### 21. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L2490-L2493` → after: `L224-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L224-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/161.js#L224-L246) · [Before (L2490-L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/161.js#L2490-L2493)

```diff
-         }))
-       }(DD))), {
-         graph: DD,
-         rawNodes: pD
+         }, EI = new wI.b((new AbortController).signal, (() => {})), MI = await (0, wI.m)(await rI(!1), rI, EI);
+         if (!MI.result.isError()) return MI.result.getValue();
+         const uI = MI.result.asError(),
+           {
+             error: xI
+           } = uI.debugResult;
+         if (xI instanceof Error) throw xI;
+         if (void 0 !== xI) throw new Error(uI.message);
+         throw new Error(`matchmaking refused: ${uI.message}`)
+       }(uI, JI, II), PI = performance.now(), DI = rI.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(xI.gameServerHost);
+       if (DI.isError()) throw new Error(`no socket URL for ${xI.gameServerHost}: ${DI.asError().message}`);
+       const LI = {
+         endpoint: DI.getValue(),
+         gameNameWithVariation: xI.gameNameWithVariation,
+         lobbyName: xI.lobbyName
+       };
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/162.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/162.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e)

#### 1. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L4-L358` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/162.js#L4-L22) · [Before (L4-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/162.js#L4-L358)

```diff
-     9281: (DD, JD, FD) => {
-       FD.d(JD, {
-         A: () => hD,
-         D: () => TD,
-         c: () => ED,
-         f: () => pD,
-         j: () => tD,
-         l: () => CD,
-         m: () => RD,
-         p: () => GD,
-         t: () => jD,
-         x: () => uD
-       });
-       var kD = FD(9217),
-         sD = FD(9289);
-       const UD = {
- ... (339 more removed lines; see GitHub link above)
+   8059: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => EI,
+       g: () => mI
+     });
+     var pI = iI(1574),
+       rI = iI(2066);
+     async function mI(II, JI) {
+       try {
+         return await rI.e.getGame(II, JI, !0)
+       } catch (iI) {
+         if ((0, rI.i)(iI)) throw iI;
+         return console.error("Failed to get game, asking again", iI), await rI.e.getGame(II, JI, !0)
+       }
+     }
+     async function EI(II) {
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L404-L1193` → after: `L25-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L25-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/162.js#L25-L45) · [Before (L404-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/162.js#L404-L1193)

```diff
-       const kD = /\b(?:on[A-Z]\w*|tick)\b/g,
-         sD = /tick|loop|update/i;
- 
-       function UD(DD) {
-         return DD.split(" > ")[0].trim()
-       }
- 
-       function xD(DD) {
-         return DD.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((DD => DD.split(">").map((DD => DD.trim()))))
-       }
- 
-       function dD(DD) {
-         var JD;
-         const FD = DD.trim(),
-           kD = null === (JD = /^\((.*)\)$/.exec(FD)) || void 0 === JD ? void 0 : JD[1];
-         if (void 0 === kD) return FD;
- ... (774 more removed lines; see GitHub link above)
+       if (404 === JI.status || 403 === JI.status) return null;
+       if (!JI.ok) throw new Error(`Failed to download the texture pack (${JI.status})`);
+       return await JI.json()
+     }
+   },
+   44609: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       gamePackSource: () => rI
+     });
+     var pI = iI(8059);
+ 
+     function rI(II) {
+       return {
+         packKey: async JI => (await (0, pI.g)(II, JI)).customTexturePackKey,
+         fetchPack: pI.d
+       }
+ ... (5 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/163.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/163.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838)

#### 1. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/163.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/163.js#L4)

```diff
-   9263: (DD, JD, FD) => {
+   8083: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/163.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/163.js#L6)

```diff
-       d: () => kD
+       c: () => uI,
+       e: () => MI
```

#### 3. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L9-L47` → after: `L64-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L64-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/163.js#L64-L221) · [Before (L9-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/163.js#L9-L47)

```diff
-       canChange: !0,
-       blockReach: 6,
-       ezBridging: !0,
-       ezBridgingGrowMs: null,
-       ezTowering: !0,
-       ezToweringGrowMs: null,
-       speedMultiplier: 1,
-       crouchingSpeed: 2,
-       walkingSpeed: 4,
-       runningSpeed: 7,
-       jumpAmount: 8,
-       airJumpCount: 0,
-       jumpHoldThrust: null,
-       bunnyhopMaxMultiplier: 1.3,
-       music: null,
-       musicVolumeLevel: .6,
- ... (23 more removed lines; see GitHub link above)
+       strict: "shaderPack:variantStrict",
+       nonStrict: "shaderPack:variantNonStrict",
+       terrain: "shaderPack:variantTerrain",
+       liquid: "shaderPack:variantLiquid",
+       model: "shaderPack:variantModel",
+       sky: "shaderPack:variantSky"
+     };
+ 
+     function gI(II) {
+       let {
+         diagnostics: JI,
+         more: iI = 0,
+         t: pI
+       } = II;
+       return (0, mI.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+ ... (142 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L49-L177` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/163.js#L223) · [Before (L49-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/163.js#L49-L177)

```diff
-       },
-       canCustomiseChar: !0,
-       defaultBlock: "Block of Gold",
-       cantChangeError: "You cannot modify this block",
-       cantBreakError: null,
-       cantBuildError: null,
-       touchscreenActionButton: null,
-       strictFluidBuckets: !0,
-       strictLavaBuckets: !1,
-       preserveProtectedFluidSources: !1,
-       fillBrokenBlocksWithWater: !1,
-       fluidFlow: !1,
-       canUseZoomKey: !0,
-       canAltAction: !0,
-       canSeeNametagsThroughWalls: !0,
-       showBasicMovementControls: !0,
- ... (113 more removed lines; see GitHub link above)
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L180` → after: `L226-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L226-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/163.js#L226-L555) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/163.js#L180)

```diff
-   9259: (DD, JD, FD) => {
+   8077: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => gI,
+       g: () => EI,
+       j: () => mI
+     });
+     var pI = iI(5837);
+     const rI = [II => II.strict ? "strict" : "nonStrict", II => II.program];
+ 
+     function mI(II, JI) {
+       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const pI = {};
+       for (const rI in iI) pI[rI] = `\0${rI}\0`;
+       return II(JI, pI).replace(/\0(\w+)\0/g, ((II, JI) => iI[JI]))
+     }
+ 
+ ... (314 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L183-L188` → after: `L558-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L558-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/163.js#L558-L559) · [Before (L183-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/163.js#L183-L188)

```diff
-       i: () => sD,
-       k: () => uD,
-       o: () => UD,
-       r: () => pD,
-       s: () => kD,
-       u: () => dD
+       f: () => eI,
+       i: () => xI
```

#### 7. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L190-L211` → after: `L561-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L561-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/163.js#L561-L661) · [Before (L190-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/163.js#L190-L211)

```diff
-     let kD = function(DD) {
-         return DD[DD.DEFAULT = 0] = "DEFAULT", DD[DD.BOAT = 1] = "BOAT", DD[DD.GLIDER = 2] = "GLIDER", DD[DD.BALLOON = 3] = "BALLOON", DD[DD.SLEEPING = 4] = "SLEEPING", DD[DD.RIDING_MOB = 5] = "RIDING_MOB", DD[DD.CAR = 6] = "CAR", DD[DD.HOVERCRAFT = 7] = "HOVERCRAFT", DD
-       }({}),
-       sD = function(DD) {
-         return DD[DD.WOOD = 0] = "WOOD", DD[DD.OBSIDIAN = 1] = "OBSIDIAN", DD[DD.SPEED = 2] = "SPEED", DD
-       }({}),
-       UD = function(DD) {
-         return DD[DD.WOOD = 0] = "WOOD", DD[DD.IRON = 1] = "IRON", DD[DD.GOLD = 2] = "GOLD", DD[DD.DIAMOND = 3] = "DIAMOND", DD
-       }({}),
-       xD = function(DD) {
-         return DD[DD.YELLOW = 0] = "YELLOW", DD[DD.WHITE = 1] = "WHITE", DD[DD.RED = 2] = "RED", DD[DD.PURPLE = 3] = "PURPLE", DD[DD.PINK = 4] = "PINK", DD[DD.ORANGE = 5] = "ORANGE", DD[DD.MAGENTA = 6] = "MAGENTA", DD[DD.LIME = 7] = "LIME", DD[DD.LIGHT_GRAY = 8] = "LIGHT_GRAY", D … [truncated]
-       }({}),
-       dD = function(DD) {
-         return DD[DD.ROTATION_1 = 0] = "ROTATION_1", DD[DD.ROTATION_2 = 1] = "ROTATION_2", DD[DD.ROTATION_3 = 2] = "ROTATION_3", DD[DD.ROTATION_4 = 3] = "ROTATION_4", DD
-       }({}),
-       uD = function(DD) {
- ... (6 more removed lines; see GitHub link above)
+     var pI = iI(5809),
+       rI = iI(9891),
+       mI = iI(9895),
+       EI = iI(5858),
+       gI = iI(828);
+     const wI = 100,
+       MI = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+     function uI(II) {
+       var JI;
+       const iI = null !== (JI = II.warnings) && void 0 !== JI ? JI : [],
+         pI = II.errors.length > 0 && 0 === II.moreErrors && II.errors.every((II => null !== II.file && MI.some((JI => II.message.includes(JI))) && iI.some((JI => JI.file === II.file && JI.line === II.line))));
+       return pI ? {
+         forWarnings: pI,
+         errors: iI,
+         warnings: []
+ ... (85 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/164.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/164.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711)

#### 1. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L2)

```diff
- export const ids = [164, 268];
+ export const ids = [164];
```

#### 2. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L4-L7` → after: `L5-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L5-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L5-L13) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L4-L7)

```diff
-   42150: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => rD,
-       h: () => ID
+   9569: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       Graph: () => SI,
+       debug: () => bi,
+       default: () => Gi,
+       graphlib: () => mI,
+       layout: () => Pi,
+       util: () => Wi,
+       version: () => mJ
```

#### 3. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L9-L47` → after: `L15-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L15-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L15-L92) · [Before (L9-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L9-L47)

```diff
-     FD(38623);
-     var kD = FD(66),
-       sD = FD(1855),
-       UD = FD(2711),
-       xD = FD(2772),
-       dD = FD(18),
-       uD = FD(4150),
-       pD = FD(42157),
-       zD = FD(42159),
-       jD = FD(38585),
-       tD = FD(38617),
-       eD = FD(38652),
-       yD = FD(38644);
-     var hD = FD(1349);
-     const rD = (0, kD.memo)((function() {
-       var DD;
- ... (23 more removed lines; see GitHub link above)
+     var pI = Object.defineProperty,
+       rI = (II, JI, iI) => ((II, JI, iI) => JI in II ? pI(II, JI, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: iI
+       }) : II[JI] = iI)(II, "symbol" != typeof JI ? JI + "" : JI, iI),
+       mI = {};
+     ((II, JI) => {
+       for (var iI in JI) pI(II, iI, {
+         get: JI[iI],
+         enumerable: !0
+       })
+     })(mI, {
+       Graph: () => SI,
+       alg: () => XI
+ ... (62 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L49-L75` → after: `L94-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L94-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L94-L257) · [Before (L49-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L49-L75)

```diff
-         }({
-           watchingId: bD,
-           close: TD,
-           viewedCrosshair: iD,
-           holdsGun: mD
-         }, CD)), [bD, TD, iD, mD, CD]),
-         ED = null === KD ? cD.gun : KD.gun,
-         YD = null === KD ? CD : KD.settings,
-         MD = (0, kD.useRef)(YD);
-       MD.current = YD;
-       const ND = (0, kD.useRef)(!0);
-       ND.current = null === KD;
-       const [aD, RD] = (0, kD.useState)(!1);
-       (0, kD.useEffect)((() => (0, zD.d)("crosshairAccuracy", ID)), []), (0, sD.f)("mouseState", (DD => {
-         let {
-           isDown: JD
- ... (11 more removed lines; see GitHub link above)
+           return this
+         }
+         setParent(II, JI) {
+           if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
+           if (void 0 === JI) JI = "\0";
+           else {
+             for (let iI = JI += ""; void 0 !== iI; iI = this.parent(iI))
+               if (iI === II) throw new Error("Setting " + JI + " as parent of " + II + " would create a cycle");
+             this.setNode(JI)
+           }
+           return this.setNode(II), this._removeFromParentsChildList(II), this._parent[II] = JI, this._children[JI][II] = !0, this
+         }
+         parent(II) {
+           if (this._isCompound) {
+             let JI = this._parent[II];
+             if ("\0" !== JI) return JI
+ ... (148 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L77-L87` → after: `L259-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L259-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L259-L377) · [Before (L77-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L77-L87)

```diff
-       return (0, hD.jsxs)(hD.Fragment, {
-         children: [ED && (0, hD.jsx)(VD, {
-           custom: YD.forGuns && "shapes" === YD.style ? YD : null,
-           touch: JD,
-           watched: null !== KD
-         }), !ED && (0, hD.jsx)(tD.e, {
-           settings: YD,
-           touch: JD,
-           pressRef: SD,
-           pressed: "shapes" === YD.style ? aD : fD.current
-         })]
+       return rI + "\x01" + mI + "\x01" + (void 0 === pI ? "\0" : pI)
+     }
+ 
+     function kI(II, JI) {
+       return xI(II, JI.v, JI.w, JI.name)
+     }
+ 
+     function eI(II) {
+       let JI = {
+           options: {
+             directed: II.isDirected(),
+             multigraph: II.isMultigraph(),
+             compound: II.isCompound()
+           },
+           nodes: PI(II),
+           edges: DI(II)
+ ... (103 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L89-L104` → after: `L379-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L379-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L379-L458) · [Before (L89-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L89-L104)

```diff
-     }));
- 
-     function GD() {
-       return UD.gameBridge.lookup("cameraZoom", null)
-     }
-     const BD = [{
-         current: null
-       }, {
-         current: null
-       }, {
-         current: null
-       }, {
-         current: null
-       }],
-       LD = {
-         current: null
+     }
+ 
+     function hI(II) {
+       let JI, iI = {},
+         pI = [];
+ 
+       function rI(pI) {
+         var mI, EI;
+         pI in iI || (iI[pI] = !0, JI.push(pI), null == (mI = II.successors(pI)) || mI.forEach(rI), null == (EI = II.predecessors(pI)) || EI.forEach(rI))
+       }
+       return II.nodes().forEach((function(II) {
+         JI = [], rI(II), JI.length && pI.push(JI)
+       })), pI
+     }
+     var ZI = class {
+         constructor() {
+ ... (64 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L106-L107` → after: `L460-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L460-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L460-L752) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L106-L107)

```diff
-       SD = {
-         current: null
+       KI = () => 1;
+ 
+     function yI(II, JI, iI, pI) {
+       return function(II, JI, iI, pI) {
+         let rI, mI, EI = {},
+           gI = new ZI,
+           wI = function(II) {
+             let JI = II.v !== rI ? II.v : II.w,
+               pI = EI[JI];
+             if (!pI) return;
+             let wI = iI(II),
+               MI = mI.distance + wI;
+             if (wI < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + II + " Weight: " + wI);
+             MI < pI.distance && (pI.distance = MI, pI.predecessor = rI, gI.decrease(JI, MI))
+           };
+         for (II.nodes().forEach((function(II) {
+ ... (277 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L109-L111` → after: `L754-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L754-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L754-L1137) · [Before (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L109-L111)

```diff
-     let fD = 0,
-       nD = 0,
-       qD = !1;
+       return arguments.length >= 4 && (rI.rank = iI, rI.order = pI), TI(II, "border", rI, JI)
+     }
+     var RI = 65535;
+ 
+     function QI(II, JI) {
+       if (JI.length > RI) {
+         let iI = function(II) {
+           let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RI,
+             iI = [];
+           for (let pI = 0; pI < II.length; pI += JI) {
+             let rI = II.slice(pI, pI + JI);
+             iI.push(rI)
+           }
+           return iI
+         }(JI);
+         return II(...iI.map((JI => II(...JI))))
+ ... (368 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L114` → after: `L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L1140) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L114)

```diff
-       nD = DD, BD[0].current || LD.current || SD.current ? ZD(cD()) : fD = DD
+       return II.edges().find((JI => II.edge(JI).cutvalue < 0))
```

#### 10. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L117-L118` → after: `L1143-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1143-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L1143-L1151) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L117-L118)

```diff
-     function cD() {
-       return qD ? 0 : nD
+     function VJ(II, JI, iI) {
+       let pI = iI.v,
+         rI = iI.w;
+       JI.hasEdge(pI, rI) || (pI = iI.w, rI = iI.v);
+       let mI = II.node(pI),
+         EI = II.node(rI),
+         gI = mI,
+         wI = !1;
+       return mI.lim > EI.lim && (gI = EI, wI = !0), JI.edges().filter((JI => wI === WJ(II, II.node(JI.v), gI) && wI !== WJ(II, II.node(JI.w), gI))).reduce(((II, iI) => LJ(JI, iI) < LJ(JI, II) ? iI : II))
```

#### 11. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L121-L122` → after: `L1154-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1154-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L1154-L1168) · [Before (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L121-L122)

```diff
-     function CD(DD) {
-       return ((0, pD.f)(DD) - (0, pD.f)(0)) * window.innerHeight / 100
+     function bJ(II, JI, iI, pI) {
+       let rI = iI.v,
+         mI = iI.w;
+       II.removeEdge(rI, mI), II.setEdge(pI.v, pI.w, {}), FJ(II), nJ(II, JI),
+         function(II, JI) {
+           let iI = II.nodes().find((JI => !II.node(JI).parent));
+           if (!iI) return;
+           let pI = ZJ(II, [iI]);
+           pI = pI.slice(1), pI.forEach((iI => {
+             let pI = II.node(iI).parent,
+               rI = JI.edge(iI, pI),
+               mI = !1;
+             rI || (rI = JI.edge(pI, iI), mI = !0), JI.node(iI).rank = JI.node(pI).rank + (mI ? rI.minlen : -rI.minlen)
+           }))
+         }(II, JI)
```

#### 12. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L125-L129` → after: `L1171-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1171-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L1171-L1190) · [Before (L125-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L125-L129)

```diff
-     function ZD(DD) {
-       var JD;
-       if (null === (JD = SD.current) || void 0 === JD || JD.call(SD, CD(DD)), BD[0].current) {
-         const JD = `${(0,pD.f)(DD)}vh`;
-         BD[0].current.style.transform = `translateX(calc(0px - ${JD}))`, BD[1].current.style.transform = `translateX(calc(0px + ${JD}))`, BD[2].current.style.transform = `translateY(calc(0px - ${JD}))`, BD[3].current.style.transform = `translateY(calc(0px + ${JD}))`
+     function WJ(II, JI, iI) {
+       return iI.low <= JI.lim && JI.lim <= iI.lim
+     }
+     cJ.initLowLimValues = FJ, cJ.initCutValues = nJ, cJ.calcCutValue = CJ, cJ.leaveEdge = AJ, cJ.enterEdge = VJ, cJ.exchangeEdges = bJ;
+     var GJ = function(II) {
+       let JI = II.graph().ranker;
+       if ("function" == typeof JI) return JI(II);
+       switch (JI) {
+         case "network-simplex":
+         default:
+           oJ(II);
+           break;
+         case "tight-tree":
+           ! function(II) {
+             DJ(II), XJ(II)
+           }(II);
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L131` → after: `L1192-L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1192-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L1192-L1196) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L131)

```diff
-       LD.current && (LD.current.style.filter = `blur(${Math.round(DD/10)}px)`)
+     };
+     var jJ = DJ;
+ 
+     function oJ(II) {
+       yJ(II)
```

#### 14. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L135-L148` → after: `L1256-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1256-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L1256-L1288) · [Before (L135-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L135-L148)

```diff
-       let {
-         custom: JD,
-         touch: FD,
-         watched: UD
-       } = DD;
-       const xD = (0, sD.i)("aimingOverlay", "none"),
-         dD = "1.2vh",
-         uD = "0.3vh";
-       (0, kD.useEffect)((() => {
-         fD && !qD && ZD(fD)
-       }), []);
-       const pD = (0, kD.useRef)(null !== JD),
-         zD = (0, kD.useRef)(!1);
-       return (0, kD.useLayoutEffect)((() => {
+       let JI = TI(II, "root", {}, "_root"),
+         iI = function(II) {
+           let JI = {};
+ 
+           function iI(pI, rI) {
+             let mI = II.children(pI);
+             mI && mI.length && mI.forEach((II => iI(II, rI + 1))), JI[pI] = rI
+           }
+           return II.children(pJ).forEach((II => iI(II, 1))), JI
+         }(II),
+         pI = Object.values(iI),
+         rI = QI(Math.max, pI) - 1,
+         mI = 2 * rI + 1;
+       II.graph().nestingRoot = JI, II.edges().forEach((JI => II.edge(JI).minlen *= mI));
+       let EI = function(II) {
+         return II.edges().reduce(((JI, iI) => JI + II.edge(iI).weight), 0)
+ ... (17 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L150-L215` → after: `L1290-L1307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1290-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L1290-L1307) · [Before (L150-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L150-L215)

```diff
-         (qD = UD, JD) ? null === (DD = SD.current) || void 0 === DD || DD.call(SD, CD(cD())): (pD.current || UD || zD.current) && ZD(cD());
-         pD.current = null !== JD, zD.current = UD
-       }), [JD, UD]), (0, kD.useLayoutEffect)((() => () => {
-         qD = !1
-       }), []), (0, hD.jsxs)(hD.Fragment, {
-         children: ["sniper" === xD && (0, hD.jsxs)("div", {
-           ref: LD,
-           className: "GunCrosshairOverlayWrapper",
-           children: [(0, hD.jsx)("div", {
-             className: "GunCrosshairOverlay"
-           }), (0, hD.jsx)("div", {
-             className: "GunCrosshairOverlayLine1"
-           }), (0, hD.jsx)("div", {
-             className: "GunCrosshairOverlayLine2"
-           }), (0, hD.jsx)("div", {
-             className: "GunCrosshairOverlayDot"
- ... (50 more removed lines; see GitHub link above)
+         tJ(II, JI, iI, pI, rI, mI, gI);
+         let xI = II.node(gI),
+           kI = xI.borderTop ? xI.borderTop : gI,
+           eI = xI.borderBottom ? xI.borderBottom : gI,
+           PI = xI.borderTop ? pI : 2 * pI,
+           DI = kI !== eI ? 1 : rI - (null != (wI = mI[EI]) ? wI : 0) + 1;
+         II.setEdge(MI, kI, {
+           weight: PI,
+           minlen: DI,
+           nestingEdge: !0
+         }), II.setEdge(eI, uI, {
+           weight: PI,
+           minlen: DI,
+           nestingEdge: !0
+         })
+       })), II.parent(EI) || II.setEdge(JI, MI, {
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L218-L222` → after: `L1310-L1319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1310-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L1310-L1319) · [Before (L218-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L218-L222)

```diff
-   },
-   42157: (DD, JD, FD) => {
-     function kD(DD, JD, FD, kD) {
-       return !(FD && !DD.aimable) && (!JD || DD.gun && "head" !== kD)
-     }
+     var SJ = function(II) {
+       II.children(pJ).forEach((function JI(iI) {
+         let pI = II.children(iI),
+           rI = II.node(iI);
+         if (pI.length && pI.forEach(JI), rI && Object.hasOwn(rI, "minRank")) {
+           rI.borderLeft = [], rI.borderRight = [];
+           for (let JI = rI.minRank, pI = rI.maxRank + 1; JI < pI; ++JI) TJ(II, "borderLeft", "_bl", iI, rI, JI), TJ(II, "borderRight", "_br", iI, rI, JI)
+         }
+       }))
+     };
```

#### 17. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L224-L225` → after: `L1321-L1332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1321-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L1321-L1332) · [Before (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L224-L225)

```diff
-     function sD(DD) {
-       return Math.max(.1 * DD, 1)
+     function TJ(II, JI, iI, pI, rI, mI) {
+       let EI = {
+           width: 0,
+           height: 0,
+           rank: mI,
+           borderType: JI
+         },
+         gI = rI[JI][mI - 1],
+         wI = TI(II, "border", EI, iI);
+       rI[JI][mI] = wI, II.setParent(wI, pI), gI && II.setEdge(gI, wI, {
+         weight: 1
+       })
```

#### 18. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L228-L253` → after: `L1335-L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1335-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L1335-L1339) · [Before (L228-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L228-L253)

```diff
-     function UD(DD, JD) {
-       return !DD && JD
-     }
-     FD.d(JD, {
-       d: () => UD,
-       f: () => sD,
-       j: () => kD
-     })
-   },
-   42159: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => dD,
-       d: () => xD
-     });
-     let kD = null;
-     const sD = {
- ... (10 more removed lines; see GitHub link above)
+     function dJ(II) {
+       var JI;
+       let iI = null == (JI = II.graph().rankdir) ? void 0 : JI.toLowerCase();
+       ("bt" === iI || "rl" === iI) && function(II) {
+         II.nodes().forEach((JI => YJ(II.node(JI)))), II.edges().forEach((JI => {
```

#### 19. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L255-L257` → after: `L1341-L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1341-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L1341-L1345) · [Before (L255-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L255-L257)

```diff
-           null === (JD = sD.turnDamageIndicators.at(-1)) || void 0 === JD || JD.hook(DD)
-         },
-         turnSoundCues: DD => {
+           let pI = II.edge(JI);
+           null == (iI = pI.points) || iI.forEach(YJ), Object.hasOwn(pI, "y") && YJ(pI)
+         }))
+       }(II), ("lr" === iI || "rl" === iI) && (function(II) {
+         II.nodes().forEach((JI => RJ(II.node(JI)))), II.edges().forEach((JI => {
```

#### 20. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L259-L261` → after: `L1347-L1351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1347-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L1347-L1351) · [Before (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L259-L261)

```diff
-           null === (JD = sD.turnSoundCues.at(-1)) || void 0 === JD || JD.hook(DD)
-         }
-       };
+           let pI = II.edge(JI);
+           null == (iI = pI.points) || iI.forEach(RJ), Object.hasOwn(pI, "x") && RJ(pI)
+         }))
+       }(II), aJ(II))
+     }
```

#### 21. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L263-L274` → after: `L1353-L1354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1353-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L1353-L1354) · [Before (L263-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L263-L274)

```diff
-     function xD(DD, JD) {
-       const FD = {
-           hook: JD
-         },
-         xD = sD[DD];
-       if (xD.push(FD), "crosshairAccuracy" === DD && null !== kD) {
-         const DD = kD;
-         kD = null, UD.crosshairAccuracy(DD)
-       }
-       return () => {
-         const DD = xD.indexOf(FD); - 1 !== DD && xD.splice(DD, 1)
-       }
+     function aJ(II) {
+       II.nodes().forEach((JI => OJ(II.node(JI)))), II.edges().forEach((JI => OJ(II.edge(JI))))
```

#### 22. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L277-L278` → after: `L1357-L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1357-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L1357-L1359) · [Before (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L277-L278)

```diff
-     function dD() {
-       return UD
+     function OJ(II) {
+       let JI = II.width;
+       II.width = II.height, II.height = JI
```

#### 23. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L280-L283` → after: `L1361-L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1361-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L1361-L1363) · [Before (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L280-L283)

```diff
-   },
-   12071: (DD, JD, FD) => {
-     function kD(DD, JD) {
-       return 0 === DD.length ? 0 : DD[Math.min(DD.length - 1, Math.floor(JD * DD.length))]
+ 
+     function YJ(II) {
+       II.y = -II.y
```

#### 24. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L287-L298` → after: `L1367-L1369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1367-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L1367-L1369) · [Before (L287-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L287-L298)

```diff
-       return DD.toFixed(1)
-     }
-     FD.d(JD, {
-       d: () => sD,
-       h: () => kD
-     })
-   },
-   38043: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => sD
-     });
-     var kD = FD(3278);
+       let JI = II.x;
+       II.x = II.y, II.y = JI
+     }
```

#### 25. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L301` → after: `L1372-L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1372-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L1372-L1388) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L301)

```diff
-       return DD === (0, kD.e)().XE ? (0, kD.e)().pY : DD
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+         iI = {},
+         pI = II.nodes().filter((JI => !II.children(JI).length)),
+         rI = pI.map((JI => II.node(JI).rank)),
+         mI = IJ(QI(Math.max, rI) + 1).map((() => []));
+       return pI.sort(((JI, iI) => II.node(JI).rank - II.node(iI).rank)).forEach((function pI(rI) {
+         if (iI[rI]) return;
+         iI[rI] = !0;
+         let EI = II.node(rI);
+         mI[EI.rank].push(rI);
+         let gI = II.successors(rI);
+         gI && [...gI].sort(((iI, pI) => function(iI, pI) {
+           let rI = II.node(iI),
+             mI = II.node(pI);
+           return rJ(JI, rI, mI)
+         }(iI, pI))).forEach(pI)
+ ... (1 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L303-L422` → after: `L1390-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1390-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L1390-L1449) · [Before (L303-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L303-L422)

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
- ... (104 more removed lines; see GitHub link above)
+ 
+     function UJ(II, JI) {
+       let iI = 0;
+       for (let pI = 1; pI < JI.length; ++pI) iI += lJ(II, JI[pI - 1], JI[pI]);
+       return iI
+     }
+ 
+     function lJ(II, JI, iI) {
+       let pI = function(II, JI) {
+           return II.reduce(((II, iI, pI) => (II[iI] = JI[pI], II)), {})
+         }(iI, iI.map(((II, JI) => JI))),
+         rI = JI.flatMap((JI => {
+           let iI = II.outEdges(JI);
+           return iI ? iI.map((JI => ({
+             pos: pI[JI.w],
+             weight: II.edge(JI).weight
+ ... (44 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L424-L431` → after: `L1451-L1501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1451-L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L1451-L1501) · [Before (L424-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L424-L431)

```diff
-         };
-         return kD
-       }
-       liveHowl() {
-         return this._unloaded ? null : this._howl
-       }
-       loaded() {
-         return "loaded" === this._howl.state()
+ 
+           function pI(JI) {
+             return iI => {
+               iI.in.push(JI), 0 === --iI.indegree && II.push(iI)
+             }
+           }
+           for (; II.length;) {
+             let rI = II.pop();
+             JI.push(rI), rI.in.reverse().forEach(iI(rI)), rI.out.forEach(pI(rI))
+           }
+           return JI.filter((II => !II.merged)).map((II => JJ(II, ["vs", "i", "barycenter", "weight"])))
+         }(Object.values(iI).filter((II => !II.indegree)))
+     }
+ 
+     function zJ(II, JI, iI, pI, rI) {
+       let mI = {},
+ ... (35 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L433-L435` → after: `L1503-L1568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1503-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L1503-L1568) · [Before (L433-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L433-L435)

```diff
-       unloadOnceIdle() {
-         (0, xD.i)(this._howl, (() => {
-           this._unloaded = !0
+       DI = BJ(kI, xI, DI), uI.forEach((II => {
+         DI += II.vs.length, kI.push(II.vs), eI += II.barycenter * II.weight, PI += II.weight, DI = BJ(kI, xI, DI)
+       }));
+       let LI = {
+         vs: kI.flat(1)
+       };
+       return PI && (LI.barycenter = eI / PI, LI.weight = PI), LI
+     }
+ 
+     function BJ(II, JI, iI) {
+       let pI;
+       for (; JI.length && (pI = JI[JI.length - 1]).i <= iI;) JI.pop(), II.push(pI.vs), iI++;
+       return iI
+     }
+ 
+     function Ii(II, JI, iI, pI, rI) {
+ ... (50 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L438-L439` → after: `L1598-L1658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1598-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L1598-L1658) · [Before (L438-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L438-L439)

```diff
-       setGlobalVolume(DD) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", DD), this._howl.volume(DD)
+       return Object.defineProperty(FI, "result", {
+         value: FI,
+         enumerable: !1,
+         configurable: !0,
+         writable: !0
+       }), Object.defineProperty(FI, "usedBias", {
+         value: CI,
+         enumerable: !1,
+         configurable: !0,
+         writable: !0
+       }), FI
+     }
+ 
+     function Ji(II, JI, iI, pI) {
+       pI || (pI = II.nodes());
+       let rI = function(II) {
+ ... (45 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L441-L466` → after: `L1660-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1660-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L1660-L1666) · [Before (L441-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L441-L466)

```diff
-       _setPannerAttr(DD) {
-         let {
-           id: JD,
-           coneInnerAngle: FD = 360,
-           coneOuterAngle: kD = 360,
-           coneOuterGain: sD = 0,
-           distanceModel: UD = "inverse",
-           maxDistance: xD = 1e3,
-           panningModel: dD = "HRTF",
-           refDistance: uD = eD.e,
-           rolloffFactor: pD = 1
-         } = DD;
-         const zD = this.liveHowl();
-         if (null === zD) return;
-         zD.pannerAttr({
-           coneOuterAngle: kD
- ... (10 more removed lines; see GitHub link above)
+       Ei(II, gI)
+     }
+ 
+     function ri(II, JI, iI) {
+       let pI = new Map,
+         rI = (II, JI) => {
+           pI.has(II) || pI.set(II, []), pI.get(II).push(JI)
```

#### 31. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L468` → after: `L1668-L1671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1668-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L1668-L1671) · [Before (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L468)

```diff
-         zD.pannerAttr(jD, JD)
+       for (let mI of II.nodes()) {
+         let JI = II.node(mI);
+         if ("number" == typeof JI.rank && rI(JI.rank, mI), "number" == typeof JI.minRank && "number" == typeof JI.maxRank)
+           for (let II = JI.minRank; II <= JI.maxRank; II++) II !== JI.rank && rI(II, mI)
```

#### 32. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L471-L476` → after: `L1677-L1709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1677-L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L1677-L1709) · [Before (L471-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L471-L476)

```diff
-     const ZD = new class {
-       constructor() {
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new rD.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yD.h.subscribe("appManagerUpdated|soundVolume", (DD => {
-           const JD = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
-           for (const FD of JD) FD.setGlobalVolume(DD)
-         }))
+ 
+     function mi(II, JI, iI, pI) {
+       let rI = !0,
+         mI = new SI;
+       II.forEach((function(II) {
+         iI.forEach((II => mI.setEdge(II.left, II.right)));
+         let EI = II.graph().root,
+           {
+             result: gI,
+             usedBias: wI
+           } = Ii(II, EI, mI, pI, rI);
+         JI && wI && (rI = !rI), gI.vs.forEach(((JI, iI) => II.node(JI).order = iI)),
+           function(II, JI, iI) {
+             let pI, rI = {};
+             iI.forEach((iI => {
+               let mI, EI, gI = II.parent(iI);
+ ... (17 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L478-L516` → after: `L1711-L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1711-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L1711-L1749) · [Before (L478-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L478-L516)

```diff
-       play(DD, JD) {
-         var FD;
-         let UD, xD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (FD = (0, tD.e)()) || void 0 === FD ? void 0 : FD.pY,
-           dD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eD.c,
-           uD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : eD.e,
-           zD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         var yD;
-         (0, tD.e)() ? UD = !!Array.isArray(xD) || (0, pD.b)(xD) !== (null === (yD = (0, tD.e)()) || void 0 === yD ? void 0 : yD.pY): UD = !1;
-         const hD = (0, kD.o)(DD),
-           GD = this.loadSound(UD ? this.spatialSounds : this.stereoSounds, DD);
-         if (!UD) {
-           const DD = GD.play(zD);
-           return DD.setRelativeVolume(JD), DD
-         }
-         const BD = (0, tD.e)(),
-           LD = Array.isArray(xD) ? xD : BD.wZ.PB(xD),
- ... (23 more removed lines; see GitHub link above)
+       let pI = II[JI];
+       pI || (II[JI] = pI = {}), pI[iI] = !0
+     }
+ 
+     function wi(II, JI, iI) {
+       if (JI > iI) {
+         let II = JI;
+         JI = iI, iI = II
+       }
+       let pI = II[JI];
+       return void 0 !== pI && Object.hasOwn(pI, iI)
+     }
+ 
+     function Mi(II, JI, iI, pI) {
+       let rI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         mI = {},
+ ... (23 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L518` → after: `L1751-L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1751-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L1751-L1781) · [Before (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L518)

```diff
-             })) return cD
+             }(mI.nodesep, mI.edgesep, pI);
+           return JI.forEach((JI => {
+             let pI;
+             JI.forEach((JI => {
+               let mI = iI[JI];
+               if (void 0 !== mI) {
+                 if (rI.setNode(mI), void 0 !== pI) {
+                   let gI = iI[pI];
+                   if (void 0 !== gI) {
+                     let iI = rI.edge(gI, mI);
+                     rI.setEdge(gI, mI, Math.max(EI(II, JI, pI), iI || 0))
+                   }
+                 }
+                 pI = JI
+               }
+             }))
+ ... (15 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L524-L527` → after: `L1784-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1784-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L1784-L2014) · [Before (L524-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L524-L527)

```diff
-       preload(DD) {
-         const JD = (0, kD.v)(DD) ? [DD] : (0, kD.A)(DD);
-         if (0 === JD.length) throw new Error(`Invalid sound name ${DD} (no sound has it or starts with it)`);
-         for (const FD of JD) this.loadSound(this.stereoSounds, FD)
+       return wI((function(II) {
+         let JI = EI.inEdges(II);
+         mI[II] = JI ? JI.reduce(((II, JI) => {
+           var iI;
+           let pI = null != (iI = mI[JI.v]) ? iI : 0,
+             rI = EI.edge(JI);
+           return Math.max(II, pI + (void 0 !== rI ? rI : 0))
+         }), 0) : 0
+       }), (function(II) {
+         return EI.predecessors(II) || []
+       })), wI((function(JI) {
+         let iI = EI.outEdges(JI),
+           pI = Number.POSITIVE_INFINITY;
+         iI && (pI = iI.reduce(((II, JI) => {
+           let iI = mI[JI.w],
+             pI = EI.edge(JI);
+ ... (215 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L529-L542` → after: `L2016-L2049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R2016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L2016-L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L2016-L2049) · [Before (L529-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L529-L542)

```diff
-       preloadAtIdle(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LD.d;
-         const FD = DD.filter((DD => !this.idlePreloads.has(DD)));
-         for (const sD of FD) this.idlePreloads.add(sD);
-         const kD = this.idlePreloadGeneration;
-         (0, BD.b)(FD, {
-           ...JD,
-           yD: () => kD !== this.idlePreloadGeneration,
-           fetchFile: DD => {
-             this.idlePreloads.delete(DD);
-             try {
-               return this.preload(DD), Promise.resolve()
-             } catch (JD) {
-               return Promise.reject(JD)
+     }
+ 
+     function Li(II, JI, iI) {
+       var pI;
+       let rI = II.nodes().filter((JI => II.children(JI).length)),
+         mI = {};
+       rI.forEach((pI => {
+         let rI = II.node(pI);
+         if (rI && rI.rankdir) {
+           let EI = new SI({
+             multigraph: !0,
+             compound: !0
+           });
+           EI.setGraph({
+             rankdir: rI.rankdir
+           });
+ ... (18 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L546-L551` → after: `L2108-L2227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R2108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L2108-L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L2108-L2227) · [Before (L546-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L546-L551)

```diff
-       }
-       loadSound(DD, JD) {
-         const FD = DD[JD];
-         if (FD) return FD;
-         const sD = this.makeSound(DD, JD);
-         for (const xD of null !== (UD = (0, kD.y)(JD)) && void 0 !== UD ? UD : []) {
+       }));
+       let eI = new Map;
+       uI.forEach((JI => {
+         let iI = II.parent(JI);
+         eI.set(JI, "string" == typeof iI ? iI : void 0)
+       })), MI.forEach(((JI, iI) => {
+         let pI = II.node(iI),
+           rI = [];
+         JI.forEach((JI => {
+           let iI = II.node(JI);
+           iI && (rI.push({
+             id: JI,
+             node: iI,
+             parent: eI.get(JI)
+           }), II.removeNode(JI))
+         }));
+ ... (104 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L553` → after: `L2229-L2455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R2229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L2229-L2455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L2229-L2455) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L553)

```diff
-           DD[xD] || this.makeSound(DD, xD)
+           let rI = II.edge(iI);
+           rI.minlen *= 2, "c" !== (null != (pI = rI.labelpos) ? pI : "r").toLowerCase() && ("TB" === JI.rankdir || "BT" === JI.rankdir ? rI.width += rI.labeloffset : rI.height += rI.labeloffset)
+         }))
+       }(II))), JI("    removeSelfEdges", (() => function(II) {
+         II.edges().forEach((JI => {
+           if (JI.v === JI.w) {
+             let iI = II.node(JI.v);
+             iI.selfEdges || (iI.selfEdges = []), iI.selfEdges.push({
+               e: JI,
+               label: II.edge(JI)
+             }), II.removeEdge(JI)
+           }
+         }))
+       }(II))), JI("    acyclic", (() => eJ(II, gI))), JI("    nestingGraph.run", (() => sJ(II))), JI("    rank", (() => GJ(dI(II)))), JI("    injectEdgeLabelProxies", (() => function(II) {
+         II.edges().forEach((JI => {
+           let iI = II.edge(JI);
+ ... (211 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L555-L567` → after: `L2457-L2493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R2457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L2457-L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L2457-L2493) · [Before (L555-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L555-L567)

```diff
-         return sD
-       }
-       makeSound(DD, JD) {
-         (0, LD.g)(JD);
-         const FD = new CD(JD, hD.e.get("soundVolume"));
-         return DD[JD] = FD, FD
-       }
-       freeSoundsAfterGame() {
-         (0, SD.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
-       }
-       freeSounds() {
-         for (const DD of [this.stereoSounds, this.spatialSounds])
-           for (const [JD, FD] of Object.entries(DD)) !GD.c.has((0, kD.o)(JD)) && FD.loaded() && (FD.unloadOnceIdle(), delete DD[JD])
+         II.nodes().forEach((JI => wI(II.node(JI)))), II.edges().forEach((JI => {
+           let iI = II.edge(JI);
+           Object.hasOwn(iI, "x") && wI(iI)
+         })), JI -= EI, pI -= gI, II.nodes().forEach((iI => {
+           let rI = II.node(iI);
+           rI.x -= JI, rI.y -= pI
+         })), II.edges().forEach((iI => {
+           let rI = II.edge(iI);
+           rI.points.forEach((II => {
+             II.x -= JI, II.y -= pI
+           })), Object.hasOwn(rI, "x") && (rI.x -= JI), Object.hasOwn(rI, "y") && (rI.y -= pI)
+         })), mI.width = iI - JI + EI, mI.height = rI - pI + gI
+       }(II))), JI("    assignNodeIntersects", (() => function(II) {
+         II.edges().forEach((JI => {
+           if (JI.v === JI.w) return;
+           let iI, pI, rI = II.edge(JI),
+ ... (21 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L584-L593` → after: `L2498-L2506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R2498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L2498-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L2498-L2506) · [Before (L584-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L584-L593)

```diff
-       var FD, kD, sD, UD, xD, dD, uD, pD;
-       return DD.name === JD.name && ((null === (FD = DD.attributes) || void 0 === FD || null === (kD = FD.customAttributes) || void 0 === kD ? void 0 : kD.stackKey) === (null === (sD = JD.attributes) || void 0 === sD || null === (UD = sD.customAttributes) || void 0 === UD ? void  … [truncated]
-     }
-     FD.d(JD, {
-       e: () => kD
-     })
-   },
-   42404: (DD, JD, FD) => {
-     function kD(DD) {
-       return DD.includes("Leaf Bed")
+       II.nodes().forEach((iI => {
+         let pI = II.node(iI),
+           rI = JI.node(iI);
+         pI && (pI.x = rI.x, pI.y = rI.y, pI.order = rI.order, pI.rank = rI.rank, JI.children(iI).length && (pI.width = rI.width, pI.height = rI.height))
+       })), II.edges().forEach((iI => {
+         let pI = II.edge(iI),
+           rI = JI.edge(iI);
+         pI.points = rI.points, Object.hasOwn(rI, "x") && (pI.x = rI.x, pI.y = rI.y)
+       })), II.graph().width = JI.graph().width, II.graph().height = JI.graph().height
```

#### 41. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L597` → after: `L2534-L2549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R2534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L2534-L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L2534-L2549) · [Before (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L597)

```diff
-       return / Bed(?: Head)?(?:\||$)/.test(DD) && !kD(DD)
+       let JI = new SI({
+           multigraph: !0,
+           compound: !0
+         }),
+         iI = Vi(II.graph());
+       return JI.setGraph(Object.assign({}, Zi, Ai(iI, qi), JJ(iI, Ki))), II.nodes().forEach((iI => {
+         let pI = Ai(Vi(II.node(iI)), yi);
+         Object.keys(ci).forEach((II => {
+           void 0 === pI[II] && (pI[II] = ci[II])
+         })), JI.setNode(iI, pI);
+         let rI = II.parent(iI);
+         void 0 !== rI && JI.setParent(iI, rI)
+       })), II.edges().forEach((iI => {
+         let pI = Vi(II.edge(iI));
+         JI.setEdge(iI, Object.assign({}, Ci, Ai(pI, ni), JJ(pI, Fi)))
+       })), JI
```

#### 42. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L600-L601` → after: `L2552-L2553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R2552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L2552-L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L2552-L2553) · [Before (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L600-L601)

```diff
-     function UD(DD) {
-       return DD.includes(" Strongbed")
+     function Ai(II, JI) {
+       return iJ(JJ(II, JI), Number)
```

#### 43. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L605-L620` → after: `L2557-L2562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R2557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L2557-L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L2557-L2562) · [Before (L605-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L605-L620)

```diff
-       return kD(DD) || sD(DD) || UD(DD)
-     }
-     FD.d(JD, {
-       c: () => xD,
-       g: () => kD,
-       i: () => UD,
-       j: () => sD
-     })
-   },
-   42398: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => dD
-     });
-     var kD = FD(42404),
-       sD = FD(12684);
-     let UD = null;
+       let JI = {};
+       return II && Object.entries(II).forEach((II => {
+         let [iI, pI] = II;
+         "string" == typeof iI && (iI = iI.toLowerCase()), JI[iI] = pI
+       })), JI
+     }
```

#### 44. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L622-L651` → after: `L2564-L2585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R2564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L2564-L2585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L2564-L2585) · [Before (L622-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L622-L651)

```diff
-     function xD() {
-       if (null !== UD) return UD;
-       const DD = [],
-         JD = [],
-         FD = [],
-         xD = [];
-       for (const UD of Object.keys(sD.k))(0, kD.g)(UD) ? DD.push(UD) : (0, kD.j)(UD) && JD.push(UD), (0, kD.i)(UD) && FD.push(UD), (UD.includes(" Bed Head") || UD.includes(" Strongbed Head")) && xD.push(UD);
-       return UD = {
-         leafBeds: DD,
-         woolBeds: JD,
-         strongBeds: FD,
-         beds: [...DD, ...JD, ...FD],
-         bedHeads: xD
-       }, UD
-     }
-     const dD = {
- ... (14 more removed lines; see GitHub link above)
+     function bi(II) {
+       let JI = OI(II),
+         iI = new SI({
+           compound: !0,
+           multigraph: !0
+         }).setGraph({});
+       return II.nodes().forEach((JI => {
+         iI.setNode(JI, {
+           label: JI
+         }), iI.setParent(JI, "layer" + II.node(JI).rank)
+       })), II.edges().forEach((II => iI.setEdge(II.v, II.w, {}, II.name))), JI.forEach(((II, JI) => {
+         let pI = "layer" + JI;
+         iI.setNode(pI, {
+           rank: "same"
+         }), II.reduce(((II, JI) => (iI.setEdge(II, JI, {
+           style: "invis"
+ ... (6 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L653-L687` → after: `L2587-L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R2587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L2587-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/164.js#L2587-L2596) · [Before (L653-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/164.js#L653-L687)

```diff
-       blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
-     }
-   },
-   9259: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => xD,
-       i: () => sD,
-       k: () => uD,
-       o: () => UD,
-       r: () => pD,
-       s: () => kD,
-       u: () => dD
-     });
-     let kD = function(DD) {
-         return DD[DD.DEFAULT = 0] = "DEFAULT", DD[DD.BOAT = 1] = "BOAT", DD[DD.GLIDER = 2] = "GLIDER", DD[DD.BALLOON = 3] = "BALLOON", DD[DD.SLEEPING = 4] = "SLEEPING", DD[DD.RIDING_MOB = 5] = "RIDING_MOB", DD[DD.CAR = 6] = "CAR", DD[DD.HOVERCRAFT = 7] = "HOVERCRAFT", DD
-       }({}),
- ... (19 more removed lines; see GitHub link above)
+       Gi = {
+         graphlib: mI,
+         version: mJ,
+         layout: Pi,
+         debug: bi,
+         util: {
+           time: lI,
+           notime: vI
+         }
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/165.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/165.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c)

#### 1. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4-L35` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L4-L28) · [Before (L4-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L4-L35)

```diff
-   42390: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => fD,
-       i: () => SD
-     });
-     var kD = FD(3897),
-       sD = FD(1855),
-       UD = FD(66),
-       xD = FD(9259),
-       dD = FD(3860),
-       uD = FD(1564),
-       pD = FD(2711),
-       zD = FD(2677),
-       jD = FD(1862),
-       tD = FD(1447),
-       eD = FD(42398),
- ... (16 more removed lines; see GitHub link above)
+     9632: (II, JI, iI) => {
+       iI.d(JI, {
+         d: () => jI,
+         g: () => MI,
+         j: () => kI,
+         k: () => CI,
+         m: () => SI,
+         p: () => XI,
+         q: () => xI,
+         u: () => wI,
+         v: () => DI,
+         x: () => VI
+       });
+       var pI = iI(9581),
+         rI = iI(9635);
+       const mI = {
+ ... (9 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L38-L39` → after: `L31-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L31-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L31-L46) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L38-L39)

```diff
-       function YD() {
-         return !cD && (ED(), !0)
+       function wI(II, JI) {
+         const iI = [];
+         let pI = 0,
+           rI = null,
+           mI = JI;
+         for (let EI = JI; EI < II.length; EI++) {
+           const JI = II[EI];
+           if (null !== rI) "\\" === JI ? EI++ : JI === rI && (rI = null);
+           else if ('"' === JI || "'" === JI || "`" === JI) rI = JI;
+           else if ("([{".includes(JI)) pI++;
+           else if (")]}".includes(JI)) {
+             if (0 === pI) return iI.push(II.slice(mI, EI).trim()), iI;
+             pI--
+           } else "," === JI && 0 === pI && (iI.push(II.slice(mI, EI).trim()), mI = EI + 1)
+         }
+         return null
```

#### 3. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L41-L175` → after: `L48-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L48-L53) · [Before (L41-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L41-L175)

```diff
-       return (0, sD.f)("PlayerPhysicsTypeUpdate", (DD => {
-         DD !== KD.current && (KD.current = DD, DD === xD.s.SLEEPING ? (iD.current || (bD.current = pD.gameBridge.lookup("cameraZoom", null), iD.current = !0), TD.current = !0, pD.gameBridge.send("setCameraZoom", 3), FD(!0), ID(function() {
-           for (const DD of pD.gameBridge.lookup("blocksStandingOn", null)) {
-             if (eD.b.leafBeds.includes(DD)) return console.log(`Found leaf bed: ${DD}`), 1;
-             if (eD.b.woolBeds.includes(DD)) return console.log(`Found woold bed: ${DD}`), 2;
-             if (eD.b.strongBeds.includes(DD)) return console.log(`Found strong bed ${DD}`), 3
-           }
-           return 1
-         }())) : (iD.current = !1, FD(!1), fD(null), ID(1)))
-       })), (0, UD.useEffect)((() => () => {
-         (0, uD.z)(SD)
-       }), []), (0, UD.useEffect)((() => {
-         JD ? (0, uD.A)(SD) : ((0, uD.z)(SD), TD.current && (pD.gameBridge.send("setCameraZoom", bD.current), TD.current = !1))
-       }), [JD]), (0, BD.o)("overlay", mD, YD, JD), (0, LD.jsx)(kD.c, {
-         className: "SleepingOverlay",
-         "data-camera-keeper": "",
- ... (119 more removed lines; see GitHub link above)
+ 
+       function MI(II, JI) {
+         var iI, pI, rI, mI;
+         const EI = null !== (iI = null !== (pI = null === (rI = /^\[\s*(.*?)\s*\]$/.exec(null !== II && void 0 !== II ? II : "")) || void 0 === rI ? void 0 : rI[1]) && void 0 !== pI ? pI : II) && void 0 !== iI ? iI : "",
+           gI = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(EI);
+         return null !== gI ? gI[2] : null !== (mI = JI.get(EI)) && void 0 !== mI ? mI : null
```

#### 4. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L177-L183` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L55-L58) · [Before (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L177-L183)

```diff
-       update(DD, JD, FD) {
-         const kD = (0, zD.k)(DD, JD.lookDeadzone);
-         if (Math.hypot(kD.x, kD.y) < .9 || Math.abs(kD.x) < Math.abs(kD.y)) return this.fullTiltSinceMs = null, 1;
-         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = FD);
-         const sD = (UD = JD.lookSensitivityX, Math.min(1, 100 / UD));
-         var UD;
-         return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (FD - this.fullTiltSinceMs - 250 * sD) / (200 * sD)))
+ 
+       function uI(II) {
+         const JI = /\bapi\.\w+\s*\(/.exec(II);
+         return null === JI ? null : wI(II, JI.index + JI[0].length)
```

#### 5. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L185-L186` → after: `L60-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L60-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L60-L73) · [Before (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L185-L186)

```diff
-       reset() {
-         this.fullTiltSinceMs = null
+ 
+       function xI(II, JI, iI, pI) {
+         var rI, mI;
+         const EI = null === (rI = uI(JI)) || void 0 === rI ? void 0 : rI[0];
+         if (void 0 === II || void 0 === EI) return !1;
+         if (II.replace(/\s+/g, "") === EI.replace(/\s+/g, "")) return !0;
+         const gI = null === (mI = pI.callbacks.find((II => {
+             let {
+               name: JI
+             } = II;
+             return JI === iI
+           }))) || void 0 === mI ? void 0 : mI.params,
+           wI = (null !== gI && void 0 !== gI ? gI : []).filter((II => null !== II && /player|id$|^p$/i.test(II)));
+         return void 0 !== gI && 1 === wI.length
```

#### 6. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L188-L192` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L75-L79) · [Before (L188-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L188-L192)

```diff
-     }
-     const tD = (DD, JD, FD, kD, sD) => {
-         let UD = 1;
-         return "boost" === FD.lookCurve ? UD = DD.update(JD, FD, sD) : DD.reset(),
-           function(DD, JD) {
+ 
+       function kI(II, JI, iI) {
+         let uI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (null === II || null === JI || null === iI || void 0 === iI || II.length > pI.x || /\breplace\b/i.test(JI)) return null;
+         const kI = new Set(iI.callbacks.map((II => {
```

#### 7. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L194-L244` → after: `L81-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L81-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L81-L125) · [Before (L194-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L194-L244)

```diff
-               yawBoost: FD = 1,
-               aiming: kD = !1
-             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-             const sD = (0, zD.g)((0, zD.k)(DD, JD.lookDeadzone), JD.lookCurve),
-               UD = 220 * Math.PI / 180,
-               xD = kD ? JD.aimLookSensitivity / 100 : 1,
-               dD = JD.lookSensitivityX / 100 * xD,
-               uD = JD.lookSensitivityY / 100 * xD;
-             return {
-               yawRadPerSec: sD.x * UD * dD * FD * (JD.invertLookX ? -1 : 1),
-               pitchRadPerSec: sD.y * UD * .7 * uD * (JD.invertLookY ? -1 : 1)
-             }
-           }(JD, FD, {
-             yawBoost: UD,
-             aiming: kD
-           })
- ... (35 more removed lines; see GitHub link above)
+               name: JI
+             } = II;
+             return JI
+           }))),
+           eI = [...JI.matchAll(rI.f)].map((II => {
+             let [JI] = II;
+             return JI
+           })).filter((II => kI.has(II)));
+         if (1 !== new Set(eI).size) return null;
+         const PI = eI[0],
+           DI = TI(iI.constants);
+         for (const pI of II.matchAll(/\bapi\.(\w+)\s*\(/g)) {
+           var LI;
+           const JI = pI[1],
+             kI = wI(II, pI.index + pI[0].length);
+           if (null === kI) continue;
+ ... (29 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L246-L269` → after: `L127-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L127-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L127-L143) · [Before (L246-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L246-L269)

```diff
-       }, {
-         isOpen: SD.c,
-         openButton: () => (0, dD.l)("chat"),
-         aim: DD => {
-           sD.h.zj(SD.e, DD)
-         },
-         commit: DD => {
-           sD.h.zj(SD.j, DD)
-         },
-         close: () => {
-           sD.h.zj(SD.f)
-         },
-         keptOpenBy: [ID]
-       }, {
-         isOpen: fD.o,
-         openButton: () => (0, dD.l)("actionButton"),
- ... (8 more removed lines; see GitHub link above)
+         return null
+       }
+       const eI = /^\s*api\.\w+\s*\(/,
+         PI = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
+ 
+       function DI(II, JI, iI) {
+         if (null === II || II.length > pI.x) return null;
+         const rI = II.split("\n"),
+           mI = [],
+           EI = [];
+         let gI = "";
+         for (const pI of rI) {
+           const II = LI(pI) && !HI(gI) ? kI(pI, JI, iI) : null;
+           null !== II && qI(pI, II, iI) ? mI.push({
+             line: pI.trim(),
+             done: II
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L271-L293` → after: `L145-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L145-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L145-L151) · [Before (L271-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L271-L293)

```diff
-       }],
-       ZD = () => {
-         var DD;
-         return null !== (DD = CD.find((DD => DD.isOpen()))) && void 0 !== DD ? DD : null
-       },
-       VD = DD => (0, dD.Q)(DD.openButton()),
-       bD = (DD, JD) => !(0, zD.G)(DD.frame.values, JD);
-     var TD = FD(18),
-       iD = FD(2088),
-       mD = FD(6427),
-       KD = FD(11894),
-       ED = FD(11391),
-       YD = FD(1812),
-       MD = FD(2211),
-       ND = FD(11842),
-       aD = FD(12036),
- ... (7 more removed lines; see GitHub link above)
+         const wI = EI.join("\n").trim(),
+           MI = wI.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").repl … [truncated]
+           uI = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(MI);
+         return 0 !== mI.length && uI ? {
+           code: wI,
+           leftOut: mI
+         } : null
```

#### 10. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L295-L296` → after: `L153-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L153-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L153-L158) · [Before (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L295-L296)

```diff
-       update(DD, JD) {
-         return DD ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= JD, JD - this.lostAtMs >= 250)
+ 
+       function LI(II) {
+         const JI = eI.exec(II);
+         if (null === JI) return !1;
+         const iI = XI(II, JI[0].length);
+         return null !== iI && /^\s*;?\s*(?:\/\/.*)?$/.test(II.slice(iI + 1))
```

#### 11. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L298-L299` → after: `L160-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L160-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L160-L174) · [Before (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L298-L299)

```diff
-       reset() {
-         this.lostAtMs = null
+ 
+       function XI(II, JI) {
+         let iI = 0,
+           pI = null;
+         for (let rI = JI; rI < II.length; rI++) {
+           const JI = II[rI];
+           if (null !== pI) "\\" === JI ? rI++ : JI === pI && (pI = null);
+           else if ('"' === JI || "'" === JI || "`" === JI) pI = JI;
+           else if ("([{".includes(JI)) iI++;
+           else if (")]}".includes(JI)) {
+             if (0 === iI) return rI;
+             iI--
+           }
+         }
+         return null
```

#### 12. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L301-L304` → after: `L176-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L176-L179) · [Before (L301-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L301-L304)

```diff
-     }
-     class PD {
-       constructor(DD, JD) {
-         this.press = DD, this.release = JD, this.downAtMs = null, this.token = null, this.latched = !1
+ 
+       function HI(II) {
+         const JI = II.replace(/\/\/.*$/, "").trim();
+         return PI.test(JI) && !/[{;]$/.test(JI)
```

#### 13. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L306-L308` → after: `L181-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L181-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L181-L187) · [Before (L306-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L306-L308)

```diff
-       update(DD, JD, FD, kD) {
-         if (DD && null === this.downAtMs) return this.downAtMs = FD, this.latched = kD, void(this.token = this.press(kD));
-         null !== this.downAtMs && (this.latched ? DD && this.end() : !JD && FD - this.downAtMs >= 40 && this.end())
+ 
+       function qI(II, JI, iI) {
+         var pI, rI;
+         if (!EI.has(null !== (pI = oI(II)) && void 0 !== pI ? pI : "") || null === JI.line) return !0;
+         const mI = uI(II),
+           gI = TI(null !== (rI = null === iI || void 0 === iI ? void 0 : iI.constants) && void 0 !== rI ? rI : []);
+         return null !== mI && hI(mI, JI.line, gI)
```

#### 14. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L310-L311` → after: `L189-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L189-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L189-L207) · [Before (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L310-L311)

```diff
-       isLatched() {
-         return null !== this.downAtMs && this.latched
+ 
+       function hI(II, JI, iI) {
+         var pI, rI;
+         let mI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         const EI = uI(JI);
+         if (null === EI) return !1;
+         const gI = null !== (pI = ZI[null !== (rI = oI(JI)) && void 0 !== rI ? rI : ""]) && void 0 !== pI ? pI : [],
+           wI = II => {
+             var JI;
+             return null !== (JI = MI(II, iI)) && void 0 !== JI ? JI : II.replace(/\s+/g, "").replace(/'/g, '"')
+           };
+         for (let uI = 1; uI < Math.max(II.length, EI.length); uI++) {
+           var xI, kI;
+           const JI = null !== (xI = II[uI]) && void 0 !== xI ? xI : gI[uI],
+             pI = null !== (kI = EI[uI]) && void 0 !== kI ? kI : gI[uI];
+           if (void 0 === JI || void 0 === pI) return !1;
+ ... (3 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L313-L314` → after: `L209-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L209-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L209-L248) · [Before (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L313-L314)

```diff
-       unlatch() {
-         this.latched = !1
+       const ZI = {
+           giveItem: [void 0, void 0, "1"]
+         },
+         KI = {
+           giveItem: 1,
+           applyEffect: 1
+         },
+         yI = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
+         cI = /`([^`\n]+)`/g,
+         nI = 1e3;
+ 
+       function CI(II, JI) {
+         if (null === JI || void 0 === JI || II.length > nI || !II.includes("api.")) return null;
+         const iI = new Set([...II.matchAll(rI.f)].map((II => {
+           let [JI] = II;
+           return JI
+ ... (24 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L316-L317` → after: `L250-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L250-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L250-L278) · [Before (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L316-L317)

```diff
-       cancel() {
-         null !== this.downAtMs && this.end()
+       const FI = 4,
+         NI = 2,
+         AI = 50;
+ 
+       function VI(II) {
+         var JI, iI;
+         if (null === II || void 0 === II) return null;
+         const pI = (null !== (JI = II.calls) && void 0 !== JI ? JI : []).flatMap((II => {
+             let {
+               name: JI,
+               strings: iI,
+               where: pI
+             } = II;
+             return "onPlayerJoin" !== (0, rI.h)(pI) || void 0 === iI[0] ? [] : "giveItem" === JI ? [iI[0]] : "applyEffect" === JI ? [`the ${iI[0]} effect`] : []
+           })),
+           mI = (null !== (iI = II.messages) && void 0 !== iI ? iI : []).filter((II => {
+ ... (13 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L319-L321` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L280-L283) · [Before (L319-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L319-L321)

```diff
-       end() {
-         const DD = this.token;
-         this.downAtMs = null, this.token = null, this.latched = !1, this.release(DD)
+ 
+       function bI(II) {
+         var JI;
+         return II.length <= 1 ? null !== (JI = II[0]) && void 0 !== JI ? JI : "" : `${II.slice(0,-1).join(", ")} and ${II[II.length-1]}`
```

#### 18. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L323-L389` → after: `L285-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L285-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L285-L357) · [Before (L323-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L323-L389)

```diff
-     }
-     const lD = {
-         kind: "specialAction",
-         action: "SpecialAction2"
-       },
-       OD = DD => {
-         let JD = null;
-         const FD = new gD.e,
-           kD = () => {
-             JD && (((DD, JD, FD) => {
-               switch (FD.kind) {
-                 case "reload":
-                   return void JD.specialActionUp("SpecialAction1");
-                 case "specialAction":
-                   return void JD.specialActionUp(FD.action);
-                 case "customButton":
- ... (51 more removed lines; see GitHub link above)
+       const WI = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
+ 
+       function GI(II) {
+         return new Set(II.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((II => "" === II || WI.has(II) ? [] : /^(?:minutes?|mins?)$/.test(II) ? ["min"] : /^(?:seconds?|secs?)$/.test(II) ? ["sec"] : [II.length > 3 && II … [truncated]
+       }
+ 
+       function jI(II, JI) {
+         let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const pI = GI(II),
+           rI = GI(JI);
+         return pI.size >= 2 && pI.size >= iI * rI.size && [...pI].every((II => rI.has(II)))
+       }
+ 
+       function oI(II) {
+         var JI, iI;
+         return void 0 === II ? null : null !== (JI = null === (iI = /\bapi\.(\w+)/.exec(II)) || void 0 === iI ? void 0 : iI[1]) && void 0 !== JI ? JI : null
+ ... (57 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L392-L401` → after: `L360-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L360-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L360-L379) · [Before (L392-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L392-L401)

```diff
-       };
-     var QD = FD(11323);
-     var XD = FD(11969),
-       wD = FD(414),
-       WD = FD(4181),
-       AD = FD(11377),
-       DJ = FD(12101);
-     class JJ {
-       constructor() {
-         this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
+         const nI = yI.find((II => void 0 !== II.line && /\bapi\.sendMessage\b/.test(II.line))),
+           CI = sI.test(`${null!==iI&&void 0!==iI?iI:""}\n${EI}`);
+         var FI;
+         if ("onPlayerJoin" === KI && void 0 !== nI && CI && LI.some((II => {
+             let {
+               name: JI
+             } = II;
+             return "sendMessage" === JI
+           }))) return {
+           kind: "secondMessage",
+           where: nI.where,
+           line: null !== (FI = nI.line) && void 0 !== FI ? FI : null,
+           text: nI.text
+         };
+         const NI = (null !== (eI = uI.calls) && void 0 !== eI ? eI : []).filter((II => "giveItem" === II.name && (0, rI.h)(II.where) === KI && void 0 !== II.strings[0]));
+         return tI.test(null !== iI && void 0 !== iI ? iI : "") && II.split("\n").some((II => /\bapi\.giveItem\s*\(/.test(II) && null !== kI(II, JI, uI, !0))) && NI.length > 0 ? {
+ ... (4 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L403-L404` → after: `L381-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L381-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L381-L412) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L403-L404)

```diff
-       lostToPadScreen() {
-         this.regainPending = !0
+ 
+       function TI(II) {
+         return new Map(II.flatMap((II => {
+           var JI;
+           let {
+             name: iI,
+             value: pI
+           } = II;
+           const rI = null === (JI = /^(["'`])(.*)\1$/.exec(pI)) || void 0 === JI ? void 0 : JI[2];
+           return void 0 === rI ? [] : [
+             [iI, rI]
+           ]
+         })))
+       }
+     },
+     9635: (II, JI, iI) => {
+ ... (16 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L406-L412` → after: `L414-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L414-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L414-L460) · [Before (L406-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L406-L412)

```diff
-       filter(DD, JD) {
-         this.regainPending && (this.regainPending = !1, this.regainedAtMs = JD, this.graceEndsMs = JD + 500);
-         const FD = JD < this.graceEndsMs;
-         return FD && (DD.sneakPressed || DD.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, JD + 300))), DD.sneakHeld ? FD && DD.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
-           sneakHeld: DD.sneakHeld && !this.ignoringHeld,
-           sneakPressed: DD.sneakPressed && !this.ignoringHeld,
-           sneakTogglePressed: DD.sneakTogglePressed && !FD
+ 
+       function gI(II) {
+         var JI;
+         const iI = II.trim(),
+           pI = null === (JI = /^\((.*)\)$/.exec(iI)) || void 0 === JI ? void 0 : JI[1];
+         if (void 0 === pI) return iI;
+         let rI = 0;
+         for (const mI of pI)
+           if (rI += "(" === mI ? 1 : ")" === mI ? -1 : 0, rI < 0) return iI;
+         return pI.trim()
+       }
+     },
+     9624: (II, JI, iI) => {
+       iI.d(JI, {
+         d: () => nI,
+         f: () => CI
+ ... (31 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L415-L422` → after: `L482-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L482-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L482-L491) · [Before (L415-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L415-L422)

```diff
-     }
-     var FJ = FD(12087),
-       kJ = FD(11971),
-       sJ = FD(11980),
-       UJ = FD(11984);
-     class xJ {
-       constructor(DD) {
-         this.bodies = DD, this.gesture = new gD.e, this.zoomBodies = null
+ 
+       function qI(II) {
+         const JI = HI(II);
+         return /^(?:cost|price)$/.test(JI.at(-1)) ? {
+           bigger: "bigger = costs more",
+           smaller: "smaller = costs less"
+         } : /^(?:need|needed|required)$/.test(JI[0]) || /^(?:needed|required)$/.test(JI.at(-1)) ? {
+           bigger: "bigger = players need more",
+           smaller: "smaller = players need less"
+         } : null
```

#### 23. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L424-L428` → after: `L493-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L493-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L493-L535) · [Before (L424-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L424-L428)

```diff
-       update(DD, JD, FD, kD, sD) {
-         if (!sD) return this.release(), DD.wasPressed(JD);
-         if (null !== this.zoomBodies) return DD.isHeld(JD) || this.endZoom(), !1;
-         const UD = this.gesture.update(DD.wasPressed(JD), DD.isHeld(JD), FD, kD);
-         return "hold" === UD && DD.isHeld(JD) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === UD
+       const hI = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
+       const ZI = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
+         KI = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;
+ 
+       function yI(II, JI, iI) {
+         let pI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           mI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+           EI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+         if (JI.length > uI) return null;
+         if (pI) return {
+           hint: `a bigger ${II} makes \`${JI}\` true later, so it lasts longer`,
+           ...PI
+         };
+         const gI = `a bigger ${II} makes \`${JI}\` true ${iI?"more":"less"} often`,
+           wI = function(II, JI, iI, pI) {
+ ... (27 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L430-L431` → after: `L537-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L537-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L537-L569) · [Before (L430-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L430-L431)

```diff
-       release() {
-         this.gesture.release(), this.endZoom()
+ 
+       function cI(II, JI) {
+         const iI = (0, pI.k)(II);
+         if (function(II, JI) {
+             const iI = new RegExp(`^\\s*${(0,pI.k)(II)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
+             return [...JI.matchAll(/\bsetTimeout\s*\(/g)].some((II => {
+               const pI = function(II, JI) {
+                 let iI = 0,
+                   pI = null,
+                   rI = -1;
+                 for (let mI = JI; mI < II.length; mI++) {
+                   const JI = II[mI];
+                   if (null !== pI) "\\" === JI ? mI++ : JI === pI && (pI = null);
+                   else if ('"' === JI || "'" === JI || "`" === JI) pI = JI;
+                   else if ("([{".includes(JI)) iI++;
+                   else if (")]}".includes(JI)) {
+ ... (17 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L433` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L571-L572) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L433)

```diff
-       endZoom() {
+ 
+       function nI(II, JI) {
```

#### 26. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L435` → after: `L574-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L574-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L574-L602) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L435)

```diff
-         null === (DD = this.zoomBodies) || void 0 === DD || DD.zoom(!1), this.zoomBodies = null
+         return null !== (iI = function(II, JI, iI) {
+           const mI = `${(0,pI.k)(II)}(?![\\w$])`,
+             uI = II => (0, rI.f)(II, new RegExp(mI), rI.j).length > 0;
+           for (const pI of (0, rI.f)(JI, new RegExp(mI, "g"), rI.j)) {
+             const mI = JI.slice(0, pI.index),
+               PI = JI.slice(pI.index + II.length),
+               DI = (0, rI.f)(mI, EI, (0, rI.i)("<>=!"))[0];
+             if (void 0 !== DI && wI.test(PI)) {
+               const pI = DI[1],
+                 rI = eI(JI, mI.length - DI[0].length - 1, -1);
+               if (null !== rI && !uI(rI)) {
+                 const JI = pI.startsWith(">") && kI(II) && xI.test(rI);
+                 return yI(II, `${rI} ${pI} ${II}`, pI.startsWith("<"), JI, rI, iI, hI.test(PI))
+               }
+             }
+             const LI = gI.exec(PI);
+ ... (13 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L437-L446` → after: `L604-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L604-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L604-L668) · [Before (L437-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L437-L446)

```diff
-     }
-     var dJ = FD(11848),
-       uJ = FD(11932);
-     const pJ = () => dJ.d[(0, pD.g)().tapHoldTime].wheelMs,
-       zJ = () => ((0, KD.d)(), (0, uJ.e)("controllerMenuKey")),
-       jJ = (DD, JD, FD) => new PD((FD => {
-         const kD = DD.bodies();
-         return {
-           bodies: kD,
-           press: JD(kD, FD)
+     },
+     9616: (II, JI, iI) => {
+         iI.d(JI, {
+           C: () => LI,
+           D: () => aI,
+           F: () => HI,
+           b: () => PI,
+           d: () => uI,
+           h: () => TI,
+           j: () => fI,
+           k: () => wI,
+           n: () => AI,
+           p: () => bI,
+           s: () => KI,
+           t: () => vI,
+           x: () => jI,
+ ... (49 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L461-L505` → after: `L671-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L671-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L671-L677) · [Before (L461-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L461-L505)

```diff
-           x: 0,
-           y: 0,
-           magnitude: 0,
-           headingOffset: 0,
-           jumpHeld: !1,
-           jumpPressed: !1,
-           running: !1,
-           sprintHeld: !1
-         };
-         let FD = tJ;
-         const UD = new JJ,
-           xD = sD.h.subscribe("appManagerUpdated|activeInputDevice", (JD => {
-             DD.deviceChanged(JD)
-           }));
-         let jD = null,
-           tD = 0;
- ... (29 more removed lines; see GitHub link above)
+             sources: .08,
+             events: .38,
+             codeOnlyEvents: .08,
+             callbacks: .15,
+             playerText: .17,
+             constants: .1,
+             notes: .04
```

#### 29. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L507-L534` → after: `L679-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L679-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L679-L715) · [Before (L507-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L507-L534)

```diff
-           fJ = function() {
-             let kD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-             SJ(), eJ = !1, kD || (lD = !1, FD = tJ, Object.assign(JD, {
-               x: 0,
-               y: 0,
-               magnitude: 0,
-               headingOffset: 0,
-               jumpHeld: !1,
-               jumpPressed: !1,
-               running: !1,
-               sprintHeld: !1
-             }), DD.stopMoving())
-           };
-         let nJ = !1;
-         const qJ = function(kD, xD, uD) {
-             let jD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
- ... (12 more removed lines; see GitHub link above)
+           hI = .15,
+           ZI = 100,
+           KI = "Messages my game sends";
+ 
+         function yI(II) {
+           return II.map((II => {
+                 let {
+                   text: JI,
+                   where: iI,
+                   line: pI
+                 } = II;
+                 return void 0 === pI ? `- ${iI}: ${JSON.stringify(uI(JI,ZI))}` : `- ${iI}, current line ${rI=pI,rI.includes("`")?`\`\` ${rI} \`\``: `\`${rI}\``
+               }
+               `;var rI}))}const cI=/[<>*/%+]|-\s*[\w(]|[!=]==?/,nI=.2;function CI(II){return II>=1e3?Math.round(II/100)/10+"k":String(II)}function FI(II,JI){return II.length>JI?`
+               $ {
+                 MI(II, JI - 2)
+ ... (21 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L536-L546` → after: `L717-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L717-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L717-L737) · [Before (L536-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L536-L546)

```diff
-               })(xD, tD.moveDeadzone),
-               yD = (0, dD.l)("sprint");
-             FD = ((DD, JD) => {
-               let {
-                 sprintPressed: FD,
-                 magnitude: kD,
-                 autoSprint: sD,
-                 nowMs: UD
-               } = JD;
-               const xD = FD ? UD : DD.latchedAtMs,
-                 dD = (DD => {
+                 $ {
+                   MI
+                 })`})),wI=iI?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
+               Code goes in the callback
+               for what it does, naming its parameters as here: $ {
+                 gI.join(", ")
+               }.$ {
+                 wI
+               }
+               Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id,  … [truncated]
+               t parse / ;
+ 
+               function fI(II) {
+                 return II.omitted.some((II => oI.test(II)))
+               }
+               const sI = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), tI = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, SI = /snapshot|balance|heartbeat|periodic|autosave/i;
+ ... (5 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L548-L562` → after: `L739-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L739-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L739-L744) · [Before (L548-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L548-L562)

```diff
-                     running: JD,
-                     magnitude: FD,
-                     sprintPressed: kD,
-                     autoSprint: sD
-                   } = DD;
-                   return !(FD < .5) && (!!kD || !!(sD && FD >= .9) || JD)
-                 })({
-                   running: DD.running,
-                   magnitude: kD,
-                   sprintPressed: UD - xD <= 1e3,
-                   autoSprint: sD
-                 });
-               return {
-                 running: dD,
-                 latchedAtMs: dD ? -1 / 0 : xD
+                     where: JI,
+                     guard: iI
+                   } = II;
+                   const pI = JI.split(" > ")[0];
+                   return sI.has(pI) || "tick" === JI && (null === iI || tI.test(iI))
+                 })) ? "timed" : SI.test(II) || SI.test(JI) ? "named" : null
```

#### 32. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L564-L623` → after: `L746-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L746-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L746-L748) · [Before (L564-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L564-L623)

```diff
-             })(FD, {
-               sprintPressed: kD.wasPressed(yD),
-               magnitude: eD.magnitude,
-               autoSprint: tD.autoSprint,
-               nowMs: uD
-             }), JD.running = FD.running, JD.sprintHeld = kD.isHeld(yD), JD.x = eD.x, JD.y = eD.y, JD.magnitude = eD.speed, JD.headingOffset = eD.headingOffset, eD.magnitude > 0 && (!lD || uD - uJ >= 1e3) && (uJ = uD, sD.h.zj("stickMoved")), lD = eD.magnitude > 0;
-             const hD = (0, dD.l)("jump");
-             if (JD.jumpHeld = kD.isHeld(hD), JD.jumpPressed = kD.wasPressed(hD), JD.jumpPressed && DD.bodies().jumpDown(), jD) return void DD.move(JD, null);
-             const rD = (0, dD.l)("sneak"),
-               GD = UD.filter({
-                 sneakHeld: kD.isHeld(rD),
-                 sneakPressed: kD.wasPressed(rD),
-                 sneakTogglePressed: LJ.update(kD, (0, dD.l)("sneakToggle"), uD, pJ(), DD.zoomAllowed())
-               }, uD);
-             DD.move(JD, {
-               ...GD,
- ... (44 more removed lines; see GitHub link above)
+ 
+               function dI(II) {
+                 return `fires when: ${II.where}${null===II.guard?"":` if ${II.guard}`}`
```

#### 33. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L625-L668` → after: `L750-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L750-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L750-L947) · [Before (L625-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L625-L668)

```diff
-               null !== jD && (!JD.isHeld(sD) || DD.selectedSlotEmpty() ? yD() : kD - jD >= tD && (yD(), FD.dropItem(!0)))
-             })(JD, kD, FD), RD.update(kD, JD, FD, pJ()), cJ(JD, FD)
-           },
-           ZJ = uD.e.register({
-             name: "gameplay",
-             isActive: () => {
-               const JD = lD && "keyboardMouse" === TD.e.get("activeInputDevice") && !(0, ED.G)(),
-                 FD = (0, ED.i)() ? [ID] : [];
-               return ((0, ED.i)() || JD) && (0, LD.f)(FD) && DD.hasPlayer()
-             },
-             onFrame: DD => {
-               const JD = performance.now(),
-                 FD = (0, pD.g)(),
-                 sD = ((DD, JD) => JD ? {
-                   ...DD,
-                   isHeld: FD => FD !== JD && DD.isHeld(FD),
- ... (28 more removed lines; see GitHub link above)
+ 
+               function aI(II, JI, iI) {
+                 var rI;
+                 let EI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JI.length;
+                 const gI = II => Math.floor(iI * qI[II]),
+                   wI = [],
+                   MI = II.sources.map((II => `${II.name} (${CI(II.chars)} characters)`)),
+                   xI = `Code: ${CI(II.totalChars)} characters, ${II.codeBlockCount} code block${1===II.codeBlockCount?"":"s"}, ${II.style}. Largest: ${MI.join(", ")}.`;
+                 wI.push(FI(xI, gI("sources")));
+                 const kI = new Map;
+                 for (const pI of II.events) {
+                   var eI;
+                   const II = pI.isLiteralType ? pI.eventType : `(${pI.eventType})`;
+                   kI.set(II, [...null !== (eI = kI.get(II)) && void 0 !== eI ? eI : [], pI])
+                 }
+                 const PI = new Map([...kI].map((II => {
+ ... (182 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L670-L817` → after: `L949-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L949-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L949-L964) · [Before (L670-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L670-L817)

```diff
-                 timeoutLength: 3e3,
-                 type: "Warning"
-               })
-             }));
-             return () => {
-               sD.h.unsubscribe(DD)
-             }
-           })();
-         return () => {
-           fJ(), DD.uninstall(), (0, FJ.f)(!1), (0, UJ.f)(!1), sD.h.unsubscribe(xD), sD.h.unsubscribe(HD), ZJ(), VJ(), bJ(), VD.uninstall()
-         }
-       };
-     var yJ = FD(2742),
-       hJ = FD(43822),
-       rJ = FD(7546),
-       GJ = FD(7532),
- ... (132 more removed lines; see GitHub link above)
+                 rI = new Set(pI.map((II => {
+                   let {
+                     call: JI
+                   } = II;
+                   return /^api\.(\w+)/.exec(JI)[1]
+                 }))),
+                 mI = "Game API calls";
+ 
+               function EI() {
+                 return [`${mI}, the only ones your code may use (playerId: the player, as my callback names it):`, ...pI.map((II => {
+                   let {
+                     call: JI,
+                     does: iI
+                   } = II;
+                   return `- \`${JI}\`: ${iI}`
+                 }))]
```

#### 35. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L819-L888` → after: `L966-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L966-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L966-L971) · [Before (L819-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L819-L888)

```diff
-             })(FD);
-             null !== (sD = aJ()) && void 0 !== sD && sD.padMove(DD.x, DD.y, DD.magnitude, DD.headingOffset, (DD => hJ.Nd.Active | (DD.jumpHeld ? hJ.Nd.JumpHeld : 0) | (DD.jumpPressed ? hJ.Nd.JumpPressed : 0) | (DD.running ? hJ.Nd.Running : 0) | (DD.sprintHeld ? hJ.Nd.SprintHeld : … [truncated]
-           },
-           stopMoving: () => {
-             var DD;
-             JD && (JD = !(null !== (DD = aJ()) && void 0 !== DD && DD.padMove(0, 0, 0, 0, 0, 0)), kD(), FD = (0, GJ.x)((() => {
-               kD(), (0, FJ.f)(gJ())
-             })))
-           },
-           uninstall: kD,
-           deviceChanged: DD => {
-             var FD;
-             "touch" === DD ? ((0, FJ.f)(!1), null !== (FD = aJ()) && void 0 !== FD && FD.padMove(0, 0, 0, 0, hJ.Nd.EndToggle, 0) && (JD = !1)) : "gamepad" === DD && (0, FJ.f)(gJ())
-           },
-           hasPlayer: () => null !== aJ(),
-           isPlayerDead: () => {
- ... (54 more removed lines; see GitHub link above)
+ 
+               function gI(II) {
+                 const JI = II.lastIndexOf(".");
+                 return -1 === JI ? null : {
+                   object: II.slice(0, JI),
+                   key: II.slice(JI + 1)
```

#### 36. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L907-L1232` → after: `L974-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L974-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/165.js#L974-L1193) · [Before (L907-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/165.js#L907-L1232)

```diff
-             })
-           })(),
-           FD = null;
-         return () => {
-           DD(), JD(), null === FD || void 0 === FD || FD()
-         }
-       }
-   },
-   43900: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => xD,
-       e: () => UD,
-       g: () => sD
-     });
-     let kD = null;
- 
- ... (310 more removed lines; see GitHub link above)
+ 
+               function wI(II) {
+                 const JI = new Map;
+                 for (const {
+                     name: mI
+                   }
+                   of II) {
+                   var iI, pI, rI;
+                   const II = null !== (iI = null === (pI = gI(mI)) || void 0 === pI ? void 0 : pI.key) && void 0 !== iI ? iI : mI;
+                   JI.set(II, (null !== (rI = JI.get(II)) && void 0 !== rI ? rI : 0) + 1)
+                 }
+                 return JI
+               }
+ 
+               function MI(II, JI) {
+                 var iI;
+ ... (204 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/166.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/166.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122)

#### 1. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/166.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/166.js#L4)

```diff
-   9622: (DD, JD, FD) => {
+   9612: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/166.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/166.js#L6-L7)

```diff
-       e: () => xD,
-       g: () => dD
+       e: () => pI
```

#### 3. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L9-L20` → after: `L8-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L8-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/166.js#L8-L178) · [Before (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/166.js#L9-L20)

```diff
-     var kD = FD(105);
-     const sD = "AW-16469618203",
-       UD = !(0, kD.isMobileApp)();
- 
-     function xD() {
-       UD && window.gtag("config", sD)
-     }
- 
-     function dD() {
-       UD && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${sD}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
+     const pI = {
+       canChange: !0,
+       blockReach: 6,
+       ezBridging: !0,
+       ezBridgingGrowMs: null,
+       ezTowering: !0,
+       ezToweringGrowMs: null,
+       speedMultiplier: 1,
+       crouchingSpeed: 2,
+       walkingSpeed: 4,
+       runningSpeed: 7,
+       jumpAmount: 8,
+       airJumpCount: 0,
+       jumpHoldThrust: null,
+       bunnyhopMaxMultiplier: 1.3,
+       music: null,
+ ... (155 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L23` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/166.js#L181) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/166.js#L23)

```diff
-   41869: (DD, JD, FD) => {
+   9606: (II, JI, iI) => {
```

#### 5. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1029` → after: `L187-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/166.js#L187-L189) · [Before (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/166.js#L1029)

```diff
-       l: () => dD
+       k: () => MI,
+       o: () => pI,
+       s: () => gI
```

#### 6. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1031-L1059` → after: `L191-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L191-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/166.js#L191-L212) · [Before (L1031-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/166.js#L1031-L1059)

```diff
-     const kD = "cf-";
- 
-     function sD(DD) {
-       return `${kD}${DD}`
-     }
- 
-     function UD(DD) {
-       return DD.slice(kD.length)
-     }
- 
-     function xD(DD) {
-       return DD.startsWith(sD("game-server-"))
-     }
- 
-     function dD(DD) {
-       return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(DD)
- ... (13 more removed lines; see GitHub link above)
+     let pI = function(II) {
+         return II[II.DEFAULT = 0] = "DEFAULT", II[II.BOAT = 1] = "BOAT", II[II.GLIDER = 2] = "GLIDER", II[II.BALLOON = 3] = "BALLOON", II[II.SLEEPING = 4] = "SLEEPING", II[II.RIDING_MOB = 5] = "RIDING_MOB", II[II.CAR = 6] = "CAR", II[II.HOVERCRAFT = 7] = "HOVERCRAFT", II
+       }({}),
+       rI = function(II) {
+         return II[II.WOOD = 0] = "WOOD", II[II.OBSIDIAN = 1] = "OBSIDIAN", II[II.SPEED = 2] = "SPEED", II
+       }({}),
+       mI = function(II) {
+         return II[II.WOOD = 0] = "WOOD", II[II.IRON = 1] = "IRON", II[II.GOLD = 2] = "GOLD", II[II.DIAMOND = 3] = "DIAMOND", II
+       }({}),
+       EI = function(II) {
+         return II[II.YELLOW = 0] = "YELLOW", II[II.WHITE = 1] = "WHITE", II[II.RED = 2] = "RED", II[II.PURPLE = 3] = "PURPLE", II[II.PINK = 4] = "PINK", II[II.ORANGE = 5] = "ORANGE", II[II.MAGENTA = 6] = "MAGENTA", II[II.LIME = 7] = "LIME", II[II.LIGHT_GRAY = 8] = "LIGHT_GRAY", I … [truncated]
+       }({}),
+       gI = function(II) {
+         return II[II.ROTATION_1 = 0] = "ROTATION_1", II[II.ROTATION_2 = 1] = "ROTATION_2", II[II.ROTATION_3 = 2] = "ROTATION_3", II[II.ROTATION_4 = 3] = "ROTATION_4", II
+       }({}),
+       wI = function(II) {
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/167.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/167.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9)

#### 1. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/167.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/167.js#L2)

```diff
- export const ids = [167];
+ export const ids = [167, 274];
```

#### 2. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L4` → after: `L4-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L4-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/167.js#L4-L230) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/167.js#L4)

```diff
-   9311: (DD, JD, FD) => {
+   42489: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => LI,
+       f: () => cI
+     });
+     iI(38956);
+     var pI = iI(66),
+       rI = iI(2002),
+       mI = iI(2679),
+       EI = iI(2734),
+       gI = iI(12),
+       wI = iI(4376),
+       MI = iI(42491),
+       uI = iI(42500),
+       xI = iI(38920),
+       kI = iI(38948),
+ ... (211 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L8` → after: `L234-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L234-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/167.js#L234-L240) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/167.js#L8)

```diff
-       k: () => UD
+       i: () => pI
+     })
+   },
+   42500: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => gI,
+       h: () => EI
```

#### 4. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L10-L13` → after: `L242-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L242-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/167.js#L242-L468) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/167.js#L10-L13)

```diff
-     var kD = FD(1104);
-     class sD extends Error {
-       constructor(DD) {
-         super("The game server didn't answer in time"), this.leg = DD, this.name = "SeatRequestTimedOut"
+     let pI = null;
+     const rI = {
+         crosshairAccuracy: [],
+         turnDamageIndicators: [],
+         turnSoundCues: []
+       },
+       mI = {
+         crosshairAccuracy: II => {
+           const JI = rI.crosshairAccuracy.at(-1);
+           JI ? JI.hook(II) : pI = II
+         },
+         turnDamageIndicators: II => {
+           var JI;
+           null === (JI = rI.turnDamageIndicators.at(-1)) || void 0 === JI || JI.hook(II)
+         },
+         turnSoundCues: II => {
+ ... (211 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L18-L40` → after: `L473-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L473-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/167.js#L473-L475) · [Before (L18-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/167.js#L18-L40)

```diff
-         this.count = 0, this.answers = 0, this.waiting = new Set
-       }
-       get answered() {
-         return this.answers
-       }
-       answer() {
-         this.answers++
-       }
-       add() {
-         this.count++;
-         for (const DD of this.waiting) DD()
-       }
-       remove() {
-         this.count--
-       }
-       whenSlow(DD) {
- ... (7 more removed lines; see GitHub link above)
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new LI.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, PI.p.subscribe("appManagerUpdated|soundVolume", (II => {
+           const JI = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
+           for (const iI of JI) iI.setGlobalVolume(II)
```

#### 6. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L43-L69` → after: `L478-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L478-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/167.js#L478-L659) · [Before (L43-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/167.js#L43-L69)

```diff
-     };
-     class xD {
-       constructor(DD) {
-         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new kD.b(45e3, DD), this.slow = new kD.b(8e3, (() => {
-           this.countedSlow = !0, UD.add()
-         }))
-       }
-       restart() {
-         UD.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
-       }
-       stop() {
-         this.timeout.stop(), this.slow.stop(), this.uncountSlow()
-       }
-       answered() {
-         this.stop(), UD.answer()
-       }
- ... (11 more removed lines; see GitHub link above)
+       play(II, JI) {
+         var iI;
+         let mI, EI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (iI = (0, kI.h)()) || void 0 === iI ? void 0 : iI.rG,
+           gI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eI.e,
+           wI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : eI.h,
+           uI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         var PI;
+         (0, kI.h)() ? mI = !!Array.isArray(EI) || (0, MI.c)(EI) !== (null === (PI = (0, kI.h)()) || void 0 === PI ? void 0 : PI.rG): mI = !1;
+         const DI = (0, pI.l)(II),
+           XI = this.loadSound(mI ? this.spatialSounds : this.stereoSounds, II);
+         if (!mI) {
+           const II = XI.play(uI);
+           return II.setRelativeVolume(JI), II
+         }
+         const HI = (0, kI.h)(),
+           qI = Array.isArray(EI) ? EI : HI.nC.wZ(EI),
+ ... (166 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L71` → after: `L661-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L661-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/167.js#L661-L664) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/167.js#L71)

```diff
-       i: () => UD
+       i: () => mI,
+       k: () => MI,
+       o: () => pI,
+       s: () => gI
```

#### 8. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L73-L402` → after: `L666-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L666-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/167.js#L666-L687) · [Before (L73-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/167.js#L73-L402)

```diff
-     const kD = 1024,
-       sD = 1024 * kD;
- 
-     function UD(DD) {
-       return (DD / sD).toFixed(1)
-     }
-   },
-   41453: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => UD,
-       e: () => uD,
-       i: () => dD,
-       l: () => xD,
-       p: () => pD,
-       r: () => zD
-     });
- ... (314 more removed lines; see GitHub link above)
+     let pI = function(II) {
+         return II[II.DEFAULT = 0] = "DEFAULT", II[II.BOAT = 1] = "BOAT", II[II.GLIDER = 2] = "GLIDER", II[II.BALLOON = 3] = "BALLOON", II[II.SLEEPING = 4] = "SLEEPING", II[II.RIDING_MOB = 5] = "RIDING_MOB", II[II.CAR = 6] = "CAR", II[II.HOVERCRAFT = 7] = "HOVERCRAFT", II
+       }({}),
+       rI = function(II) {
+         return II[II.WOOD = 0] = "WOOD", II[II.OBSIDIAN = 1] = "OBSIDIAN", II[II.SPEED = 2] = "SPEED", II
+       }({}),
+       mI = function(II) {
+         return II[II.WOOD = 0] = "WOOD", II[II.IRON = 1] = "IRON", II[II.GOLD = 2] = "GOLD", II[II.DIAMOND = 3] = "DIAMOND", II
+       }({}),
+       EI = function(II) {
+         return II[II.YELLOW = 0] = "YELLOW", II[II.WHITE = 1] = "WHITE", II[II.RED = 2] = "RED", II[II.PURPLE = 3] = "PURPLE", II[II.PINK = 4] = "PINK", II[II.ORANGE = 5] = "ORANGE", II[II.MAGENTA = 6] = "MAGENTA", II[II.LIME = 7] = "LIME", II[II.LIGHT_GRAY = 8] = "LIGHT_GRAY", I … [truncated]
+       }({}),
+       gI = function(II) {
+         return II[II.ROTATION_1 = 0] = "ROTATION_1", II[II.ROTATION_2 = 1] = "ROTATION_2", II[II.ROTATION_3 = 2] = "ROTATION_3", II[II.ROTATION_4 = 3] = "ROTATION_4", II
+       }({}),
+       wI = function(II) {
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/168.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/168.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf)

#### 1. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/168.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/168.js#L4-L6)

```diff
-   42790: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       getShaderKitDownloads: () => zD
+   42740: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => ZI,
+       h: () => hI
```

#### 2. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L8-L9` → after: `L9-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/168.js#L9-L26) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/168.js#L8-L9)

```diff
-     var kD = FD(9321);
-     const sD = "low high ultra".split(" ");
+     var pI = iI(4076),
+       rI = iI(2002),
+       mI = iI(66),
+       EI = iI(9606),
+       gI = iI(4037),
+       wI = iI(1680),
+       MI = iI(2679),
+       uI = iI(2640),
+       xI = iI(2008),
+       kI = iI(1566),
+       eI = iI(42747),
+       PI = iI(1427),
+       DI = iI.n(PI),
+       LI = iI(1821),
+       XI = iI(1908),
+       HI = iI(1653),
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L11-L20` → after: `L28-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L28-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/168.js#L28-L35) · [Before (L11-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/168.js#L11-L20)

```diff
-     function UD(DD, JD) {
-       var FD, kD;
-       const sD = null !== (FD = null === (kD = /^\/\/ ?(.*)$/m.exec(JD)) || void 0 === kD ? void 0 : kD[1]) && void 0 !== FD ? FD : "";
-       return {
-         name: DD,
-         fileName: DD,
-         detail: /^[^.]*\.?/.exec(sD)[0],
-         blob: () => new Blob([JD], {
-           type: "text/plain"
-         })
+     function ZI() {
+       const {
+         t: II
+       } = (0, kI.D)(), [JI, iI] = (0, mI.useState)(!1), [PI, ZI] = (0, mI.useState)(null), [yI, cI] = (0, mI.useState)(1), [nI, CI] = (0, mI.useState)(!1), [FI, NI] = (0, mI.useState)(!1), AI = (0, mI.useRef)(0), VI = (0, mI.useRef)(!1), bI = (0, mI.useRef)(!1), WI = (0, mI.useRe … [truncated]
+ 
+       function jI() {
+         const II = null !== PI && void 0 !== PI ? PI : "Rested Speed";
+         MI.gameBridge.send("wakeUp", FI ? II : null), GI.current = null, iI(!1), ZI(null), cI(1), CI(!1), NI(!1)
```

#### 4. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L24-L26` → after: `L38-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L38-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/168.js#L38-L139) · [Before (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/168.js#L24-L26)

```diff
-     function xD(DD) {
-       const JD = sD.indexOf(DD.fileName.replace(/^preset_|\.zip$/g, ""));
-       return -1 === JD ? sD.length : JD
+       function oI() {
+         return !nI && (jI(), !0)
+       }
+       return (0, rI.d)("PlayerPhysicsTypeUpdate", (II => {
+         II !== GI.current && (GI.current = II, II === EI.o.SLEEPING ? (bI.current || (AI.current = MI.gameBridge.lookup("cameraZoom", null), bI.current = !0), VI.current = !0, MI.gameBridge.send("setCameraZoom", 3), iI(!0), cI(function() {
+           for (const II of MI.gameBridge.lookup("blocksStandingOn", null)) {
+             if (eI.b.leafBeds.includes(II)) return console.log(`Found leaf bed: ${II}`), 1;
+             if (eI.b.woolBeds.includes(II)) return console.log(`Found woold bed: ${II}`), 2;
+             if (eI.b.strongBeds.includes(II)) return console.log(`Found strong bed ${II}`), 3
+           }
+           return 1
+         }())) : (bI.current = !1, iI(!1), ZI(null), cI(1)))
+       })), (0, mI.useEffect)((() => () => {
+         (0, wI.r)(hI)
+       }), []), (0, mI.useEffect)((() => {
+         JI ? (0, wI.u)(hI) : ((0, wI.r)(hI), VI.current && (MI.gameBridge.send("setCameraZoom", AI.current), VI.current = !1))
+ ... (86 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L28-L30` → after: `L141-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L141-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/168.js#L141-L187) · [Before (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/168.js#L28-L30)

```diff
- 
-     function dD(DD, JD) {
-       return DD.name.localeCompare(JD.name)
+     const KI = (0, mI.memo)((function(II) {
+       let {
+         children: JI,
+         restedEffect: iI,
+         ru: pI,
+         setChosenRestedEffect: rI
+       } = II;
+       return iI === pI ? (0, qI.jsx)(xI.p, {
+         onClick: II => {
+           II.stopPropagation()
+         },
+         children: JI
+       }) : (0, qI.jsx)(xI.k, {
+         onClick: II => {
+           rI(iI), II.stopPropagation()
+         },
+ ... (31 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L32-L36` → after: `L189-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L189-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/168.js#L189-L272) · [Before (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/168.js#L32-L36)

```diff
- 
-     function uD(DD) {
-       const JD = new Map,
-         FD = [];
-       for (const [kD, xD] of DD) {
+     const kI = (II, JI, iI, pI, rI) => {
+         let mI = 1;
+         return "boost" === iI.lookCurve ? mI = II.update(JI, iI, rI) : II.reset(),
+           function(II, JI) {
+             let {
+               yawBoost: iI = 1,
+               aiming: pI = !1
+             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+             const rI = (0, uI.f)((0, uI.h)(II, JI.lookDeadzone), JI.lookCurve),
+               mI = 220 * Math.PI / 180,
+               EI = pI ? JI.aimLookSensitivity / 100 : 1,
+               gI = JI.lookSensitivityX / 100 * EI,
+               wI = JI.lookSensitivityY / 100 * EI;
+             return {
+               yawRadPerSec: rI.x * mI * gI * iI * (JI.invertLookX ? -1 : 1),
+               pitchRadPerSec: rI.y * mI * .7 * wI * (JI.invertLookY ? -1 : 1)
+ ... (68 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L38-L41` → after: `L274-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L274-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/168.js#L274-L390) · [Before (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/168.js#L38-L41)

```diff
-         const DD = kD.indexOf("/");
-         if (-1 === DD) {
-           kD.endsWith(".wgsl") && FD.push(UD(kD, xD));
-           continue
+         return null !== (II = CI.find((II => II.isOpen()))) && void 0 !== II ? II : null
+       },
+       NI = II => (0, gI.K)(II.openButton()),
+       AI = (II, JI) => !(0, uI.C)(II.frame.values, JI);
+     var VI = iI(12),
+       bI = iI(2228),
+       WI = iI(6703),
+       GI = iI(12247),
+       jI = iI(11750),
+       oI = iI(1928),
+       fI = iI(2350),
+       sI = iI(12199),
+       tI = iI(12378),
+       SI = iI(2679),
+       TI = iI(12305),
+       dI = iI(12296),
+ ... (101 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L43-L45` → after: `L392-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L392-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/168.js#L392-L422) · [Before (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/168.js#L43-L45)

```diff
-         const dD = kD.slice(0, DD),
-           uD = null !== (sD = JD.get(dD)) && void 0 !== sD ? sD : new Map;
-         uD.set(kD.slice(DD + 1), xD), JD.set(dD, uD)
+       };
+     var UI = iI(11694);
+     var lI = iI(12316),
+       vI = iI(453),
+       zI = iI(4411),
+       BI = iI(11739),
+       IJ = iI(12454);
+     class JJ {
+       constructor() {
+         this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
+       }
+       lostToPadScreen() {
+         this.regainPending = !0
+       }
+       filter(II, JI) {
+         this.regainPending && (this.regainPending = !1, this.regainedAtMs = JI, this.graceEndsMs = JI + 500);
+ ... (15 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L47-L49` → after: `L424-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L424-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/168.js#L424-L800) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/168.js#L47-L49)

```diff
-       const uD = [...JD].map((DD => {
-           let [JD, FD] = DD;
-           return function(DD, JD) {
+       update(II, JI, iI, pI, rI) {
+         if (!rI) return this.release(), II.wasPressed(JI);
+         if (null !== this.zoomBodies) return II.isHeld(JI) || this.endZoom(), !1;
+         const mI = this.gesture.update(II.wasPressed(JI), II.isHeld(JI), iI, pI);
+         return "hold" === mI && II.isHeld(JI) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === mI
+       }
+       release() {
+         this.gesture.release(), this.endZoom()
+       }
+       endZoom() {
+         var II;
+         null === (II = this.zoomBodies) || void 0 === II || II.zoom(!1), this.zoomBodies = null
+       }
+     }
+     var gJ = iI(12208),
+       wJ = iI(12275);
+ ... (361 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L51-L66` → after: `L802-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L802-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/168.js#L802-L817) · [Before (L51-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/168.js#L51-L66)

```diff
-             const sD = JD.get("pack.json");
-             return {
-               name: sD && null !== (FD = JSON.parse(sD).name) && void 0 !== FD ? FD : DD,
-               fileName: `${DD}.zip`,
-               detail: [...JD.keys()].join(", "),
-               blob: () => {
-                 const FD = (0, kD.e)([...JD].map((JD => {
-                   let [FD, kD] = JD;
-                   return {
-                     name: `${DD}/${FD}`,
-                     text: kD
-                   }
-                 })));
-                 return new Blob([FD], {
-                   type: "application/zip"
-                 })
+             pI();
+             const {
+               bits: mI,
+               flips: EI
+             } = (II => {
+               if (null === II) return {
+                 bits: DJ.td.Peek,
+                 flips: 0
+               };
+               const JI = II.sneakHeld ? DJ.td.SneakHeld : 0;
+               return "hold" === II.mode ? {
+                 bits: JI | DJ.td.SneakHoldMode,
+                 flips: II.sneakTogglePressed ? 1 : 0
+               } : {
+                 bits: JI,
+                 flips: II.sneakPressed || II.sneakTogglePressed ? 1 : 0
```

#### 11. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L69-L76` → after: `L869-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L869-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/168.js#L869-L912) · [Before (L69-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/168.js#L69-L76)

```diff
-           }(JD, FD)
-         })),
-         pD = DD => /^preset_/.test(DD.fileName),
-         zD = DD => Number(/^default\.zip$/.test(DD.fileName));
-       return {
-         packs: uD.filter((DD => !pD(DD))).sort(((DD, JD) => zD(JD) - zD(DD) || dD(DD, JD))),
-         presets: uD.filter(pD).sort(((DD, JD) => xD(DD) - xD(JD) || dD(DD, JD))),
-         apiFiles: FD
+           },
+           pressTouchButton: II => {
+             II ? oJ(WJ) : fJ(WJ)
+           }
+         }
+       },
+       YJ = () => {
+         const II = eJ(OJ()),
+           JI = (() => {
+             let II = null,
+               JI = !1,
+               iI = !1;
+             return wI.b.register({
+               name: "wheel",
+               isActive: () => null !== FI(),
+               peek: () => {
+ ... (28 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L82` → after: `L932-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L932-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/168.js#L932-L933) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/168.js#L82)

```diff
-       return uD(new Map(pD.keys().filter((DD => DD.startsWith("./"))).sort().map((DD => [DD.slice(2), pD(DD)]))))
+       var II;
+       null === (II = pI) || void 0 === II || II()
```

#### 13. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L85` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/168.js#L936) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/168.js#L85)

```diff
-   9321: (DD, JD, FD) => {
+   44191: (II, JI, iI) => {
```

#### 14. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L87` → after: `L938-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L938-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/168.js#L938-L961) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/168.js#L87)

```diff
-       e: () => UD
+       A: () => FI,
+       E: () => nI,
+       F: () => yI,
+       J: () => AI,
+       K: () => hI,
+       N: () => ZI,
+       O: () => LI,
+       Q: () => CI,
+       T: () => bI,
+       U: () => PI,
+       V: () => oI,
+       Z: () => HI,
+       ab: () => XI,
+       c: () => rI,
+       db: () => qI,
+       g: () => GI,
+ ... (8 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L89-L95` → after: `L963-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L963-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/168.js#L963-L993) · [Before (L89-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/168.js#L89-L95)

```diff
-     const kD = Array.from({
-       length: 256
-     }, ((DD, JD) => {
-       let FD = JD;
-       for (let kD = 0; kD < 8; kD++) FD = 1 & FD ? 3988292384 ^ FD >>> 1 : FD >>> 1;
-       return FD >>> 0
-     }));
+     var pI = iI(3996);
+     const rI = {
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
+ ... (15 more added lines; see GitHub link above)
```
