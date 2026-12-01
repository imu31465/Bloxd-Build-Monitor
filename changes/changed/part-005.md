# Changed — Bundle Modifications Report (Part 005 / 077)

- **Updated at**: `2026-12-02T00:22 JST`
- **Part**: `5 / 77` (**280** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 004](part-004.md) · [Part 006 →](part-006.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/110.js` (u1vbvt.471173eb → pvr3rl.a3e107be · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/110.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae)

#### 32. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L461-L488` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L199) · [Before (L461-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L461-L488)

```diff
-       return (0, rC.jsx)("div", {
-         className: "ReplayVideoExportOptionCards",
-         children: DC.map((CC => (0, rC.jsxs)("div", {
-           className: "ReplayVideoExportOptionColumn",
-           children: [(0, rC.jsx)("div", {
-             className: KC()("ReplayVideoExportOptionCard", {
-               Selected: CC.selected,
-               Disabled: CC.disabled
-             }),
-             onClick: () => {
-               CC.disabled || CC.onSelect()
-             },
-             children: (0, rC.jsxs)("div", {
-               className: "ReplayVideoExportOptionCardBody",
-               children: [(0, rC.jsx)("div", {
-                 className: "ReplayVideoExportOptionCardLabel",
- ... (12 more removed lines; see GitHub link above)
+       return "mid-fire" === jF && 0 !== (pF & HF.c.AltLeftClick)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L490-L609` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L201) · [Before (L490-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L490-L609)

```diff
-     const RC = (0, PC.memo)((function(CC) {
-       let {
-         hasPlaybackMark: DC,
-         canIncludeUi: lC,
-         includeUiDisabledReason: oC,
-         selectionRef: aC,
-         closePopup: AC
-       } = CC;
-       const KC = QC("webm") || QC("mp4"),
-         [bC, cC] = (0, PC.useState)(iC),
-         [hC, kC] = (0, PC.useState)(lC),
-         RC = KC && QC(bC);
-       if (!KC) {
-         const CC = (0, vC.isMobile)() ? "screen recording" : "OBS";
-         return (0, rC.jsxs)("div", {
-           className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
- ... (104 more removed lines; see GitHub link above)
+     const WF = new Set;
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L611-L632` → after: `L203-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L203-L205) · [Before (L611-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L611-L632)

```diff
-     function uC() {
-       return function() {
-         const CC = (0, nC.d)();
-         for (const {
-             group: DC,
-             dataAttr: lC
-           }
-           of xC.f)
-           if (lC && CC[DC]) return !0;
-         return !1
-       }() ? function() {
-         var CC;
-         return "function" === typeof(null === (CC = navigator.mediaDevices) || void 0 === CC ? void 0 : CC.getDisplayMedia)
-       }() ? {
-         canIncludeUi: !0,
-         includeUiDisabledReason: null
- ... (6 more removed lines; see GitHub link above)
+     function tF(FF) {
+       return WF.add(FF), () => {
+         WF.delete(FF)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L651-L742` → after: `L210-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L210-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L210-L217) · [Before (L651-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L651-L742)

```diff
-       CC.holdInput(!1), (0, SC.d)(!1)
-     }
-     async function ZC(CC) {
-       var DC, lC;
-       if ((0, SC.b)() || BC) return;
-       const PC = CC();
-       if (!PC) return;
-       BC = !0;
-       let AC = null;
-       const KC = PC.playbackMarkInTick,
-         {
-           canIncludeUi: LC,
-           includeUiDisabledReason: vC
-         } = uC();
-       try {
-         AC = await async function(CC) {
- ... (76 more removed lines; see GitHub link above)
+       const jF = oF.c[255 & FF];
+       if (void 0 === jF) return;
+       const pF = FF >>> 8 & 255,
+         vF = {
+           action: jF,
+           down: 0 !== (pF & HF.c.Down),
+           flags: pF,
+           press: FF >>> 16
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L744-L821` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L219) · [Before (L744-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L744-L821)

```diff
-         const lC = new Promise((CC => {
-           iC.onstop = () => {
-             CC()
-           }
-         }));
-         await (null === (xC = PC.seekSettled) || void 0 === xC ? void 0 : xC.call(PC));
-         const [LC] = cC.getVideoTracks();
-         iC.start(250), PC.play();
-         const vC = await
-         function(CC, DC, lC) {
-           return new Promise((oC => {
-             let aC = !1;
-             const PC = CC => {
-                 aC || (aC = !0, KC(), DC.removeEventListener("ended", AC), oC(CC))
-               },
-               AC = () => {
- ... (62 more removed lines; see GitHub link above)
+       for (const HF of WF) HF(vF)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L824` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L222) · [Before (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L824)

```diff
-   5982: (CC, DC, lC) => {
+   6079: (FF, jF, pF) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L827` → after: `L225-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L225-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L225-L506) · [Before (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L827)

```diff
-       d: () => cC
+       d: () => vF,
+       h: () => WF,
+       i: () => HF,
+       k: () => tF
+     });
+     const HF = {
+         Mouse1: 1,
+         Mouse2: 2,
+         Mouse3: 3,
+         "Alt+Left Click": 4,
+         F2: 5,
+         F4: 6,
+         F5: 7,
+         F8: 8,
+         F9: 9,
+         Digit0: 10,
+ ... (266 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L829-L834` → after: `L508-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L508-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L508-L512) · [Before (L829-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L829-L834)

```diff
-     var oC = lC(5990),
-       aC = lC(22);
-     const PC = .25,
-       AC = .85,
-       KC = .02,
-       LC = .01;
+     var HF = pF(6070),
+       oF = pF(3518),
+       vF = pF(6085);
+     let WF = !1,
+       tF = !1;
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L836-L856` → after: `L514-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L514-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L514-L516) · [Before (L836-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L836-L856)

```diff
-     function vC(CC, DC, lC, oC, aC, PC, KC) {
-       const {
-         waveform: LC,
-         pitchHz: vC,
-         attackMs: bC,
-         releaseMs: cC,
-         lowpassHz: hC
-       } = lC, kC = aC + oC.durationMs / 1e3, QC = vC * 2 ** (oC.semitones / 12), rC = CC.createOscillator();
-       rC.type = LC, rC.frequency.setValueAtTime(QC, aC), rC.frequency.exponentialRampToValueAtTime(QC * 2 ** (oC.glideSemitones / 12), kC);
-       const yC = aC + Math.min(bC, oC.durationMs) / 1e3,
-         iC = CC.createGain();
-       iC.gain.setValueAtTime(0, aC), iC.gain.linearRampToValueAtTime(PC, yC), iC.gain.linearRampToValueAtTime(PC * AC, Math.max(yC, kC - cC / 1e3)), iC.gain.linearRampToValueAtTime(0, kC);
-       const XC = [rC];
-       if (null !== hC) {
-         const DC = CC.createBiquadFilter();
-         DC.type = "lowpass", DC.frequency.value = hC, XC.push(DC)
- ... (5 more removed lines; see GitHub link above)
+     function KF(FF) {
+       WF = !0;
+       try {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L858` → after: `L518-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L518-L520) · [Before (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L858)

```diff
-       }, rC.start(aC), rC.stop(kC), rC
+       } finally {
+         WF = !1
+       }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L861-L879` → after: `L523-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L523-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L523-L537) · [Before (L861-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L861-L879)

```diff
-     function bC(CC, DC, lC, oC, aC, AC) {
-       if (0 === oC.length) return AC(), () => {};
-       const bC = PC * lC.volume * aC,
-         cC = CC.createGain();
-       cC.connect(DC);
-       const hC = CC.currentTime + KC,
-         kC = new Set;
-       for (const PC of oC) {
-         const DC = vC(CC, cC, lC, PC, hC + PC.atMs / 1e3, bC * PC.level, (() => {
-           kC.delete(DC), 0 === kC.size && (cC.disconnect(), AC())
-         }));
-         kC.add(DC)
-       }
-       return () => {
-         const DC = CC.currentTime;
-         cC.gain.setTargetAtTime(0, DC, LC);
- ... (3 more removed lines; see GitHub link above)
+     function zF(FF, jF) {
+       if (WF) return !1;
+       switch (FF) {
+         case HF.N.MouseDown:
+         case HF.N.MouseUp:
+         case HF.N.TouchStart:
+         case HF.N.TouchEnd:
+         case HF.N.TouchCancel:
+         case HF.N.TouchButton:
+           return !0;
+         case HF.N.KeyDown:
+         case HF.N.KeyUp:
+           return 0 === (jF & oF.e.Repeat) && !(0, vF.i)(document.activeElement);
+         default:
+           return !1
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L883-L892` → after: `L541-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L541-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L541-L544) · [Before (L883-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L883-L892)

```diff
-     function cC(CC, DC) {
-       var lC;
-       const PC = oC.Howler.ctx,
-         AC = oC.Howler.masterGain;
-       if (!PC || !AC || !aC.e.get("soundOnFromAd")) return () => {};
-       const KC = oC.Howler;
-       return null === (lC = KC._autoResume) || void 0 === lC || lC.call(KC), bC(PC, AC, CC, DC, aC.e.get("soundVolume"), (() => {
-         var CC;
-         null === (CC = KC._autoSuspend) || void 0 === CC || CC.call(KC)
-       }))
+     function CF(FF) {
+       tF || (tF = !0, queueMicrotask((() => {
+         tF = !1, FF()
+       })))
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L895` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L547) · [Before (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L895)

```diff
-   41906: (CC, DC, lC) => {
+   6085: (FF, jF, pF) => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L897-L899` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L549) · [Before (L897-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L897-L899)

```diff
-       d: () => kC,
-       g: () => rC,
-       h: () => vC,
+       e: () => tF,
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L901-L905` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L551) · [Before (L901-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L901-L905)

```diff
-       l: () => hC,
-       m: () => LC,
-       n: () => AC,
-       p: () => bC,
-       q: () => yC
+       j: () => zF
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L907-L939` → after: `L553-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L553-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L553-L555) · [Before (L907-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L907-L939)

```diff
-     var oC = lC(2238),
-       aC = lC(29),
-       PC = lC(2250);
-     const AC = (0, PC.m)((function() {
-         var CC, DC, lC, aC;
-         return {
-           health: null !== (CC = oC.d.get("_health")) && void 0 !== CC ? CC : null,
-           maxHealth: null !== (DC = oC.d.get("_totalMaxHealth")) && void 0 !== DC ? DC : null,
-           shield: null !== (lC = oC.d.get("_shield")) && void 0 !== lC ? lC : null,
-           maxShield: null !== (aC = oC.d.get("maxShield")) && void 0 !== aC ? aC : null
-         }
-       }), [], (0, PC.i)("_health", "_totalMaxHealth", "_shield", "maxShield")),
-       KC = [{
-         canFly: !1,
-         flying: !1
-       }, {
- ... (17 more removed lines; see GitHub link above)
+     var HF = pF(3518),
+       oF = pF(3524);
+     const vF = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L942-L956` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L558) · [Before (L942-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L942-L956)

```diff
-       return {
-         watch: DC => (0, aC.j)("shotPlayer", (lC => {
-           let {
-             playerId: oC,
-             damage: aC,
-             wasCrit: PC,
-             distance: AC
-           } = lC;
-           CC(oC) && DC({
-             damage: aC,
-             wasCrit: PC,
-             distance: AC
-           })
-         }))
-       }
+       return FF instanceof HTMLElement && (!!(FF.isContentEditable || FF instanceof HTMLTextAreaElement || FF instanceof HTMLSelectElement) || FF instanceof HTMLInputElement && !vF.has(FF.type))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L960-L985` → after: `L562-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L562-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L562-L581) · [Before (L960-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L960-L985)

```diff
-       return (0, PC.c)("chat", (DC => {
-         let {
-           serverChatMsgId: lC,
-           worldCodeLineId: oC,
-           content: aC,
-           chatterEId: PC,
-           chatterObjectsToReplay: AC
-         } = DC;
-         return {
-           serverChatMsgId: null !== lC && void 0 !== lC ? lC : null,
-           worldCodeLineId: null !== oC && void 0 !== oC ? oC : null,
-           content: aC,
-           author: PC ? CC(PC) : null,
-           hiddenFromReplay: !0 === AC
-         }
-       }))
- ... (10 more removed lines; see GitHub link above)
+       let jF = null;
+       const pF = pF => {
+           const oF = WF(pF);
+           oF !== jF && (jF = oF, FF(HF.g.UiCapture, HF.u.Keyboard, 0, 0, oF ? HF.u.Keyboard : 0))
+         },
+         oF = FF => {
+           pF(FF.target)
+         },
+         vF = FF => {
+           pF(FF.relatedTarget)
+         },
+         tF = () => {
+           pF(document.activeElement)
+         },
+         KF = {
+           capture: !0,
+ ... (4 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L989-L1009` → after: `L586-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L586-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L586-L592) · [Before (L989-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L989-L1009)

```diff
-     function QC(CC) {
-       return [{
-         translationKey: `touchKeys:${CC}`
-       }]
-     }
-     const rC = {
-       open: QC("open"),
-       close: QC("close"),
-       milk: QC("milk"),
-       shear: QC("shear"),
-       tame: QC("tame"),
-       feed: QC("feed"),
-       ride: QC("ride")
-     };
- 
-     function yC(CC) {
- ... (5 more removed lines; see GitHub link above)
+     function zF(FF, jF) {
+       var pF;
+       let HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
+       KF.set(HF, (null !== (pF = KF.get(HF)) && void 0 !== pF ? pF : 0) & ~FF | jF & FF);
+       let vF = 0;
+       for (const oF of KF.values()) vF |= oF;
+       return (0, oF.C)(FF, vF & FF)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1012` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L595) · [Before (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L1012)

```diff
-   40791: (CC, DC, lC) => {
+   43612: (FF, jF, pF) => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1014` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L597) · [Before (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L1014)

```diff
-       e: () => Xr
+       b: () => HF
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1016-L1070` → after: `L599-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L599-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L599-L605) · [Before (L1016-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L1016-L1070)

```diff
-     var oC = {};
-     lC.r(oC), lC.d(oC, {
-       BloxdWasmFetchError: () => RA.e,
-       BloxdWasmHttpError: () => RA.f,
-       BloxdWasmIntegrityError: () => RA.j,
-       BloxdWasmTimeoutError: () => RA.m,
-       MAX_RETRY_AFTER_MS: () => RA.t,
-       PROMISE_HOOK_CODES: () => EA.c,
-       RETRY_DELAYS_MS: () => RA.u,
-       STALL_TIMEOUT_MS: () => RA.y,
-       WASM_HOOKS_ENFORCED: () => uA.c,
-       WasmBufferView: () => wA.b,
-       bloxdTextureWasmUrl: () => nA.c,
-       bloxdWasmCore: () => XA.e,
-       compileBloxdTextureWasm: () => nA.g,
-       compileBloxdWasmAhead: () => iA.c,
- ... (39 more removed lines; see GitHub link above)
+     const HF = 2e3
+   },
+   43616: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => WF,
+       g: () => vF,
+       h: () => oF
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1072-L1133` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L607) · [Before (L1072-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L1072-L1133)

```diff
-     lC(38645);
-     var aC = lC(38121),
-       PC = lC(10737),
-       AC = lC(38126),
-       KC = lC(382);
- 
-     function LC(CC, DC) {
-       return {
-         item: CC,
-         scale: DC,
-         billboard: arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         thrownRole: !0
-       }
-     }
-     var vC = lC(40861),
-       bC = lC(10709),
- ... (46 more removed lines; see GitHub link above)
+     let HF = null;
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1136-L1184` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L610) · [Before (L1136-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L1136-L1184)

```diff
-       const DC = new Set,
-         lC = CC => {
-           const oC = [],
-             aC = new Set;
-           for (const PC of CC) {
-             const CC = PC.hasGeometry && 0 === PC.children.length;
-             if (!CC || !aC.has(PC.name)) {
-               if (DC.has(PC.name.toLowerCase())) throw new Error(`Two nodes are named ${PC.name}`);
-               if (DC.add(PC.name.toLowerCase()), CC) aC.add(PC.name), oC.push(PC.name);
-               else {
-                 if (PC.hasGeometry) throw new Error(`Mesh ${PC.name} has nodes under it: put them in a group beside it`);
-                 oC.push(0 === PC.children.length ? {
-                   nodeName: PC.name
-                 } : {
-                   nodeName: PC.name,
-                   children: lC(PC.children)
- ... (33 more removed lines; see GitHub link above)
+       HF = FF
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1188-L1191` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L614) · [Before (L1188-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L1188-L1191)

```diff
-       return CC.reduce(((CC, DC) => {
-         var lC;
-         return CC + ("string" === typeof DC ? 1 : (void 0 === DC.collapsesTo ? 0 : 1) + KD(null !== (lC = DC.children) && void 0 !== lC ? lC : []))
-       }), 0)
+       HF === FF && (HF = null)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1194-L1244` → after: `L617-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L617-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L617-L619) · [Before (L1194-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L1194-L1244)

```diff
-     function LD(CC, DC) {
-       const lC = CC => CC.getChildren(),
-         oC = CC => {
-           if ("lH" in CC && !0 === CC.lH) throw new Error(`${CC.name} is drawn as an instance of another mesh`);
-           return "getTotalVertices" in CC && CC.getTotalVertices() > 0
-         },
-         aC = CC => {
-           var DC, aC;
-           return !oC(CC) || lC(CC).length > 0 ? null : `${null!==(DC=null===(aC=CC.material)||void 0===aC?void 0:aC.uniqueId)&&void 0!==DC?DC:"none"} ${CC.getVerticesDataKinds().sort().join(",")}`
-         };
-       ! function(CC, DC, lC) {
-         const oC = new Set,
-           aC = CC => {
-             for (const lC of CC) oC.add(lC.name.toLowerCase()), aC(DC(lC))
-           };
-         aC(CC);
- ... (35 more removed lines; see GitHub link above)
+     function WF() {
+       var FF;
+       null === (FF = HF) || void 0 === FF || FF()
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1246-L1348` → after: `L621-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L621-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L621-L625) · [Before (L1246-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L1246-L1348)

```diff
-     const vD = new WeakMap;
- 
-     function bD(CC, DC, lC) {
-       const oC = GC.g.itemsClient[DC],
-         aC = function(CC) {
-           var DC;
-           const lC = (0, YC.r)(CC);
-           if (null !== lC) return pC.e.enabled && pC.e.hasAnimation(lC) ? {
-             vehicleType: lC,
-             moved: pC.e.bonesMoved(lC)
-           } : null;
-           const oC = null === (DC = bC.j[CC]) || void 0 === DC ? void 0 : DC.meshEntityBones;
-           return null !== oC && void 0 !== oC && oC.length ? {
-             vehicleType: null,
-             moved: new Set(oC)
-           } : null
- ... (87 more removed lines; see GitHub link above)
+   },
+   43515: (FF, jF, pF) => {
+     function HF(FF, jF) {
+       if (!Object.prototype.hasOwnProperty.call(FF, jF)) throw new TypeError("attempted to use private field on non-instance");
+       return FF
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1352-L40860` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L638) · [Before (L1352-L40860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L1352-L40860)

```diff
-       return CC.flatMap((CC => {
-         var DC;
-         return "string" === typeof CC ? [CC] : [CC.nodeName, ...cD(null !== (DC = CC.children) && void 0 !== DC ? DC : [])]
-       }))
-     }
- 
-     function hD(CC, DC, lC) {
-       DC.name = `${lC}SkeletalVehicleMat`;
-       const oC = (0, SC.Y)(DC);
-       (0, SC.J)(oC), (0, aD.e)(DC, (() => {
-         (0, oD.c)(oC, CC), (0, HC.b)(oC, !0)
-       })), (0, aD.f)(DC)
-     }
-     const kD = {
-         width: !1,
-         height: !1,
- ... (39493 more removed lines; see GitHub link above)
+       return "__private_" + HF++ + "_" + FF
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/111.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/111.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/111.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/111.js#L4)

```diff
-   5990: (CC, DC, lC) => {
+   43313: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/111.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/111.js#L6-L9)

```diff
-       Howl: () => aC.Howl,
-       Howler: () => aC.Howler,
-       musicOutput: () => yC,
-       readyAudioContext: () => iC
+       startWasmPadGameplay: () => nF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L11-L14` → after: `L8-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L8-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/111.js#L8-L244) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/111.js#L11-L14)

```diff
-     var oC, aC = lC(5998),
-       PC = lC(4928),
-       AC = lC(5717);
-     const KC = aC.Howler;
+     pF(43315);
+     var HF = pF(43319),
+       oF = pF(43335),
+       vF = pF(2247),
+       WF = pF(43346),
+       tF = pF(6070),
+       KF = pF(6058),
+       zF = pF(43355),
+       CF = pF(38593),
+       qF = pF(6079),
+       gF = pF(43428),
+       iF = pF(3524),
+       lF = pF(10387),
+       sF = pF(43325),
+       ZF = pF(10367),
+       yF = pF(41506);
+ ... (221 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L17-L40` → after: `L247-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L247-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/111.js#L247-L304) · [Before (L17-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/111.js#L17-L40)

```diff
-       var CC, DC;
-       if (KC.ctx || !KC.usingWebAudio || "undefined" === typeof AudioContext || !(0, AC.f)()) return;
-       const lC = navigator.audioSession;
-       let oC;
-       "auto" === (null === lC || void 0 === lC ? void 0 : lC.type) && (lC.type = "ambient");
-       try {
-         oC = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
-       }
-       const aC = oC.createGain();
-       aC.gain.setValueAtTime(KC._muted ? 0 : null !== (CC = KC._volume) && void 0 !== CC ? CC : 1, oC.currentTime), aC.connect(oC.destination), KC.ctx = oC, KC.masterGain = aC, null === (DC = KC._setup) || void 0 === DC || DC.call(KC)
-     }
-     KC._mobileUnloaded = !0;
- ... (8 more removed lines; see GitHub link above)
+       return vF
+     }
+     const KF = new Set,
+       zF = new Set;
+     let CF = -1;
+     const qF = new Set,
+       gF = new Set;
+     let iF = 0,
+       lF = 0;
+     const sF = new Set,
+       ZF = new Set;
+ 
+     function yF(FF) {
+       return KF.add(FF), () => {
+         KF.delete(FF)
+       }
+ ... (42 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L43-L73` → after: `L307-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L307-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/111.js#L307-L692) · [Before (L43-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/111.js#L43-L73)

```diff
-       for (; KC._html5AudioPool.length < KC.html5PoolSize;) {
-         const CC = new Audio;
-         CC._unlocked = !0, KC._releaseHtml5Audio(CC)
-       }
-       for (const DC of KC._howls)
-         if (!DC._webAudio)
-           for (const lC of DC._getSoundIds()) {
-             var CC;
-             const oC = null === (CC = DC._soundById(lC)) || void 0 === CC ? void 0 : CC._node;
-             oC && !oC._unlocked && (oC._unlocked = !0, oC.load())
-           }
-     }
-     cC.init = function(CC) {
-       return LC(), hC.call(this, CC)
-     }, (0, AC.f)() && (KC._unlockAudio = () => {
-       const CC = KC.ctx;
- ... (15 more removed lines; see GitHub link above)
+       const FF = OF;
+       return OF = 0, FF
+     }
+ 
+     function QF(FF) {
+       return sF.add(FF), () => {
+         sF.delete(FF)
+       }
+     }
+ 
+     function mF(FF) {
+       return ZF.add(FF), () => {
+         ZF.delete(FF)
+       }
+     }
+ 
+ ... (370 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L76` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/111.js#L695) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/111.js#L76)

```diff
-           kC(), aC()
+           pF(document.activeElement)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L78-L84` → after: `L697-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L697-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/111.js#L697-L699) · [Before (L78-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/111.js#L78-L84)

```diff
-         vC = DC => {
-           if (kC(), "inTap" === oC) {
-             if ("running" === CC.state) return;
-             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), aC()
-           } else "afterPaint" === oC && (oC = "queued", (0, PC.e)(DC.timeStamp, (() => {
-             oC = "inTap", aC()
-           })))
+         KF = {
+           capture: !0,
+           passive: !0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L86-L93` → after: `L701-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L701-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/111.js#L701-L741) · [Before (L86-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/111.js#L86-L93)

```diff
-       for (const PC of ["touchstart", "touchend"]) document.addEventListener(PC, LC, {
-         capture: !0,
-         signal: lC.signal
-       });
-       for (const PC of AC.b) document.addEventListener(PC, vC, {
-         capture: !0,
-         signal: lC.signal
-       })
+       return document.addEventListener("focusin", oF, KF), document.addEventListener("focusout", vF, KF), document.addEventListener("keydown", tF, KF), pF(document.activeElement), () => {
+         document.removeEventListener("focusin", oF, KF), document.removeEventListener("focusout", vF, KF), document.removeEventListener("keydown", tF, KF)
+       }
+     }
+     const KF = new Map;
+ 
+     function zF(FF, jF) {
+       var pF;
+       let HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
+       KF.set(HF, (null !== (pF = KF.get(HF)) && void 0 !== pF ? pF : 0) & ~FF | jF & FF);
+       let vF = 0;
+       for (const oF of KF.values()) vF |= oF;
+       return (0, oF.C)(FF, vF & FF)
+     }
+   },
+   39274: (FF, jF, pF) => {
+ ... (25 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L95-L122` → after: `L743-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L743-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/111.js#L743-L790) · [Before (L95-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/111.js#L95-L122)

```diff
-     let QC = 0;
-     const rC = null === (oC = KC._autoSuspend) || void 0 === oC ? void 0 : oC.bind(aC.Howler);
- 
-     function yC() {
-       iC();
-       const {
-         ctx: CC,
-         masterGain: DC
-       } = KC;
-       return CC && DC ? {
-         ctx: CC,
-         destination: DC,
-         holdAwake: CC => {
-           var DC, lC;
-           (QC += CC ? 1 : -1, CC) ? null === (DC = KC._autoResume) || void 0 === DC || DC.call(KC): null === (lC = KC._autoSuspend) || void 0 === lC || lC.call(KC)
-         },
- ... (12 more removed lines; see GitHub link above)
+     var HF = pF(39274),
+       oF = pF(10797);
+     const vF = [],
+       WF = [],
+       tF = [],
+       KF = [];
+     for (const CF of Object.keys(oF.n))(0, HF.f)(CF) ? vF.push(CF) : (0, HF.l)(CF) && WF.push(CF), (0, HF.i)(CF) && tF.push(CF), (CF.includes(" Bed Head") || CF.includes(" Strongbed Head")) && KF.push(CF);
+     const zF = {
+       leafBeds: vF,
+       woolBeds: WF,
+       strongBeds: tF,
+       beds: [...vF, ...WF, ...tF],
+       bedHeads: KF,
+       blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
+     }
+   },
+ ... (32 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/112.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/112.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295)

#### 1. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/112.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/112.js#L2)

```diff
- export const ids = [111, 112];
+ export const ids = [112];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4-L7` → after: `L4-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/112.js#L4-L54) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/112.js#L4-L7)

```diff
-   38491: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       countDecodesAs: () => cC,
-       decodedAudio: () => hC
+   6070: (FF, jF, pF) => {
+     pF.d(jF, {
+       $: () => bF,
+       B: () => YF,
+       Bb: () => AF,
+       D: () => OF,
+       E: () => WF,
+       F: () => tF,
+       Fb: () => VF,
+       Ib: () => nF,
+       J: () => HF,
+       Jb: () => EF,
+       K: () => vF,
+       Mb: () => yF,
+       N: () => hF,
+       Nb: () => MF,
+ ... (35 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L9-L13` → after: `L56-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L56-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/112.js#L56-L697) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/112.js#L9-L13)

```diff
-     var oC = lC(4255),
-       aC = lC(5990);
-     const PC = aC.Howler,
-       AC = new Map;
-     let KC = 0;
+     const HF = 32,
+       oF = 33.333333333333336,
+       vF = {
+         AbiVersion: 0,
+         Status: 1,
+         LastError: 2,
+         ErrorCount: 3,
+         FrameIndex: 4,
+         TicksRun: 5,
+         TicksDropped: 6,
+         Alpha: 7,
+         NetOutPtr: 8,
+         NetOutLen: 9,
+         WorkerOutPtr: 10,
+         WorkerOutLen: 11,
+         EventsPtr: 12,
+ ... (626 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L15-L19` → after: `L699-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L699-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/112.js#L699-L809) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/112.js#L15-L19)

```diff
-         song: 0,
-         sound: 0
-       },
-       vC = new WeakMap,
-       bC = new WeakSet;
+         Ok: 0,
+         Errors: 1,
+         Fatal: 2
+       },
+       CF = 16,
+       qF = {
+         Draws: 1,
+         NetAll: 2,
+         StopForSends: 4
+       },
+       gF = 3,
+       iF = {
+         ShowFog: 1,
+         Lighting: 2,
+         ChunkFade: 4,
+         CellLight: 8,
+ ... (95 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22-L25` → after: `L812-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L812-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/112.js#L812-L947) · [Before (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/112.js#L22-L25)

```diff
-       return vC.set(CC, DC), CC
-     }
- 
-     function hC() {
+       return (FF | jF << 8) >>> 0
+     }
+ 
+     function aF(FF) {
+       return 255 & FF
+     }
+ 
+     function VF(FF) {
+       return FF >>> 8
+     }
+ 
+     function EF(FF) {
+       return FF + 3 & -4
+     }
+     const dF = 16777216,
+       nF = 20;
+ ... (120 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L27-L29` → after: `L949-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L949-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/112.js#L949-L957) · [Before (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/112.js#L27-L29)

```diff
-         bytes: KC,
-         songsDecoded: LC.song,
-         soundsDecoded: LC.sound
+         status: FF[HF.K.Status],
+         lastError: FF[HF.K.LastError],
+         lastErrorDetail: FF[HF.K.LastErrorDetail],
+         errorCount: FF[HF.K.ErrorCount],
+         frameIndex: FF[HF.K.FrameIndex],
+         tickIndex: FF[HF.K.TickIndex],
+         renderPending: FF[HF.K.RenderPending],
+         firstView: FF[HF.K.FirstView],
+         chunksCancelled: FF[HF.K.ChunksCancelled]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L34-L58` → after: `L970-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L970-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/112.js#L970-L981) · [Before (L34-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/112.js#L34-L58)

```diff
-       if (bC.has(CC)) return;
-       bC.add(CC);
-       const DC = 1 === CC.decodeAudioData.length,
-         lC = CC.decodeAudioData.bind(CC);
-       CC.decodeAudioData = (CC, oC, aC) => {
-         const bC = CC => {
-           const DC = PC._howls.filter((CC => "loaded" !== CC._state));
-           try {
-             null === oC || void 0 === oC || oC(CC)
-           } finally {
-             const lC = DC.find((CC => "loaded" === CC._state));
-             void 0 !== lC && "string" === typeof lC._src && function(CC, DC, lC) {
-               var oC;
-               KC += lC - (null !== (oC = AC.get(DC)) && void 0 !== oC ? oC : 0), AC.set(DC, lC);
-               const aC = vC.get(CC);
-               void 0 !== aC && LC[aC]++
- ... (9 more removed lines; see GitHub link above)
+       return "none" !== FF
+     }
+ 
+     function vF(FF, jF) {
+       if (!FF) return "none";
+       switch (jF) {
+         case HF.Z.Drawn:
+           return "drawn";
+         case HF.Z.Paced:
+           return "paced";
+         default:
+           return "skipped"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L60-L195` → after: `L983-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L983-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/112.js#L983-L987) · [Before (L60-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/112.js#L60-L195)

```diff
-     }(0, oC.d)(hC);
-     const QC = aC.Howl.prototype,
-       rC = QC.init;
-     QC.init = function(CC) {
-       return aC.Howler.volume(), PC.ctx && kC(PC.ctx), rC.call(this, CC)
-     };
-     const yC = QC.unload;
-     QC.unload = function() {
-       const CC = this._src,
-         DC = yC.call(this);
-       if ("string" !== typeof CC) return DC;
-       const lC = AC.get(CC);
-       return void 0 !== lC && function(CC) {
-         return !PC._howls.some((DC => DC._src === CC || "string" === typeof DC._src && CC.indexOf(DC._src) >= 0))
-       }(CC) && (AC.delete(CC), KC -= lC), DC
-     }
- ... (120 more removed lines; see GitHub link above)
+     }
+ 
+     function WF(FF) {
+       return "drawn" === FF
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/113.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/113.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/113.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/113.js#L2)

```diff
- export const ids = [111, 112, 113];
+ export const ids = [113];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L4` → after: `L4-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L4-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/113.js#L4-L183) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/113.js#L4)

```diff
-   38491: (CC, DC, lC) => {
+   38699: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => CF,
+       d: () => tF,
+       f: () => zF,
+       i: () => KF,
+       k: () => RF
+     });
+     var HF = pF(657),
+       oF = pF(2021),
+       vF = pF(6070);
+     class WF {
+       constructor(FF, jF) {
+         this.width = FF, this.Nq = jF, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(FF * jF)
+       }
+       push(FF) {
+ ... (164 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L6-L7` → after: `L185-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L185-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/113.js#L185-L189) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/113.js#L6-L7)

```diff
-       countDecodesAs: () => cC,
-       decodedAudio: () => hC
+       LOOK_DEBUG_HEADER: () => CF,
+       endLookDebugTake: () => yF,
+       noteLookDroppedCopy: () => JF,
+       saveLookCapture: () => RF,
+       startLookDebug: () => ZF
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L9-L19` → after: `L191-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L191-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/113.js#L191-L201) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/113.js#L9-L19)

```diff
-     var oC = lC(4255),
-       aC = lC(5990);
-     const PC = aC.Howler,
-       AC = new Map;
-     let KC = 0;
-     const LC = {
-         song: 0,
-         sound: 0
-       },
-       vC = new WeakMap,
-       bC = new WeakSet;
+     var HF = pF(6070),
+       oF = pF(4155),
+       vF = pF(2197);
+     const WF = new Map(Object.entries(HF.l).map((FF => {
+       let [jF, pF] = FF;
+       return [pF, jF]
+     })));
+ 
+     function tF(FF) {
+       return (0, vF.D)(FF).toFixed(1)
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L22-L31` → after: `L204-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L204-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/113.js#L204-L207) · [Before (L22-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/113.js#L22-L31)

```diff
-       return vC.set(CC, DC), CC
-     }
- 
-     function hC() {
-       return {
-         bytes: KC,
-         songsDecoded: LC.song,
-         soundsDecoded: LC.sound
-       }
-     }
+       return `camera set by ${WF.get(FF[jF+1])}: heading ${`${tF(FF[jF+2])} -> ${tF(FF[jF+4])}`} deg, pitch ${`${tF(FF[jF+3])} -> ${tF(FF[jF+5])}`} deg, at ${FF[jF].toFixed(1)} ms`
+     }
+     var zF = pF(38699);
+     const CF = 2;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L34-L50` → after: `L210-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L210-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/113.js#L210-L250) · [Before (L34-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/113.js#L34-L50)

```diff
-       if (bC.has(CC)) return;
-       bC.add(CC);
-       const DC = 1 === CC.decodeAudioData.length,
-         lC = CC.decodeAudioData.bind(CC);
-       CC.decodeAudioData = (CC, oC, aC) => {
-         const bC = CC => {
-           const DC = PC._howls.filter((CC => "loaded" !== CC._state));
-           try {
-             null === oC || void 0 === oC || oC(CC)
-           } finally {
-             const lC = DC.find((CC => "loaded" === CC._state));
-             void 0 !== lC && "string" === typeof lC._src && function(CC, DC, lC) {
-               var oC;
-               KC += lC - (null !== (oC = AC.get(DC)) && void 0 !== oC ? oC : 0), AC.set(DC, lC);
-               const aC = vC.get(CC);
-               void 0 !== aC && LC[aC]++
- ... (1 more removed lines; see GitHub link above)
+       return Number.isFinite(FF) ? String(Math.round(10 * FF) / 10) : String(FF)
+     }
+ 
+     function gF(FF) {
+       return Number.isFinite(FF) ? FF.toFixed(1) : String(FF)
+     }
+     class iF {
+       constructor() {
+         this.frames = 0, this.looked = 0, this.idle = 0, this.lE = 0, this.pastLimit = 0, this.lockSkips = 0, this.VZ = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.turned = [0, 0], this.peakR … [truncated]
+       }
+       moved() {
+         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.lE > 0 || this.dropped > 0 || this.cameraSets > 0
+       }
+       hasEvent() {
+         return this.lE > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
+       }
+ ... (25 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L52-L100` → after: `L252-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L252-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/113.js#L252-L333) · [Before (L52-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/113.js#L52-L100)

```diff
-           return CC
-         };
-         if (!DC) return lC(CC, bC, aC);
-         const cC = lC(CC).then(bC);
-         return cC.catch((CC => {
-           null === aC || void 0 === aC || aC(CC)
-         })), cC
-       }
-     }(0, oC.d)(hC);
-     const QC = aC.Howl.prototype,
-       rC = QC.init;
-     QC.init = function(CC) {
-       return aC.Howler.volume(), PC.ctx && kC(PC.ctx), rC.call(this, CC)
-     };
-     const yC = QC.unload;
-     QC.unload = function() {
- ... (33 more removed lines; see GitHub link above)
+           ZF.looked++, Number.isFinite(oF) && (ZF.dtMin = Math.min(ZF.dtMin, oF), ZF.dtMax = Math.max(ZF.dtMax, oF), ZF.dtSum += oF, oF > 0 && (ZF.peakRate = Math.max(ZF.peakRate, Math.hypot(tF, KF) / oF))), ZF.raw[0] += vF, ZF.raw[1] += WF, ZF.turned[0] += tF, ZF.turned[1] += KF … [truncated]
+           const yF = Math.abs(vF) > sF || Math.abs(WF) > sF,
+             JF = `raw (${qF(vF)}, ${qF(WF)}) over ${gF(oF)} ms, limit ${qF(sF)}, filter v (${iF.toFixed(3)}, ${lF.toFixed(3)}) px/ms, at ${gF(HF)} ms`;
+           CF === zF.i.lE ? (ZF.lE++, FF.outlier(`spike put right: ${JF} -> turned (${qF(tF)}, ${qF(KF)})`)) : yF ? (ZF.pastLimit++, FF.outlier(`kept past limit: ${JF}`)) : oF > 50 && (ZF.longFrames++, FF.remote || FF.outlier(`long frame: ${JF}, turned in full`))
+         }, this.onMouseMove = FF => {
+           const jF = null !== document.pointerLockElement;
+           if (zF.k.mouseMove(FF, jF), !this.topicOn) return;
+           const pF = this.tally,
+             {
+               movementX: HF,
+               movementY: oF
+             } = FF;
+           pF.events++;
+           const vF = Math.max(Math.abs(HF), Math.abs(oF));
+           pF.eventMax = Math.max(pF.eventMax, vF), vF >= 200 && (pF.bigEvents++, this.eventOutlier(`big mousemove (${HF}, ${oF}) at ${gF(FF.timeStamp)} ms, lock ${jF?"dz":"free"}`))
+         }, this.onLockChange = () => {
+ ... (66 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L102-L201` → after: `L335-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/113.js#L335-L337) · [Before (L102-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/113.js#L102-L201)

```diff
-     function LC() {
-       var CC, DC;
-       if (KC.ctx || !KC.usingWebAudio || "undefined" === typeof AudioContext || !(0, AC.f)()) return;
-       const lC = navigator.audioSession;
-       let oC;
-       "auto" === (null === lC || void 0 === lC ? void 0 : lC.type) && (lC.type = "ambient");
-       try {
-         oC = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
-       }
-       const aC = oC.createGain();
-       aC.gain.setValueAtTime(KC._muted ? 0 : null !== (CC = KC._volume) && void 0 !== CC ? CC : 1, oC.currentTime), aC.connect(oC.destination), KC.ctx = oC, KC.masterGain = aC, null === (DC = KC._setup) || void 0 === DC || DC.call(KC)
-     }
- ... (84 more removed lines; see GitHub link above)
+     function ZF(FF) {
+       let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       return sF ??= new lF, sF.start(FF, jF), sF.record
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L206-L252` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/113.js#L342) · [Before (L206-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/113.js#L206-L252)

```diff
-       (KC.volume(), KC.ctx && KC.autoUnlock) && (null === (CC = KC._unlockAudio) || void 0 === CC || CC.call(KC))
-     }
-     rC && (KC._autoSuspend = () => QC > 0 ? aC.Howler : rC())
-   },
-   38512: (CC, DC, lC) => {
-     function oC(CC, DC) {
-       let {
-         afterJoin: lC,
-         joining: oC,
-         idle: aC,
-         fetchFile: PC,
-         NC: AC = () => !1
-       } = DC;
-       const KC = DC => {
-         DC >= CC.length || AC() || lC((() => {
-           aC((() => {
- ... (31 more removed lines; see GitHub link above)
+       null === (FF = sF) || void 0 === FF || FF.endTake()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L256-L264` → after: `L346-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L346-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/113.js#L346-L359) · [Before (L256-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/113.js#L256-L264)

```diff
-       return null !== aC
-     }
- 
-     function KC(CC, DC, lC, PC) {
-       const AC = function(CC, DC) {
-         return "randomCannon" === CC || "randomFirecracker" === CC ? "explosion" : CC.startsWith("gun") ? /_shot_|^headshot/.test(DC) ? "combat" : null : CC.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(DC) ? "combat" : /^(chestOpen|chestClose|doorOpen|d … [truncated]
-       }(CC, DC);
-       if (null === AC || !aC) return;
-       lC * lC + PC * PC >= oC && aC(AC, Math.PI / 2 - Math.atan2(PC, lC))
+       var FF;
+       null === (FF = sF) || void 0 === FF || FF.droppedCopy()
+     }
+     async function RF(FF) {
+       var jF;
+       null === (jF = sF) || void 0 === jF || jF.takeRecords();
+       const {
+         clientHintsRead: HF,
+         debugDeviceLines: oF
+       } = await pF.e(37).then((() => pF(35901)));
+       await HF, zF.k.save({
+         ...FF,
+         device: oF()
+       })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L267` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/113.js#L362) · [Before (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/113.js#L267)

```diff
-   38521: (CC, DC, lC) => {
+   6070: (FF, jF, pF) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L269-L270` → after: `L364-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L364-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/113.js#L364-L412) · [Before (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/113.js#L269-L270)

```diff
-       b: () => bC,
-       d: () => cC
+       $: () => bF,
+       B: () => YF,
+       Bb: () => AF,
+       D: () => OF,
+       E: () => WF,
+       F: () => tF,
+       Fb: () => VF,
+       Ib: () => nF,
+       J: () => HF,
+       Jb: () => EF,
+       K: () => vF,
+       Mb: () => yF,
+       N: () => hF,
+       Nb: () => MF,
+       Pb: () => IF,
+       Qb: () => dF,
+ ... (33 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L272-L370` → after: `L414-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L414-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/113.js#L414-L506) · [Before (L272-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/113.js#L272-L370)

```diff
-     var oC = lC(22),
-       aC = lC(38480),
-       PC = lC(877),
-       AC = lC(38525),
-       KC = lC(5990),
-       LC = lC(284),
-       vC = lC(38512);
-     const bC = {
-         afterJoin: CC => {
-           (0, PC.b)(oC.e.get("gameState"), CC)
-         },
-         joining: () => (0, PC.f)(oC.e.get("gameState")),
-         idle: LC.e
-       },
-       cC = function(CC) {
-         const DC = new Set,
- ... (83 more removed lines; see GitHub link above)
+     const HF = 32,
+       oF = 33.333333333333336,
+       vF = {
+         AbiVersion: 0,
+         Status: 1,
+         LastError: 2,
+         ErrorCount: 3,
+         FrameIndex: 4,
+         TicksRun: 5,
+         TicksDropped: 6,
+         Alpha: 7,
+         NetOutPtr: 8,
+         NetOutLen: 9,
+         WorkerOutPtr: 10,
+         WorkerOutLen: 11,
+         EventsPtr: 12,
+ ... (77 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L372-L514` → after: `L508-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L508-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/113.js#L508-L945) · [Before (L372-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/113.js#L372-L514)

```diff
-       KC = .08,
-       LC = .1,
-       vC = 30;
-     let bC = null,
-       cC = !1,
-       hC = !1,
-       kC = null;
- 
-     function QC(CC) {
-       return Math.min(2e4, CC.sampleRate / 2)
-     }
- 
-     function rC(CC) {
-       if (CC === hC) return;
-       const {
-         ctx: DC,
- ... (127 more removed lines; see GitHub link above)
+       yF = {
+         Edit: 0,
+         Sent: 1,
+         Done: 2,
+         Failed: 3,
+         Shown: 4,
+         Replaced: 5,
+         Emptied: 6
+       },
+       JF = 6,
+       RF = 1,
+       DF = {
+         SetCamDir: 0,
+         Forced: 1,
+         ScriptedTake: 2,
+         ScriptedPose: 3,
+ ... (422 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/114.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/114.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L5-L9` → after: `L4-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L4-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/114.js#L4-L400) · [Before (L5-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/114.js#L5-L9)

```diff
-   5998: (CC, DC, lC) => {
-     var oC;
-     ! function() {
-       var aC = function() {
-         this.init()
+   53026: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       DOCS_AGENT_PART_CHARS: () => Ej.c,
+       DOCS_LLMS_FULL_TXT_PATH: () => Ej.g,
+       DOCS_LLMS_TXT_PATH: () => Ej.j,
+       DOCS_LLMS_TXT_URL: () => Ej.m,
+       ROOT_LLMS_TXT_PATH: () => Ej.n,
+       allGamemodeSettings: () => HF.c,
+       arcadeModeStaticConfig: () => sF.c,
+       arenaStaticConfig: () => vj,
+       backroomsStaticConfig: () => oj.c,
+       battleBoxStaticConfig: () => zj,
+       bedwarsStaticConfig: () => MF.c,
+       bloxdAggregatorConfig: () => tF.e,
+       bloxdPreprodAggregatorConfig: () => KF.e,
+       bloxdStagingAggregatorConfig: () => zF.d,
+ ... (381 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L11-L891` → after: `L402-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L402-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/114.js#L402-L489) · [Before (L11-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/114.js#L11-L891)

```diff
-       aC.prototype = {
-         init: function() {
-           var CC = this || PC;
-           return CC._counter = 1e3, CC._html5AudioPool = [], CC.html5PoolSize = 10, CC._codecs = {}, CC._howls = [], CC._muted = !1, CC._volume = 1, CC._canPlayEvent = "canplaythrough", CC._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, C … [truncated]
-         },
-         volume: function(CC) {
-           var DC = this || PC;
-           if (CC = parseFloat(CC), DC.ctx || kC(), "undefined" !== typeof CC && CC >= 0 && CC <= 1) {
-             if (DC._volume = CC, DC._muted) return DC;
-             DC.usingWebAudio && DC.masterGain.gain.setValueAtTime(CC, PC.ctx.currentTime);
-             for (var lC = 0; lC < DC._howls.length; lC++)
-               if (!DC._howls[lC]._webAudio)
-                 for (var oC = DC._howls[lC]._getSoundIds(), aC = 0; aC < oC.length; aC++) {
-                   var AC = DC._howls[lC]._soundById(oC[aC]);
-                   AC && AC._node && (AC._node.volume = AC._volume * CC)
-                 }
- ... (865 more removed lines; see GitHub link above)
+     var Dj = pF(1793),
+       hj = pF(1804),
+       bj = pF(5142),
+       Oj = pF(5151),
+       Yj = pF(1796),
+       Xj = pF(5147),
+       Qj = pF(1764),
+       mj = pF(1822);
+ 
+     function Ij(FF, jF, pF) {
+       return `<${FF}><h2>${(0,Qj.i)(jF)}</h2>${pF}</${FF}>`
+     }
+ 
+     function Mj(FF) {
+       return FF.map((FF => `<p>${(0,Qj.i)(FF)}</p>`)).join("")
+     }
+ ... (72 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L893` → after: `L491-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L491-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/114.js#L491-L514) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/114.js#L893)

```diff
-     }()
+     }
+     const lF = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;
+ 
+     function sF(FF) {
+       const jF = lF.exec(FF);
+       if (null === jF) return null;
+       const [, pF = "", HF] = jF;
+       return void 0 === HF ? CF(pF) : qF(pF, Number(HF) - 1)
+     }
+ 
+     function ZF(FF) {
+       return `/docsHtml/${zF(FF)}.html`
+     }
+   },
+   38865: (FF, jF, pF) => {
+     pF.d(jF, {
+ ... (8 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/115.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/115.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/115.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/115.js#L2)

```diff
- export const ids = [115];
+ export const ids = [11, 14, 15, 17, 18, 20, 22, 24, 25, 28, 31, 115];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4-L47` → after: `L5-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/115.js#L5-L32) · [Before (L4-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/115.js#L4-L47)

```diff
-   6013: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       default: () => HC
-     });
-     var oC = lC(81),
-       aC = lC(1767),
-       PC = lC(382),
-       AC = lC(1363),
-       KC = lC(1863),
-       LC = lC(1404),
-       vC = lC(1795),
-       bC = lC(1750),
-       cC = lC(3954);
-     const hC = {
-       retries: 2,
-       minTimeout: 2e3
- ... (28 more removed lines; see GitHub link above)
+   41669: (FF, jF, pF) => {
+     var HF = {
+       "./bedwars/bedwarsClient": 41673,
+       "./bridgeBattle/bridgeBattleClient": 41755,
+       "./buildAFactory2/buildAFactory2Client": 40806,
+       "./classic/classicClient": 41764,
+       "./classic/smp2/smp2Client": 41769,
+       "./clutch/clutchClient": 41786,
+       "./containmentBreach/containmentBreachClient": 41794,
+       "./cooking/cookingClient": 41926,
+       "./defusal/defusalClient": 41929,
+       "./frontline/frontlineClient": 41934,
+       "./goalRush/goalRushClient": 41952,
+       "./greenville/greenvilleClient": 41959,
+       "./hideseek/hideseekClient": 41999,
+       "./luckyBedwars/luckyBedwarsClient": 42005,
+ ... (12 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L50-L70` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/115.js#L35) · [Before (L50-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/115.js#L50-L70)

```diff
-       let {
-         icon: DC,
-         label: lC,
-         value: oC
-       } = CC;
-       return (0, FC.jsxs)("div", {
-         className: "PlayerProfileStat",
-         children: [(0, FC.jsx)(ZC.b, {
-           name: DC,
-           className: "PlayerProfileStatIcon"
-         }), (0, FC.jsxs)("div", {
-           className: "PlayerProfileStatText",
-           children: [(0, FC.jsx)("div", {
-             className: "PlayerProfileStatLabel SmallTextLight",
-             children: lC
-           }), (0, FC.jsx)("div", {
- ... (5 more removed lines; see GitHub link above)
+       return vF(FF).then(pF)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L74-L87` → after: `L39-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L39-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/115.js#L39-L98) · [Before (L74-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/115.js#L74-L87)

```diff
-       var DC;
-       let {
-         profile: lC
-       } = CC;
-       const {
-         t: oC,
-         selectedLanguage: aC
-       } = (0, iC.E)();
-       let AC = oC("homePage:profileUnknown");
-       if (lC.lastOnline) {
-         const CC = (0, iC.o)(aC.code, "homePage:profileTimeAgo");
-         AC = oC("homePage:profileTimeAgo", {
-           time: (0, PC._)(CC, lC.lastOnline, Date.now())
-         })
+       return Promise.resolve().then((() => {
+         if (!pF.o(HF, FF)) {
+           var jF = new Error("Cannot find module '" + FF + "'");
+           throw jF.code = "MODULE_NOT_FOUND", jF
+         }
+         return HF[FF]
+       }))
+     }
+     oF.keys = () => Object.keys(HF), oF.resolve = vF, oF.id = 41669, FF.exports = oF
+   },
+   41230: (FF, jF, pF) => {
+     var HF = {
+       "./animator.ts": 39404,
+       "./autoRemoveMesh.ts": 41238,
+       "./autoRotate.js": 41196,
+       "./bullet.js": 41246,
+ ... (44 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L89-L115` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/115.js#L100) · [Before (L89-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/115.js#L89-L115)

```diff
-       let KC = oC("homePage:profileUnknown");
-       lC.accountCreatedAt && (KC = new Date(lC.accountCreatedAt).toLocaleDateString(void 0, {
-         year: "numeric",
-         month: "short",
-         day: "numeric"
-       }));
-       const LC = null !== (DC = lC.matchesPlayed) && void 0 !== DC ? DC : 0;
-       return (0, FC.jsxs)("div", {
-         className: "PlayerProfileStats",
-         children: [(0, FC.jsx)(OC, {
-           icon: "hourglass",
-           label: oC("homePage:profileTimePlayed"),
-           value: (0, MC.c)(lC.totalPlayMinutes)
-         }), (0, FC.jsx)(OC, {
-           icon: "wifi",
-           label: oC("homePage:profileLastOnline"),
- ... (11 more removed lines; see GitHub link above)
+       return HF[FF]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L118-L177` → after: `L133-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L133-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/115.js#L133-L215) · [Before (L118-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/115.js#L118-L177)

```diff
-     function HC() {
-       const {
-         t: CC
-       } = (0, iC.E)(), DC = (0, nC.useNavigatePreserveSearch)(), lC = (0, kC.g)(), {
-         playerName: jC,
-         playerUrlName: BC
-       } = (0, aC.z)(), MC = (0, aC.r)(), OC = (0, AC.g)(MC.pathname), HC = OC && ("urlId" in OC ? `urlId:${OC.urlId}` : `name:${OC.lowerCaseName}`), WC = (0, oC.useRef)(HC);
-       WC.current = HC;
-       const {
-         userContext: mC,
-         isUserContextUpdating: fC
-       } = (0, rC.b)(), GC = (0, oC.useRef)(null), gC = (0, oC.useRef)(null), zC = (0, oC.useRef)(null), YC = (0, oC.useRef)(!1), NC = (0, oC.useRef)((0, PC.kc)(JC)), [pC, CD] = (0, oC.useState)((() => {
-         const CC = OC && uC.e.peek(mC, OC);
-         return CC ? {
-           status: "loaded",
-           profile: CC,
- ... (44 more removed lines; see GitHub link above)
+     function XF(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
+       var zF, CF = yF,
+         qF = JF;
+       for (zF = 0; zF < 3; zF++) {
+         var gF = 0 === zF ? pF : 1 === zF ? HF : oF;
+         CF[zF] = gF + FF[jF + zF], qF[zF] = gF + FF[jF + zF + 3]
+       }
+       if (vF[0] < qF[0] - KF && WF[0] > CF[0] + KF && vF[1] < qF[1] - KF && WF[1] > CF[1] + KF && vF[2] < qF[2] - KF && WF[2] > CF[2] + KF) return -1;
+       var iF = -1 / 0,
+         lF = 1 / 0,
+         sF = -1;
+       for (zF = 0; zF < 3; zF++) {
+         var ZF = tF[zF];
+         if (0 !== ZF) {
+           var DF = ZF > 0 ? (CF[zF] - WF[zF]) / ZF : (qF[zF] - vF[zF]) / ZF,
+             hF = ZF > 0 ? (qF[zF] - KF - vF[zF]) / ZF : (CF[zF] + KF - WF[zF]) / ZF;
+ ... (67 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L186-L192` → after: `L218-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L218-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/115.js#L218-L261) · [Before (L186-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/115.js#L186-L192)

```diff
-         }(mC, OC).then((CC => {
-           oC || ("loaded" === CC.status && (zC.current = mC, YC.current = !0), CD((DC => "failed" === CC.status && aC(DC) ? DC : {
-             ...CC,
-             playerKey: HC
-           })))
-         })), () => {
-           oC = !0
+       return !1
+     }
+     var VF = 1e8;
+ 
+     function EF(FF, jF, pF, yF, JF, RF) {
+       var DF = zF,
+         hF = qF,
+         bF = gF,
+         OF = lF;
+       dF(jF, pF), RF || (RF = ZF);
+       var XF = function(FF, jF, pF, zF, qF, gF) {
+         var lF = HF,
+           ZF = vF,
+           yF = WF,
+           JF = KF,
+           RF = CF,
+ ... (28 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L194-L208` → after: `L263-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L263-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/115.js#L263-L326) · [Before (L194-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/115.js#L194-L208)

```diff
-       }), [fC, HC, mC, DD]);
-       const aD = "loading" === pC.status || pC.playerKey === HC || "loaded" === pC.status && !!OC && "urlId" in OC && pC.profile.urlId === OC.urlId ? pC : {
-           status: "loading"
-         },
-         PD = "loaded" === aD.status ? aD.profile : null,
-         AD = "loading" === aD.status ? null : function(CC) {
-           if ("loaded" === CC.status) {
-             const {
-               profile: DC
-             } = CC;
-             return (0, vC.M)({
-               urlId: DC.urlId,
-               name: DC.player.name,
-               ranks: DC.player.ranks,
-               socialLinks: DC.socialLinks
+         for (DF += XF, OF = 0; OF < 3; OF++) zF[OF] += pF[OF], qF[OF] += pF[OF];
+         return DF
+       }(FF, yF, DF, hF, bF, RF);
+       if (!JF) {
+         for (var LF = 0; LF < 3; LF++) OF[LF] = pF[LF] > 0 ? bF[LF] - jF.max[LF] : hF[LF] - jF.base[LF];
+         jF.translate(OF)
+       }
+       return XF
+     }
+ 
+     function dF(FF, jF) {
+       for (var pF = zF, HF = qF, oF = gF, vF = 0; vF < 3; vF++) pF[vF] = +jF[vF], oF[vF] = +FF.max[vF], HF[vF] = +FF.base[vF];
+       for (var WF = 0; WF < 3; WF++) {
+         if (!(Number.isFinite(pF[WF]) && Math.abs(pF[WF]) <= VF)) throw nF("dir", pF, WF);
+         if (!(Number.isFinite(HF[WF]) && Math.abs(HF[WF]) <= VF)) throw nF("base", HF, WF);
+         if (!(Number.isFinite(oF[WF]) && Math.abs(oF[WF]) <= VF)) throw nF("max", oF, WF)
+ ... (48 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L211-L246` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/115.js#L329) · [Before (L211-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/115.js#L211-L246)

```diff
-           return "notFound" === CC.status ? (0, vC.U)() : null
-         }(aD),
-         KD = null !== PD && void 0 !== PD && PD.urlId ? (0, AC.k)({
-           urlId: PD.urlId,
-           name: PD.player.name
-         }) : null;
-       (0, QC.f)(KD);
-       const LD = null !== PD && void 0 !== PD && PD.player.cosmetics.profileEffect ? SC.e[PD.player.cosmetics.profileEffect] : void 0,
-         vD = null !== PD && !fC && mC.getPlayerName().toLowerCase() === PD.player.name.toLowerCase(),
-         bD = (0, IC.e)(null === PD || void 0 === PD ? void 0 : PD.player.name),
-         cD = vD && mC.playerHasRank("youtuber");
-       gC.current = PD;
-       const hD = (0, oC.useCallback)((() => {
-           OC && (uC.e.invalidate(OC), uC.e.get(mC, OC).then((CC => {
-             WC.current === HC && (YC.current = !0, CD({
-               status: "loaded",
- ... (20 more removed lines; see GitHub link above)
+           KF = zF + 1
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L248-L350` → after: `L331-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L331-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/115.js#L331-L363) · [Before (L248-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/115.js#L248-L350)

```diff
-       }), [PD, kD]), (0, FC.jsxs)("div", {
-         className: sC()("PlayerProfile", {
-           PlayerProfilePortrait: lC
-         }),
-         children: [AD && (0, FC.jsx)(KC.c, {
-           meta: AD
-         }), (0, FC.jsxs)("div", {
-           className: "PlayerProfileBackgroundContainer",
-           children: [LD && (0, FC.jsx)(LD, {}), !LD && (0, FC.jsx)("div", {
-             className: "PlayerProfileBackground",
-             style: {
-               backgroundImage: `url(${NC.current})`
-             }
-           })]
-         }), (0, FC.jsxs)("div", {
-           className: "PlayerProfileHeader",
- ... (87 more removed lines; see GitHub link above)
+         oF.push(...vF.values()), vF = tF
+       }
+       return oF.push(...vF.values()), oF.sort(((FF, jF) => FF.z0 - jF.z0 || FF.x0 - jF.x0)).map((FF => `x${WF(FF.x0,FF.x1)} z${WF(FF.z0,FF.z1)} ${FF.name}`))
+     }
+ 
+     function KF(FF, jF, pF, oF) {
+       let vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : HF;
+       const KF = [FF[0] + jF - 1, FF[1] + jF - 1, FF[2] + jF - 1],
+         zF = null !== oF && oF.every(((jF, pF) => Math.floor(jF) >= FF[pF] && Math.floor(jF) <= KF[pF])),
+         CF = [`The chunk from ${FF.join(" ")} to ${KF.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
+       null !== oF && CF.push(`The player's feet are at ${oF.map(Math.floor).join(" ")}, ${zF?"in this chunk":"outside this chunk"}.`);
+       const qF = [];
+       for (let HF = FF[1]; HF <= KF[1]; HF++) {
+         const oF = tF(FF, jF, HF, pF).join("; "),
+           vF = qF[qF.length - 1];
+         (null === vF || void 0 === vF ? void 0 : vF.boxes) === oF ? vF.to = HF : qF.push({
+ ... (17 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L353` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/115.js#L366) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/115.js#L353)

```diff
-   6023: (CC, DC, lC) => {
+   42223: (FF, jF, pF) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L355` → after: `L368-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L368-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/115.js#L368-L376) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/115.js#L355)

```diff
-       d: () => yC
+       d: () => HF,
+       h: () => oF
+     });
+     const HF = "The world isn't loaded, so no blocks can be seen.",
+       oF = "The world isn't loaded, so nothing in it can be seen."
+   },
+   41655: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => LF
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L357` → after: `L378-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L378-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/115.js#L378-L381) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/115.js#L357)

```diff
-     var oC = lC(1214),
+     var HF = pF(2021),
+       oF = pF(1571),
+       vF = pF(51),
+       WF = pF(1233),
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L359-L393` → after: `L383-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L383-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/115.js#L383-L386) · [Before (L359-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/115.js#L359-L393)

```diff
-       PC = lC(5683),
-       AC = lC(1312),
-       KC = lC(1581),
-       LC = lC(1700),
-       vC = lC(1750),
-       bC = lC(1607),
-       cC = lC(3707),
-       hC = lC(1431);
-     const kC = {
-       youtube: {
-         icon: "youtube",
-         color: "#FF0033",
-         name: "YouTube"
-       },
-       tiktok: {
-         icon: "tiktok",
- ... (19 more removed lines; see GitHub link above)
+       KF = pF(1665),
+       zF = pF(84);
+     const CF = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
+       qF = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L396-L410` → after: `L389-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L389-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/115.js#L389-L413) · [Before (L396-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/115.js#L396-L410)

```diff
-       let {
-         platform: DC
-       } = CC;
-       const lC = "youtube" === DC;
-       return (0, hC.jsxs)("span", {
-         className: aC()("PlayerProfileSocialLinkIcon", {
-           PlayerProfileSocialLinkIconYoutube: lC
-         }),
-         children: [lC && (0, hC.jsx)(cC.d, {
-           variant: "white"
-         }), !lC && (0, hC.jsx)(KC.b, {
-           name: kC[DC].icon,
-           kit: "brands"
-         })]
-       })
+       return "webm" === FF ? CF : qF
+     }
+ 
+     function iF(FF) {
+       for (const jF of FF)
+         if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(jF)) return jF;
+       return null
+     }
+ 
+     function lF(FF) {
+       return null !== iF(gF(FF))
+     }
+     var sF = pF(1429);
+     const ZF = [{
+       id: "webm",
+       label: "WebM",
+ ... (9 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L415-L419` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/115.js#L418) · [Before (L415-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/115.js#L415-L419)

```diff
-         platform: DC,
-         link: lC,
-         editable: oC,
-         userContext: aC,
-         onLinksUpdated: cC
+         cards: jF
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L421-L478` → after: `L420-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L420-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/115.js#L420-L427) · [Before (L421-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/115.js#L421-L478)

```diff
-       const {
-         t: rC
-       } = (0, AC.E)(), yC = kC[DC];
-       if (!lC && !oC) return null;
- 
-       function iC() {
-         var CC;
-         if (!aC || !cC) return;
-         bC.NotificationProvider.showInputPopup({
-           title: "homePage:profileSocialLinkEditTitle",
-           textOpts: {
-             title: {
-               platform: yC.name
-             }
-           },
-           prefixText: PC.p[DC],
- ... (42 more removed lines; see GitHub link above)
+       return (0, sF.jsx)("div", {
+         className: "ReplayVideoExportOptionCards",
+         children: jF.map((FF => (0, sF.jsxs)("div", {
+           className: "ReplayVideoExportOptionColumn",
+           children: [(0, sF.jsx)("div", {
+             className: tF()("ReplayVideoExportOptionCard", {
+               Selected: FF.selected,
+               Disabled: FF.disabled
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L480-L481` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/115.js#L429-L430) · [Before (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/115.js#L480-L481)

```diff
-             onClick: CC => {
-               CC.stopPropagation(), CC.preventDefault(), iC()
+             onClick: () => {
+               FF.disabled || FF.onSelect()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L483-L484` → after: `L432-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L432-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/115.js#L432-L440) · [Before (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/115.js#L483-L484)

```diff
-             children: (0, hC.jsx)(KC.b, {
-               name: "pen-to-square"
+             children: (0, sF.jsxs)("div", {
+               className: "ReplayVideoExportOptionCardBody",
+               children: [(0, sF.jsx)("div", {
+                 className: "ReplayVideoExportOptionCardLabel",
+                 children: FF.label
+               }), (0, sF.jsx)("div", {
+                 className: "ReplayVideoExportOptionCardDescription",
+                 children: FF.description
+               })]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L486-L489` → after: `L442-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L442-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/115.js#L442-L478) · [Before (L486-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/115.js#L486-L489)

```diff
-           }), !oC && (0, hC.jsx)("span", {
-             className: "PlayerProfileSocialLinkArrow",
-             children: (0, hC.jsx)(KC.b, {
-               name: "arrow-up-right-from-square"
+           }), FF.disabled && FF.disabledReason && (0, sF.jsx)("div", {
+             className: "ReplayVideoExportOptionError SmallTextLight",
+             children: FF.disabledReason
+           })]
+         }, FF.id)))
+       })
+     }
+     const RF = (0, vF.memo)((function(FF) {
+       let {
+         hasPlaybackMark: jF,
+         canIncludeUi: pF,
+         includeUiDisabledReason: HF,
+         selectionRef: oF,
+         closePopup: WF
+       } = FF;
+       const tF = lF("webm") || lF("mp4"),
+ ... (21 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L494-L513` → after: `L483-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L483-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/115.js#L483-L560) · [Before (L494-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/115.js#L494-L513)

```diff
-       return (0, hC.jsxs)("button", {
-         type: "button",
-         className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
-         style: {
-           background: yC.color
-         },
-         ...(0, LC.V)(),
-         onClick: () => {
-           iC()
-         },
-         children: [(0, hC.jsx)(QC, {
-           platform: DC
-         }), (0, hC.jsxs)("span", {
-           className: "PlayerProfileSocialLinkText",
-           children: [(0, hC.jsx)("span", {
-             className: "PlayerProfileSocialLinkName SmallTextBold",
- ... (4 more removed lines; see GitHub link above)
+       const DF = jF ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch … [truncated]
+         hF = [{
+           id: "withoutUi",
+           label: "Without UI",
+           description: "Usually cleaner and sharper.",
+           selected: !gF,
+           disabled: !1,
+           disabledReason: null,
+           onSelect: () => {
+             iF(!1)
+           }
+         }, {
+           id: "withUi",
+           label: "With UI",
+           description: "Includes HUD elements. May look worse on some devices.",
+           selected: gF,
+ ... (62 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L522` → after: `L564-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L564-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/115.js#L564-L570) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/115.js#L522)

```diff
-     }
+     }));
+     var DF = pF(39288),
+       hF = pF(10486),
+       bF = pF(6131),
+       OF = pF(39326),
+       YF = pF(39334);
+     let XF = null;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L524-L535` → after: `L572-L22303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L572-L22303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/115.js#L572-L22303) · [Before (L524-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/115.js#L524-L535)

```diff
-     function yC(CC) {
-       let {
-         socialLinks: DC,
-         editable: lC = !1,
-         userContext: oC,
-         onLinksUpdated: aC
-       } = CC;
-       if (!lC && 0 === DC.length) return null;
-       const AC = new Map(DC.map((CC => [CC.platform, CC]))),
-         KC = lC ? PC.n : DC.map((CC => CC.platform));
-       return (0, hC.jsx)("div", {
-         className: "PlayerProfileSocialLinks",
+     function QF() {
+       return function() {
+         const FF = (0, YF.b)();
+         for (const {
+             group: jF,
+             dataAttr: pF
+           }
+           of OF.g)
+           if (pF && FF[jF]) return !0;
+         return !1
+       }() ? function() {
+         var FF;
+         return "function" === typeof(null === (FF = navigator.mediaDevices) || void 0 === FF ? void 0 : FF.getDisplayMedia)
+       }() ? {
+         canIncludeUi: !0,
+         includeUiDisabledReason: null
+ ... (21716 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L537-L544` → after: `L22305-L31032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R22305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L22305-L31032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/115.js#L22305-L31032) · [Before (L537-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/115.js#L537-L544)

```diff
-           className: "PlayerProfileSocialLinksList",
-           children: KC.map((CC => (0, hC.jsx)(rC, {
-             platform: CC,
-             link: AC.get(CC),
-             editable: lC,
-             userContext: oC,
-             onLinksUpdated: aC
-           }, CC)))
+           className: "SecretSantaFrostPulse"
+         })
+       })
+     }
+ 
+     function Mj(FF) {
+       let {
+         bells: jF
+       } = FF;
+       const {
+         t: pF
+       } = (0, gF.C)();
+       return (0, AF.jsxs)("span", {
+         className: KF()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${jF}`),
+         children: [(0, AF.jsx)("span", {
+           className: "SecretSantaBell",
+ ... (8712 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L546` → after: `L31034-L40772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R31034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L31034-L40772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/115.js#L31034-L40772) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/115.js#L546)

```diff
-       })
+       }
+       return vF
+     }
+ 
+     function gF(FF, jF) {
+       const pF = HF,
+         oF = pF[0] / vF,
+         WF = jF * oF - FF[0] & pF[0] - 1,
+         tF = Math.min(oF, pF[0] - WF),
+         KF = [{
+           lo: [WF, 0, 0],
+           size: [tF, pF[1], pF[2]]
+         }];
+       return tF < oF && KF.push({
+         lo: [0, 0, 0],
+         size: [oF - tF, pF[1], pF[2]]
+ ... (9723 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L549-L550` → after: `L40775-L40811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R40775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L40775-L40811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/115.js#L40775-L40811) · [Before (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/115.js#L549-L550)

```diff
-   6017: CC => {
-     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
+   7985: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => HF,
+       e: () => vF,
+       g: () => WF,
+       j: () => oF,
+       l: () => zF,
+       m: () => CF,
+       n: () => tF,
+       q: () => KF
+     });
+     const HF = ["terrain", "liquid", "model", "sky"],
+       oF = "bloxdSkyLight",
+       vF = "bloxdSky",
+       WF = "bloxdDefaultSkyLight";
+ 
+ ... (21 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/116.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/116.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/116.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/116.js#L4)

```diff
-   6030: (CC, DC, lC) => {
+   6131: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/116.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/116.js#L6)

```diff
-       default: () => EC
+       Howl: () => oF.Howl,
+       Howler: () => oF.Howler,
+       musicOutput: () => RF,
+       readyAudioContext: () => DF,
+       whenAudioOutput: () => sF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L8-L40` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/116.js#L12-L15) · [Before (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/116.js#L8-L40)

```diff
-     var oC = lC(1767),
-       aC = lC(81),
-       PC = lC(1312),
-       AC = lC(1228),
-       KC = lC(1223),
-       LC = lC(2390),
-       vC = lC(1763),
-       bC = lC(1572),
-       cC = lC(1217),
-       hC = lC(22),
-       kC = lC(1700),
-       QC = lC(1581),
-       rC = lC(3873),
-       yC = lC(1790),
-       iC = lC(1431);
-     const XC = [{
- ... (17 more removed lines; see GitHub link above)
+     var HF, oF = pF(6140),
+       vF = pF(5023),
+       WF = pF(5835);
+     const tF = oF.Howler;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L44-L47` → after: `L119-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L119-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/116.js#L119-L136) · [Before (L44-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/116.js#L44-L47)

```diff
-         t: CC
-       } = (0, PC.E)(), DC = (0, vC.useNavigatePreserveSearch)(), lC = (0, oC.r)(), {
-         isUserContextUpdating: EC
-       } = (0, AC.b)(), xC = (0, LC.b)("studio"), nC = (0, KC.g)(), wC = (uC = lC.pathname).startsWith(yC.t) ? null : uC.startsWith(RC.docs) ? "docs" : uC.startsWith(RC.leaderboard) ? "leaderboard" : "myGames";
+         ctx: FF,
+         masterGain: jF
+       } = tF;
+       return FF && jF ? {
+         ctx: FF,
+         destination: jF,
+         holdAwake: FF => {
+           var jF, pF;
+           (yF += FF ? 1 : -1, FF) ? null === (jF = tF._autoResume) || void 0 === jF || jF.call(tF): null === (pF = tF._autoSuspend) || void 0 === pF || pF.call(tF)
+         },
+         wake: () => {
+           var jF;
+           "running" !== FF.state && (null === (jF = tF._autoResume) || void 0 === jF || jF.call(tF), FF.resume().catch((() => {})))
+         }
+       } : null
+     }
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L49-L112` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/116.js#L138) · [Before (L49-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/116.js#L49-L112)

```diff
-       const jC = function(CC) {
-         if (!CC.startsWith(yC.t)) return {
-           title: "studio:leaveStudio",
-           icon: "left-from-bracket",
-           to: "/"
-         };
-         const DC = (0, vC.getPreviousLocation)();
-         return {
-           title: "general:back",
-           icon: "arrow-left",
-           to: null !== DC && DC.startsWith(RC.myGames) ? -1 : RC.myGames
-         }
-       }(lC.pathname);
-       return (0, aC.useEffect)((() => {
-         hC.e.set({
-           gameState: "studio",
- ... (48 more removed lines; see GitHub link above)
+       (tF.volume(), tF.ctx && tF.autoUnlock) && (null === (FF = tF._unlockAudio) || void 0 === FF || FF.call(tF))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/117.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/117.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/117.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/117.js#L2)

```diff
- export const ids = [117];
+ export const ids = [116, 117];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/117.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/117.js#L4-L6)

```diff
-   6051: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => hC
+   38736: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       countDecodesAs: () => qF,
+       decodedAudio: () => gF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L8-L16` → after: `L9-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L9-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/117.js#L9-L31) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/117.js#L8-L16)

```diff
-     var oC = lC(1214),
-       aC = lC.n(oC),
-       PC = lC(1581),
-       AC = lC(1572),
-       KC = lC(5039),
-       LC = lC(157),
-       vC = lC(5103),
-       bC = lC(5075),
-       cC = lC(1431);
+     var HF = pF(4316),
+       oF = pF(6131);
+     const vF = oF.Howler,
+       WF = new Map;
+     let tF = 0;
+     const KF = {
+         song: 0,
+         sound: 0
+       },
+       zF = new WeakMap,
+       CF = new WeakSet;
+ 
+     function qF(FF, jF) {
+       return zF.set(FF, jF), FF
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L19-L20` → after: `L34-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L34-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/117.js#L34-L193) · [Before (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/117.js#L19-L20)

```diff
-       let {
-         game: DC
+       if (CF.has(FF)) return;
+       CF.add(FF);
+       const jF = 1 === FF.decodeAudioData.length,
+         pF = FF.decodeAudioData.bind(FF);
+       FF.decodeAudioData = (FF, HF, oF) => {
+         const CF = FF => {
+           const jF = vF._howls.filter((FF => "loaded" !== FF._state));
+           try {
+             null === HF || void 0 === HF || HF(FF)
+           } finally {
+             const pF = jF.find((FF => "loaded" === FF._state));
+             void 0 !== pF && "string" === typeof pF._src && function(FF, jF, pF) {
+               var HF;
+               tF += pF - (null !== (HF = WF.get(jF)) && void 0 !== HF ? HF : 0), WF.set(jF, pF);
+               const oF = zF.get(FF);
+               void 0 !== oF && KF[oF]++
+ ... (144 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L22-L304` → after: `L195-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L195-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/117.js#L195-L214) · [Before (L22-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/117.js#L22-L304)

```diff
-       const lC = (0, LC.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         oC = (0, vC.h)(DC, lC),
-         hC = (0, KC.h)(oC),
-         kC = void 0 !== hC.blurhash;
-       return (0, cC.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [hC.isLoading && !kC && (0, cC.jsx)(AC.e, {
-           loaderType: "Secondary"
-         }), !hC.failed && (null !== hC.src || kC) && (0, cC.jsx)("div", {
-           className: aC()("SchematicImage", bC.j, {
-             SchematicImageFadeIn: hC.fadeIn && !kC
-           }),
-           style: (0, bC.i)(hC),
-           children: (0, cC.jsx)(bC.e, {
-             image: hC
-           })
- ... (267 more removed lines; see GitHub link above)
+       return FF && jF ? {
+         ctx: FF,
+         destination: jF,
+         holdAwake: FF => {
+           var jF, pF;
+           (yF += FF ? 1 : -1, FF) ? null === (jF = tF._autoResume) || void 0 === jF || jF.call(tF): null === (pF = tF._autoSuspend) || void 0 === pF || pF.call(tF)
+         },
+         wake: () => {
+           var jF;
+           "running" !== FF.state && (null === (jF = tF._autoResume) || void 0 === jF || jF.call(tF), FF.resume().catch((() => {})))
+         }
+       } : null
+     }
+ 
+     function DF() {
+       var FF;
+ ... (4 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/118.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/118.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/118.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/118.js#L2)

```diff
- export const ids = [118];
+ export const ids = [116, 117, 118];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4` → after: `L4-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/118.js#L4-L85) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/118.js#L4)

```diff
-   6051: (CC, DC, lC) => {
+   38736: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       countDecodesAs: () => qF,
+       decodedAudio: () => gF
+     });
+     var HF = pF(4316),
+       oF = pF(6131);
+     const vF = oF.Howler,
+       WF = new Map;
+     let tF = 0;
+     const KF = {
+         song: 0,
+         sound: 0
+       },
+       zF = new WeakMap,
+       CF = new WeakSet;
+ ... (66 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7-L16` → after: `L88-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L88-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/118.js#L88-L132) · [Before (L7-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/118.js#L7-L16)

```diff
-     });
-     var oC = lC(1214),
-       aC = lC.n(oC),
-       PC = lC(1581),
-       AC = lC(1572),
-       KC = lC(5039),
-       LC = lC(157),
-       vC = lC(5103),
-       bC = lC(5075),
-       cC = lC(1431);
+     })
+   },
+   6131: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       Howl: () => oF.Howl,
+       Howler: () => oF.Howler,
+       musicOutput: () => RF,
+       readyAudioContext: () => DF,
+       whenAudioOutput: () => sF
+     });
+     var HF, oF = pF(6140),
+       vF = pF(5023),
+       WF = pF(5835);
+     const tF = oF.Howler;
+ 
+     function KF() {
+ ... (29 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L20` → after: `L231-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L231-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/118.js#L231-L235) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/118.js#L20)

```diff
-         game: DC
+         afterJoin: pF,
+         joining: HF,
+         idle: oF,
+         fetchFile: vF,
+         xF: WF = () => !1
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L22-L43` → after: `L237-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L237-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/118.js#L237-L334) · [Before (L22-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/118.js#L22-L43)

```diff
-       const lC = (0, LC.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         oC = (0, vC.h)(DC, lC),
-         hC = (0, KC.h)(oC),
-         kC = void 0 !== hC.blurhash;
-       return (0, cC.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [hC.isLoading && !kC && (0, cC.jsx)(AC.e, {
-           loaderType: "Secondary"
-         }), !hC.failed && (null !== hC.src || kC) && (0, cC.jsx)("div", {
-           className: aC()("SchematicImage", bC.j, {
-             SchematicImageFadeIn: hC.fadeIn && !kC
-           }),
-           style: (0, bC.i)(hC),
-           children: (0, cC.jsx)(bC.e, {
-             image: hC
-           })
- ... (6 more removed lines; see GitHub link above)
+       const tF = jF => {
+         jF >= FF.length || WF() || pF((() => {
+           oF((() => {
+             WF() || (HF() ? tF(jF) : vF(FF[jF]).catch((() => {})).finally((() => {
+               tF(jF + 1)
+             })))
+           }))
+         }))
+       };
+       tF(0)
+     }
+     pF.d(jF, {
+       c: () => HF
+     })
+   },
+   38753: (FF, jF, pF) => {
+ ... (82 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L45-L95` → after: `L336-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L336-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/118.js#L336-L342) · [Before (L45-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/118.js#L45-L95)

```diff
-     }
-   },
-   7739: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       default: () => tC
-     });
-     lC(6044);
-     var oC = lC(81),
-       aC = lC(1214),
-       PC = lC.n(aC),
-       AC = lC(368),
-       KC = lC(1194),
-       LC = lC(1355),
-       vC = lC(1177),
-       bC = lC(1312),
-       cC = lC(1750),
- ... (35 more removed lines; see GitHub link above)
+   },
+   38748: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF,
+       e: () => oF,
+       g: () => HF
+     });
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L98-L113` → after: `L345-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L345-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/118.js#L345-L397) · [Before (L98-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/118.js#L98-L113)

```diff
-       let {
-         position: DC
-       } = CC;
-       const lC = uC.e[DC];
-       return (0, SC.jsxs)("td", {
-         className: PC()("StudioLeaderboardPosition", {
-           StudioLeaderboardTopPosition: void 0 !== lC,
-           [`StudioLeaderboardTopPosition${DC}`]: void 0 !== lC
-         }),
-         children: [void 0 !== lC && (0, SC.jsx)("img", {
-           className: "StudioLeaderboardPositionItem",
-           src: lC,
-           alt: ""
-         }), DC]
-       })
-     }
+       return FF.replace(/[_\-\s]*\d+$/, "") || FF
+     }
+ 
+     function oF(FF, jF, pF) {
+       return pF <= 0 ? 0 : FF * pF / Math.max(jF, pF)
+     }
+ 
+     function vF(FF, jF) {
+       const pF = FF.getDurationMs();
+       return pF > 0 ? FF.loudness * Math.max(0, 1 - (jF - FF.startMs) / pF) : 0
+     }
+     class WF {
+       constructor() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
+           jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
+         this.maxVoices = FF, this.maxPerGroup = jF, this.voices = []
+ ... (37 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L116-L118` → after: `L400-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L400-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/118.js#L400-L404) · [Before (L116-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/118.js#L116-L118)

```diff
-       let {
-         discoverability: DC
-       } = CC;
+       return Math.min(2e4, FF.sampleRate / 2)
+     }
+ 
+     function ZF(FF) {
+       if (lF = FF, FF === gF) return;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L120-L146` → after: `L406-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L406-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/118.js#L406-L423) · [Before (L120-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/118.js#L120-L146)

```diff
-         playsPerDay: lC,
-         avgPlaytimeMinutes: aC,
-         retention: PC
-       } = null === DC ? MC : (0, hC.m)(DC);
-       return (0, SC.jsxs)(oC.Fragment, {
-         children: [(0, SC.jsx)("td", {
-           children: null !== lC ? (0, hC.e)(lC) : "-"
-         }), (0, SC.jsx)("td", {
-           children: null !== aC ? (0, hC.f)(aC) : "-"
-         }), (0, SC.jsx)("td", {
-           children: null !== PC ? (0, hC.i)(PC) : "-"
-         })]
-       })
-     }
- 
-     function qC(CC) {
- ... (11 more removed lines; see GitHub link above)
+         ctx: jF,
+         masterGain: pF
+       } = oF.Howler;
+       if (!jF || !pF) return gF = !1, void((0, HF.r)("audio") && (0, HF.m)("audio", `water: no audio output yet, not muffled (${FF?"under":"out"})`));
+       gF = FF, null !== iF && (clearTimeout(iF), iF = null), CF && CF.context === jF && qF || (CF = jF.createBiquadFilter(), CF.type = "lowpass", CF.Q.value = WF, qF = !1);
+       const ZF = CF.frequency,
+         yF = jF.currentTime;
+       if (ZF.cancelScheduledValues(yF), FF) return qF ? ZF.setValueAtTime(ZF.value, yF) : (ZF.setValueAtTime(sF(jF), yF), CF.connect(jF.destination), pF.connect(CF), RF(pF, jF.destination), qF = !0, (0, HF.r)("audio") && (0, HF.m)("audio", `water: low-pass in the graph (context $ … [truncated]
+       ZF.setValueAtTime(ZF.value, yF), ZF.exponentialRampToValueAtTime(sF(jF), yF + KF), iF = setTimeout(JF, 1e3 * KF + zF)
+     }
+ 
+     function yF() {
+       lF = !1, gF = !1, null !== iF && (clearTimeout(iF), iF = null), JF()
+     }
+ 
+     function JF() {
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L148-L398` → after: `L425-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L425-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/118.js#L425-L438) · [Before (L148-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/118.js#L148-L398)

```diff
-         t: lC
-       } = (0, bC.E)(), aC = (0, EC.useNavigatePreserveSearch)(), {
-         userContext: PC,
-         isUserContextUpdating: uC
-       } = (0, kC.b)(), MC = (0, nC.p)(), [tC, FC] = (0, xC.m)(), JC = (OC = tC.get(ZC), BC.some((CC => CC.scope === OC)) ? OC : TC);
-       var OC;
-       const VC = function(CC) {
-           return AC.W.includes(CC) ? CC : null
-         }(tC.get(UC)),
-         HC = (0, xC.e)(tC.get(xC.c)),
-         [WC, mC] = (0, oC.useState)(null),
-         [fC, GC] = (0, oC.useState)(!1);
- 
-       function gC(CC) {
-         FC((DC => {
-           (0, xC.h)(DC, ZC, CC.scope === TC ? null : CC.scope), (0, xC.h)(DC, UC, CC.category), (0, xC.l)(DC, CC.page)
- ... (235 more removed lines; see GitHub link above)
+         masterGain: FF
+       } = oF.Howler, jF = CF.context;
+       FF && FF.context === jF && (FF.connect(jF.destination), RF(FF, CF)), CF.disconnect(), (0, HF.r)("audio") && (0, HF.m)("audio", "water: low-pass out of the graph")
+     }
+ 
+     function RF(FF, jF) {
+       try {
+         FF.disconnect(jF)
+       } catch {}
+     }(0, oF.whenAudioOutput)((function() {
+       lF && ZF(!0)
+     }))
+   },
+   38795: (FF, jF, pF) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L401-L485` → after: `L441-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L441-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/118.js#L441-L535) · [Before (L401-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/118.js#L401-L485)

```diff
-       f: () => PC
-     });
-     var oC = lC(1790),
-       aC = lC(1431);
- 
-     function PC(CC) {
-       let {
-         thumbnail: DC,
-         name: lC
-       } = CC;
-       return (0, aC.jsxs)("div", {
-         className: "StudioTableGameCell",
-         children: [(0, aC.jsx)("div", {
-           className: "StudioTableThumbnail",
-           children: DC
-         }), (0, aC.jsx)("span", {
- ... (69 more removed lines; see GitHub link above)
+       d: () => WF,
+       h: () => HF
+     });
+     class HF {
+       constructor(FF) {
+         this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = FF
+       }
+       setMultiplierType(FF, jF) {
+         var pF;
+         this.multipliers[FF] = jF, null === (pF = this._onUpdate) || void 0 === pF || pF.call(this)
+       }
+       removeMultiplier(FF) {
+         var jF;
+         delete this.multipliers[FF], null === (jF = this._onUpdate) || void 0 === jF || jF.call(this)
+       }
+       getMultiplierType(FF) {
+ ... (79 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/119.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/119.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L4-L86` → after: `L5-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L5-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/119.js#L5-L155) · [Before (L4-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/119.js#L4-L86)

```diff
-   6051: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => hC
-     });
-     var oC = lC(1214),
-       aC = lC.n(oC),
-       PC = lC(1581),
-       AC = lC(1572),
-       KC = lC(5039),
-       LC = lC(157),
-       vC = lC(5103),
-       bC = lC(5075),
-       cC = lC(1431);
- 
-     function hC(CC) {
-       let {
- ... (67 more removed lines; see GitHub link above)
+   6140: (FF, jF, pF) => {
+     var HF;
+     ! function() {
+       var oF = function() {
+         this.init()
+       };
+       oF.prototype = {
+         init: function() {
+           var FF = this || vF;
+           return FF._counter = 1e3, FF._html5AudioPool = [], FF.html5PoolSize = 10, FF._codecs = {}, FF._howls = [], FF._muted = !1, FF._volume = 1, FF._canPlayEvent = "canplaythrough", FF._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, F … [truncated]
+         },
+         volume: function(FF) {
+           var jF = this || vF;
+           if (FF = parseFloat(FF), jF.ctx || iF(), "undefined" !== typeof FF && FF >= 0 && FF <= 1) {
+             if (jF._volume = FF, jF._muted) return jF;
+             jF.usingWebAudio && jF.masterGain.gain.setValueAtTime(FF, vF.ctx.currentTime);
+ ... (135 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L88-L111` → after: `L157-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L157-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/119.js#L157-L163) · [Before (L88-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/119.js#L88-L111)

```diff
-           wC(null), jC(null), aC(DC), SC.current = DC,
-             function(CC, DC) {
-               const oC = CC.modelOverrides;
-               oC && Promise.all([lC.e(238), lC.e(237)]).then((() => lC(35992))).then((lC => {
-                 let {
-                   packDisplayName: aC,
-                   refusedPackModels: PC,
-                   packModelSummary: AC
-                 } = lC;
-                 const KC = aC(CC.metaData);
-                 DC(AC(KC, PC(KC, oC, !1)))
-               })).catch((CC => {
-                 console.error("Checking the texture pack's models failed:", CC)
-               }))
-             }(DC, (CC => {
-               SC.current === DC && jC(CC)
- ... (8 more removed lines; see GitHub link above)
+         },
+         _autoResume: function() {
+           var FF = this;
+           if (FF.ctx && "undefined" !== typeof FF.ctx.resume && vF.usingWebAudio) return "running" === FF.state && "interrupted" !== FF.ctx.state && FF._suspendTimer ? (clearTimeout(FF._suspendTimer), FF._suspendTimer = null) : "suspended" === FF.state || "running" === FF.state & … [truncated]
+             FF.state = "running";
+             for (var jF = 0; jF < FF._howls.length; jF++) FF._howls[jF]._emit("resume")
+           })), FF._suspendTimer && (clearTimeout(FF._suspendTimer), FF._suspendTimer = null)) : "suspending" === FF.state && (FF._resumeAfterSuspend = !0), FF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L113-L180` → after: `L165-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L165-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/119.js#L165-L228) · [Before (L113-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/119.js#L113-L180)

```diff
-       }
-       const {
-         getRootProps: sC,
-         getInputProps: ZC,
-         isDragActive: UC,
-         open: TC
-       } = (0, AC.d)({
-         onDrop: BC,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: yC
-       });
-       return (0, rC.jsxs)("div", {
-         className: "CustomTexturePackContainer",
-         children: [(0, rC.jsxs)("div", {
- ... (52 more removed lines; see GitHub link above)
+       };
+       var vF = new oF,
+         WF = function(FF) {
+           FF.src && 0 !== FF.src.length ? this.init(FF) : console.error("An array of source files must be passed with any new Howl.")
+         };
+       WF.prototype = {
+         init: function(FF) {
+           var jF = this;
+           return vF.ctx || iF(), jF._autoplay = FF.autoplay || !1, jF._format = "string" !== typeof FF.format ? FF.format : [FF.format], jF._html5 = FF.html5 || !1, jF._muted = FF.mute || !1, jF._loop = FF.loop || !1, jF._pool = FF.pool || 5, jF._preload = "boolean" !== typeof FF … [truncated]
+             method: FF.xhr && FF.xhr.method ? FF.xhr.method : "GET",
+             headers: FF.xhr && FF.xhr.headers ? FF.xhr.headers : null,
+             withCredentials: !(!FF.xhr || !FF.xhr.withCredentials) && FF.xhr.withCredentials
+           }, jF._duration = 0, jF._state = "unloaded", jF._sounds = [], jF._endTimers = {}, jF._queue = [], jF._playLock = !1, jF._onend = FF.onend ? [{
+             Cq: FF.onend
+           }] : [], jF._onfade = FF.onfade ? [{
+             Cq: FF.onfade
+ ... (48 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L182-L222` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/119.js#L230-L231) · [Before (L182-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/119.js#L182-L222)

```diff
-           })]
-         })]
-       })
-     }
-   },
-   6214: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => bC,
-       i: () => vC
-     });
-     var oC = lC(81),
-       aC = lC(1700),
-       PC = lC(1312),
-       AC = lC(125),
-       KC = lC(4573),
-       LC = lC(1431);
- ... (25 more removed lines; see GitHub link above)
+             if (jF) return FF._src = jF, FF._state = "loading", "https:" === window.location.protocol && "http:" === jF.slice(0, 5) && (FF._html5 = !0, FF._webAudio = !1), new tF(FF), FF._webAudio && zF(FF), FF;
+             FF._emit("loaderror", null, "No codec support for selected audio sources.")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L224-L447` → after: `L233-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L233-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/119.js#L233-L266) · [Before (L224-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/119.js#L224-L447)

```diff
-         }), vC() && (0, LC.jsx)(aC.f, {
-           disabled: DC,
-           onClick: lC,
-           children: bC("general:chooseFolder")
-         }), (0, LC.jsx)(aC.f, {
-           disabled: DC,
-           onClick: () => {
-             (0, KC.h)(cC.current)
-           },
-           children: bC("general:chooseZip")
-         })]
-       })
-     }
-   },
-   6157: (CC, DC, lC) => {
-     lC.d(DC, {
- ... (208 more removed lines; see GitHub link above)
+         },
+         play: function(FF, jF) {
+           var pF = this,
+             HF = null;
+           if ("number" === typeof FF) HF = FF, FF = null;
+           else {
+             if ("string" === typeof FF && "loaded" === pF._state && !pF._sprite[FF]) return null;
+             if ("undefined" === typeof FF && (FF = "__default", !pF._playLock)) {
+               for (var oF = 0, WF = 0; WF < pF._sounds.length; WF++) pF._sounds[WF].Iq && !pF._sounds[WF]._ended && (oF++, HF = pF._sounds[WF]._id);
+               1 === oF ? FF = null : HF = null
+             }
+           }
+           var tF = HF ? pF._soundById(HF) : pF._inactiveSound();
+           if (!tF) return null;
+           if (HF && !FF && (FF = tF._sprite || "__default"), "loaded" !== pF._state) {
+             tF._sprite = FF, tF._ended = !1;
+ ... (18 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L449-L483` → after: `L268-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L268-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/119.js#L268-L305) · [Before (L449-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/119.js#L449-L483)

```diff
-         return DC.addEventListener("touchstart", aC, !0), DC.addEventListener("touchend", aC, !0), DC.addEventListener("touchcancel", aC, !0), window.addEventListener("blur", PC), document.addEventListener("mousedown", AC, !0), () => {
-           DC.removeEventListener("touchstart", aC, !0), DC.removeEventListener("touchend", aC, !0), DC.removeEventListener("touchcancel", aC, !0), window.removeEventListener("blur", PC), document.removeEventListener("mousedown", AC, !0), document.removeEventListener("mousemove",  … [truncated]
-         }
-       }), []);
-       const UC = (0, oC.useRef)(!1);
-       return (0, hC.g)(uC, {
-         adjust: CC => {
-           if (nC) return;
-           const oC = null !== xC && void 0 !== xC ? xC : Math.max(AC, Math.round((PC - lC) / 20 / AC) * AC),
-             aC = SC(DC + CC * oC * (vC ? -1 : 1));
-           aC !== DC && (null === RC || void 0 === RC || RC(), KC(aC), null === EC || void 0 === EC || EC())
-         },
-         setFraction: CC => {
-           if (nC) return;
-           const oC = SC(lC + (vC ? 1 - CC : CC) * (PC - lC));
-           oC !== DC && (UC.current || (UC.current = !0, null === RC || void 0 === RC || RC()), KC(oC))
- ... (19 more removed lines; see GitHub link above)
+           if (!(zF >= iF)) {
+             var sF = tF._node;
+             if (pF._webAudio) {
+               var ZF = function() {
+                 pF._playLock = !1, lF(), pF._refreshBuffer(tF);
+                 var FF = tF._muted || pF._muted ? 0 : tF._volume;
+                 sF.gain.setValueAtTime(FF, vF.ctx.currentTime), tF._playStart = vF.ctx.currentTime, "undefined" === typeof sF.bufferSource.start ? tF._loop ? sF.bufferSource.noteGrainOn(0, zF, 86400) : sF.bufferSource.noteGrainOn(0, zF, CF) : tF._loop ? sF.bufferSource.start(0, z … [truncated]
+                   pF._emit("play", tF._id), pF._loadQueue()
+                 }), 0)
+               };
+               "running" === vF.state && "interrupted" !== vF.ctx.state ? ZF() : (pF._playLock = !0, pF.once("resume", ZF), pF._clearTimer(tF._id))
+             } else {
+               var yF = function() {
+                 sF.currentTime = zF, sF.muted = tF._muted || pF._muted || vF._muted || sF.muted, sF.volume = tF._volume * vF.volume(), sF.playbackRate = tF._rate;
+                 try {
+                   var HF = sF.play();
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L485-L497` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/119.js#L307) · [Before (L485-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/119.js#L485-L497)

```diff
-             KC(SC(CC))
-           },
-           orientation: LC,
-           reverse: vC,
-           tooltip: cC,
-           labels: QC,
-           handleLabel: rC,
-           format: XC,
-           onChangeStart: () => {
-             null === RC || void 0 === RC || RC(), null === bC || void 0 === bC || bC(!0)
-           },
-           onChangeComplete: () => {
-             ZC.current()
+             return tF._id
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L499-L588` → after: `L309-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L309-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/119.js#L309-L356) · [Before (L499-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/119.js#L499-L588)

```diff
-         })
-       })
-     }
-     async function RC() {
-       const CC = bC.NotificationProvider.showPromptPopup({
-         title: "settingsMenu:reloadPagePopupTitle",
-         subtitle: "settingsMenu:reloadPagePopupSubtitle",
-         confirmText: "settingsMenu:reloadPagePopupConfirm",
-         confirmTooltip: "",
-         cancelText: "general:cancel",
-         cancelTooltip: ""
-       });
-       !0 === await CC.getResult() && (0, cC.reloadBloxd)()
-     }
- 
-     function EC(CC) {
- ... (74 more removed lines; see GitHub link above)
+           pF._ended(tF)
+         },
+         pause: function(FF) {
+           var jF = this;
+           if ("loaded" !== jF._state || jF._playLock) return jF._queue.push({
+             event: "pause",
+             action: function() {
+               jF.pause(FF)
+             }
+           }), jF;
+           for (var pF = jF._getSoundIds(FF), HF = 0; HF < pF.length; HF++) {
+             jF._clearTimer(pF[HF]);
+             var oF = jF._soundById(pF[HF]);
+             if (oF && !oF.Iq && (oF._seek = jF.seek(pF[HF]), oF._rateSeek = 0, oF.Iq = !0, jF._stopFade(pF[HF]), oF._node))
+               if (jF._webAudio) {
+                 if (!oF._node.bufferSource) continue;
+ ... (32 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L590` → after: `L358-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L358-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/119.js#L358-L632) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/119.js#L590)

```diff
-           yC(CC, !1)
+           for (var HF = pF._getSoundIds(jF), oF = 0; oF < HF.length; oF++) {
+             var WF = pF._soundById(HF[oF]);
+             WF && (WF._muted = FF, WF._interval && pF._stopFade(WF._id), pF._webAudio && WF._node ? WF._node.gain.setValueAtTime(FF ? 0 : WF._volume, vF.ctx.currentTime) : WF._node && (WF._node.muted = !!vF._muted || FF), pF._emit("mute", WF._id))
+           }
+           return pF
+         },
+         volume: function() {
+           var FF, jF, pF, HF = this,
+             oF = arguments;
+           if (0 === oF.length) return HF._volume;
+           if (1 === oF.length || 2 === oF.length && "undefined" === typeof oF[1] ? HF._getSoundIds().indexOf(oF[0]) >= 0 ? jF = parseInt(oF[0], 10) : FF = parseFloat(oF[0]) : oF.length >= 2 && (FF = parseFloat(oF[0]), jF = parseInt(oF[1], 10)), !("undefined" !== typeof FF && FF > … [truncated]
+           if ("loaded" !== HF._state || HF._playLock) return HF._queue.push({
+             event: "volume",
+             action: function() {
+               HF.volume.apply(HF, oF)
+             }
+ ... (259 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L592-L647` → after: `L634-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L634-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/119.js#L634-L688) · [Before (L592-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/119.js#L592-L647)

```diff
-       }(0, PC.useEffect)((() => {
-         LC.current = vC.e.getId()
-       }), []);
-       const RC = oC.b,
-         EC = [RC, ...Object.values(aC.p).filter((CC => CC !== RC))];
-       return (0, rC.jsx)(rC.Fragment, {
-         children: (0, rC.jsxs)("div", {
-           className: "TexturePackCategory SettingsMenuRightInner",
-           children: [(0, rC.jsx)("div", {
-             className: "TexturePackList",
-             children: EC.map((CC => (0, rC.jsx)(iC, {
-               id: CC,
-               isSelected: CC === vC.e.getId(),
-               setSelected: XC
-             }, CC)))
-           }), vC.e.getId() === aC.p.CUSTOM && (0, rC.jsx)(hC.e, {
- ... (40 more removed lines; see GitHub link above)
+       };
+       var tF = function(FF) {
+         this._parent = FF, this.init()
+       };
+       tF.prototype = {
+         init: function() {
+           var FF = this,
+             jF = FF._parent;
+           return FF._muted = jF._muted, FF._loop = jF._loop, FF._volume = jF._volume, FF._rate = jF._rate, FF._seek = 0, FF.Iq = !0, FF._ended = !0, FF._sprite = "__default", FF._id = ++vF._counter, jF._sounds.push(FF), FF.create(), FF
+         },
+         create: function() {
+           var FF = this,
+             jF = FF._parent,
+             pF = vF._muted || FF._muted || FF._parent._muted ? 0 : FF._volume;
+           return jF._webAudio ? (FF._node = "undefined" === typeof vF.ctx.createGain ? vF.ctx.createGainNode() : vF.ctx.createGain(), FF._node.gain.setValueAtTime(pF, vF.ctx.currentTime), FF._node.paused = !0, FF._node.connect(vF.masterGain)) : vF.noAudio || (FF._node = vF._obtai … [truncated]
+         },
+ ... (39 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L649-L740` → after: `L690-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L690-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/119.js#L690-L700) · [Before (L649-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/119.js#L649-L740)

```diff
-         }), bC && (0, rC.jsx)("div", {
-           className: "TexturePackName",
-           children: (0, rC.jsx)(LC.e, {})
-         }), !bC && hC && (0, rC.jsx)("div", {
-           className: "TexturePackName",
-           children: hC
-         }), !bC && QC && (0, rC.jsx)("div", {
-           className: "TexturePackAuthor",
-           children: QC
-         })]
-       })
-     }
-   },
-   6189: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => KC,
- ... (76 more removed lines; see GitHub link above)
+         },
+         CF = function(FF) {
+           try {
+             FF.send()
+           } catch (jF) {
+             FF.onerror()
+           }
+         },
+         qF = function(FF, jF) {
+           var pF = function() {
+               jF._emit("loaderror", null, "Decoding audio data failed.")
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L742-L743` → after: `L702-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L702-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/119.js#L702-L717) · [Before (L742-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/119.js#L742-L743)

```diff
-             endDrag: () => {
-               lC.current.endDrag()
+             HF = function(FF) {
+               FF && jF._sounds.length > 0 ? (KF[jF._src] = FF, gF(jF, FF)) : pF()
+             };
+           "undefined" !== typeof Promise && 1 === vF.ctx.decodeAudioData.length ? vF.ctx.decodeAudioData(FF).then(HF).catch(pF) : vF.ctx.decodeAudioData(FF, HF, pF)
+         },
+         gF = function(FF, jF) {
+           jF && !FF._duration && (FF._duration = jF.duration), 0 === Object.keys(FF._sprite).length && (FF._sprite = {
+             __default: [0, 1e3 * FF._duration]
+           }), "loaded" !== FF._state && (FF._state = "loaded", FF._emit("load"), FF._loadQueue())
+         },
+         iF = function() {
+           if (vF.usingWebAudio) {
+             try {
+               "undefined" !== typeof AudioContext ? vF.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? vF.ctx = new webkitAudioContext : vF.usingWebAudio = !1
+             } catch (oF) {
+               vF.usingWebAudio = !1
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L745-L839` → after: `L719-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L719-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/119.js#L719-L725) · [Before (L745-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/119.js#L745-L839)

```diff
-           })
-         }), [CC])
-       }
-   },
-   6198: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => oC.k,
-       g: () => aC,
-       i: () => oC.u
-     });
-     var oC = lC(6206);
-     const aC = [!1, !0].flatMap((CC => ["terrain", "liquid", "model"].map((DC => ({
-       strict: CC,
-       program: DC
-     })))))
-   },
- ... (79 more removed lines; see GitHub link above)
+             vF.ctx || (vF.usingWebAudio = !1);
+             var FF = /iP(hone|od|ad)/.test(vF._navigator && vF._navigator.platform),
+               jF = vF._navigator && vF._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
+               pF = jF ? parseInt(jF[1], 10) : null;
+             if (FF && pF && pF < 9) {
+               var HF = /safari/.test(vF._navigator && vF._navigator.userAgent.toLowerCase());
+               vF._navigator && !HF && (vF.usingWebAudio = !1)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L841-L845` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/119.js#L727) · [Before (L841-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/119.js#L841-L845)

```diff
-             of CC) {
-             const CC = kC(lC);
-             if (null !== CC) return CC;
-             if (DC.has(lC)) return `The pack has two files at ${lC}.`;
-             DC.add(lC)
+             vF.usingWebAudio && (vF.masterGain = "undefined" === typeof vF.ctx.createGain ? vF.ctx.createGainNode() : vF.ctx.createGain(), vF.masterGain.gain.setValueAtTime(vF._muted ? 0 : vF._volume, vF.ctx.currentTime), vF.masterGain.connect(vF.ctx.destination)), vF._setup()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L847-L865` → after: `L729-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L729-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/119.js#L729-L733) · [Before (L847-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/119.js#L847-L865)

```diff
-           return hC(CC) > AC ? `The pack's .wgsl files are over ${AC/1024} KB in total.` : null
-         }(DC) ?? DC
-     }
- 
-     function bC(CC) {
-       const DC = {};
-       for (const lC of CC) DC[lC.path] = lC.source;
-       return DC
-     }
- 
-     function cC(CC, DC) {
-       return CC < DC ? -1 : CC > DC ? 1 : 0
-     }
- 
-     function hC(CC) {
-       const DC = new TextEncoder;
- ... (3 more removed lines; see GitHub link above)
+         };
+       void 0 === (HF = function() {
+         return {
+           Howler: vF,
+           Howl: WF
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L867-L938` → after: `L735-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L735-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/119.js#L735-L782) · [Before (L867-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/119.js#L867-L938)

```diff
-         of CC) lC += DC.encode(oC).byteLength;
-       return lC
-     }
- 
-     function kC(CC) {
-       if (!CC.toLowerCase().endsWith(".wgsl")) return `${CC} isn't a .wgsl file.`;
-       if (CC.length > LC) return `A file path is over ${LC} characters.`;
-       if (CC.includes("\\") || /[\u0000-\u001f]/.test(CC)) return `${CC} isn't a valid file path.`;
-       return CC.split("/").some((CC => "" === CC || "." === CC || ".." === CC)) ? `${CC} isn't a valid file path.` : null
-     }
-     const QC = /^(.*)\[rot\[([1-4])$/;
- 
-     function rC(CC, DC) {
-       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
-       const oC = new Map;
-       DC.forEach(((CC, DC) => {
- ... (56 more removed lines; see GitHub link above)
+       }.apply(jF, [])) || (FF.exports = HF), jF.Howler = vF, jF.Howl = WF, "undefined" !== typeof pF.g ? (pF.g.HowlerGlobal = oF, pF.g.Howler = vF, pF.g.Howl = WF, pF.g.Sound = tF) : "undefined" !== typeof window && (window.HowlerGlobal = oF, window.Howler = vF, window.Howl = WF, … [truncated]
+     }(),
+     function() {
+       var FF;
+       HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(FF) {
+         var jF = this;
+         if (!jF.ctx || !jF.ctx.listener) return jF;
+         for (var pF = jF._howls.length - 1; pF >= 0; pF--) jF._howls[pF].stereo(FF);
+         return jF
+       }, HowlerGlobal.prototype.pos = function(FF, jF, pF) {
+         var HF = this;
+         return HF.ctx && HF.ctx.listener ? (jF = "number" !== typeof jF ? HF._pos[1] : jF, pF = "number" !== typeof pF ? HF._pos[2] : pF, "number" !== typeof FF ? HF._pos : (HF._pos = [FF, jF, pF], "undefined" !== typeof HF.ctx.listener.positionX ? (HF.ctx.listener.positionX.setT … [truncated]
+       }, HowlerGlobal.prototype.orientation = function(FF, jF, pF, HF, oF, vF) {
+         var WF = this;
+         if (!WF.ctx || !WF.ctx.listener) return WF;
+         var tF = WF._orientation;
+ ... (32 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L940-L971` → after: `L784-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L784-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/119.js#L784-L809) · [Before (L940-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/119.js#L940-L971)

```diff
-         const lC = vC.get(rC),
-           aC = CC?.root ?? QC;
-         if (lC !== aC && kC.set(aC, {
-             name: aC,
-             texture: lC,
-             kind: "frame"
-           }), CC) {
-           const DC = PC.get(CC.root);
-           cC[rC] = {
-             id: DC,
-             rotation: CC.rotation
-           }, hC.set(lC, DC), kC.set(QC, {
-             name: QC,
-             texture: lC,
-             kind: "rotation"
-           })
- ... (16 more removed lines; see GitHub link above)
+         for (var vF = HF._getSoundIds(pF), WF = 0; WF < vF.length; WF++) {
+           var tF = HF._soundById(vF[WF]);
+           if (tF) {
+             if ("number" !== typeof FF) return tF._stereo;
+             tF._stereo = FF, tF._pos = [FF, 0, 0], tF._node && (tF._pannerAttr.panningModel = "equalpower", tF._panner && tF._panner.pan || jF(tF, oF), "spatial" === oF ? "undefined" !== typeof tF._panner.positionX ? (tF._panner.positionX.setValueAtTime(FF, Howler.ctx.currentTime … [truncated]
+           }
+         }
+         return HF
+       }, Howl.prototype.pos = function(FF, pF, HF, oF) {
+         var vF = this;
+         if (!vF._webAudio) return vF;
+         if ("loaded" !== vF._state) return vF._queue.push({
+           event: "pos",
+           action: function() {
+             vF.pos(FF, pF, HF, oF)
+           }
+ ... (10 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L973-L975` → after: `L811-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L811-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/119.js#L811-L891) · [Before (L973-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/119.js#L973-L975)

```diff
-         })),
-         aliases: [...kC.values()],
-         layers: cC
+         }
+         return vF
+       }, Howl.prototype.orientation = function(FF, pF, HF, oF) {
+         var vF = this;
+         if (!vF._webAudio) return vF;
+         if ("loaded" !== vF._state) return vF._queue.push({
+           event: "orientation",
+           action: function() {
+             vF.orientation(FF, pF, HF, oF)
+           }
+         }), vF;
+         if (pF = "number" !== typeof pF ? vF._orientation[1] : pF, HF = "number" !== typeof HF ? vF._orientation[2] : HF, "undefined" === typeof oF) {
+           if ("number" !== typeof FF) return vF._orientation;
+           vF._orientation = [FF, pF, HF]
+         }
+         for (var WF = vF._getSoundIds(oF), tF = 0; tF < WF.length; tF++) {
+ ... (65 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L977` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/119.js#L893) · [Before (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/119.js#L977)

```diff
-     }
+     }()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/120.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/120.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L4-L254` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/120.js#L4) · [Before (L4-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/120.js#L4-L254)

```diff
-   7703: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => XC
-     });
-     var oC = lC(81),
-       aC = lC(1700),
-       PC = lC(1750),
-       AC = lC(5021),
-       KC = lC(1228),
-       LC = lC(1572),
-       vC = lC(1621),
-       bC = lC(1581),
-       cC = lC(1214),
-       hC = lC.n(cC),
-       kC = lC(7697),
-       QC = lC(1431);
- ... (235 more removed lines; see GitHub link above)
+   6154: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L258-L369` → after: `L8-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L8-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/120.js#L8-L35) · [Before (L258-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/120.js#L258-L369)

```diff
-     var oC = lC(81),
-       aC = lC(1767),
-       PC = lC(1214),
-       AC = lC.n(PC),
-       KC = lC(1194),
-       LC = lC(1355),
-       vC = lC(1180),
-       bC = lC(382),
-       cC = lC(1795),
-       hC = lC(1177),
-       kC = lC(1312),
-       QC = lC(1228),
-       rC = lC(368),
-       yC = lC(1750),
-       iC = lC(22),
-       XC = lC(2215),
- ... (96 more removed lines; see GitHub link above)
+     var HF = pF(1742),
+       oF = pF(51),
+       vF = pF(1314),
+       WF = pF(1247),
+       tF = pF(1239),
+       KF = pF(2353),
+       zF = pF(1730),
+       CF = pF(1545),
+       qF = pF(1237),
+       gF = pF(20),
+       iF = pF(1665),
+       lF = pF(1550),
+       sF = pF(3844),
+       ZF = pF(1759),
+       yF = pF(1429);
+     const JF = [{
+ ... (12 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L371-L378` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/120.js#L37-L39) · [Before (L371-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/120.js#L371-L378)

```diff
-         minute: {
-           stepMinutes: 1,
-           untilMinutes: 20
-         },
-         fiveMinutes: {
-           stepMinutes: 5,
-           untilMinutes: 60
-         }
+         myGames: "/studio",
+         leaderboard: "/studio/leaderboard",
+         docs: "/studio/docs"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L381-L478` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/120.js#L42) · [Before (L381-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/120.js#L381-L478)

```diff
-     function tC(CC, DC) {
-       const lC = lC => CC.percentiles[DC.indexOf(lC)];
-       return {
-         count: CC.count,
-         playerCount: CC.playerCount,
-         sum: CC.sum,
-         min: CC.min,
-         max: CC.max,
-         p25: lC(.25),
-         median: lC(.5),
-         p75: lC(.75),
-         p90: lC(.9)
-       }
-     }
-     var FC = lC(5108),
-       JC = lC(6245),
- ... (82 more removed lines; see GitHub link above)
+     function DF() {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L481-L494` → after: `L45-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L45-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/120.js#L45-L59) · [Before (L481-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/120.js#L481-L494)

```diff
-       } = (0, kC.E)();
-       return (0, ZC.jsx)(bD, {
-         small: !0,
-         icon: "download",
-         label: aC("Export Data"),
-         disabled: oC,
-         onClick: () => {
-           const CC = lC().map((CC => CC.map(PD).join(","))).join("\r\n");
-           (0, vD.downloadBlob)(new Blob([`${cD}${CC}`], {
-             type: "text/csv;charset=utf-8"
-           }), function(CC) {
-             const DC = CC.map(LD).filter((CC => "" !== CC)).join(" - ");
-             return `${""===DC?"export":DC}.csv`
-           }(DC))
+       } = (0, vF.C)(), jF = (0, zF.useNavigatePreserveSearch)(), pF = (0, HF.q)(), {
+         isUserContextUpdating: DF
+       } = (0, WF.c)(), hF = (0, KF.d)("studio"), bF = (0, tF.g)(), OF = (YF = pF.pathname).startsWith(ZF.r) ? null : YF.startsWith(RF.docs) ? "docs" : YF.startsWith(RF.leaderboard) ? "leaderboard" : "myGames";
+       var YF;
+       const XF = function(FF) {
+         if (!FF.startsWith(ZF.r)) return {
+           title: "studio:leaveStudio",
+           icon: "left-from-bracket",
+           to: "/"
+         };
+         const jF = (0, zF.getPreviousLocation)();
+         return {
+           title: "general:back",
+           icon: "arrow-left",
+           to: null !== jF && jF.startsWith(RF.myGames) ? -1 : RF.myGames
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L496-L542` → after: `L61-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L61-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/120.js#L61-L71) · [Before (L496-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/120.js#L496-L542)

```diff
-       })
-     }
-     const kD = {
-       hour: "2-digit",
-       minute: "2-digit",
-       hourCycle: "h23"
-     };
- 
-     function QD(CC) {
-       let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       return new Date(CC).toLocaleDateString(void 0, {
-         day: "numeric",
-         month: "short",
-         timeZone: DC ? "UTC" : void 0
-       })
-     }
- ... (31 more removed lines; see GitHub link above)
+       }(pF.pathname);
+       return (0, oF.useEffect)((() => {
+         gF.e.set({
+           gameState: "studio",
+           openEverythingMenuName: null
+         })
+       }), []), (0, yF.jsxs)("div", {
+         className: "StudioLayout AnimFadeIn",
+         children: [hF && (0, yF.jsx)("aside", {
+           className: "StudioLayoutLeft",
+           children: (0, yF.jsx)(sF.b, {})
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L544-L745` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/120.js#L73) · [Before (L544-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/120.js#L544-L745)

```diff
-           className: "StudioStatsChartTooltipSub SmallTextLight",
-           children: [PC("studio:comparisonPercentile20"), ": ", AC(KC[0])]
-         })]
-       }) : (0, ZC.jsxs)("div", {
-         className: "StudioStatsChartTooltipSub SmallTextLight",
-         children: [lC, ": ", AC(DC.comparisonValue)]
-       })
-     }
- 
-     function ED(CC, DC, lC) {
-       return lC ? [`${DC}: ${CC("studio:comparisonPercentile20")}`, `${DC}: ${CC("studio:comparisonPercentile50")}`, `${DC}: ${CC("studio:comparisonPercentile80")}`] : [DC]
-     }
- 
-     function xD(CC, DC) {
-       var lC, oC, aC, PC, AC, KC;
-       return DC ? [null !== (lC = null === (oC = CC.comparisonBand) || void 0 === oC ? void 0 : oC[0]) && void 0 !== lC ? lC : null, null !== (aC = CC.comparisonValue) && void 0 !== aC ? aC : null, null !== (PC = null === (AC = CC.comparisonBand) || void 0 === AC ? void 0 : AC[1] … [truncated]
- ... (186 more removed lines; see GitHub link above)
+           className: "StudioLayoutRight",
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L747-L750` → after: `L75-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L75-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/120.js#L75-L99) · [Before (L747-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/120.js#L747-L750)

```diff
-             className: "StudioStatsChartTitle",
-             children: [DC, (0, ZC.jsx)(OC.d, {
-               hoverInfo: lC,
-               placement: "top"
+             className: "StudioTop",
+             children: [(0, yF.jsx)(qF.b, {
+               show: !0,
+               socialBarIsDocked: hF
+             }), (0, yF.jsxs)("nav", {
+               className: "StudioNav",
+               children: [(0, yF.jsx)(iF.c, {
+                 icon: XF.icon,
+                 onClick: () => {
+                   jF(XF.to)
+                 },
+                 children: FF(XF.title)
+               }), (0, yF.jsx)("div", {
+                 className: "StudioNavTabs",
+                 children: JF.map((pF => (0, yF.jsxs)(iF.O, {
+                   active: OF === pF.id,
+ ... (9 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L752-L776` → after: `L101-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L101-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/120.js#L101-L108) · [Before (L752-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/120.js#L752-L776)

```diff
-           }), void 0 !== KC && (0, ZC.jsx)("div", {
-             className: "StudioStatsChartHeaderActions",
-             children: KC
-           })]
-         }), void 0 !== LC && (0, ZC.jsx)("div", {
-           className: "StudioStatsChartFilters",
-           children: LC
-         }), "loading" === aC && (0, ZC.jsx)("div", {
-           className: "StudioStatsChartPlaceholder",
-           children: (0, ZC.jsx)(xC.e, {})
-         }), "error" === aC && (0, ZC.jsx)("div", {
-           className: "StudioStatsChartPlaceholder SmallTextLight",
-           children: yC("studio:statsUnavailable")
-         }), "ready" === aC && !PC && (0, ZC.jsx)("div", {
-           className: "StudioStatsChartPlaceholder SmallTextLight",
-           children: yC("studio:noDataForRange")
- ... (9 more removed lines; see GitHub link above)
+           }), (0, yF.jsxs)("main", {
+             className: "StudioBottom",
+             children: [DF && (0, yF.jsx)("div", {
+               className: "StudioCentredMessage",
+               children: (0, yF.jsx)(CF.b, {})
+             }), !DF && (0, yF.jsx)("div", {
+               className: "StudioContent",
+               children: (0, yF.jsx)(HF.g, {})
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/121.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/121.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L4-L101` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L4) · [Before (L4-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L4-L101)

```diff
-   6083: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => cC,
-       g: () => bC,
-       h: () => hC
-     });
-     lC(6087);
-     var oC = lC(1312),
-       aC = lC(1214),
-       PC = lC.n(aC),
-       AC = lC(1621),
-       KC = (lC(81), lC(5380)),
-       LC = lC(1581),
-       vC = lC(1431);
- 
-     function bC(CC) {
- ... (82 more removed lines; see GitHub link above)
+   6171: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L105` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L8) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L105)

```diff
-     var oC = lC(1214),
+     var HF = pF(1233),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L107-L138` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L10-L16) · [Before (L107-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L107-L138)

```diff
-       PC = lC(5671),
-       AC = lC(1312),
-       KC = lC(1431);
-     const LC = [...PC.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
- 
-     function vC(CC) {
-       const {
-         disabled: DC,
-         hideWrapper: lC
-       } = CC, {
-         t: oC
-       } = (0, AC.E)(), vC = CC.advancedMode ? LC.map((DC => [DC, CC.callbacks[DC]])) : PC.l.map((DC => [DC, CC.callbacks[DC]])), cC = (0, KC.jsx)("div", {
-         className: aC()("PluginsGrid", {
-           SectionBody: !lC
-         }),
-         children: vC.map((CC => {
- ... (16 more removed lines; see GitHub link above)
+       vF = pF(1550),
+       WF = pF(1545),
+       tF = pF(5129),
+       KF = pF(121),
+       zF = pF(5176),
+       CF = pF(5159),
+       qF = pF(1429);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L142-L147` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L20) · [Before (L142-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L142-L147)

```diff
-         plugin: DC,
-         callbacks: {
-           isEnabled: lC,
-           fn: oC
-         },
-         disabled: PC
+         game: jF
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L149-L151` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L22-L25) · [Before (L149-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L149-L151)

```diff
-       const {
-         t: LC
-       } = (0, AC.E)(), vC = lC();
+       const pF = (0, KF.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         HF = (0, zF.f)(jF, pF),
+         gF = (0, tF.e)(HF),
+         iF = void 0 !== gF.blurhash;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L153-L166` → after: `L27-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L27-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L27-L41) · [Before (L153-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L153-L166)

```diff
-         className: aC()("PluginCard", {
-           PluginCardEnabled: vC,
-           PluginCardDisabledForm: PC
-         }),
-         "data-pad-focusable": !0,
-         "aria-disabled": PC || void 0,
-         onClick: () => {
-           PC || oC(!vC)
-         },
-         children: [(0, KC.jsx)("div", {
-           className: "PluginCardIcon",
-           children: (0, KC.jsx)("img", {
-             src: `/textures/games/classic/customGames/${DC}.png`,
-             alt: DC
+         className: "SchematicImageContainer",
+         children: [gF.isLoading && !iF && (0, qF.jsx)(WF.b, {
+           loaderType: "Secondary"
+         }), !gF.failed && (null !== gF.src || iF) && (0, qF.jsx)("div", {
+           className: oF()("SchematicImage", CF.g, {
+             SchematicImageFadeIn: gF.fadeIn && !iF
+           }),
+           style: (0, CF.e)(gF),
+           children: (0, qF.jsx)(CF.d, {
+             image: gF
+           })
+         }), gF.failed && (0, qF.jsx)("div", {
+           className: "SchematicImageError",
+           children: (0, qF.jsx)(vF.e, {
+             name: "face-dizzy"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L247-L250` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L47-L49) · [Before (L247-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L247-L250)

```diff
-   6107: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => EC,
-       d: () => xC
+   6158: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       default: () => XF
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L252-L253` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L51-L53) · [Before (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L252-L253)

```diff
-     var oC = lC(81),
-       aC = lC(1214),
+     pF(6167);
+     var HF = pF(51),
+       oF = pF(1233),
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L255-L344` → after: `L55-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L55-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L55-L72) · [Before (L255-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L255-L344)

```diff
-       AC = lC(100),
-       KC = lC(3185),
-       LC = lC(1312),
-       vC = lC(6083),
-       bC = lC(1581),
-       cC = lC(1615),
-       hC = lC(1700),
-       kC = lC(5633),
-       QC = lC(6114),
-       rC = lC(1431);
- 
-     function yC(CC) {
-       return (0, AC.createPortal)((0, rC.jsx)(cC.b, {
-         ...CC
-       }), document.body)
-     }
- ... (74 more removed lines; see GitHub link above)
+       WF = pF(344),
+       tF = pF(1218),
+       KF = pF(1348),
+       zF = pF(1314),
+       CF = pF(1247),
+       qF = pF(1712),
+       gF = pF(6171),
+       iF = pF(1665),
+       lF = pF(6179),
+       sF = pF(1545),
+       ZF = pF(1730),
+       yF = pF(5790),
+       JF = pF(1550),
+       RF = pF(1192),
+       DF = pF(3716),
+       hF = pF(6186),
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L349` → after: `L77-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L77-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L77-L81) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L349)

```diff
-       } = (0, LC.E)(), [DC, lC] = (0, oC.useState)(!1);
+       } = (0, zF.C)(), jF = (0, ZF.useNavigatePreserveSearch)(), pF = (0, DF.m)(), oF = (0, HF.useMemo)((() => [...RF.e].sort(((jF, HF) => {
+         var oF, vF;
+         const WF = (null !== (oF = (0, DF.c)(HF, pF)) && void 0 !== oF ? oF : 0) - (null !== (vF = (0, DF.c)(jF, pF)) && void 0 !== vF ? vF : 0);
+         return 0 !== WF ? WF : (0, bF.o)(jF, FF).localeCompare((0, bF.o)(HF, FF))
+       }))), [pF, FF]);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L440-L652` → after: `L84-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L84-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L84-L87) · [Before (L440-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L440-L652)

```diff
-           className: "ManageStackedFieldLabel",
-           children: DC
-         }), oC, lC && (0, EC.jsx)("div", {
-           className: "ManageStackedFieldCaption",
-           children: lC
-         })]
-       })
-     }
- 
-     function wC(CC) {
-       let {
-         label: DC,
-         caption: lC,
-         disabled: oC,
-         children: aC
-       } = CC;
- ... (197 more removed lines; see GitHub link above)
+           className: "StudioPageHeader",
+           children: (0, OF.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: FF("studio:firstPartyGames")
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L806-L929` → after: `L90-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L90-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L90-L104) · [Before (L806-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L806-L929)

```diff
-           className: kC()("ThumbnailUploadNameInput", {
-             ValidationError: fC
-           }),
-           placeholderText: hC("thumbnail:thumbnailName"),
-           defaultValue: XC,
-           onValueChange: CC => {
-             RC(CC)
-           },
-           maxLength: cC.k
-         }), fC && (0, EC.jsx)("div", {
-           className: "ThumbnailUploadError",
-           children: hC("thumbnail:nameRequired", {
-             min: cC.o,
-             max: cC.k
-           })
-         }), (0, EC.jsxs)("label", {
- ... (108 more removed lines; see GitHub link above)
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+             header: FF("general:game")
+           }, {
+             key: "ccu",
+             header: FF("studio:metricCcu")
+           }],
+           rows: oF,
+           getRowKey: FF => FF,
+           renderRow: HF => {
+             var oF;
+             return (0, OF.jsxs)("tr", {
+               onClick: () => {
+                 jF((0, bF.q)((0, tF.d)(HF, !0)))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L931-L1112` → after: `L106-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L106-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L106-L114) · [Before (L931-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L931-L1112)

```diff
-               onThumbnailReady: async (CC, DC, lC) => {
-                 await PC(CC, DC, lC), QC(!0), RC.current = setTimeout(aC, VC)
-               }
-             })]
-           }), (0, EC.jsxs)("div", {
-             className: "ThumbnailUploadPolicy",
-             children: [(0, EC.jsx)("h3", {
-               className: "ThumbnailUploadPolicyTitle",
-               children: AC("thumbnail:uploadPolicy")
-             }), (0, EC.jsx)(IC.d, {
-               allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
-               notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
-             }), (0, EC.jsxs)("label", {
-               className: kC()("ThumbnailUploadCheckbox Policy", {
-                 ValidationError: iC && !rC
-               }),
- ... (166 more removed lines; see GitHub link above)
+               children: [(0, OF.jsx)("td", {
+                 children: (0, OF.jsx)(hF.f, {
+                   thumbnail: (0, OF.jsx)(hF.b, {
+                     game: HF
+                   }),
+                   name: (0, bF.o)(HF, FF)
+                 })
+               }), (0, OF.jsx)("td", {
+                 children: (0, KF.R)(null !== (oF = (0, DF.c)(HF, pF)) && void 0 !== oF ? oF : 0)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L1114-L1117` → after: `L116-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L116-L117) · [Before (L1114-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L1114-L1117)

```diff
-             }, CC)))
-           }), (0, EC.jsxs)("div", {
-             children: [null !== PC.example && null === oC.reason && `${aC(PC.example)} `, aC(PC.fix)]
-           })]
+             })
+           }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L1127-L1142` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L122) · [Before (L1127-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L1127-L1142)

```diff
-     function pC(CC) {
-       return null !== CC.pendingKey ? {
-         pendingKey: CC.pendingKey
-       } : {
-         thumbnailId: CC.id
-       }
-     }
- 
-     function CD(CC) {
-       var DC, lC;
-       let {
-         schematicData: AC,
-         updateSchematicData: vC,
-         publishFormEnabled: cC,
-         onClose: hC
-       } = CC;
+     function XF() {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L1145` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L125) · [Before (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L1145)

```diff
-       } = (0, KC.E)(), {
+       } = (0, zF.C)(), jF = (0, ZF.useNavigatePreserveSearch)(), {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L1148-L1177` → after: `L128-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L128-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L128-L143) · [Before (L1148-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L1148-L1177)

```diff
-       } = (0, ZC.b)(), iC = (0, sC.c)(), [XC, RC] = (0, oC.useState)([]), [xC, nC] = (0, oC.useState)([]), [wC, uC] = (0, oC.useState)(!0), [jC, SC] = (0, oC.useState)(!1), [TC, dC] = (0, oC.useState)(null !== (DC = AC.customThumbnailId) && void 0 !== DC ? DC : null), [MC, IC] =  … [truncated]
- 
-       function VC(CC, DC) {
-         JC.current && (clearTimeout(JC.current), JC.current = null), IC(CC), null !== CC && DC && (JC.current = setTimeout((() => {
-           IC(null), JC.current = null
-         }), 5e3))
-       }(0, oC.useEffect)((() => () => {
-         clearTimeout(FC.current), clearTimeout(JC.current)
-       }), []);
-       const mC = (0, oC.useCallback)((() => {
-         uC(!0), BC.e.getOwnedThumbnails(rC).then((CC => {
-           const DC = [],
-             lC = [];
-           for (const oC of CC.thumbnails) oC.rejection ? DC.push({
-             thumbnail: oC,
-             rejection: oC.rejection
- ... (14 more removed lines; see GitHub link above)
+       } = (0, CF.c)(), {
+         isCreating: RF,
+         create: DF
+       } = (0, yF.d)(), [XF, QF] = (0, HF.useState)(null), [mF, IF] = (0, HF.useState)(null), [MF, TF] = (0, HF.useState)(!1);
+       (0, HF.useEffect)((() => {
+         oF || (TF(!1), qF.e.getPublishedGamePreviews(pF, {
+           searchQuery: null,
+           pageNumber: 1,
+           pageSize: 50,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !0,
+           onlyApprovedGames: !1,
+           schematicIdsToExclude: [],
+           gameCategories: [],
+           upAndComing: !1
+         }).then((FF => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L1179-L1195` → after: `L145-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L145-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L145-L147) · [Before (L1179-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L1179-L1195)

```diff
-             text: QC("thumbnail:uploadedAwaitingModeration"),
-             type: "success"
-           }, !0), mC()
-         }))
-       }
- 
-       function GC() {
-         qC.current = Date.now(), FC.current = null;
-         const CC = tC.current;
-         tC.current = null, VC({
-           text: QC("thumbnail:settingThumbnail"),
-           type: "info"
-         }, !1), BC.e.setSchematicThumbnail(rC, AC.schematicId, CC).then((() => {
-           iC.current && (VC({
-             text: QC("thumbnail:thumbnailUpdated"),
-             type: "success"
- ... (1 more removed lines; see GitHub link above)
+             ...FF,
+             results: (0, WF.bb)(FF.results)
+           })
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L1197-L1217` → after: `L149-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L149-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L149-L161) · [Before (L1197-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L1197-L1217)

```diff
-           iC.current && (VC({
-             text: CC.errorMessageForUser ? QC(CC.errorMessageForUser, CC.errorMessageTranslationParams) : QC("thumbnail:failedToSetThumbnail"),
-             type: "error"
-           }, !0), dC(eC.current))
-         }))
-       }
- 
-       function zC(CC) {
-         dC(CC), tC.current = CC;
-         const DC = Date.now() - qC.current;
-         DC >= 1e3 ? GC() : (VC({
-           text: QC("thumbnail:settingThumbnail"),
-           type: "info"
-         }, !1), FC.current || (FC.current = setTimeout((() => {
-           GC()
-         }), 1e3 - DC)))
- ... (5 more removed lines; see GitHub link above)
+           console.error("Failed to get owned published games", FF), TF(!0)
+         })), qF.e.getOwnedUnpublishedGames(pF).then((FF => {
+           IF(FF)
+         })).catch((FF => {
+           console.error("Failed to get owned unpublished games", FF), TF(!0)
+         })))
+       }), [oF, pF]);
+       const LF = null !== XF && null !== mF ? [...XF.results, ...mF] : [],
+         xF = !MF && (null === XF || null === mF),
+         fF = !xF && !MF && 0 === LF.length,
+         aF = !oF && pF.playerHasRank("developer");
+       return (0, OF.jsxs)("div", {
+         className: "StudioPage StudioGameList",
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L1219-L1222` → after: `L163-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L163-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L163-L172) · [Before (L1219-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L1219-L1222)

```diff
-           className: "SectionTitle",
-           children: [QC("thumbnail:gameThumbnail"), MC && (0, EC.jsx)("span", {
-             className: kC()("ThumbnailActionMsg", `ThumbnailActionMsg--${MC.type}`),
-             children: MC.text
+           className: "StudioPageHeader",
+           children: [(0, OF.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: FF("studio:myGames")
+           }), (0, OF.jsxs)(iF.l, {
+             onClick: DF,
+             loading: RF,
+             children: [(0, OF.jsx)(JF.e, {
+               name: "plus"
+             }), " ", FF("homePage:createCustomGame")]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L1224-L1325` → after: `L174-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L174-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L174-L204) · [Before (L1224-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L1224-L1325)

```diff
-         }), (0, EC.jsxs)("div", {
-           className: "SectionBody",
-           children: [xC.length > 0 && (0, EC.jsx)(gC, {
-             rejectedThumbnails: xC,
-             isAcknowledging: jC,
-             onAcknowledge: async function() {
-               SC(!0);
-               const CC = await Promise.allSettled(xC.map((CC => {
-                 let {
-                   thumbnail: DC
-                 } = CC;
-                 return BC.e.deleteSchematicThumbnail(rC, pC(DC))
-               })));
-               if (!iC.current) return;
-               SC(!1);
-               const DC = CC.filter((CC => "rejected" === CC.status));
- ... (86 more removed lines; see GitHub link above)
+         }), xF && (0, OF.jsx)("div", {
+           className: "StudioPageLoader AnimFadeIn",
+           children: (0, OF.jsx)(sF.b, {})
+         }), MF && (0, OF.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: FF("studio:failedToLoadGames")
+         }), fF && (0, OF.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: FF("studio:noGamesYet")
+         }), !xF && !MF && !fF && (0, OF.jsx)(lF.c, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+             header: FF("general:game")
+           }, {
+             key: "status",
+ ... (15 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L1327-L1350` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L206-L207) · [Before (L1327-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L1327-L1350)

```diff
-                 cC && function(CC) {
-                   let {
-                     schematicId: DC,
-                     ownedThumbnailCount: lC,
-                     onThumbnailReady: oC,
-                     onClose: PC
-                   } = CC;
-                   aC.NotificationProvider.showCustomPopup({
-                     body: CC => (0, EC.jsx)(HC, {
-                       schematicId: DC,
-                       ownedThumbnailCount: lC,
-                       onClose: CC,
-                       onThumbnailReady: oC
-                     }),
-                     middleScreenPopupClassName: "SchematicThumbnailPopup",
-                     onClose: PC,
- ... (8 more removed lines; see GitHub link above)
+                 var FF;
+                 FF = pF.schematicId, jF((0, bF.q)((0, tF.c)(FF)))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L1352-L1356` → after: `L209-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L209-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L209-L227) · [Before (L1352-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L1352-L1356)

```diff
-               children: [(0, EC.jsx)(bC.b, {
-                 name: "plus"
-               }), (0, EC.jsx)("div", {
-                 className: "ThumbnailGridItemLabel",
-                 children: QC("thumbnail:uploadThumbnail")
+               children: [(0, OF.jsx)("td", {
+                 children: (0, OF.jsx)(hF.f, {
+                   thumbnail: (0, OF.jsx)(gF.c, {
+                     game: pF
+                   }),
+                   name: pF.name
+                 })
+               }), (0, OF.jsx)("td", {
+                 children: (0, OF.jsx)("span", {
+                   className: vF()("StudioGameListStatusChip", {
+                     StudioGameListStatusChipPublished: "published" === HF,
+                     StudioGameListStatusChipTakenDown: "takenDown" === HF
+                   }),
+                   children: (0, bF.c)(FF, HF)
+                 })
+               }), (0, OF.jsx)("td", {
+ ... (3 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L1411-L1423` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L230-L231) · [Before (L1411-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L1411-L1423)

```diff
-           }), Object.values(DD.p).map((CC => (0, EC.jsx)(oD.e, {
-             id: CC,
-             isSelected: CC === LC,
-             setSelected: XC,
-             disabled: !yC
-           }, CC)))]
-         }), LC === DD.p.CUSTOM && (0, EC.jsx)(aD.e, {
-           folderName: bC,
-           onTexturePackUpdated: XC,
-           disabled: !yC,
-           maxFileSizeMb: 25,
-           packOwner: "customGame"
-         })]
+           }
+         }), aF && (0, OF.jsx)(YF, {})]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L1426` → after: `L234-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L234-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L234-L241) · [Before (L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L1426)

```diff
-     var AD = lC(6237);
+   },
+   6186: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF,
+       f: () => vF
+     });
+     var HF = pF(1759),
+       oF = pF(1429);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L1431-L1433` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L245-L246) · [Before (L1431-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L1431-L1433)

```diff
-         gameCategory: lC,
-         setGameCategory: oC,
-         disabled: aC
+         thumbnail: jF,
+         name: pF
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L1437-L1621` → after: `L249-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L249-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L249-L255) · [Before (L1437-L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L1437-L1621)

```diff
-         className: "GameCategoryPicker",
-         children: [(0, EC.jsx)(iC.g, {
-           label: "worldBuilder:gameCategoryGroup",
-           className: "GameCategoryGroup",
-           disabled: aC,
-           children: (0, EC.jsx)(XC.b, {
-             options: QC.$.map((CC => ({
-               value: CC,
-               label: QC.Z[CC]
-             }))),
-             value: AC,
-             onChange: CC => {
-               CC.value !== AC && oC(QC.V[CC.value][0])
-             }
-           })
-         }), (0, EC.jsx)(iC.g, {
- ... (169 more removed lines; see GitHub link above)
+         className: "StudioTableGameCell",
+         children: [(0, oF.jsx)("div", {
+           className: "StudioTableThumbnail",
+           children: jF
+         }), (0, oF.jsx)("span", {
+           className: "StudioTableGameName",
+           children: pF
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L1628-L1631` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L262) · [Before (L1628-L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L1628-L1631)

```diff
-         schematic: DC,
-         onSchematicUpdate: lC,
-         onClose: oC,
-         inSourceWorld: PC
+         game: jF
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L1633-L1642` → after: `L264-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L264-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L264-L267) · [Before (L1633-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L1633-L1642)

```diff
-       aC.NotificationProvider.showCustomPopup({
-         body: CC => (0, EC.jsx)(cD, {
-           schematic: DC,
-           onSchematicUpdate: lC,
-           onClose: CC,
-           inSourceWorld: PC
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: oC,
-         unlockPointerKey: "schematicPagePopup"
+       return (0, oF.jsx)("img", {
+         className: "StudioTableThumbnailImage",
+         src: (0, HF.k)(jF),
+         alt: ""
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L1646` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L271) · [Before (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L1646)

```diff
-   6101: (CC, DC, lC) => {
+   6179: (FF, jF, pF) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L1650` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L275-L276) · [Before (L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L1650)

```diff
-     var oC = lC(1214),
+     var HF = pF(51),
+       oF = pF(1233),
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L1652-L1659` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L278) · [Before (L1652-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L1652-L1659)

```diff
-       PC = lC(1312),
-       AC = lC(1581),
-       KC = lC(1700),
-       LC = lC(1621),
-       vC = lC(1572),
-       bC = lC(6107),
-       cC = lC(6120),
-       hC = lC(1431);
+       WF = pF(1429);
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L1663-L1665` → after: `L282-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L282-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L282-L286) · [Before (L1663-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L1663-L1665)

```diff
-         editor: DC,
-         className: lC,
-         publishRefusal: oC = null
+         columns: jF,
+         rows: pF,
+         getRowKey: oF,
+         renderRow: tF,
+         className: KF
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L1667-L1695` → after: `L288-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L288-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L288-L294) · [Before (L1667-L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L1667-L1695)

```diff
-       const {
-         t: kC
-       } = (0, PC.E)(), {
-         schematicData: QC,
-         formEnabled: rC,
-         publishFormEnabled: yC,
-         publishSuspendedUntil: iC
-       } = DC, XC = !rC || !yC, RC = (0, cC.i)();
-       return (0, hC.jsxs)("div", {
-         className: aC()("PublishButtonContainer", lC),
-         children: [DC.canEditSourceWorld && (0, hC.jsxs)(KC.f, {
-           onClick: DC.editSourceWorld,
-           disabled: XC,
-           children: [(0, hC.jsx)(AC.b, {
-             name: "edit"
-           }), " ", kC("worldBuilder:editSourceWorld")]
- ... (13 more removed lines; see GitHub link above)
+       return (0, WF.jsxs)("table", {
+         className: vF()("Table", KF),
+         children: [(0, WF.jsx)("thead", {
+           children: (0, WF.jsx)("tr", {
+             children: jF.map((FF => (0, WF.jsx)("th", {
+               children: FF.header
+             }, FF.key)))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L1697-L1725` → after: `L296-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L296-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L296-L299) · [Before (L1697-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L1697-L1725)

```diff
-         }), !0 === QC.gamePublished && (0, hC.jsxs)(hC.Fragment, {
-           children: [(0, hC.jsx)(LC.f, {
-             tooltipInner: (0, hC.jsx)("div", {
-               className: "PublishButtonTooltip",
-               children: kC("worldBuilder:unpublishAsGameDescription")
-             }),
-             children: (0, hC.jsxs)(KC.J, {
-               onClick: DC.unpublishSchematic,
-               disabled: XC,
-               children: [(0, hC.jsx)(AC.b, {
-                 name: "rocket-launch"
-               }), " ", kC("worldBuilder:unpublishAsGame"), " ", (0, hC.jsx)(AC.b, {
-                 name: "info-circle"
-               })]
-             })
-           }), (0, hC.jsxs)(KC.f, {
- ... (13 more removed lines; see GitHub link above)
+         }), (0, WF.jsx)("tbody", {
+           children: pF.map(((FF, jF) => (0, WF.jsx)(HF.Fragment, {
+             children: tF(FF, jF)
+           }, oF(FF))))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L1730-L1977` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/121.js#L304) · [Before (L1730-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/121.js#L1730-L1977)

```diff
-   6143: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => aC
-     });
-     var oC = lC(1321);
-     async function aC(CC) {
-       const DC = await fetch(`${oC.clientSideServerUrls.s3Url}/${CC}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
-       if (404 === DC.status || 403 === DC.status) return null;
-       if (!DC.ok) throw new Error(`Failed to download the texture pack (${DC.status})`);
-       return await DC.json()
-     }
-   },
- ... (232 more removed lines; see GitHub link above)
+   6167: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/122.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/122.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994)

#### 1. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L4-L170` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/122.js#L4) · [Before (L4-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/122.js#L4-L170)

```diff
-   38420: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => LC
-     });
-     var oC = lC(1214),
-       aC = lC.n(oC),
-       PC = lC(81),
-       AC = lC(5633),
-       KC = lC(1431);
- 
-     function LC(CC) {
-       let {
-         locked: DC,
-         children: lC
-       } = CC;
-       const oC = (0, PC.useRef)(null),
- ... (151 more removed lines; see GitHub link above)
+   6171: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L174` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/122.js#L8) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/122.js#L174)

```diff
-     var oC = lC(1214),
+     var HF = pF(1233),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L176-L181` → after: `L10-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L10-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/122.js#L10-L118) · [Before (L176-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/122.js#L176-L181)

```diff
-       PC = lC(5671),
-       AC = lC(1312),
-       KC = lC(1431);
-     const LC = [...PC.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
- 
-     function vC(CC) {
+       vF = pF(1550),
+       WF = pF(1545),
+       tF = pF(5129),
+       KF = pF(121),
+       zF = pF(5176),
+       CF = pF(5159),
+       qF = pF(1429);
+ 
+     function gF(FF) {
+       let {
+         game: jF
+       } = FF;
+       const pF = (0, KF.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         HF = (0, zF.f)(jF, pF),
+         gF = (0, tF.e)(HF),
+         iF = void 0 !== gF.blurhash;
+ ... (93 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L183-L217` → after: `L120-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L120-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/122.js#L120-L146) · [Before (L183-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/122.js#L183-L217)

```diff
-         disabled: DC,
-         hideWrapper: lC
-       } = CC, {
-         t: oC
-       } = (0, AC.E)(), vC = CC.advancedMode ? LC.map((DC => [DC, CC.callbacks[DC]])) : PC.l.map((DC => [DC, CC.callbacks[DC]])), cC = (0, KC.jsx)("div", {
-         className: aC()("PluginsGrid", {
-           SectionBody: !lC
-         }),
-         children: vC.map((CC => {
-           let [lC, oC] = CC;
-           return (0, KC.jsx)(bC, {
-             plugin: lC,
-             callbacks: oC,
-             disabled: DC
-           }, lC)
-         }))
- ... (19 more removed lines; see GitHub link above)
+         playsPerDay: pF,
+         avgPlaytimeMinutes: oF,
+         retention: vF
+       } = null === jF ? fF : (0, gF.i)(jF);
+       return (0, QF.jsxs)(HF.Fragment, {
+         children: [(0, QF.jsx)("td", {
+           children: null !== pF ? (0, gF.b)(pF) : "-"
+         }), (0, QF.jsx)("td", {
+           children: null !== oF ? (0, gF.e)(oF) : "-"
+         }), (0, QF.jsx)("td", {
+           children: null !== vF ? (0, gF.h)(vF) : "-"
+         })]
+       })
+     }
+ 
+     function EF(FF) {
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L220` → after: `L149-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L149-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/122.js#L149-L250) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/122.js#L220)

```diff
-       } = (0, AC.E)(), vC = lC();
+       } = (0, CF.C)(), oF = (0, DF.useNavigatePreserveSearch)(), {
+         userContext: vF,
+         isUserContextUpdating: YF
+       } = (0, iF.c)(), fF = (0, bF.m)(), [dF, nF] = (0, hF.l)(), BF = (AF = dF.get(MF), mF.some((FF => FF.scope === AF)) ? AF : LF);
+       var AF;
+       const UF = function(FF) {
+           return WF.X.includes(FF) ? FF : null
+         }(dF.get(TF)),
+         eF = (0, hF.d)(dF.get(hF.c)),
+         [GF, SF] = (0, HF.useState)(null),
+         [wF, cF] = (0, HF.useState)(!1);
+ 
+       function uF(FF) {
+         nF((jF => {
+           (0, hF.h)(jF, MF, FF.scope === LF ? null : FF.scope), (0, hF.h)(jF, TF, FF.category), (0, hF.k)(jF, FF.page)
+         }))
+ ... (86 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L222-L230` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/122.js#L252) · [Before (L222-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/122.js#L222-L230)

```diff
-         className: aC()("PluginCard", {
-           PluginCardEnabled: vC,
-           PluginCardDisabledForm: PC
-         }),
-         "data-pad-focusable": !0,
-         "aria-disabled": PC || void 0,
-         onClick: () => {
-           PC || oC(!vC)
-         },
+         className: "StudioPage StudioLeaderboard",
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L232-L235` → after: `L254-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L254-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/122.js#L254-L257) · [Before (L232-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/122.js#L232-L235)

```diff
-           className: "PluginCardIcon",
-           children: (0, KC.jsx)("img", {
-             src: `/textures/games/classic/customGames/${DC}.png`,
-             alt: DC
+           className: "StudioPageHeader",
+           children: (0, QF.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: pF("studio:leaderboard")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L238-L241` → after: `L260-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L260-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/122.js#L260-L264) · [Before (L238-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/122.js#L238-L241)

```diff
-           className: "PluginCardBody",
-           children: [(0, KC.jsx)("div", {
-             className: "PluginCardTitle",
-             children: LC(cC[DC])
+           className: "StudioLeaderboardBanner",
+           children: [!PF && (0, QF.jsx)("div", {
+             children: pF("studio:leaderboardBanner")
+           }), PF && (0, QF.jsx)("div", {
+             children: pF("studio:leaderboardDormantBanner")
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L243-L244` → after: `L266-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L266-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/122.js#L266-L268) · [Before (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/122.js#L243-L244)

```diff
-             className: "PluginCardDescription",
-             children: LC(hC[DC])
+             children: pF("studio:leaderboardMetricsBanner", {
+               days: xF
+             })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L247-L248` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/122.js#L417-L418) · [Before (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/122.js#L247-L248)

```diff
-           className: "PluginCardToggleLabel",
-           children: LC(vC ? "general:on" : "general:off")
+           className: "StudioTableGameName",
+           children: pF
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L253-L271` → after: `L439-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L439-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/122.js#L439-L444) · [Before (L253-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/122.js#L253-L271)

```diff
-         fallDamage: "classic:enableFallDamage",
-         tpRequests: "classic:enableTpRequests",
-         spawnProtection: "classic:enableSpawnProtection",
-         spawnReset: "classic:enableSpawnReset",
-         smpMarketplace: "classic:enableSmpMarketplace",
-         survivalGuns: "classic:enableSurvivalGuns",
-         dayNight: "classic:enableDayNight"
-       },
-       hC = {
-         fallDamage: "classic:enableFallDamageDescription",
-         tpRequests: "classic:enableTpRequestsDescription",
-         spawnProtection: "classic:enableSpawnProtectionDescription",
-         spawnReset: "classic:enableSpawnResetDescription",
-         smpMarketplace: "classic:enableSmpMarketplaceDescription",
-         survivalGuns: "classic:enableSurvivalGunsDescription",
-         dayNight: "classic:enableDayNightDescription"
- ... (3 more removed lines; see GitHub link above)
+       1: pF(7704),
+       2: pF(7713),
+       3: pF(7722)
+     }
+   },
+   6179: (FF, jF, pF) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L273-L274` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/122.js#L446) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/122.js#L273-L274)

```diff
-       e: () => vC,
-       g: () => bC
+       c: () => tF
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L276-L277` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/122.js#L448-L449) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/122.js#L276-L277)

```diff
-     lC(81);
-     var oC = lC(1214),
+     var HF = pF(51),
+       oF = pF(1233),
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L279-L316` → after: `L451-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L451-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/122.js#L451-L472) · [Before (L279-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/122.js#L279-L316)

```diff
-       PC = lC(5671),
-       AC = lC(368),
-       KC = lC(1312),
-       LC = lC(1431);
- 
-     function vC(CC) {
-       let {
-         value: DC,
-         onChange: lC,
-         showAll: oC,
-         disabled: vC = !1
-       } = CC;
-       const {
-         t: bC
-       } = (0, KC.E)();
-       return (0, LC.jsxs)("div", {
- ... (22 more removed lines; see GitHub link above)
+       WF = pF(1429);
+ 
+     function tF(FF) {
+       let {
+         columns: jF,
+         rows: pF,
+         getRowKey: oF,
+         renderRow: tF,
+         className: KF
+       } = FF;
+       return (0, WF.jsxs)("table", {
+         className: vF()("Table", KF),
+         children: [(0, WF.jsx)("thead", {
+           children: (0, WF.jsx)("tr", {
+             children: jF.map((FF => (0, WF.jsx)("th", {
+               children: FF.header
+ ... (6 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L320-L361` → after: `L476-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L476-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/122.js#L476-L486) · [Before (L320-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/122.js#L320-L361)

```diff
- 
-     function bC(CC) {
-       let {
-         mapTypes: DC,
-         value: lC,
-         onChange: oC,
-         showAll: vC,
-         disabled: bC = !1,
-         children: cC
-       } = CC;
-       const {
-         t: hC
-       } = (0, KC.E)();
-       return (0, LC.jsxs)("div", {
-         className: aC()("BloxdForm MapTypeForm", {
-           BasicOptions: !vC
- ... (26 more removed lines; see GitHub link above)
+   },
+   6167: () => {},
+   7704: FF => {
+     FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
+   },
+   7713: FF => {
+     FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
+   },
+   7722: FF => {
+     FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/123.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/123.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L4-L19` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L4) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L4-L19)

```diff
-   6137: (CC, DC) => {
-     DC.b = function(CC, DC) {
-       if (CC && DC) {
-         var lC = Array.isArray(DC) ? DC : DC.split(","),
-           oC = CC.name || "",
-           aC = (CC.type || "").toLowerCase(),
-           PC = aC.replace(/\/.*$/, "");
-         return lC.some((function(CC) {
-           var DC = CC.trim().toLowerCase();
-           return "." === DC.charAt(0) ? oC.toLowerCase().endsWith(DC) : DC.endsWith("/*") ? PC === DC.replace(/\/.*$/, "") : aC === DC
-         }))
-       }
-       return !0
-     }
-   },
-   6126: (CC, DC, lC) => {
+   6171: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L21` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L6) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L21)

```diff
-       d: () => kD
+       c: () => gF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L23-L71` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L8-L16) · [Before (L23-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L23-L71)

```diff
-     var oC = lC(81),
-       aC = lC(6128),
-       PC = lC.n(aC);
- 
-     function AC(CC, DC, lC, oC) {
-       return new(lC || (lC = Promise))((function(aC, PC) {
-         function AC(CC) {
-           try {
-             LC(oC.next(CC))
-           } catch (DC) {
-             PC(DC)
-           }
-         }
- 
-         function KC(CC) {
-           try {
- ... (33 more removed lines; see GitHub link above)
+     var HF = pF(1233),
+       oF = pF.n(HF),
+       vF = pF(1550),
+       WF = pF(1545),
+       tF = pF(5129),
+       KF = pF(121),
+       zF = pF(5176),
+       CF = pF(5159),
+       qF = pF(1429);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L73-L128` → after: `L18-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L18-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L18-L44) · [Before (L73-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L73-L128)

```diff
-       function KC(KC) {
-         return function(LC) {
-           return function(KC) {
-             if (lC) throw new TypeError("Generator is already executing.");
-             for (; PC && (PC = 0, KC[0] && (AC = 0)), AC;) try {
-               if (lC = 1, oC && (aC = 2 & KC[0] ? oC.return : KC[0] ? oC.throw || ((aC = oC.return) && aC.call(oC), 0) : oC.next) && !(aC = aC.call(oC, KC[1])).done) return aC;
-               switch (oC = 0, aC && (KC = [2 & KC[0], aC.value]), KC[0]) {
-                 case 0:
-                 case 1:
-                   aC = KC;
-                   break;
-                 case 4:
-                   return AC.label++, {
-                     value: KC[1],
-                     done: !1
-                   };
- ... (40 more removed lines; see GitHub link above)
+     function gF(FF) {
+       let {
+         game: jF
+       } = FF;
+       const pF = (0, KF.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         HF = (0, zF.f)(jF, pF),
+         gF = (0, tF.e)(HF),
+         iF = void 0 !== gF.blurhash;
+       return (0, qF.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [gF.isLoading && !iF && (0, qF.jsx)(WF.b, {
+           loaderType: "Secondary"
+         }), !gF.failed && (null !== gF.src || iF) && (0, qF.jsx)("div", {
+           className: oF()("SchematicImage", CF.g, {
+             SchematicImageFadeIn: gF.fadeIn && !iF
+           }),
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L130` → after: `L46-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L46-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L46-L63) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L130)

```diff
-     Object.create;
+   },
+   6306: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => ZF
+     });
+     var HF = pF(51),
+       oF = pF(1233),
+       vF = pF.n(oF),
+       WF = pF(6240),
+       tF = pF(1545),
+       KF = pF(1314),
+       zF = pF(4687),
+       CF = pF(4850),
+       qF = pF(1550),
+       gF = pF(4696),
+       iF = pF(6312),
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L132-L144` → after: `L65-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L65-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L65-L77) · [Before (L132-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L132-L144)

```diff
-     function LC(CC, DC) {
-       var lC = "function" === typeof Symbol && CC[Symbol.iterator];
-       if (!lC) return CC;
-       var oC, aC, PC = lC.call(CC),
-         AC = [];
-       try {
-         for (;
-           (void 0 === DC || DC-- > 0) && !(oC = PC.next()).done;) AC.push(oC.value)
-       } catch (KC) {
-         aC = {
-           error: KC
-         }
-       } finally {
+     function ZF(FF) {
+       let {
+         folderName: jF,
+         onTexturePackUpdated: oF,
+         disabled: ZF = !1,
+         maxFileSizeMb: yF,
+         packOwner: JF
+       } = FF;
+       const {
+         t: RF
+       } = (0, KF.C)(), [DF, hF] = (0, HF.useState)(!1), [bF, OF] = (0, HF.useState)(null), [YF, XF] = (0, HF.useState)(null), QF = (0, HF.useRef)(null);
+       async function mF(FF) {
+         hF(!0);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L146` → after: `L79-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L79-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L79-L109) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L146)

```diff
-           oC && !oC.done && (lC = PC.return) && lC.call(PC)
+           const jF = await (0, zF.k)(FF);
+           if ("customGame" === JF && (0, CF.i)(jF)) return void OF(RF(CF.e));
+           if (void 0 !== yF) {
+             const FF = JSON.stringify(jF).length / 1048576;
+             if (FF > yF) return void OF(RF("customTexturePack:packTooBig", {
+               size: FF.toFixed(1),
+               max: yF
+             }))
+           }
+           OF(null), XF(null), oF(jF), QF.current = jF,
+             function(FF, jF) {
+               const HF = FF.modelOverrides;
+               HF && Promise.all([pF.e(248), pF.e(247)]).then((() => pF(36237))).then((pF => {
+                 let {
+                   packDisplayName: oF,
+                   refusedPackModels: vF,
+ ... (15 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L148-L255` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L111) · [Before (L148-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L148-L255)

```diff
-           if (aC) throw aC.error
-         }
-       }
-       return AC
-     }
- 
-     function vC(CC, DC, lC) {
-       if (lC || 2 === arguments.length)
-         for (var oC, aC = 0, PC = DC.length; aC < PC; aC++) !oC && aC in DC || (oC || (oC = Array.prototype.slice.call(DC, 0, aC)), oC[aC] = DC[aC]);
-       return CC.concat(oC || Array.prototype.slice.call(DC))
-     }
-     Object.create;
-     "function" === typeof SuppressedError && SuppressedError;
-     var bC = new Map([
-       ["aac", "audio/aac"],
-       ["abw", "application/x-abiword"],
- ... (92 more removed lines; see GitHub link above)
+           hF(!1)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L268-L273` → after: `L114-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L114-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L114-L184) · [Before (L268-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L268-L273)

```diff
-       return lC
-     }
-     var hC = [".DS_Store", "Thumbs.db"];
- 
-     function kC(CC) {
-       return "object" === typeof CC && null !== CC
+       const {
+         getRootProps: IF,
+         getInputProps: MF,
+         isDragActive: TF,
+         open: LF
+       } = (0, WF.d)({
+         onDrop: mF,
+         noClick: !0,
+         noKeyboard: !0,
+         useFsAccessApi: !1,
+         disabled: ZF
+       });
+       return (0, sF.jsxs)("div", {
+         className: "CustomTexturePackContainer",
+         children: [(0, sF.jsxs)("div", {
+           className: "CustomTextureWarning",
+ ... (55 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L276-L279` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L199-L200) · [Before (L276-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L276-L279)

```diff
-     function QC(CC) {
-       return XC(CC.target.files).map((function(CC) {
-         return cC(CC)
-       }))
+     function zF() {
+       return !(0, WF.isMobile)()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L283-L313` → after: `L204-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L204-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L204-L222) · [Before (L283-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L283-L313)

```diff
-       return AC(this, void 0, void 0, (function() {
-         return KC(this, (function(DC) {
-           switch (DC.label) {
-             case 0:
-               return [4, Promise.all(CC.map((function(CC) {
-                 return CC.getFile()
-               })))];
-             case 1:
-               return [2, DC.sent().map((function(CC) {
-                 return cC(CC)
-               }))]
-           }
-         }))
-       }))
-     }
- 
- ... (15 more removed lines; see GitHub link above)
+       let {
+         disabled: jF,
+         openFolderPicker: pF,
+         onFiles: WF
+       } = FF;
+       const {
+         t: CF
+       } = (0, vF.C)(), qF = (0, HF.useRef)(null);
+       return (0, KF.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, KF.jsx)("input", {
+           ref: qF,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L315-L316` → after: `L224-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L224-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L224-L235) · [Before (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L315-L316)

```diff
-         }))
-       }))
+         }), zF() && (0, KF.jsx)(oF.f, {
+           disabled: jF,
+           onClick: pF,
+           children: CF("general:chooseFolder")
+         }), (0, KF.jsx)(oF.f, {
+           disabled: jF,
+           onClick: () => {
+             (0, tF.f)(qF.current)
+           },
+           children: CF("general:chooseZip")
+         })]
+       })
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L320-L322` → after: `L258-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L258-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L258-L301) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L320-L322)

```diff
-       return CC.filter((function(CC) {
-         return -1 === hC.indexOf(CC.name)
-       }))
+       let {
+         label: jF,
+         onClick: pF,
+         checked: HF,
+         circleInfoText: oF,
+         className: tF,
+         disabled: KF,
+         note: CF
+       } = FF;
+       return (0, iF.jsxs)("div", {
+         "aria-disabled": KF || void 0,
+         "data-pad-focusable": !0,
+         className: zF()("SettingBox CheckboxContainer", {
+           [tF]: tF,
+           SettingBoxDisabled: KF
+         }),
+ ... (28 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L326-L331` → after: `L305-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L305-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L305-L372) · [Before (L326-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L326-L331)

```diff
-       if (null === CC) return [];
-       for (var DC = [], lC = 0; lC < CC.length; lC++) {
-         var oC = CC[lC];
-         DC.push(oC)
-       }
-       return DC
+       let {
+         name: jF,
+         onChange: pF,
+         min: oF,
+         max: vF,
+         step: tF,
+         initValue: KF,
+         circleInfoText: CF,
+         format: qF,
+         className: gF,
+         padStep: lF,
+         disabled: sF = !1,
+         selectableMax: ZF,
+         cappedNote: yF,
+         note: RF,
+         onChangeComplete: DF,
+ ... (52 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L335-L337` → after: `L377-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L377-L378) · [Before (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L335-L337)

```diff
-       if ("function" !== typeof CC.webkitGetAsEntry) return xC(CC);
-       var DC = CC.webkitGetAsEntry();
-       return DC && DC.isDirectory ? wC(DC) : xC(CC)
+       var jF;
+       return (null !== (jF = String(FF).split(".")[1]) && void 0 !== jF ? jF : "").length
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L341-L343` → after: `L382-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L382-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L382-L500) · [Before (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L341-L343)

```diff
-       return CC.reduce((function(CC, DC) {
-         return vC(vC([], LC(CC), !1), LC(Array.isArray(DC) ? EC(DC) : [DC]), !1)
-       }), [])
+       let {
+         value: jF,
+         min: pF,
+         max: vF,
+         step: WF,
+         onChange: tF,
+         orientation: KF,
+         reverse: zF,
+         setIsChanging: CF,
+         tooltip: qF,
+         labels: lF,
+         handleLabel: sF,
+         format: JF,
+         onChangeStart: RF,
+         onChangeComplete: DF,
+         padStep: hF,
+ ... (103 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L345-L350` → after: `L502-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L502-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L502-L511) · [Before (L345-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L345-L350)

```diff
- 
-     function xC(CC) {
-       var DC = CC.getAsFile();
-       if (!DC) return Promise.reject("".concat(CC, " is not a File"));
-       var lC = cC(DC);
-       return Promise.resolve(lC)
+     async function RF() {
+       const FF = CF.NotificationProvider.showPromptPopup({
+         title: "settingsMenu:reloadPagePopupTitle",
+         subtitle: "settingsMenu:reloadPagePopupSubtitle",
+         confirmText: "settingsMenu:reloadPagePopupConfirm",
+         confirmTooltip: "",
+         cancelText: "general:cancel",
+         cancelTooltip: ""
+       });
+       !0 === await FF.getResult() && (0, qF.reloadBloxd)()
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L354-L358` → after: `L515-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L515-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L515-L536) · [Before (L354-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L354-L358)

```diff
-       return AC(this, void 0, void 0, (function() {
-         return KC(this, (function(DC) {
-           return [2, CC.isDirectory ? wC(CC) : uC(CC)]
-         }))
-       }))
+       let {
+         label: jF,
+         options: pF,
+         value: HF,
+         onChange: oF,
+         circleInfoText: vF
+       } = FF;
+       return (0, iF.jsxs)("div", {
+         className: "SettingBox SegmentedSettingRow",
+         children: [(0, iF.jsxs)("div", {
+           className: "SliderText",
+           children: [jF, vF && (0, iF.jsx)(WF.b, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: vF
+           })]
+         }), (0, iF.jsx)(tF.c, {
+ ... (6 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L362-L391` → after: `L559-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L559-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L559-L571) · [Before (L362-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L362-L391)

```diff
-       var DC = CC.createReader();
-       return new Promise((function(CC, lC) {
-         var oC = [];
-         ! function aC() {
-           var PC = this;
-           DC.readEntries((function(DC) {
-             return AC(PC, void 0, void 0, (function() {
-               var PC, AC, LC;
-               return KC(this, (function(KC) {
-                 switch (KC.label) {
-                   case 0:
-                     if (DC.length) return [3, 5];
-                     KC.label = 1;
-                   case 1:
-                     return KC.trys.push([1, 3, , 4]), [4, Promise.all(oC)];
-                   case 2:
- ... (14 more removed lines; see GitHub link above)
+       var jF;
+       let {
+         setApplySettingsCallback: pF
+       } = FF;
+       const [, WF] = (0, vF.useReducer)((FF => FF + 1), 0), tF = (0, vF.useRef)(!1), KF = (0, vF.useRef)(null);
+ 
+       function ZF(FF, jF) {
+         zF.d.setFromJson(FF, "player");
+         const HF = zF.d.saveTexturePack();
+         if (iF.G) {
+           const FF = zF.d.toJson();
+           HF.then((jF => {
+             jF && (0, lF.e)(FF)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L393-L429` → after: `L573-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L573-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L573-L574) · [Before (L393-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L393-L429)

```diff
-         }()
-       }))
-     }
- 
-     function uC(CC) {
-       return AC(this, void 0, void 0, (function() {
-         return KC(this, (function(DC) {
-           return [2, new Promise((function(DC, lC) {
-             CC.file((function(lC) {
-               var oC = cC(lC, CC.fullPath);
-               DC(oC)
-             }), (function(CC) {
-               lC(CC)
-             }))
-           }))]
-         }))
- ... (21 more removed lines; see GitHub link above)
+         } else tF.current ||= jF, KF.current !== zF.d.getId() || zF.d.getId() === oF.r.CUSTOM && tF.current ? pF((() => qF.j)) : pF(null);
+         WF()
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L431` → after: `L576-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L576-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L576-L615) · [Before (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L431)

```diff
-       return lC
+       async function JF(FF) {
+         if (zF.d.getId() !== FF.metaData.id) {
+           if (zF.d.getId() === oF.r.CUSTOM && zF.d.getFromFolderName()) {
+             const FF = CF.NotificationProvider.showPromptPopup({
+               title: "settingsMenu:loseChangesTitle",
+               subtitle: "settingsMenu:loseChangesSubtitle",
+               confirmText: "general:continue",
+               destructive: !0,
+               confirmTooltip: "",
+               cancelText: "general:cancel",
+               cancelTooltip: ""
+             });
+             if (!0 !== await FF.getResult()) return
+           }
+           ZF(FF, !1)
+         }
+ ... (24 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L435-L440` → after: `L619-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L619-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L619-L631) · [Before (L435-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L435-L440)

```diff
-       for (var DC = 1; DC < arguments.length; DC++) {
-         var lC = null != arguments[DC] ? arguments[DC] : {};
-         DC % 2 ? BC(Object(lC), !0).forEach((function(DC) {
-           ZC(CC, DC, lC[DC])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(CC, Object.getOwnPropertyDescriptors(lC)) : BC(Object(lC)).forEach((function(DC) {
-           Object.defineProperty(CC, DC, Object.getOwnPropertyDescriptor(lC, DC))
+       let {
+         id: jF,
+         isSelected: pF,
+         setSelected: WF,
+         disabled: zF = !1
+       } = FF;
+       const [CF, qF] = (0, vF.useState)(!0), [gF, iF] = (0, vF.useState)(""), [lF, ZF] = (0, vF.useState)(""), [yF, JF] = (0, vF.useState)(""), RF = (0, vF.useRef)({});
+       return (0, vF.useEffect)((() => {
+         (0, HF.j)(jF).then((FF => {
+           var jF;
+           FF && (RF.current = FF, qF(!1), iF(RF.current.metaData.name), ZF(RF.current.metaData.author), JF(null !== (jF = RF.current.metaData.previewImage) && void 0 !== jF ? jF : ""))
+         })).catch((FF => {
+           console.warn(`Failed to fetch texture pack ${jF}`, FF)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L442-L472` → after: `L633-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L633-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L633-L647) · [Before (L442-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L442-L472)

```diff
-       }
-       return CC
-     }
- 
-     function ZC(CC, DC, lC) {
-       return DC in CC ? Object.defineProperty(CC, DC, {
-         value: lC,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : CC[DC] = lC, CC
-     }
- 
-     function UC(CC, DC) {
-       return function(CC) {
-         if (Array.isArray(CC)) return CC
- ... (15 more removed lines; see GitHub link above)
+       }), [jF]), (0, sF.jsxs)("div", {
+         "data-pad-focusable": !0,
+         "aria-disabled": zF || void 0,
+         className: tF()("TexturePack", {
+           Selected: pF,
+           Custom: jF === oF.r.CUSTOM,
+           Disabled: zF
+         }),
+         onClick: () => {
+           CF || zF || WF(RF.current)
+         },
+         children: [(0, sF.jsx)("div", {
+           className: "TexturePackBg",
+           style: {
+             backgroundImage: yF ? `url(${yF})` : void 0
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L474-L492` → after: `L649-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L649-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L649-L659) · [Before (L474-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L474-L492)

```diff
-         }
-         return PC
-       }(CC, DC) || TC(CC, DC) || function() {
-         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
- 
-     function TC(CC, DC) {
-       if (CC) {
-         if ("string" === typeof CC) return dC(CC, DC);
-         var lC = Object.prototype.toString.call(CC).slice(8, -1);
-         return "Object" === lC && CC.constructor && (lC = CC.constructor.name), "Map" === lC || "Set" === lC ? Array.from(CC) : "Arguments" === lC || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(lC) ? dC(CC, DC) : void 0
-       }
-     }
- 
-     function dC(CC, DC) {
- ... (3 more removed lines; see GitHub link above)
+         }), CF && (0, sF.jsx)("div", {
+           className: "TexturePackName",
+           children: (0, sF.jsx)(KF.b, {})
+         }), !CF && gF && (0, sF.jsx)("div", {
+           className: "TexturePackName",
+           children: gF
+         }), !CF && lF && (0, sF.jsx)("div", {
+           className: "TexturePackAuthor",
+           children: lF
+         })]
+       })
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L494-L521` → after: `L661-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L661-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L661-L669) · [Before (L494-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L494-L521)

```diff
-     var MC = "file-invalid-type",
-       IC = "file-too-large",
-       eC = "file-too-small",
-       qC = "too-many-files",
-       tC = function(CC) {
-         CC = Array.isArray(CC) && 1 === CC.length ? CC[0] : CC;
-         var DC = Array.isArray(CC) ? "one of ".concat(CC.join(", ")) : CC;
-         return {
-           code: MC,
-           message: "File type must be ".concat(DC)
-         }
-       },
-       FC = function(CC) {
-         return {
-           code: IC,
-           message: "File is larger than ".concat(CC, " ").concat(1 === CC ? "byte" : "bytes")
- ... (12 more removed lines; see GitHub link above)
+   },
+   6312: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => tF,
+       e: () => WF,
+       g: () => vF
+     });
+     var HF = pF(4103);
+     const oF = [FF => FF.strict ? "strict" : "nonStrict", FF => FF.program];
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L524-L536` → after: `L672-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L672-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L672-L675) · [Before (L524-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L524-L536)

```diff
-       var lC = "application/x-moz-file" === CC.type || (0, jC.b)(CC, DC);
-       return [lC, lC ? null : tC(DC)]
-     }
- 
-     function HC(CC, DC, lC) {
-       if (WC(CC.size))
-         if (WC(DC) && WC(lC)) {
-           if (CC.size > lC) return [!1, FC(lC)];
-           if (CC.size < DC) return [!1, JC(DC)]
-         } else {
-           if (WC(DC) && CC.size < DC) return [!1, JC(DC)];
-           if (WC(lC) && CC.size > lC) return [!1, FC(lC)]
-         } return [!0, null]
+       let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const HF = {};
+       for (const oF in pF) HF[oF] = `\0${oF}\0`;
+       return FF(jF, HF).replace(/\0(\w+)\0/g, ((FF, jF) => pF[jF]))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L540` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L679) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L540)

```diff
-       return void 0 !== CC && null !== CC
+       return null === FF.file ? null : FF.line > 0 ? `${FF.file}:${FF.line}` : FF.file
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L544` → after: `L683-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L683-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L683-L686) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L544)

```diff
-       return "function" === typeof CC.isPropagationStopped ? CC.isPropagationStopped() : "undefined" !== typeof CC.cancelBubble && CC.cancelBubble
+       const jF = new Map(FF.map((FF => [KF(FF).join("."), FF])));
+       if (0 === jF.size) return [];
+       const pF = CF([...jF.values()]);
+       return 0 === pF[0].length ? [] : pF
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L548-L550` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L690) · [Before (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L548-L550)

```diff
-       return CC.dataTransfer ? Array.prototype.some.call(CC.dataTransfer.types, (function(CC) {
-         return "Files" === CC || "application/x-moz-file" === CC
-       })) : !!CC.target && !!CC.target.files
+       return oF.map((jF => jF(FF)))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L554-L563` → after: `L695-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L695-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L695-L703) · [Before (L554-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L554-L563)

```diff
-       CC.preventDefault()
-     }
- 
-     function gC() {
-       for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
-       return function(CC) {
-         for (var lC = arguments.length, oC = new Array(lC > 1 ? lC - 1 : 0), aC = 1; aC < lC; aC++) oC[aC - 1] = arguments[aC];
-         return DC.some((function(DC) {
-           return !mC(CC) && DC && DC.apply(void 0, [CC].concat(oC)), mC(CC)
-         }))
+       const jF = oF.map((jF => new Set(FF.map(jF)))),
+         pF = jF.reduce(((FF, jF) => FF * jF.size), 1),
+         HF = jF.every(((FF, jF) => 1 === FF.size || FF.size === zF[jF]));
+       if (pF === FF.length && HF) return [oF.filter(((FF, pF) => 1 === jF[pF].size)).map((jF => jF(FF[0])))];
+       let vF = null;
+       for (let WF = 0; WF < oF.length; WF++) {
+         if (1 === jF[WF].size) continue;
+         const pF = qF(FF, oF[WF]).flatMap(CF);
+         (null === vF || pF.length < vF.length) && (vF = pF)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L565-L612` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L705) · [Before (L565-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L565-L612)

```diff
-     }
- 
-     function zC(CC) {
-       return "audio/*" === CC || "video/*" === CC || "image/*" === CC || "text/*" === CC || /\w+\/[-+.\w]+/g.test(CC)
-     }
- 
-     function YC(CC) {
-       return /^.*\.[\w]+$/.test(CC)
-     }
-     var NC = ["children"],
-       pC = ["open"],
-       CD = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
-       DD = ["refKey", "onChange", "onClick"];
- 
-     function lD(CC) {
-       return function(CC) {
- ... (32 more removed lines; see GitHub link above)
+       return vF
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L616-L619` → after: `L709-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L709-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L709-L713) · [Before (L616-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L616-L619)

```diff
-       if (CC) {
-         if ("string" === typeof CC) return PD(CC, DC);
-         var lC = Object.prototype.toString.call(CC).slice(8, -1);
-         return "Object" === lC && CC.constructor && (lC = CC.constructor.name), "Map" === lC || "Set" === lC ? Array.from(CC) : "Arguments" === lC || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(lC) ? PD(CC, DC) : void 0
+       const pF = new Map;
+       for (const oF of FF) {
+         var HF;
+         const FF = jF(oF);
+         pF.set(FF, [...null !== (HF = pF.get(FF)) && void 0 !== HF ? HF : [], oF])
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L622` → after: `L717-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L717-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L717-L749) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L622)

```diff
- 
+   },
+   6299: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => vF,
+       i: () => WF
+     });
+     var HF = pF(51);
+     const oF = new WeakMap,
+       vF = FF => {
+         var jF;
+         const pF = FF.closest("[data-pad-slider]");
+         return pF && null !== (jF = oF.get(pF)) && void 0 !== jF ? jF : null
+       },
+       WF = (FF, jF) => {
+         const pF = (0, HF.useRef)(jF);
+         pF.current = jF, (0, HF.useEffect)((() => {
+ ... (17 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L624-L626` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L751) · [Before (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L624-L626)

```diff
-       (null == DC || DC > CC.length) && (DC = CC.length);
-       for (var lC = 0, oC = new Array(DC); lC < DC; lC++) oC[lC] = CC[lC];
-       return oC
+       return WF(FF, jF)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L630-L637` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L755) · [Before (L630-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L630-L637)

```diff
-       var lC = Object.keys(CC);
-       if (Object.getOwnPropertySymbols) {
-         var oC = Object.getOwnPropertySymbols(CC);
-         DC && (oC = oC.filter((function(DC) {
-           return Object.getOwnPropertyDescriptor(CC, DC).enumerable
-         }))), lC.push.apply(lC, oC)
-       }
-       return lC
+       return WF(vF(FF), vF(jF))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L641-L647` → after: `L759-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L759-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L759-L768) · [Before (L641-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L641-L647)

```diff
-       for (var DC = 1; DC < arguments.length; DC++) {
-         var lC = null != arguments[DC] ? arguments[DC] : {};
-         DC % 2 ? AD(Object(lC), !0).forEach((function(DC) {
-           LD(CC, DC, lC[DC])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(CC, Object.getOwnPropertyDescriptors(lC)) : AD(Object(lC)).forEach((function(DC) {
-           Object.defineProperty(CC, DC, Object.getOwnPropertyDescriptor(lC, DC))
-         }))
+       var jF, pF, HF, oF, vF;
+       return {
+         textureOverrides: null !== (jF = FF.textureOverrides) && void 0 !== jF ? jF : {},
+         modelOverrides: null !== (pF = FF.modelOverrides) && void 0 !== pF ? pF : {},
+         skyBoxes: null !== (HF = FF.skyBoxes) && void 0 !== HF ? HF : {},
+         customCss: null !== (oF = FF.customCss) && void 0 !== oF ? oF : {
+           fontFaces: [],
+           classStyles: {}
+         },
+         animations: null !== (vF = FF.animations) && void 0 !== vF ? vF : {}
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L662-L1076` → after: `L773-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L773-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L773-L778) · [Before (L662-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L662-L1076)

```diff
-       if (null == CC) return {};
-       var lC, oC, aC = function(CC, DC) {
-         if (null == CC) return {};
-         var lC, oC, aC = {},
-           PC = Object.keys(CC);
-         for (oC = 0; oC < PC.length; oC++) lC = PC[oC], DC.indexOf(lC) >= 0 || (aC[lC] = CC[lC]);
-         return aC
-       }(CC, DC);
-       if (Object.getOwnPropertySymbols) {
-         var PC = Object.getOwnPropertySymbols(CC);
-         for (oC = 0; oC < PC.length; oC++) lC = PC[oC], DC.indexOf(lC) >= 0 || Object.prototype.propertyIsEnumerable.call(CC, lC) && (aC[lC] = CC[lC])
-       }
-       return aC
-     }
-     var bD = (0, oC.forwardRef)((function(CC, DC) {
-       var lC = CC.children,
- ... (399 more removed lines; see GitHub link above)
+       if (FF === jF) return !0;
+       if ("object" !== typeof FF || "object" !== typeof jF || null === FF || null === jF || Array.isArray(FF) !== Array.isArray(jF)) return !1;
+       const pF = FF,
+         HF = jF,
+         oF = Object.keys(pF);
+       return oF.length === Object.keys(HF).length && oF.every((FF => Object.prototype.hasOwnProperty.call(HF, FF) && WF(pF[FF], HF[FF])))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L1079-L1111` → after: `L794-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L794-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L794-L796) · [Before (L1079-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L1079-L1111)

```diff
-     function QD(CC, DC) {
-       switch (DC.type) {
-         case "focus":
-           return KD(KD({}, CC), {}, {
-             WJ: !0
-           });
-         case "blur":
-           return KD(KD({}, CC), {}, {
-             WJ: !1
-           });
-         case "openDialog":
-           return KD(KD({}, hD), {}, {
-             isFileDialogActive: !0
-           });
-         case "closeDialog":
-           return KD(KD({}, CC), {}, {
- ... (17 more removed lines; see GitHub link above)
+     function WF(FF) {
+       vF = {
+         pack: FF.metaData.id === HF.e ? null : FF
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L1115` → after: `L800-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L800-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/123.js#L800-L802) · [Before (L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/123.js#L1115)

```diff
-     function rD() {}
+     function tF(FF) {
+       return !(null === vF || !(0, oF.d)(vF.pack, FF)) && (vF = null, !0)
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/124.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/124.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851)

#### 1. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L4-L35` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L4-L17) · [Before (L4-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L4-L35)

```diff
-   6162: (CC, DC, lC) => {
-     function oC(CC) {
-       return oC = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(CC) {
-         return typeof CC
-       } : function(CC) {
-         return CC && "function" == typeof Symbol && CC.constructor === Symbol && CC !== Symbol.prototype ? "symbol" : typeof CC
-       }, oC(CC)
-     }
-     Object.defineProperty(DC, "__esModule", {
-       value: !0
-     }), DC.default = void 0;
-     var aC = cC(lC(1214)),
-       PC = function(CC, DC) {
-         if (!DC && CC && CC.__esModule) return CC;
-         if (null === CC || "object" !== oC(CC) && "function" !== typeof CC) return {
-           default: CC
- ... (16 more removed lines; see GitHub link above)
+   6203: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => qF,
+       d: () => CF,
+       f: () => gF
+     });
+     pF(6207);
+     var HF = pF(1314),
+       oF = pF(1233),
+       vF = pF.n(oF),
+       WF = pF(1587),
+       tF = (pF(51), pF(5463)),
+       KF = pF(1550),
+       zF = pF(1429);
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L38-L43` → after: `L20-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L20-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L20-L51) · [Before (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L38-L43)

```diff
-       if ("function" !== typeof WeakMap) return null;
-       var DC = new WeakMap,
-         lC = new WeakMap;
-       return (bC = function(CC) {
-         return CC ? lC : DC
-       })(CC)
+       let {
+         children: jF,
+         label: pF,
+         className: oF,
+         circleInfoText: tF,
+         disabled: CF,
+         onLabelClick: qF
+       } = FF;
+       const {
+         t: gF
+       } = (0, HF.C)(), iF = (0, zF.jsxs)("div", {
+         className: vF()("Label", {
+           ClickableLabel: void 0 !== qF
+         }),
+         onClick: qF,
+         children: [gF(pF), tF && (0, zF.jsx)(KF.e, {
+ ... (16 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L47-L49` → after: `L55-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L55-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L55-L74) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L47-L49)

```diff
-       return CC && CC.__esModule ? CC : {
-         default: CC
-       }
+       let {
+         checked: jF,
+         setChecked: pF,
+         disabled: HF = !1
+       } = FF;
+       return (0, zF.jsx)("div", {
+         className: "OtherInput ClickableOtherInput",
+         "data-pad-focusable": !0,
+         "aria-disabled": HF || void 0,
+         onClick: FF => {
+           HF || pF(!jF)
+         },
+         children: (0, zF.jsx)(tF.e, {
+           checked: jF,
+           onChange: FF => {
+             pF(FF.target.checked)
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L52-L88` → after: `L77-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L77-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L77-L88) · [Before (L52-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L52-L88)

```diff
-     function hC(CC, DC) {
-       var lC = "undefined" !== typeof Symbol && CC[Symbol.iterator] || CC["@@iterator"];
-       if (!lC) {
-         if (Array.isArray(CC) || (lC = function(CC, DC) {
-             if (!CC) return;
-             if ("string" === typeof CC) return kC(CC, DC);
-             var lC = Object.prototype.toString.call(CC).slice(8, -1);
-             "Object" === lC && CC.constructor && (lC = CC.constructor.name);
-             if ("Map" === lC || "Set" === lC) return Array.from(CC);
-             if ("Arguments" === lC || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(lC)) return kC(CC, DC)
-           }(CC)) || DC && CC && "number" === typeof CC.length) {
-           lC && (CC = lC);
-           var oC = 0,
-             aC = function() {};
-           return {
-             s: aC,
- ... (21 more removed lines; see GitHub link above)
+     function gF(FF) {
+       let {
+         checked: jF,
+         setChecked: pF,
+         disabled: HF
+       } = FF;
+       return (0, zF.jsx)("div", {
+         className: vF()("SwitchContainer", {
+           SwitchContainerDisabled: HF
+         }),
+         onClick: () => {
+           HF || pF(!jF)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L90-L92` → after: `L90-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L90-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L90-L145) · [Before (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L90-L92)

```diff
-         n: function() {
-           var CC = lC.next();
-           return AC = CC.done, CC
+         children: (0, zF.jsx)(tF.e, {
+           className: "SwitchCheckbox",
+           checked: jF,
+           onChange: FF => {
+             pF(FF.target.checked)
+           },
+           disabled: !!HF
+         })
+       })
+     }
+   },
+   6209: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => zF
+     });
+     var HF = pF(1233),
+ ... (40 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L94-L95` → after: `L147-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L147-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L147-L160) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L94-L95)

```diff
-         e: function(CC) {
-           KC = !0, PC = CC
+         disabled: vF
+       } = FF;
+       const {
+         t: KF
+       } = (0, WF.C)(), zF = pF();
+       return (0, tF.jsxs)("div", {
+         className: oF()("PluginCard", {
+           PluginCardEnabled: zF,
+           PluginCardDisabledForm: vF
+         }),
+         "data-pad-focusable": !0,
+         "aria-disabled": vF || void 0,
+         onClick: () => {
+           vF || HF(!zF)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L97-L103` → after: `L162-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L162-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L162-L199) · [Before (L97-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L97-L103)

```diff
-         f: function() {
-           try {
-             AC || null == lC.return || lC.return()
-           } finally {
-             if (KC) throw PC
-           }
-         }
+         children: [(0, tF.jsx)("div", {
+           className: "PluginCardIcon",
+           children: (0, tF.jsx)("img", {
+             src: `/textures/games/classic/customGames/${jF}.png`,
+             alt: jF
+           })
+         }), (0, tF.jsxs)("div", {
+           className: "PluginCardBody",
+           children: [(0, tF.jsx)("div", {
+             className: "PluginCardTitle",
+             children: KF(qF[jF])
+           }), (0, tF.jsx)("div", {
+             className: "PluginCardDescription",
+             children: KF(gF[jF])
+           })]
+         }), (0, tF.jsx)("span", {
+ ... (22 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L107-L110` → after: `L230-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L230-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L230-L244) · [Before (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L107-L110)

```diff
-     function kC(CC, DC) {
-       (null == DC || DC > CC.length) && (DC = CC.length);
-       for (var lC = 0, oC = new Array(DC); lC < DC; lC++) oC[lC] = CC[lC];
-       return oC
+     function zF(FF) {
+       let {
+         allowed: jF,
+         notAllowed: pF
+       } = FF;
+       return (0, tF.jsxs)("ul", {
+         className: "PolicyList",
+         children: [jF.map((FF => (0, tF.jsx)(KF, {
+           textKey: FF,
+           allowed: !0
+         }, FF))), pF.map((FF => (0, tF.jsx)(KF, {
+           textKey: FF,
+           allowed: !1
+         }, FF)))]
+       })
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L113-L117` → after: `L266-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L266-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L266-L269) · [Before (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L113-L117)

```diff
-     function QC(CC, DC) {
-       for (var lC = 0; lC < DC.length; lC++) {
-         var oC = DC[lC];
-         oC.enumerable = oC.enumerable || !1, oC.configurable = !0, "value" in oC && (oC.writable = !0), Object.defineProperty(CC, oC.key, oC)
-       }
+     function ZF(FF) {
+       return (0, WF.createPortal)((0, sF.jsx)(qF.b, {
+         ...FF
+       }), document.body)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L120-L123` → after: `L274-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L274-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L274-L295) · [Before (L120-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L120-L123)

```diff
-     function rC(CC, DC) {
-       return rC = Object.setPrototypeOf || function(CC, DC) {
-         return CC.__proto__ = DC, CC
-       }, rC(CC, DC)
+     function RF(FF) {
+       let {
+         onScrolledToEnd: jF
+       } = FF;
+       const pF = (0, HF.useRef)(null),
+         {
+           after: oF
+         } = (0, iF.d)(pF, "y");
+       return (0, HF.useEffect)((() => {
+         oF || null === jF || void 0 === jF || jF()
+       }), [oF, jF]), (0, sF.jsx)("div", {
+         ref: pF,
+         className: vF()("PublishingPolicyRows", {
+           PublishingPolicyRowsMoreBelow: oF
+         }),
+         tabIndex: 0,
+ ... (6 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L127-L148` → after: `L299-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L299-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L299-L343) · [Before (L127-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L127-L148)

```diff
-       var DC = function() {
-         if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
-         if (Reflect.construct.sham) return !1;
-         if ("function" === typeof Proxy) return !0;
-         try {
-           return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
-         } catch (CC) {
-           return !1
-         }
-       }();
-       return function() {
-         var lC, aC = XC(CC);
-         if (DC) {
-           var PC = XC(this).constructor;
-           lC = Reflect.construct(aC, arguments, PC)
-         } else lC = aC.apply(this, arguments);
- ... (6 more removed lines; see GitHub link above)
+       let {
+         onAnswer: jF
+       } = FF;
+       const [pF, oF] = (0, HF.useState)(!1), [vF, WF] = (0, HF.useState)(!1), tF = (0, HF.useCallback)((() => {
+         WF(!0)
+       }), []);
+       return (0, sF.jsx)(ZF, {
+         close: () => {
+           jF(!1)
+         },
+         disableExitButton: !0,
+         body: (0, sF.jsxs)(qF.f, {
+           className: "PublishingPolicyPopup",
+           title: "worldBuilder:publishingPolicy",
+           padStartsOn: "content",
+           confirm: {
+ ... (29 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L152-L153` → after: `L399-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L399-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L399-L428) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L152-L153)

```diff
-       if (void 0 === CC) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-       return CC
+       let {
+         icon: jF,
+         title: pF,
+         disabled: HF,
+         children: oF
+       } = FF;
+       return (0, DF.jsxs)("div", {
+         className: iF()("ManageCard", {
+           ManageCardDisabled: HF
+         }),
+         children: [(0, DF.jsxs)("div", {
+           className: "ManageCardHead",
+           children: [(0, DF.jsx)("div", {
+             className: "ManageCardIcon",
+             children: (0, DF.jsx)(CF.e, {
+               name: jF
+ ... (14 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L157-L183` → after: `L432-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L432-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L432-L513) · [Before (L157-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L157-L183)

```diff
-       return XC = Object.setPrototypeOf ? Object.getPrototypeOf : function(CC) {
-         return CC.__proto__ || Object.getPrototypeOf(CC)
-       }, XC(CC)
-     }
- 
-     function RC(CC, DC, lC) {
-       return DC in CC ? Object.defineProperty(CC, DC, {
-         value: lC,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : CC[DC] = lC, CC
-     }
-     var EC = {
-         orientation: {
-           horizontal: {
- ... (11 more removed lines; see GitHub link above)
+       let {
+         label: jF,
+         caption: pF,
+         children: HF
+       } = FF;
+       return (0, DF.jsxs)("div", {
+         className: "ManageStackedField",
+         children: [(0, DF.jsx)("div", {
+           className: "ManageStackedFieldLabel",
+           children: jF
+         }), HF, pF && (0, DF.jsx)("div", {
+           className: "ManageStackedFieldCaption",
+           children: pF
+         })]
+       })
+     }
+ ... (66 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L185-L198` → after: `L515-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L515-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L515-L697) · [Before (L185-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L185-L198)

```diff
-       },
-       xC = function(CC) {
-         ! function(CC, DC) {
-           if ("function" !== typeof DC && null !== DC) throw new TypeError("Super expression must either be null or a function");
-           Object.defineProperty(CC, "prototype", {
-             value: Object.create(DC && DC.prototype, {
-               constructor: {
-                 value: CC,
-                 writable: !0,
-                 configurable: !0
-               }
-             }),
-             writable: !1
-           }), DC && rC(CC, DC)
+       };
+       return (0, DF.jsxs)(DF.Fragment, {
+         children: [!1 === HF.schematicContainsSpawnBlock && (0, DF.jsx)("div", {
+           className: "ManageWarningBanner",
+           children: KF("worldBuilder:mustContainSpawnBlock")
+         }), (0, DF.jsxs)("div", {
+           className: "ManageSettingsGrid",
+           children: [(0, DF.jsxs)(hF, {
+             icon: "globe",
+             title: KF("worldBuilder:worldRulesSection"),
+             disabled: !WF,
+             children: [(0, DF.jsx)(OF, {
+               label: KF("classic:defaultGamemode"),
+               caption: KF("classic:defaultGamemodeDescription"),
+               disabled: zF,
+               children: (0, DF.jsx)(JF.e, {
+ ... (167 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L200` → after: `L699-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L699-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L699-L706) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L200)

```diff
-         var DC, lC, oC, PC = yC(AC);
+       if (Math.ceil(.75 * oF.length) > HF) throw new BF;
+       return {
+         base64Jpg: oF,
+         heavilyCompressed: vF < EF
+       }
+     }
+     class nF extends Error {}
+     class BF extends Error {}
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L202-L217` → after: `L708-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L708-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L708-L795) · [Before (L202-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L202-L217)

```diff
-         function AC(CC, DC) {
-           var lC;
-           return function(CC, DC) {
-             if (!(CC instanceof DC)) throw new TypeError("Cannot call a class as a function")
-           }(this, AC), RC(iC(lC = PC.call(this, CC, DC)), "handleFormat", (function(CC) {
-             var DC = lC.props.format;
-             return DC ? DC(CC) : CC
-           })), RC(iC(lC), "handleUpdate", (function() {
-             if (lC.slider) {
-               var CC = lC.props.orientation,
-                 DC = (0, LC.capitalize)(EC.orientation[CC].dimension),
-                 oC = lC.slider["offset".concat(DC)],
-                 aC = lC.handle["offset".concat(DC)];
-               lC.setState({
-                 limit: oC - aC,
-                 grab: aC / 2
+     function AF(FF) {
+       var jF;
+       let {
+         schematicId: pF,
+         hasReadUploadPolicy: oF,
+         onPolicyValidationError: KF,
+         onThumbnailReady: zF
+       } = FF;
+       const {
+         t: gF
+       } = (0, tF.C)(), [lF, sF] = (0, HF.useState)(null), [ZF, yF] = (0, HF.useState)(""), [JF, RF] = (0, HF.useState)(""), [hF, bF] = (0, HF.useState)(!0), [OF, YF] = (0, HF.useState)(!1), XF = (0, HF.useRef)(!1), [QF, mF] = (0, HF.useState)(null), [IF, MF] = (0, HF.useState)(!1 … [truncated]
+         getRootProps: aF,
+         getInputProps: VF,
+         isDragActive: EF
+       } = (0, LF.d)({
+         accept: {
+ ... (72 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L220-L352` → after: `L829-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L829-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L829-L841) · [Before (L220-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L220-L352)

```diff
-           })), RC(iC(lC), "handleStart", (function(CC) {
-             var DC = lC.props.onChangeStart;
-             document.addEventListener("mousemove", lC.handleDrag), document.addEventListener("mouseup", lC.handleEnd), lC.setState({
-               active: !0
-             }, (function() {
-               DC && DC(CC)
-             }))
-           })), RC(iC(lC), "handleDrag", (function(CC) {
-             CC.stopPropagation();
-             var DC = lC.props.onChange,
-               oC = CC.target,
-               aC = oC.className,
-               PC = oC.classList,
-               AC = oC.dataset;
-             if (DC && "rangeslider__labels" !== aC) {
-               var KC = lC.position(CC);
- ... (117 more removed lines; see GitHub link above)
+           }), gF("thumbnail:setAsThumbnailOnceApproved")]
+         }), IF && (0, DF.jsx)("div", {
+           className: "ThumbnailUploadWarning",
+           children: gF("thumbnail:heavyCompressionWarning")
+         }), QF && (0, DF.jsx)("div", {
+           className: "ThumbnailUploadError",
+           children: QF
+         }), (0, DF.jsx)(vF.l, {
+           disabled: OF,
+           className: "ThumbnailUploadButton",
+           onClick: async () => {
+             if (xF(!0), !XF.current && lF && GF && oF) {
+               XF.current = !0, YF(!0), mF(null);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L354-L368` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L843) · [Before (L354-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L354-L368)

```diff
-                 for (BC.s(); !(SC = BC.n()).done;) {
-                   var sC = SC.value,
-                     ZC = this.getPositionFromValue(sC),
-                     UC = this.coordinates(ZC),
-                     TC = RC({}, yC, "".concat(UC.label, "px"));
-                   uC.push((0, vC.jsx)("li", {
-                     className: (0, aC.default)("rangeslider__label-item"),
-                     "data-value": sC,
-                     onMouseDown: this.handleDrag,
-                     onTouchStart: this.handleStart,
-                     onTouchEnd: this.handleEnd,
-                     style: TC,
-                     children: this.props.labels[sC]
-                   }, sC))
-                 }
+                 await zF(lF.base64Jpg, eF, hF ? pF : null)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L370` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L845) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L370)

```diff
-                 BC.e(dC)
+                 mF(FF.errorMessageForUser ? gF(FF.errorMessageForUser, FF.errorMessageTranslationParams) : gF("thumbnail:failedToUploadImage"))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L372` → after: `L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L847) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L372)

```diff
-                 BC.f()
+                 XF.current = !1, YF(!1)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L374-L377` → after: `L849-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L849-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L849-L929) · [Before (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L374-L377)

```diff
-             }
-             return (0, vC.jsxs)("div", {
-               ref: function(DC) {
-                 CC.slider = DC
+             } else oF || KF()
+           },
+           children: gF(OF ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
+         })]
+       })
+     }
+     const UF = 2e3;
+ 
+     function eF(FF) {
+       let {
+         schematicId: jF,
+         ownedThumbnailCount: pF,
+         onClose: oF,
+         onThumbnailReady: vF
+       } = FF;
+       const {
+ ... (65 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L379-L465` → after: `L931-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L931-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L931-L960) · [Before (L379-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L379-L465)

```diff
-               className: (0, aC.default)("rangeslider", "rangeslider-".concat(oC), {
-                 "rangeslider-reverse": KC
-               }, PC),
-               onMouseDown: this.handleDrag,
-               onMouseUp: this.handleEnd,
-               onTouchStart: this.handleStart,
-               onTouchEnd: this.handleEnd,
-               "aria-valuemin": bC,
-               "aria-valuemax": cC,
-               "aria-valuenow": lC,
-               "aria-orientation": oC,
-               children: [(0, vC.jsx)("div", {
-                 className: "rangeslider__fill",
-                 style: xC
-               }), (0, vC.jsxs)("div", {
-                 ref: function(DC) {
- ... (71 more removed lines; see GitHub link above)
+               onThumbnailReady: async (FF, jF, pF) => {
+                 await vF(FF, jF, pF), lF(!0), RF.current = setTimeout(oF, UF)
+               }
+             })]
+           }), (0, DF.jsxs)("div", {
+             className: "ThumbnailUploadPolicy",
+             children: [(0, DF.jsx)("h3", {
+               className: "ThumbnailUploadPolicyTitle",
+               children: WF("thumbnail:uploadPolicy")
+             }), (0, DF.jsx)(aF.d, {
+               allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
+               notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
+             }), (0, DF.jsxs)("label", {
+               className: iF()("ThumbnailUploadCheckbox Policy", {
+                 ValidationError: yF && !sF
+               }),
+ ... (14 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L471` → after: `L963-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L963-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L963-L1069) · [Before (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L471)

```diff
-     function aC() {}
+     function GF(FF) {
+       let {
+         imageUrl: jF,
+         thumbnailName: pF,
+         onClose: HF
+       } = FF;
+       const {
+         t: oF
+       } = (0, tF.C)();
+       return (0, DF.jsxs)("div", {
+         className: "ThumbnailDeleteConfirm",
+         children: [(0, DF.jsx)("div", {
+           className: "ThumbnailDeleteConfirmTitle",
+           children: oF("thumbnail:deleteThumbnail")
+         }), (0, DF.jsxs)("div", {
+           className: "ThumbnailDeleteConfirmImageContainer",
+ ... (91 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L473-L478` → after: `L1071-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L1071-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L1071-L1076) · [Before (L473-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L473-L478)

```diff
-     function PC() {}
-     PC.resetWarningCache = aC, CC.exports = function() {
-       function CC(CC, DC, lC, aC, PC, AC) {
-         if (AC !== oC) {
-           var KC = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw KC.name = "Invariant Violation", KC
+     function rF(FF) {
+       var jF;
+       let {
+         rejected: {
+           thumbnail: pF,
+           rejection: HF
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L483` → after: `L1186-L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R1186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L1186-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L1186-L1201) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L483)

```diff
-         return CC
+         EF.current = Date.now(), nF.current = null;
+         const FF = dF.current;
+         dF.current = null, UF({
+           text: lF("thumbnail:settingThumbnail"),
+           type: "info"
+         }, !1), mF.e.setSchematicThumbnail(sF, WF.schematicId, FF).then((() => {
+           yF.current && (UF({
+             text: lF("thumbnail:thumbnailUpdated"),
+             type: "success"
+           }, !0), VF.current = FF, zF("customThumbnailId", FF), zF("customThumbnailBlurhash", void 0), zF("customThumbnailVariants", void 0))
+         })).catch((FF => {
+           yF.current && (UF({
+             text: FF.errorMessageForUser ? lF(FF.errorMessageForUser, FF.errorMessageTranslationParams) : lF("thumbnail:failedToSetThumbnail"),
+             type: "error"
+           }, !0), xF(VF.current))
+         }))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L485-L509` → after: `L1203-L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L1203-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L1203-L1361) · [Before (L485-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L485-L509)

```diff
-       CC.isRequired = CC;
-       var lC = {
-         array: CC,
-         bigint: CC,
-         bool: CC,
-         func: CC,
-         number: CC,
-         object: CC,
-         string: CC,
-         symbol: CC,
-         any: CC,
-         arrayOf: DC,
-         element: CC,
-         elementType: CC,
-         instanceOf: DC,
-         node: CC,
- ... (9 more removed lines; see GitHub link above)
+ 
+       function rF(FF) {
+         xF(FF), dF.current = FF;
+         const jF = Date.now() - EF.current;
+         jF >= 1e3 ? cF() : (UF({
+           text: lF("thumbnail:settingThumbnail"),
+           type: "info"
+         }, !1), nF.current || (nF.current = setTimeout((() => {
+           cF()
+         }), 1e3 - jF)))
+       }
+       return (0, HF.useEffect)((() => {
+         !1 === ZF && SF()
+       }), [ZF, SF]), (0, DF.jsxs)("div", {
+         className: "BloxdForm ThumbnailSection",
+         children: [(0, DF.jsxs)("div", {
+ ... (143 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L511-L537` → after: `L1363-L1405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L1363-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L1363-L1405) · [Before (L511-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L511-L537)

```diff
-   },
-   6128: (CC, DC, lC) => {
-     CC.exports = lC(6131)()
-   },
-   6135: CC => {
-     CC.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
-   },
-   6164: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       default: () => uC
-     });
-     var oC = function() {
-         if ("undefined" !== typeof Map) return Map;
- 
-         function CC(CC, DC) {
-           var lC = -1;
- ... (11 more removed lines; see GitHub link above)
+     var jj = pF(2443),
+       pj = pF(6262),
+       Hj = pF(6270),
+       oj = pF(6306);
+ 
+     function vj(FF) {
+       let {
+         schematicData: jF,
+         setTexturePack: pF,
+         initializeTexturePack: oF,
+         publishFormEnabled: vF
+       } = FF;
+       const {
+         t: WF
+       } = (0, tF.C)(), [KF, zF] = (0, HF.useState)(null), [CF, qF] = (0, HF.useState)(null), [gF, lF] = (0, HF.useState)(!1), sF = (0, IF.b)(), ZF = vF && !gF, yF = jF.customTexturePackKey;
+ 
+ ... (27 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L539-L583` → after: `L1407-L1426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R1407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L1407-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L1407-L1426) · [Before (L539-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L539-L583)

```diff
-             enumerable: !0,
-             configurable: !0
-           }), DC.prototype.get = function(DC) {
-             var lC = CC(this.__entries__, DC),
-               oC = this.__entries__[lC];
-             return oC && oC[1]
-           }, DC.prototype.set = function(DC, lC) {
-             var oC = CC(this.__entries__, DC);
-             ~oC ? this.__entries__[oC][1] = lC : this.__entries__.push([DC, lC])
-           }, DC.prototype.delete = function(DC) {
-             var lC = this.__entries__,
-               oC = CC(lC, DC);
-             ~oC && lC.splice(oC, 1)
-           }, DC.prototype.has = function(DC) {
-             return !!~CC(this.__entries__, DC)
-           }, DC.prototype.clear = function() {
- ... (29 more removed lines; see GitHub link above)
+             children: (0, DF.jsx)("div", {
+               className: "TexturePackName",
+               children: "No Override"
+             })
+           }), Object.values(jj.r).map((FF => (0, DF.jsx)(Hj.h, {
+             id: FF,
+             isSelected: FF === KF,
+             setSelected: JF,
+             disabled: !ZF
+           }, FF)))]
+         }), KF === jj.r.CUSTOM && (0, DF.jsx)(oj.c, {
+           folderName: CF,
+           onTexturePackUpdated: JF,
+           disabled: !ZF,
+           maxFileSizeMb: 25,
+           packOwner: "customGame"
+ ... (4 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L585-L586` → after: `L1428-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R1428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L1428-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L1428-L1449) · [Before (L585-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L585-L586)

```diff
-             function KC() {
-               AC(PC)
+     function tj(FF) {
+       var jF;
+       let {
+         gameCategory: pF,
+         setGameCategory: HF,
+         disabled: oF
+       } = FF;
+       const WF = null !== (jF = (0, lF.hb)(pF)) && void 0 !== jF ? jF : "other";
+       return (0, DF.jsxs)("div", {
+         className: "GameCategoryPicker",
+         children: [(0, DF.jsx)(yF.d, {
+           label: "worldBuilder:gameCategoryGroup",
+           className: "GameCategoryGroup",
+           disabled: oF,
+           children: (0, DF.jsx)(JF.e, {
+             options: lF.ab.map((FF => ({
+ ... (6 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L589-L595` → after: `L1471-L1518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R1471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L1471-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L1471-L1518) · [Before (L589-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L589-L595)

```diff
-             function LC() {
-               var CC = Date.now();
-               if (lC) {
-                 if (CC - aC < 2) return;
-                 oC = !0
-               } else lC = !0, oC = !1, setTimeout(KC, DC);
-               aC = CC
+     function zj(FF) {
+       let {
+         editor: jF,
+         onClose: pF
+       } = FF;
+       const {
+         t: HF
+       } = (0, tF.C)(), {
+         schematicData: oF,
+         updateSchematicData: vF,
+         publishFormEnabled: KF,
+         formEnabled: zF
+       } = jF;
+       return (0, DF.jsxs)(DF.Fragment, {
+         children: [(0, DF.jsxs)(hF, {
+           icon: "pen-to-square",
+ ... (32 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L597-L641` → after: `L1520-L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L1520-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L1520-L1534) · [Before (L597-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L597-L641)

```diff
-             return LC
-           }(this.refresh.bind(this), 20)
-         }
-         return CC.prototype.addObserver = function(CC) {
-           ~this.observers_.indexOf(CC) || this.observers_.push(CC), this.connected_ || this.connect_()
-         }, CC.prototype.removeObserver = function(CC) {
-           var DC = this.observers_,
-             lC = DC.indexOf(CC);
-           ~lC && DC.splice(lC, 1), !DC.length && this.connected_ && this.disconnect_()
-         }, CC.prototype.refresh = function() {
-           this.updateObservers_() && this.refresh()
-         }, CC.prototype.updateObservers_ = function() {
-           var CC = this.observers_.filter((function(CC) {
-             return CC.gatherActive(), CC.hasActive()
-           }));
-           return CC.forEach((function(CC) {
- ... (29 more removed lines; see GitHub link above)
+           }), (0, DF.jsx)(Kj.g, {})]
+         }), (0, DF.jsx)(YF, {
+           schematicData: oF,
+           updateSchematicData: vF,
+           publishFormEnabled: KF,
+           formEnabled: zF
+         }), !0 === oF.gamePublished && (0, DF.jsx)(hF, {
+           icon: "palette",
+           title: HF("worldBuilder:texturePackSection"),
+           disabled: !zF,
+           children: (0, DF.jsx)(vj, {
+             schematicData: oF,
+             setTexturePack: jF.setTexturePack,
+             initializeTexturePack: jF.initializeTexturePack,
+             publishFormEnabled: KF
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L643-L649` → after: `L1536-L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R1536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L1536-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L1536-L1538) · [Before (L643-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L643-L649)

```diff
-         }
-         return CC
-       },
-       cC = function(CC) {
-         return CC && CC.ownerDocument && CC.ownerDocument.defaultView || PC
-       },
-       hC = XC(0, 0, 0, 0);
+         })]
+       })
+     }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L652` → after: `L1541-L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R1541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L1541-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L1541-L1579) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L652)

```diff
-       return parseFloat(CC) || 0
+       let {
+         editor: jF
+       } = FF;
+       const {
+         t: pF
+       } = (0, tF.C)(), {
+         schematicData: HF,
+         formEnabled: oF,
+         hasUnsavedChanges: WF,
+         publishSuspendedUntil: qF
+       } = jF, gF = (0, fF.k)(), iF = !0 === HF.gamePublished ? qF : null, lF = oF && WF && null === iF;
+       return (0, DF.jsxs)("footer", {
+         className: "SchematicPageFooter",
+         children: [null !== iF && (0, DF.jsx)("div", {
+           className: "SchematicPageFooterNotice",
+           children: gF(iF)
+ ... (23 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L656-L659` → after: `L1583-L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L1583-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L1583-L1625) · [Before (L656-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L656-L659)

```diff
-       for (var DC = [], lC = 1; lC < arguments.length; lC++) DC[lC - 1] = arguments[lC];
-       return DC.reduce((function(DC, lC) {
-         return DC + kC(CC["border-" + lC + "-width"])
-       }), 0)
+       let {
+         schematic: jF,
+         onSchematicUpdate: pF,
+         onClose: oF,
+         inSourceWorld: WF,
+         presetGameCategory: KF
+       } = FF;
+       const {
+         t: zF
+       } = (0, tF.C)();
+ 
+       function CF() {
+         null === oF || void 0 === oF || oF()
+       }
+       const qF = (0, Wj.d)(jF, {
+         onNavigateAway: CF,
+ ... (27 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L663-L686` → after: `L1629-L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R1629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L1629-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L1629-L1647) · [Before (L663-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L663-L686)

```diff
-       var DC = CC.clientWidth,
-         lC = CC.clientHeight;
-       if (!DC && !lC) return hC;
-       var oC = cC(CC).getComputedStyle(CC),
-         aC = function(CC) {
-           for (var DC = {}, lC = 0, oC = ["top", "right", "bottom", "left"]; lC < oC.length; lC++) {
-             var aC = oC[lC],
-               PC = CC["padding-" + aC];
-             DC[aC] = kC(PC)
-           }
-           return DC
-         }(oC),
-         PC = aC.left + aC.right,
-         AC = aC.top + aC.bottom,
-         KC = kC(oC.width),
-         LC = kC(oC.height);
- ... (8 more removed lines; see GitHub link above)
+       let {
+         schematic: jF,
+         onSchematicUpdate: pF,
+         onClose: HF,
+         inSourceWorld: vF,
+         presetGameCategory: WF
+       } = FF;
+       oF.NotificationProvider.showCustomPopup({
+         body: FF => (0, DF.jsx)(qj, {
+           schematic: jF,
+           onSchematicUpdate: pF,
+           onClose: FF,
+           inSourceWorld: vF,
+           presetGameCategory: WF
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+ ... (3 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L688-L692` → after: `L1649-L1663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R1649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L1649-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L1649-L1663) · [Before (L688-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L688-L692)

```diff
-     var yC = "undefined" !== typeof SVGGraphicsElement ? function(CC) {
-       return CC instanceof cC(CC).SVGGraphicsElement
-     } : function(CC) {
-       return CC instanceof cC(CC).SVGElement && "function" === typeof CC.getBBox
-     };
+   },
+   6216: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => iF
+     });
+     var HF = pF(1233),
+       oF = pF.n(HF),
+       vF = pF(1314),
+       WF = pF(1550),
+       tF = pF(1665),
+       KF = pF(1587),
+       zF = pF(1545),
+       CF = pF(6221),
+       qF = pF(6231),
+       gF = pF(1429);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L695-L698` → after: `L1666-L1731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R1666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L1666-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L1666-L1731) · [Before (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L695-L698)

```diff
-       return aC ? yC(CC) ? function(CC) {
-         var DC = CC.getBBox();
-         return XC(0, 0, DC.width, DC.height)
-       }(CC) : rC(CC) : hC
+       let {
+         editor: jF,
+         className: pF,
+         publishRefusal: HF = null
+       } = FF;
+       const {
+         t: iF
+       } = (0, vF.C)(), {
+         schematicData: lF,
+         formEnabled: sF,
+         publishFormEnabled: ZF,
+         publishSuspendedUntil: yF
+       } = jF, JF = !sF || !ZF, RF = (0, qF.k)();
+       return (0, gF.jsxs)("div", {
+         className: oF()("PublishButtonContainer", pF),
+         children: [jF.canEditSourceWorld && (0, gF.jsxs)(tF.f, {
+ ... (50 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L701` → after: `L1771-L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L1771-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L1771-L1803) · [Before (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L701)

```diff
-     function XC(CC, DC, lC, oC) {
+     function tF() {
+       let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       const {
+         userContext: jF
+       } = (0, WF.c)(), [pF, vF] = (0, HF.useState)((() => ({
+         loading: FF && jF.isLoggedIn(),
+         eligibility: null
+       })));
+       if ((0, HF.useEffect)((() => {
+           if (!FF || !jF.isLoggedIn()) return void vF({
+             loading: !1,
+             eligibility: null
+           });
+           let pF = !1;
+           return oF.e.getCreatorEligibility(jF).then((FF => {
+             pF || vF({
+ ... (17 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L703-L706` → after: `L1805-L1809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L1805-L1809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L1805-L1809) · [Before (L703-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L703-L706)

```diff
-         x: CC,
-         y: DC,
-         width: lC,
-         height: oC
+         loading: pF.loading,
+         eligibility: {
+           thumbnailUploadWait: null !== KF && KF.until > tF ? KF : null,
+           publishSuspendedUntil: null !== zF && zF > tF ? zF : null
+         }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L709-L742` → after: `L1812-L1821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R1812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L1812-L1821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L1812-L1821) · [Before (L709-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L709-L742)

```diff
-     var RC = function() {
-         function CC(CC) {
-           this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = XC(0, 0, 0, 0), this.target = CC
-         }
-         return CC.prototype.isActive = function() {
-           var CC = iC(this.target);
-           return this.contentRect_ = CC, CC.width !== this.broadcastWidth || CC.height !== this.broadcastHeight
-         }, CC.prototype.broadcastRect = function() {
-           var CC = this.contentRect_;
-           return this.broadcastWidth = CC.width, this.broadcastHeight = CC.height, CC
-         }, CC
-       }(),
-       EC = function(CC, DC) {
-         var lC = function(CC) {
-           var DC = CC.x,
-             lC = CC.y,
- ... (18 more removed lines; see GitHub link above)
+ 
+     function KF() {
+       const {
+         t: FF,
+         selectedLanguage: jF
+       } = (0, vF.C)();
+       return (pF, HF) => FF(pF, {
+         date: (0, vF.g)(jF.code, pF, HF, {
+           dateStyle: "medium",
+           timeStyle: "short"
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L744-L769` → after: `L1823-L1967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R1823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L1823-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L1823-L1967) · [Before (L744-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L744-L769)

```diff
-       },
-       xC = function() {
-         function CC(CC, DC, lC) {
-           if (this.activeObservations_ = [], this.observations_ = new oC, "function" !== typeof CC) throw new TypeError("The callback provided as parameter 1 is not a function.");
-           this.callback_ = CC, this.controller_ = DC, this.callbackCtx_ = lC
-         }
-         return CC.prototype.observe = function(CC) {
-           if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
-           if ("undefined" !== typeof Element && Element instanceof Object) {
-             if (!(CC instanceof cC(CC).Element)) throw new TypeError('parameter 1 is not of type "Element".');
-             var DC = this.observations_;
-             DC.has(CC) || (DC.set(CC, new RC(CC)), this.controller_.addObserver(this), this.controller_.refresh())
-           }
-         }, CC.prototype.unobserve = function(CC) {
-           if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
-           if ("undefined" !== typeof Element && Element instanceof Object) {
- ... (10 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function zF() {
+       const {
+         t: FF,
+         selectedLanguage: jF
+       } = (0, vF.C)();
+       return pF => {
+         const HF = "worldBuilder:publishSuspended";
+         return FF(HF, {
+           date: (0, vF.g)(jF.code, HF, pF, {
+             dateStyle: "medium",
+             timeStyle: "short",
+             timeZone: "UTC"
+           })
+ ... (129 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L771-L796` → after: `L1969-L1989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R1969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L1969-L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L1969-L1989) · [Before (L771-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L771-L796)

```diff
-         }, CC.prototype.broadcastActive = function() {
-           if (this.hasActive()) {
-             var CC = this.callbackCtx_,
-               DC = this.activeObservations_.map((function(CC) {
-                 return new EC(CC.target, CC.broadcastRect())
-               }));
-             this.callback_.call(CC, DC, CC), this.clearActive()
-           }
-         }, CC.prototype.clearActive = function() {
-           this.activeObservations_.splice(0)
-         }, CC.prototype.hasActive = function() {
-           return this.activeObservations_.length > 0
-         }, CC
-       }(),
-       nC = "undefined" !== typeof WeakMap ? new WeakMap : new oC,
-       wC = function CC(DC) {
- ... (10 more removed lines; see GitHub link above)
+         },
+         askingPublishingPolicy: LF,
+         answerPublishingPolicy: function(FF) {
+           xF(!1), FF && eF(!0, tF.H)
+         },
+         editSourceWorld: function() {
+           IF("Loading"), gF.c.getSourceWorld(XF.schematicId).then((FF => {
+             CF.gameBridge.send("leaveGame", {
+               reloadPath: "/"
+             }), (0, zF.n)("other"), YF((0, oF.c)("classic", FF)), null === RF || void 0 === RF || RF()
+           })).catch((FF => {
+             console.error("Failed to get source world:", FF), IF("Error"), setTimeout((() => {
+               IF("Enter")
+             }), 1e3)
+           }))
+         },
+ ... (5 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L798-L800` → after: `L1991-L1993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R1991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L1991-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/124.js#L1991-L1993) · [Before (L798-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/124.js#L798-L800)

```diff
-     }));
-     const uC = "undefined" !== typeof PC.ResizeObserver ? PC.ResizeObserver : wC
-   }
+     }
+   },
+   6207: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/125.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/125.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/125.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/125.js#L2)

```diff
- export const ids = [125, 721];
+ export const ids = [125];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L4-L366` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/125.js#L4) · [Before (L4-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/125.js#L4-L366)

```diff
-   6131: (CC, DC, lC) => {
-     var oC = lC(6135);
- 
-     function aC() {}
- 
-     function PC() {}
-     PC.resetWarningCache = aC, CC.exports = function() {
-       function CC(CC, DC, lC, aC, PC, AC) {
-         if (AC !== oC) {
-           var KC = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw KC.name = "Invariant Violation", KC
-         }
-       }
- 
-       function DC() {
-         return CC
- ... (347 more removed lines; see GitHub link above)
+   38677: (FF, jF, pF) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L370-L378` → after: `L8-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L8-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/125.js#L8-L29) · [Before (L370-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/125.js#L370-L378)

```diff
-     var oC = lC(81),
-       aC = lC(46);
- 
-     function PC(CC, DC) {
-       var lC;
-       const [PC, AC] = (0, oC.useState)(null !== (lC = aC.i.getItem(CC)) && void 0 !== lC ? lC : DC);
-       return [PC, DC => {
-         aC.i.setItem(CC, DC), AC(DC)
-       }]
+     var HF = pF(1233),
+       oF = pF.n(HF),
+       vF = pF(51),
+       WF = pF(5738),
+       tF = pF(1429);
+ 
+     function KF(FF) {
+       let {
+         locked: jF,
+         children: pF
+       } = FF;
+       const HF = (0, vF.useRef)(null),
+         KF = (0, WF.d)(HF, "y");
+       return (0, tF.jsx)("div", {
+         ref: HF,
+         className: oF()("CreateCustomLobbyBody", {
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L381` → after: `L32-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L32-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/125.js#L32-L271) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/125.js#L381)

```diff
-   7893: (CC, DC, lC) => {
+   38834: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       showFirstWorldSetupPopup: () => sF
+     });
+     pF(6207), pF(38670);
+     var HF = pF(5785),
+       oF = pF(51),
+       vF = pF(5744),
+       WF = pF(1314),
+       tF = pF(1571),
+       KF = pF(38677),
+       zF = pF(6209),
+       CF = pF(1665),
+       qF = pF(5120),
+       gF = pF(38674),
+       iF = pF(5776),
+ ... (224 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L384` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/125.js#L274) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/125.js#L384)

```diff
-       h: () => PC
+       f: () => CF
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L386-L391` → after: `L276-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L276-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/125.js#L276-L357) · [Before (L386-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/125.js#L386-L391)

```diff
-     var oC = lC(46);
-     const aC = "shaderPack";
-     async function PC() {
-       var CC;
-       let DC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (CC = await oC.h.getItem(aC, DC)) && void 0 !== CC ? CC : null
+     pF(51);
+     var HF = pF(1233),
+       oF = pF.n(HF),
+       vF = pF(5785),
+       WF = pF(344),
+       tF = pF(1314),
+       KF = pF(1429);
+ 
+     function zF(FF) {
+       let {
+         value: jF,
+         onChange: pF,
+         showAll: HF,
+         disabled: zF = !1
+       } = FF;
+       const {
+ ... (66 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L394-L472` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/125.js#L360-L361) · [Before (L394-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/125.js#L394-L472)

```diff
-   7801: (CC, DC, lC) => {
-     lC.d(DC, {
-       C: () => KC,
-       D: () => AC,
-       F: () => oC,
-       I: () => hC,
-       J: () => bC,
-       M: () => EC,
-       Q: () => cC,
-       R: () => vC,
-       b: () => QC,
-       f: () => yC,
-       g: () => rC,
-       k: () => kC,
-       o: () => RC,
-       q: () => nC,
- ... (63 more removed lines; see GitHub link above)
+   6207: () => {},
+   38670: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/126.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/126.js` (64 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L2)

```diff
- export const ids = [126, 185];
+ export const ids = [126];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L4-L103` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L4-L16) · [Before (L4-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L4-L103)

```diff
-   10313: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       default: () => TD
-     });
-     var oC = lC(1767),
-       aC = lC(22),
-       PC = lC(5722),
-       AC = lC(81),
-       KC = lC(1692);
-     var LC = lC(2215),
-       vC = lC(1763),
-       bC = lC(1607),
-       cC = lC(1312),
-       hC = lC(10321),
-       kC = lC(10327),
-       QC = lC(5641),
- ... (84 more removed lines; see GitHub link above)
+   6256: (FF, jF) => {
+     jF.e = function(FF, jF) {
+       if (FF && jF) {
+         var pF = Array.isArray(jF) ? jF : jF.split(","),
+           HF = FF.name || "",
+           oF = (FF.type || "").toLowerCase(),
+           vF = oF.replace(/\/.*$/, "");
+         return pF.some((function(FF) {
+           var jF = FF.trim().toLowerCase();
+           return "." === jF.charAt(0) ? HF.toLowerCase().endsWith(jF) : jF.endsWith("/*") ? vF === jF.replace(/\/.*$/, "") : oF === jF
+         }))
+       }
+       return !0
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L105-L116` → after: `L18-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L18-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L18-L25) · [Before (L105-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L105-L116)

```diff
-     var YC = lC(5021),
-       NC = lC(1750),
-       pC = lC(46),
-       CD = lC(4711);
- 
-     function DD(CC) {
-       let {
-         schematicId: DC,
-         texturePackKey: lC,
-         onClose: oC
-       } = CC;
-       const [aC, PC] = (0, AC.useState)("prompt"), [KC, LC] = (0, AC.useState)(null), vC = (0, YC.c)();
+   },
+   6240: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => ij
+     });
+     var HF = pF(51),
+       oF = pF(6242),
+       vF = pF.n(oF);
```
